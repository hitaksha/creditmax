import { createHmac } from 'node:crypto';

const MAX_BODY = 8192;
const DUPLICATE_WINDOW = 24 * 60 * 60 * 1000;
const FIELDS = { fullName: 120, email: 254, phone: 10, city: 120, message: 2000 };

const problem = (status, code, headers = {}) =>
  Response.json({ success: false, code }, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
const success = duplicate =>
  Response.json({ success: true, duplicate }, { headers: { 'Cache-Control': 'no-store' } });

async function readRegistration(request) {
  if (!request.body || Number(request.headers.get('content-length')) > MAX_BODY) {
    return [null, problem(413, 'invalid_size')];
  }
  const reader = request.body.getReader();
  let size = 0;
  const chunks = [];
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > MAX_BODY) {
        await reader.cancel();
        return [null, problem(413, 'invalid_size')];
      }
      chunks.push(value);
    }
    const data = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (!data || typeof data !== 'object' || Array.isArray(data) ||
      Object.keys(data).some(field => !Object.hasOwn(FIELDS, field))) {
      return [null, problem(400, 'invalid_registration')];
    }
    const fields = Object.entries(FIELDS);
    data.message ??= '';
    if (fields.some(([field, maximum]) => typeof data[field] !== 'string' || data[field].trim().length > maximum)) {
      return [null, problem(400, 'invalid_registration')];
    }
    const registration = Object.fromEntries(fields.map(([field]) => [field, data[field].trim()]));
    const { fullName, email, phone, city, message } = registration;
    if (!fullName || !city || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^[6-9]\d{9}$/.test(phone) ||
      /[\u0000-\u001f\u007f]/.test(fullName + email + city) || /\u0000/.test(message)) {
      return [null, problem(400, 'invalid_registration')];
    }
    return [registration, null];
  } catch {
    return [null, problem(400, 'invalid_registration')];
  } finally {
    reader.releaseLock();
  }
}

export function createPartnerRegistration({ origin, delivery, getRegistrationStore, now = Date.now }) {
  return async request => {
    if (request.method !== 'POST') return problem(405, 'method_not_allowed', { Allow: 'POST' });
    // Review deployments must never dispatch live mail.
    if (new URL(request.url).origin !== origin) return problem(503, 'preview');
    if (request.headers.get('origin') !== origin) return problem(403, 'invalid_origin');
    if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
      return problem(415, 'invalid_content_type');
    }
    const [registration, invalid] = await readRegistration(request);
    if (invalid) return invalid;

    let store, key, claim, send;
    try {
      const configuration = delivery();
      if (!configuration) return problem(503, 'unavailable');
      send = configuration.send;
      key = createHmac('sha256', configuration.dedupeSecret)
        .update(JSON.stringify([registration.email.toLowerCase(), registration.phone]))
        .digest('hex');
      store = getRegistrationStore();
      const existing = await store.getWithMetadata(key, { type: 'json' });
      const time = now();
      if (existing?.data.state === 'sent' && time - existing.data.at < DUPLICATE_WINDOW) return success(true);
      if (existing?.data.state === 'uncertain' || existing?.data.state === 'pending') {
        if (existing.data.state === 'pending' && time - existing.data.at < 60_000) {
          return problem(409, 'in_progress', { 'Retry-After': '15' });
        }
        return problem(409, 'delivery_uncertain');
      }
      if (existing && !existing.etag) return problem(503, 'unavailable');
      claim = await store.setJSON(key, { state: 'pending', at: time },
        existing ? { onlyIfMatch: existing.etag } : { onlyIfNew: true });
      if (!claim.modified) return problem(409, 'in_progress', { 'Retry-After': '15' });
      if (!claim.etag) return problem(503, 'unavailable');
    } catch {
      console.error('Could not create durable partner registration claim');
      return problem(503, 'unavailable');
    }

    let state = 'sent';
    try {
      await send(registration);
    } catch (error) {
      // AUTH and envelope rejection occur before Gmail can accept the message.
      const rejectedBeforeData = error?.code === 'EAUTH' ||
        (error?.code === 'EENVELOPE' && error.responseCode >= 400 && error.responseCode < 600);
      state = rejectedBeforeData ? 'retryable' : 'uncertain';
      console.error('Partner SMTP attempt ended with state', state);
    }
    try {
      const saved = await store.setJSON(key, { state, at: now() }, { onlyIfMatch: claim.etag });
      if (!saved.modified) throw new Error('Claim state changed');
    } catch {
      console.error('Could not finalize partner registration claim');
      // The pending claim still prevents a retry. A confirmed SMTP success can be acknowledged.
      return state === 'sent' ? success(false) : problem(409, 'delivery_uncertain');
    }
    if (state === 'sent') return success(false);
    if (state === 'retryable') return problem(503, 'unavailable');
    return problem(409, 'delivery_uncertain');
  };
}
