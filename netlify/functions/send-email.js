const nodemailer = require('nodemailer');

function respond(statusCode, result) {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(result),
  };
}

exports.handler = async function (event) {
  if (event.httpMethod !== 'POST') {
    return { ...respond(405, { error: 'Method not allowed' }), headers: { Allow: 'POST' } };
  }

  let data;
  try {
    data = JSON.parse(event.body || '{}');
  } catch {
    return respond(400, { error: 'Invalid JSON' });
  }

  const fields = ['name', 'email', 'phone', 'loanType', 'amount', 'message'];
  if (!data || fields.some(field => data[field] != null && typeof data[field] !== 'string')) {
    return respond(400, { error: 'Invalid enquiry fields' });
  }

  const { name = '', email = '', phone = '', loanType = '', amount = '', message = '' } = data;
  if (!name.trim() || !/^[^\s@]+@[^\s@]+$/.test(email) || !/^[6-9]\d{9}$/.test(phone)) {
    return respond(400, { error: 'Name, email and Indian mobile number are required' });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USERNAME,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"CreditMax Website" <${process.env.EMAIL_USERNAME}>`,
      to: 'jatin28in@gmail.com',
      subject: 'New Loan Application',
      text: [
        'New Loan Application',
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Loan Type: ${loanType}`,
        `Amount: ₹${amount}`,
        `Message: ${message}`,
      ].join('\n'),
    });
    return respond(200, { success: true });
  } catch (error) {
    console.error('Enquiry email failed', error?.code);
    return respond(500, { error: 'Failed to send email' });
  }
};
