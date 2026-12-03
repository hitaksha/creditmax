import React, { useRef, useState } from 'react';
import { send } from 'emailjs-com';
import { Helmet } from 'react-helmet';
import { trackEvent } from '../lib/analytics';
import { normalizePhone } from '../lib/phone';

const metadata = (
  <Helmet>
    <title>Partner Signup | CreditMax Circle</title>
    <meta name="description" content="Register your interest in CreditMax Circle, the loan referral partnership program for professionals and businesses." />
    <link rel="canonical" href="https://creditmax.in/partner-signup" />
  </Helmet>
);

export default function PartnerSignup() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    message: '',
  });
  const submitting = useRef(false);
  const phoneRef = useRef<HTMLInputElement>(null);
  const [phoneError, setPhoneError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(previous => ({ ...previous, [name]: value }));
    if (name === 'phone') setPhoneError('');
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting.current) return;
    setError(null);

    if (!formData.fullName.trim() || !formData.city.trim()) {
      setError('Please fill all required fields.');
      return;
    }
    const phone = normalizePhone(formData.phone);
    if (!phone) {
      setPhoneError('Enter a valid 10-digit Indian mobile number starting with 6, 7, 8 or 9.');
      phoneRef.current?.focus();
      return;
    }

    submitting.current = true;
    setLoading(true);

    try {
      await send(
        'service_zvgs9q3', // replace with your EmailJS Service ID
        'template_f4nsuab', // replace with your EmailJS Template ID
        {
          fullName: formData.fullName,
          email: formData.email,
          phone,
          city: formData.city,
          message: formData.message || 'No message',
        },
        '0qLcjtkRvC58X7aXp' // replace with your EmailJS Public Key
      );
      setSubmitted(true);
      trackEvent('partner_signup', { form_name: 'partner_signup' });
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        city: '',
        message: '',
      });
    } catch {
      setError('Failed to send message. Please try again later.');
    } finally {
      submitting.current = false;
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto p-8 bg-white rounded-lg shadow mt-12 text-center" role="status">
        {metadata}
        <h1 className="text-2xl font-bold mb-4 text-blue-700">Thank you for joining CreditMax Circle!</h1>
        <p>We will contact you shortly to start your partnership journey.</p>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto bg-white p-8 rounded-lg shadow mt-12">
      {metadata}
      <h1 className="text-3xl font-bold mb-6 text-blue-700 text-center">Partner Signup Form</h1>
      {error && <div role="alert" className="bg-red-100 text-red-700 p-3 mb-4 rounded">{error}</div>}

      <form method="post" onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="fullName" className="block text-gray-700 font-semibold mb-1">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your full name"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-gray-700 font-semibold mb-1">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your email"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-gray-700 font-semibold mb-1">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            ref={phoneRef}
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            required
            autoComplete="tel-national"
            aria-invalid={!!phoneError}
            aria-describedby="partner-phone-help"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your phone number"
          />
          <p id="partner-phone-help" className="mt-2 text-sm text-red-700" aria-live="polite">{phoneError}</p>
        </div>

        <div>
          <label htmlFor="city" className="block text-gray-700 font-semibold mb-1">
            City <span className="text-red-500">*</span>
          </label>
          <input
            id="city"
            name="city"
            type="text"
            value={formData.city}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your city"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-gray-700 font-semibold mb-1">
            Message (Optional)
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Anything you'd like to share?"
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? 'Sending...' : 'Submit Application'}
        </button>
      </form>
    </div>
  );
}
