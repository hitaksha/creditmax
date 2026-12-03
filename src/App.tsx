import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import logo from './assets/logo.jpeg';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import { FloatingWhatsApp } from 'react-floating-whatsapp';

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
      <FloatingWhatsApp
        phoneNumber="919324593277"
        accountName="CreditMax"
        chatMessage="Hello! How can we help you today?"
        statusMessage="Typically replies within minutes"
        avatar={logo}
        allowClickAway
        notification
        onClick={() => {
          window.gtag?.('event', 'whatsapp_click', {
            event_category: 'engagement',
            event_label: 'Floating Widget',
          });
        }}
      />
      <Footer />
    </div>
  );
}

export default App;
