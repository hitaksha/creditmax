import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, Info } from 'lucide-react';
import desktopBanner from '../data/banner_desktop.png';
import mobileBanner from '../data/banner_mobile.png';

export default function PartnerProgram() {
  const benefits = [
    'Earn referral commissions on eligible, successfully disbursed loans, subject to agreed terms.',
    'Get assistance with partner registration and documentation.',
    'Offer your clients access to loan comparison and application guidance.',
    'Discuss commission terms and payout conditions before referring clients.',
    'CreditMax assists with lender selection, documentation and application follow-up.',
    'Build long-term professional referral relationships.',
  ];
  const steps = [
    { title: '1. Register your interest', desc: 'Submit your partner details and discuss onboarding and referral terms with CreditMax.', icon: Info },
    { title: '2. Refer a client', desc: 'With your client’s consent, introduce them to CreditMax for an initial loan assessment.', icon: ArrowRight },
    { title: '3. Earn commission', desc: 'Receive the agreed referral commission on eligible disbursed cases, subject to program terms.', icon: CheckCircle },
  ];
  return (
    <div className="bg-white min-h-screen pb-10">
      <Helmet>
        <title>Loan Referral Partner Program in Mumbai | CreditMax Circle</title>
        <meta name="description" content="Explore CreditMax Circle, a loan referral partnership program for eligible Chartered Accountants, GST practitioners, consultants and professionals in Mumbai." />
        <link rel="canonical" href="https://creditmax.in/partner-program" />
        <meta property="og:title" content="CreditMax Circle | Loan Referral Partner Program" />
        <meta property="og:description" content="Connect clients with CreditMax loan advisory and explore referral partnerships." />
        <meta property="og:url" content="https://creditmax.in/partner-program" />
      </Helmet>
      <section className="relative overflow-hidden bg-gray-900">
        <picture>
          <source media="(min-width: 768px)" srcSet={desktopBanner} />
          <img src={mobileBanner} alt="CreditMax Circle" className="absolute inset-0 w-full h-full object-cover" fetchPriority="high" />
        </picture>
        <div className="relative min-h-[24rem] md:min-h-[20rem] bg-black/60 flex flex-col items-center justify-start px-4 pt-8 pb-8 md:pt-14 text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-3 text-[#7ed957]">CreditMax Circle</h1>
          <p className="text-lg md:text-xl font-semibold text-white max-w-xl mb-3">Loan Referral Partner Program</p>
          <p className="text-base md:text-lg text-white max-w-xl mb-5">Connect your clients with suitable loan options and explore opportunities to earn referral commissions.</p>
          <Link to="/partner-signup" className="inline-flex items-center justify-center w-full max-w-xs sm:w-auto bg-[#7ed957] hover:bg-[#69c947] text-gray-900 px-6 py-3 rounded-lg font-bold">Join the Circle <ArrowRight className="ml-2 h-5 w-5" /></Link>
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-10 md:py-14 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">About CreditMax Circle</h2>
        <p className="text-base md:text-lg text-gray-600 leading-relaxed">CreditMax Circle is a referral partnership program for professionals and businesses. Introduce clients who need financing, and we can assist them with eligibility assessment, lender comparison and loan applications. Banks and NBFCs determine approval and disbursement.</p>
        <p className="mt-4 text-green-700 font-bold">Assess First. Borrow Better.</p>
      </section>
      <section className="bg-gray-50 py-10 md:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-6">Why Join CreditMax Circle?</h2>
          <div className="grid gap-3 md:gap-4 md:grid-cols-2">
            {benefits.map(benefit => <div key={benefit} className="flex items-start gap-3 bg-white p-4 md:p-5 rounded-xl border border-gray-200"><CheckCircle className="w-6 h-6 text-green-600 mt-0.5 shrink-0" /><span className="text-base text-gray-700">{benefit}</span></div>)}
          </div>
        </div>
      </section>
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-14">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-6">How CreditMax Circle Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {steps.map(step => <div key={step.title} className="flex flex-col items-center text-center bg-white rounded-xl border border-gray-200 p-5 md:p-7"><step.icon className="w-8 h-8 text-green-700" /><h3 className="mt-3 text-lg font-bold text-gray-900">{step.title}</h3><p className="mt-2 text-gray-600">{step.desc}</p></div>)}
        </div>
      </section>
      <section className="bg-gray-50 py-10 md:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-6">Loan Products You Can Refer</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[['Business Loan','/business-loan'],['Loan Against Property','/mortgage-loan'],['Home Loan','/home-loan'],['Personal Loan','/personal-loan']].map(([name,path]) => <Link key={path} to={path} className="bg-white border border-gray-200 rounded-xl p-4 text-gray-900 font-semibold hover:border-green-600 flex items-center justify-between gap-2">{name}<ArrowRight className="w-4 h-4 shrink-0 text-green-700" /></Link>)}
          </div>
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-10 md:py-14">
        <div className="bg-white rounded-xl border border-gray-200 p-5 md:p-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2 mb-4"><Info className="w-6 h-6 text-green-700 shrink-0" />Who Can Join CreditMax Circle?</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li>Chartered Accountants and GST practitioners, subject to applicable professional and ethical rules.</li>
            <li>Business consultants, independent professionals and eligible businesses.</li>
            <li>Individuals aged 18 or above, subject to onboarding requirements.</li>
            <li>Applicants able to provide required KYC and registration documents.</li>
          </ul>
          <p className="mt-4 text-sm text-gray-600">Professional partners should confirm that any referral or compensation arrangement is permitted under their applicable professional rules. Share client details only with their consent.</p>
        </div>
        <div className="text-center mt-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Become a CreditMax Referral Partner</h2>
          <p className="text-gray-600 mb-5">Register your interest to discuss the partnership and applicable terms.</p>
          <Link to="/partner-signup" className="inline-flex items-center justify-center w-full sm:w-auto bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-lg font-semibold">Join CreditMax Circle <ArrowRight className="ml-2 h-5 w-5" /></Link>
          <p className="mt-5 text-sm text-gray-500">Commissions, eligibility and payouts are subject to agreed program terms and applicable rules. <Link to="/contact" className="underline text-green-700">Contact us</Link> for details.</p>
        </div>
      </section>
    </div>
  );
}
