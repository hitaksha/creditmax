import StructuredData from '../components/StructuredData';
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Users, CheckCircle, Clock, Shield, ArrowRight } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import EMICalculator from '../components/EMICalculator';

const serviceSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://creditmax.in/home-loan#service",
      "url": "https://creditmax.in/home-loan",
      "name": "Home loan consultancy in Mumbai",
      "serviceType": "Home loan consultancy",
      "description": "Assistance comparing home loan options for new and resale properties, including eligibility assessment, documentation and balance transfers.",
      "provider": {
        "@id": "https://creditmax.in/#organization"
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Mumbai"
        },
        {
          "@type": "City",
          "name": "Thane"
        },
        {
          "@type": "City",
          "name": "Navi Mumbai"
        }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://creditmax.in/home-loan#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://creditmax.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Home Loan",
          "item": "https://creditmax.in/home-loan"
        }
      ]
    }
  ]
};

const HomeLoan: React.FC = () => {
  const features = [
    {
      icon: Users,
      title: 'Home Purchase Guidance',
      description: 'Compare financing options for new and resale residential properties',
    },
    {
      icon: Clock,
      title: 'Application Assistance',
      description: 'Support with documentation, lender selection and application follow-up',
    },
    {
      icon: Shield,
      title: 'Compare Interest Rates',
      description: 'Compare indicative rates, fees and repayment terms across lenders',
    },
    {
      icon: CheckCircle,
      title: 'Need-Based Funding',
      description: 'Funding based on repayment capacity and property valuation',
    },
  ];

  const eligibility = [
    'Age and remaining working years as per lender policy',
    'Stable income and sufficient repayment capacity',
    'Credit history and existing loan obligations',
    'Employment or business vintage as per lender requirements',
    'Own contribution based on lender-approved property value and financing limits',
  ];

  const documents = [
    'Identity and address proof',
    'Income proof: salary slips or ITR and business financials, as applicable',
    'Recent bank statements as required by the lender',
    'Property documents',
    'Builder or society NOC, where applicable',
    'Passport size photographs',
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Home Loan Consultant in Mumbai | CreditMax</title>
        <meta name="description" content="Compare home loan options in Mumbai, Thane and Navi Mumbai with CreditMax. Get guidance on eligibility, documents, home purchase and balance transfers." />
        <link rel="canonical" href="https://creditmax.in/home-loan" />
        <meta property="og:url" content="https://creditmax.in/home-loan" />
        <meta property="og:title" content="Home Loan Consultant in Mumbai | CreditMax" />
        <meta property="og:description" content="Home loan guidance for salaried and self-employed borrowers in Mumbai, Thane and Navi Mumbai." />
        <meta name="twitter:title" content="Home Loan Consultant in Mumbai | CreditMax" />
        <meta name="twitter:description" content="Compare home loan options and get assistance with your application." />
      </Helmet>
      <StructuredData data={serviceSchema} />
      {/* Hero Section */}
      <section className="bg-white lg:bg-gradient-to-r lg:from-[#11999E] lg:to-[#197278] text-gray-900 lg:text-white py-6 md:py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center">
            <div>
              <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-xs sm:text-sm text-gray-600 lg:text-[#E0F4F3] mb-5">
                <Link to="/" className="hover:underline">Home</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Home Loan</span>
              </nav>
              <h1 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight text-gray-900 lg:text-white">
                  Home Loan Consultant in Mumbai
              </h1>
              <p className="text-base md:text-xl mb-5 md:mb-8 text-gray-600 lg:text-[#E0F4F3] leading-relaxed">
                Buying a new or resale home in Mumbai, Thane or Navi Mumbai? CreditMax helps salaried and self-employed borrowers compare home loan options from banks and NBFCs, from application to disbursement.
              </p>
              <p className="font-semibold text-[#197278] lg:text-[#E0F4F3] mb-4">Assess First. Borrow Better.</p>
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <a href="#home-loan-enquiry" className="inline-flex items-center justify-center bg-[#197278] text-white lg:bg-white lg:text-teal-900 px-4 py-3 rounded-lg font-semibold hover:bg-teal-900 lg:hover:bg-teal-50">
                  Discuss Your Home Loan <ArrowRight className="ml-2 h-5 w-5 shrink-0" />
                </a>
                <a href="#home-loan-calculator" className="inline-flex items-center justify-center border border-[#197278] text-[#197278] lg:border-white lg:text-white px-4 py-3 rounded-lg font-semibold hover:bg-teal-50 lg:hover:bg-white/10">Calculate EMI</a>
              </div>
              <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-5 md:mb-8">
                <div className="bg-teal-50 lg:bg-white/20 rounded-lg p-2 sm:p-4 text-center min-w-0">
                  <div className="text-sm sm:text-xl font-bold break-words">7.5%*</div>
                  <div className="text-xs sm:text-sm">Starting Rate</div>
                </div>
                <div className="bg-teal-50 lg:bg-white/20 rounded-lg p-2 sm:p-4 text-center min-w-0">
                  <div className="text-sm sm:text-xl font-bold break-words">Need-based</div>
                  <div className="text-xs sm:text-sm">Loan Amount</div>
                </div>
                <div className="bg-teal-50 lg:bg-white/20 rounded-lg p-2 sm:p-4 text-center min-w-0">
                  <div className="text-sm sm:text-xl font-bold break-words">30 Years</div>
                  <div className="text-xs sm:text-sm">Indicative Max Tenure</div>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 lg:text-[#E0F4F3] mb-5 leading-relaxed">
                *Rates and tenure are indicative, subject to lender policy, eligibility and applicable charges. Approval is at the lender's discretion.
              </p>

            </div>
            <div id="home-loan-calculator" className="relative min-w-0 scroll-mt-36">
              <div className="bg-white text-gray-900 rounded-xl border border-gray-100 p-3 sm:p-6 lg:p-8 min-w-0">
                <div className="text-center mb-6">
                  <div className="bg-[#E0F4F3] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-8 w-8 text-[#11999E]" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">Home Loan Calculator</h2>
                </div>
                <EMICalculator 
                  defaultPrincipal={3000000}
                  defaultRate={7.5}
                  defaultTenure={20}
                  primaryColor="#2EC4B6"
                  accentColor="#11999E"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-10 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-7 md:mb-16">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose CreditMax for Your Home Loan?
            </h2>
            <p className="text-base md:text-xl text-gray-600 max-w-2xl mx-auto">
              Get assistance with eligibility assessment, lender comparison and property documentation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl border border-gray-200 p-4 md:p-8">
                <div className="bg-[#E0F4F3] w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <feature.icon className="h-8 w-8 text-[#2EC4B6]" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility & Documents Section */}
      <section className="py-10 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Home Loan Eligibility Criteria</h2>
              <div className="space-y-4">
                {eligibility.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-[#2EC4B6] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Common Home Loan Documents</h2>
              <div className="space-y-4">
                {documents.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <ArrowRight className="h-6 w-6 text-[#2EC4B6] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-10 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-7 md:mb-16">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
              Home Loan Benefits
            </h2>
            <p className="text-base md:text-xl text-gray-600 max-w-2xl mx-auto">
              Compare borrowing costs, loan amounts and repayment periods before choosing a lender.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
            <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-8 text-center">
              <div className="text-2xl md:text-4xl font-bold text-[#197278] mb-4">7.5%*</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Low Interest Rate</h3>
              <p className="text-gray-600">Indicative starting rate of 7.5% per annum, subject to lender terms</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-8 text-center">
              <div className="text-2xl md:text-4xl font-bold text-[#197278] mb-4">Need-based</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">High Loan Amount</h3>
              <p className="text-gray-600">Funding based on repayment capacity and property valuation</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-8 text-center">
              <div className="text-2xl md:text-4xl font-bold text-[#197278] mb-4">30 Years</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Flexible Tenure</h3>
              <p className="text-gray-600">Tenure up to 30 years where offered, subject to eligibility</p>
            </div>
          </div>
        </div>
      </section>

      {/* Home Loan Types */}
      <section className="py-10 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-7 md:mb-16">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
              Types of Home Loans
            </h2>
            <p className="text-base md:text-xl text-gray-600 max-w-2xl mx-auto">
              Choose the home loan that best fits your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            <div className="bg-gray-50 rounded-xl p-4 md:p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Purchase Home Loan</h3>
              {/* Black font here as requested */}
              <p className="text-black mb-4">
                Finance a new or resale residential property, subject to lender approval.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Financing subject to applicable LTV limits</li>
                <li>• Competitive interest rates</li>
                <li>• Application assistance</li>
              </ul>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 md:p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Construction Home Loan</h3>
              {/* Black font here as requested */}
              <p className="text-black mb-4">
                Build your dream home with our flexible construction home loan options.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Stage-wise disbursement</li>
                <li>• Flexible repayment</li>
                <li>• Expert guidance</li>
              </ul>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 md:p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Home Loan Balance Transfer</h3>
              <p className="text-black mb-4">Explore transferring an existing home loan to another lender and compare the total cost of switching.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Compare interest rates and fees</li>
                <li>• Top-up may be available, subject to eligibility</li>
              </ul>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 md:p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Home Improvement Loan</h3>
              {/* Black font here as requested */}
              <p className="text-black mb-4">
                Renovate or improve your existing home with our home improvement loans.
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Lender assessment required</li>
                <li>• Documentation as per lender policy</li>
                <li>• Flexible tenure</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Practical guidance and FAQs */}
      <section className="py-10 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">How Much Home Loan Can You Get?</h2>
          <p className="text-gray-700 mb-4">Lenders assess your income, existing EMIs, age, credit history and the property's accepted value. The eligible loan amount is generally limited by both repayment capacity and the applicable loan-to-value (LTV) limit.</p>
          <div className="bg-white rounded-xl p-4 md:p-6 shadow-sm mb-6">
            <h3 className="text-xl font-semibold mb-3">Illustrative example: ₹1 crore home</h3>
            <p className="text-gray-700">If a lender accepts a property value of ₹1 crore and permits 75% financing, the property-based limit is ₹75 lakh. You would need at least ₹25 lakh from your own funds, plus applicable transaction costs. Your income-based eligibility may reduce the loan further. This is an example, not a quoted offer or universal LTV rule.</p>
          </div>
          <p className="text-gray-700">Use our <Link to="/emi-calculator" className="text-[#197278] underline font-semibold">home loan EMI calculator</Link> to compare repayments, or our <Link to="/debt-payoff" className="text-[#197278] underline font-semibold">loan prepayment calculator</Link> to explore potential interest savings.</p>
        </div>
      </section>
      <section className="py-10 md:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">Home Loan FAQs</h2>
          <div className="space-y-4">
            {[
              ['Can self-employed individuals get a home loan?', 'Yes, subject to lender assessment of business vintage, income tax returns, financial statements, bank statements and repayment capacity.'],
              ['Can I get a home loan for a resale flat in Mumbai?', 'Yes, eligible resale properties may be financed after legal, technical and credit checks. Society and title documents may be required.'],
              ['How much down payment do I need?', 'It depends on the applicable LTV limit, lender valuation and your eligibility. Budget separately for stamp duty, registration and other applicable costs.'],
              ['Can I transfer my existing home loan to another bank?', 'A balance transfer may be available subject to approval. Compare the remaining interest cost, fees and tenure before switching.'],
              ['Can I apply before selecting a property?', 'Some lenders offer an in-principle assessment based on income and credit profile. Final sanction and disbursement depend on property checks and lender conditions.'],
              ['How long does home loan approval take?', 'Timelines vary depending on documentation, income verification, credit appraisal, legal checks and property valuation.'],
              ['Does CreditMax directly lend money?', 'No. CreditMax is a loan consultancy that assists with lender selection and applications. The bank or NBFC decides eligibility, sanction and disbursement.'],
            ].map(([question, answer]) => (
              <details key={question} className="border border-gray-200 rounded-lg p-5 bg-gray-50">
                <summary className="font-semibold text-gray-900 cursor-pointer">{question}</summary>
                <p className="text-gray-700 mt-3 leading-relaxed">{answer}</p>
              </details>
            ))}
          </div>
          <p className="text-sm text-gray-600 mt-8">A home loan is secured against property. Failure to repay may result in enforcement against the property. Review the lender's terms and all applicable charges before borrowing.</p>
          <p className="text-gray-700 mt-4">Already own a property and need funds for business? Explore our <Link to="/mortgage-loan" className="text-[#197278] underline font-semibold">loan against property in Mumbai</Link>.</p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="home-loan-enquiry" className="py-10 md:py-20 bg-gray-50 scroll-mt-36">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-6">
                Discuss Your Home Loan Requirement
              </h2>
              <p className="text-base md:text-xl text-gray-600 mb-8">
                Tell us about your property, income and funding requirement. We will help you identify suitable financing options and understand the application process.
              </p>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-[#E0F4F3] p-3 rounded-lg">
                    <Clock className="h-6 w-6 text-[#2EC4B6]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Application Support</h3>
                    <p className="text-gray-600">Timelines depend on credit appraisal and property verification</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-[#E0F4F3] p-3 rounded-lg">
                    <Shield className="h-6 w-6 text-[#2EC4B6]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Low Interest Rates</h3>
                    <p className="text-gray-600">Compare indicative rates and applicable lender charges</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-[#E0F4F3] p-3 rounded-lg">
                    <Users className="h-6 w-6 text-[#2EC4B6]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Expert Support</h3>
                    <p className="text-gray-600">Guidance throughout the loan application process</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-4 md:p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeLoan;
