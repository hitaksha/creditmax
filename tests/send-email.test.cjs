const assert = require('node:assert/strict');
const { test } = require('node:test');
const nodemailer = require('nodemailer');
const { handler } = require('../netlify/functions/send-email');

const enquiry = {
  name: 'Sample Applicant',
  phone: '9876543210',
  email: 'sample@example.test',
  loanType: 'business',
  amount: '100000',
  message: '<p>Literal message</p>',
};
const request = data => ({ httpMethod: 'POST', body: JSON.stringify(data) });

test('Netlify rejects invalid requests and sends valid enquiries through the configured transport', async t => {
  const sendMail = t.mock.fn(async () => ({}));
  const createTransport = t.mock.method(nodemailer, 'createTransport', () => ({ sendMail }));
  assert.equal((await handler({ httpMethod: 'GET' })).statusCode, 405);
  assert.equal((await handler({ httpMethod: 'POST', body: '{' })).statusCode, 400);
  assert.equal((await handler(request({ ...enquiry, phone: '1234567890' }))).statusCode, 400);
  assert.equal((await handler(request({ ...enquiry, name: ' ' }))).statusCode, 400);
  assert.equal(createTransport.mock.callCount(), 0);

  const response = await handler(request(enquiry));
  assert.equal(response.statusCode, 200);
  assert.deepEqual(JSON.parse(response.body), { success: true });
  assert.equal(sendMail.mock.callCount(), 1);
  const [{ text, html }] = sendMail.mock.calls[0].arguments;
  assert.match(text, /Phone: 9876543210/);
  assert.match(text, /Message: <p>Literal message<\/p>/);
  assert.equal(html, undefined);
});
