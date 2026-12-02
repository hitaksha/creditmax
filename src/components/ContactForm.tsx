import React, { useRef, useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

const initialForm = { name: '', phone: '', email: '', loanType: '', amount: '', message: '' };

function normalizePhone(value: string): string | null {
  const cleaned = value.trim().replace(/[\s()-]/g, '');
  const local = cleaned.replace(/^(?:\+91|91|0)(?=[6-9]\d{9}$)/, '');
  return /^[6-9]\d{9}$/.test(local) ? local : null;
}

const fieldClass = 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState(initialForm);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const submitting = useRef(false);
  const phoneRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === 'phone') setPhoneError('');
    setSubmitError('');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting.current) return;
    const phone = normalizePhone(formData.phone);
    if (!phone) {
      setPhoneError('Enter a valid 10-digit Indian mobile number starting with 6, 7, 8 or 9.');
      phoneRef.current?.focus();
      return;
    }
    setPhoneError('');
    setSubmitError('');
    submitting.current = true;
    setIsSubmitting(true);
    try {
      const response = await fetch('/.netlify/functions/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, phone })
      });
      if (!response.ok) throw new Error('Email failed to send');
      setIsSubmitted(true);
      setFormData(initialForm);
      // Send only non-personal event data to Google Analytics.
      try {
        const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
        if (typeof gtag === 'function') {
          gtag('event', 'generate_lead', { loan_type: formData.loanType || 'unspecified', form_name: 'loan_enquiry' });
        }
      } catch {
        // Analytics failure must not affect a successful enquiry.
      }
    } catch {
      setSubmitError('Message failed. Please try again or contact us at info@creditmax.in.');
    } finally {
      submitting.current = false;
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-12" role="status">
        <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Thank You!</h3>
        <p className="text-gray-600">Your loan enquiry has been received. Our team will contact you to discuss your requirements.</p>
        <button type="button" onClick={() => setIsSubmitted(false)} className="mt-6 text-blue-600 font-medium underline">Submit another enquiry</button>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-2xl font-bold text-gray-900 mb-2">Get a Free Quote</h3>
      <p className="text-sm text-gray-600 mb-6">Loan assistance for eligible borrowers in India.</p>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
          <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required autoComplete="name" className={fieldClass} placeholder="Enter your full name" />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Indian Mobile Number *</label>
          <div className="flex rounded-lg border border-gray-300 overflow-hidden focus-within:ring-2 focus-within:ring-blue-500">
            <span className="bg-gray-100 text-gray-700 px-3 flex items-center border-r border-gray-300">+91</span>
            <input ref={phoneRef} type="tel" inputMode="tel" autoComplete="tel-national" id="phone" name="phone" value={formData.phone} onChange={handleChange} onBlur={() => { if (formData.phone && !normalizePhone(formData.phone)) setPhoneError('Please enter a valid Indian mobile number.'); }} required aria-invalid={!!phoneError} aria-describedby="phone-help" className="min-w-0 w-full px-4 py-3 outline-none" placeholder="10-digit mobile number" />
          </div>
          <p id="phone-help" className={`text-sm mt-2 ${phoneError ? 'text-red-600' : 'text-gray-500'}`} aria-live="polite">{phoneError || 'Enter an Indian mobile number starting with 6, 7, 8 or 9.'}</p>
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
          <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required autoComplete="email" className={fieldClass} placeholder="Enter your email address" />
        </div>
        <div>
          <label htmlFor="loanType" className="block text-sm font-medium text-gray-700 mb-2">Loan Type</label>
          <select id="loanType" name="loanType" value={formData.loanType} onChange={handleChange} className={fieldClass}>
            <option value="">Select loan type</option>
            <option value="business">Business Loan</option>
            <option value="mortgage">Mortgage Loan</option>
            <option value="home">Home Loan</option>
            <option value="personal">Personal Loan</option>
          </select>
        </div>
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">Loan Amount (₹)</label>
          <input type="number" min="1" step="1" id="amount" name="amount" value={formData.amount} onChange={handleChange} className={fieldClass} placeholder="Enter loan amount" />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
          <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows={4} className={fieldClass} placeholder="Tell us about your requirements..." />
        </div>
        {submitError && <p role="alert" className="text-sm text-red-600">{submitError}</p>}
        <button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed">
          {isSubmitting ? 'Sending...' : 'Submit Application'}
          <Send className="ml-2 h-5 w-5" />
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
