import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';

const AboutUs = lazy(() => import('./pages/AboutUs'));
const BusinessLoan = lazy(() => import('./pages/BusinessLoan'));
const MortgageLoan = lazy(() => import('./pages/MortgageLoan'));
const HomeLoan = lazy(() => import('./pages/HomeLoan'));
const PersonalLoan = lazy(() => import('./pages/PersonalLoan'));
const EMICalculator = lazy(() => import('./pages/EMICalculator'));
const DebtPayoffCalculator = lazy(() => import('./pages/DebtPayoffCalculator'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Contact = lazy(() => import('./pages/Contact'));
const PartnerProgram = lazy(() => import('./pages/PartnerProgram'));
const PartnerSignup = lazy(() => import('./pages/PartnerSignup'));

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Suspense fallback={<div role="status" className="min-h-[60vh] flex items-center justify-center px-4 text-gray-600">Loading page...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/business-loan" element={<BusinessLoan />} />
            <Route path="/mortgage-loan" element={<MortgageLoan />} />
            <Route path="/home-loan" element={<HomeLoan />} />
            <Route path="/personal-loan" element={<PersonalLoan />} />
            <Route path="/emi-calculator" element={<EMICalculator />} />
            <Route path="/debt-payoff" element={<DebtPayoffCalculator />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/partner-program" element={<PartnerProgram />} />
            <Route path="/partner-signup" element={<PartnerSignup />} />
          </Routes>
        </Suspense>
      </main>
      <a
        href="https://wa.me/919324593277"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with CreditMax on WhatsApp (opens in a new tab)"
        className="fixed bottom-4 right-4 z-50 flex h-11 w-11 md:h-14 md:w-14 items-center justify-center rounded-full bg-[#15803d] text-white shadow-lg hover:bg-green-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-800"
        onClick={() => {
          window.gtag?.('event', 'whatsapp_click', {
            event_category: 'engagement',
            event_label: 'Floating Widget',
          });
        }}
      >
        <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7 md:h-8 md:w-8">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.52.149-.174.198-.298.297-.497.1-.198.05-.372-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.273.297-1.04 1.016-1.04 2.479s1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.626.712.226 1.36.194 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.004 21.8h-.004a9.77 9.77 0 0 1-4.98-1.364l-.357-.212-3.703.971.988-3.61-.233-.37A9.77 9.77 0 0 1 2.22 12a9.78 9.78 0 1 1 9.784 9.8M20.5 3.5A11.92 11.92 0 0 0 12.004 0C5.39 0 .009 5.38.006 11.994c0 2.115.552 4.18 1.602 6L0 24l6.154-1.614A11.98 11.98 0 0 0 12 23.88h.005c6.612 0 11.993-5.38 11.996-11.994A11.92 11.92 0 0 0 20.5 3.5Z" />
        </svg>
      </a>
      <Footer />
    </div>
  );
}

export default App;
