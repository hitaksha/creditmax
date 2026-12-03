import { getStore } from '@netlify/blobs';
import nodemailer from 'nodemailer';
import { createPartnerRegistration } from '../lib/partner-registration.mjs';

export const config = {
  path: '/api/partner-registration',
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};

const register = createPartnerRegistration({
  origin: 'https://creditmax.in',
  getRegistrationStore: () => getStore({ name: 'partner-registration', consistency: 'strong' }),
  delivery() {
    const user = process.env.EMAIL_USERNAME;
    const pass = process.env.EMAIL_PASSWORD;
    const recipient = process.env.PARTNER_SIGNUP_RECIPIENT?.trim();
    const dedupeSecret = process.env.PARTNER_SIGNUP_DEDUPE_SECRET;
    if (!user || !pass || !recipient || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(recipient) ||
      !dedupeSecret || dedupeSecret.length < 32) return null;

    return {
      dedupeSecret,
      async send({ fullName, email, phone, city, message }) {
        const transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: { user, pass },
          connectionTimeout: 10_000,
          greetingTimeout: 10_000,
          socketTimeout: 20_000,
        });
        const result = await transporter.sendMail({
          from: `"CreditMax Website" <${user}>`,
          to: recipient,
          subject: 'New CreditMax Circle Partner Registration',
          text: [
            'New CreditMax Circle partner registration',
            `Name: ${fullName}`,
            `Email: ${email}`,
            `Phone: ${phone}`,
            `City: ${city}`,
            `Message: ${message || 'No message'}`,
          ].join('\n'),
        });
        if (result.accepted.length !== 1) throw new Error('SMTP acceptance could not be confirmed');
      },
    };
  },
});

export default function handler(request) {
  // Keep mail delivery on the rate-limited custom route.
  if (new URL(request.url).pathname !== config.path) return new Response(null, { status: 404 });
  return register(request);
}
