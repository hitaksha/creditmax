const assert = require('node:assert/strict');
const { test } = require('node:test');

const origin = 'https://creditmax.in';
const path = '/api/partner-registration';
const registration = {
  fullName: ' Sample Partner ',
  email: 'partner@example.test',
  phone: '9876543210',
  city: 'Thane',
  message: 'Synthetic registration',
};

function request(body = registration, overrides = {}) {
  return new Request(origin + path, {
    method: 'POST',
    headers: { Origin: origin, 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
    ...overrides,
  });
}

async function setup(send = async () => {}) {
  const { createPartnerRegistration } = await import('../netlify/lib/partner-registration.mjs');
  const entries = new Map();
  let revision = 0;
  let time = 1000;
  let sends = 0;
  const store = {
    async getWithMetadata(key) { return entries.get(key) ?? null; },
    async setJSON(key, data, { onlyIfNew, onlyIfMatch }) {
      const existing = entries.get(key);
      if ((onlyIfNew && existing) || (onlyIfMatch && existing?.etag !== onlyIfMatch)) return { modified: false };
      const etag = String(++revision);
      entries.set(key, { data, etag });
      return { modified: true, etag };
    },
  };
  const handler = createPartnerRegistration({
    origin,
    getRegistrationStore: () => store,
    delivery: () => ({
      dedupeSecret: 'synthetic test only secret material',
      async send(data) { sends++; await send(data); },
    }),
    now: () => time,
  });
  return { handler, entries, store, sends: () => sends, tick: ms => { time += ms; } };
}

test('partner endpoint blocks preview, wrong origins, invalid types and invalid registration data before mail', async () => {
  const { handler, sends, entries } = await setup();
  assert.equal((await handler(new Request('https://preview.example.test' + path, { method: 'POST' }))).status, 503);
  assert.equal((await handler(new Request(origin + path))).status, 405);
  assert.equal((await handler(request(registration, { headers: { Origin: 'https://unrelated.example.test' } }))).status, 403);
  assert.equal((await handler(request(registration, { headers: { Origin: origin } }))).status, 415);
  for (const invalid of ['{', [], { ...registration, fullName: ' ' }, { ...registration, city: '' },
    { ...registration, phone: '5876543210' }, { ...registration, email: 'not-an-email' },
    { ...registration, to: 'someone@example.test' }, { ...registration, message: 'm'.repeat(2001) }]) {
    assert.equal((await handler(request(invalid))).status, 400);
  }
  assert.equal((await handler(request('m'.repeat(8193)))).status, 413);
  assert.equal(sends(), 0);
  assert.equal(entries.size, 0);
});

test('one SMTP send wins overlapping claims and repeat registration returns duplicate success', async () => {
  const { handler, entries, sends, tick } = await setup(async data => {
    assert.deepEqual(data, { ...registration, fullName: 'Sample Partner' });
  });
  const responses = await Promise.all([handler(request()), handler(request())]);
  assert.deepEqual(responses.map(response => response.status).sort(), [200, 409]);
  assert.deepEqual(await responses.find(response => response.ok).json(), { success: true, duplicate: false });

  const duplicate = await handler(request({ ...registration, email: registration.email.toUpperCase() }));
  assert.deepEqual(await duplicate.json(), { success: true, duplicate: true });
  assert.equal(sends(), 1);
  const [key, entry] = [...entries][0];
  assert.match(key, /^[a-f0-9]{64}$/);
  assert.deepEqual(Object.keys(entry.data).sort(), ['at', 'state']);
  tick(24 * 60 * 60 * 1000);
  assert.deepEqual(await (await handler(request())).json(), { success: true, duplicate: false });
  assert.equal(sends(), 2);
});

test('known pre-acceptance rejection can be retried while ambiguous delivery stays locked', async () => {
  const rejected = await setup(async () => { throw Object.assign(new Error(), { code: 'EAUTH' }); });
  assert.equal((await rejected.handler(request())).status, 503);
  assert.equal((await rejected.handler(request())).status, 503);
  assert.equal(rejected.sends(), 2);

  const uncertain = await setup(async () => { throw Object.assign(new Error(), { code: 'ETIMEDOUT' }); });
  assert.deepEqual(await (await uncertain.handler(request())).json(), { success: false, code: 'delivery_uncertain' });
  uncertain.tick(48 * 60 * 60 * 1000);
  assert.deepEqual(await (await uncertain.handler(request())).json(), { success: false, code: 'delivery_uncertain' });
  assert.equal(uncertain.sends(), 1);
});

test('storage outage before SMTP prevents sending, and a failed completion write keeps the claim', async () => {
  const broken = await setup();
  broken.store.getWithMetadata = async () => { throw new Error('Storage unavailable'); };
  assert.equal((await broken.handler(request())).status, 503);
  assert.equal(broken.sends(), 0);

  const interrupted = await setup();
  const write = interrupted.store.setJSON;
  interrupted.store.setJSON = async (key, data, options) => {
    if (data.state !== 'pending') throw new Error('Storage unavailable after SMTP');
    return write(key, data, options);
  };
  assert.deepEqual(await (await interrupted.handler(request())).json(), { success: true, duplicate: false });
  assert.deepEqual(await (await interrupted.handler(request())).json(), { success: false, code: 'in_progress' });
  interrupted.tick(60_001);
  assert.deepEqual(await (await interrupted.handler(request())).json(), { success: false, code: 'delivery_uncertain' });
  assert.equal(interrupted.sends(), 1);
});

test('deployed handler exposes the rate-limited route and keeps mail off previews', async () => {
  const { default: handler, config } = await import('../netlify/functions/partner-registration.mjs');
  assert.equal(config.path, path);
  assert.deepEqual(config.rateLimit, { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] });
  assert.equal((await handler(new Request(origin + '/.netlify/functions/partner-registration'))).status, 404);
  assert.equal((await handler(new Request(origin + path))).status, 405);
  assert.deepEqual(
    await (await handler(new Request('https://preview.example.test' + path, { method: 'POST' }))).json(),
    { success: false, code: 'preview' },
  );
});
