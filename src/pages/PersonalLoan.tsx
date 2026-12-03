import StructuredData from '../components/StructuredData';
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Clock, CheckCircle, Shield, Users, ArrowRight } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import EMICalculator from '../components/EMICalculator';

const serviceSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://creditmax.in/personal-loan#service",
      "url": "https://creditmax.in/personal-loan",
      "name": "Personal loan consultancy in Mumbai",
      "serviceType": "Personal loan consultancy",
      "description": "Assistance comparing unsecured personal loan options from banks and NBFCs, including eligibility, documentation and lender selection.",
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
      "@id": "https://creditmax.in/personal-loan#breadcrumb",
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
          "name": "Personal Loan",
          "item": "https://creditmax.in/personal-loan"
        }
      ]
    }
  ]
};

const PersonalLoan: React.FC = () => {
  const features = [
    {
      icon: Clock,
      title: 'Application Assistance',
      description: 'Guidance on lender selection, documentation and application processing',
    },
    {
      icon: Shield,
      title: 'No Collateral',
      description: 'Unsecured borrowing without pledging property, subject to eligibility',
    },
    {
      icon: Users,
      title: 'Flexible Use',
      description: 'Funding for eligible personal expenses, subject to lender policy',
    },
    {
      icon: CheckCircle,
      title: 'Easy Repayment',
      description: 'Compare repayment periods and monthly EMIs offered by lenders',
    },
  ];

  const eligibility = [
    'Age within the selected lender’s eligibility limits',
    'Regular, verifiable income meeting lender requirements',
    'Credit history and repayment record acceptable to the lender',
    'Stable employment or eligible self-employed income',
    'Valid bank account and KYC documents',
  ];

  const documents = [
    'Identity proof (Aadhaar, PAN, Passport)',
    'Address proof (Utility bills, Rent agreement)',
    'Recent salary slips or ITR and financial statements, as applicable',
    'Employment or business proof, as applicable',
    'Recent bank statements for the period required by the lender',
    'Passport size photographs',
  ];

  const loanPurposes = [
    'Wedding expenses',
    'Medical emergencies',
    'Home renovation',
    'Education expenses',
    'Debt consolidation',
    'Travel and vacation',
    'Vehicle purchase',
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Personal Loan in Mumbai | Loan Consultant | CreditMax</title>
        <meta name="description" content="Compare personal loan options from banks and NBFCs in Mumbai. CreditMax assists with eligibility, documentation, balance transfers and loan applications." />
        <link rel="canonical" href="https://creditmax.in/personal-loan" />
        <meta property="og:title" content="Personal Loan in Mumbai | CreditMax" />
        <meta property="og:description" content="Personal loan assistance for eligible borrowers in Mumbai, Thane and Navi Mumbai." />
        <meta property="og:url" content="https://creditmax.in/personal-loan" />
        <meta name="twitter:title" content="Personal Loan in Mumbai | CreditMax" />
        <meta name="twitter:description" content="Compare personal loan options with CreditMax." />
      </Helmet>
      <StructuredData data={serviceSchema} />
      {/* Hero Section */}
      <section className="bg-white lg:bg-gradient-to-r lg:from-orange-900 lg:to-orange-700 text-gray-900 lg:text-white py-6 md:py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center">
            <div>
              <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-xs sm:text-sm text-gray-600 lg:text-orange-100 mb-5">
                <Link to="/" className="hover:underline">Home</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Personal Loan</span>
              </nav>
              <h1 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight text-gray-900 lg:text-white">
                Personal Loan in Mumbai
              </h1>
              <p className="text-base md:text-xl mb-5 md:mb-8 text-gray-600 lg:text-orange-100 leading-relaxed">
                CreditMax helps salaried and eligible self-employed borrowers in Mumbai, Thane and Navi Mumbai compare unsecured personal loan options from banks and NBFCs. Get assistance with eligibility, documentation and lender selection.
              </p>
              <p className="font-semibold text-orange-700 lg:text-orange-100 mb-4">Assess First. Borrow Better.</p>
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <a href="#personal-loan-enquiry" className="inline-flex items-center justify-center bg-orange-700 text-white lg:bg-white lg:text-orange-900 px-4 py-3 rounded-lg font-semibold hover:bg-orange-800 lg:hover:bg-orange-50">
                  Discuss Your Personal Loan <ArrowRight className="ml-2 h-5 w-5 shrink-0" />
                </a>
                <a href="#personal-loan-calculator" className="inline-flex items-center justify-center border border-orange-700 text-orange-700 lg:border-white lg:text-white px-4 py-3 rounded-lg font-semibold hover:bg-orange-50 lg:hover:bg-white/10">Calculate EMI</a>
              </div>
              <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-5 md:mb-8">
                <div className="bg-orange-50 lg:bg-white/20 rounded-lg p-2 sm:p-4 text-center min-w-0">
                  <div className="text-sm sm:text-xl font-bold break-words">10.5%*</div>
                  <div className="text-xs sm:text-sm">Starting Rate</div>
                </div>
                <div className="bg-orange-50 lg:bg-white/20 rounded-lg p-2 sm:p-4 text-center min-w-0">
                  <div className="text-sm sm:text-xl font-bold break-words">Need-based</div>
                  <div className="text-xs sm:text-sm">Loan Amount</div>
                </div>
                <div className="bg-orange-50 lg:bg-white/20 rounded-lg p-2 sm:p-4 text-center min-w-0">
                  <div className="text-sm sm:text-xl font-bold break-words">Flexible</div>
                  <div className="text-xs sm:text-sm">Repayment Tenure</div>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 lg:text-orange-100 mb-5 leading-relaxed">*10.5% p.a. is indicative and subject to lender policy, credit profile and applicable charges. Approval and disbursement are at the lender’s discretion.</p>
            </div>
            <div id="personal-loan-calculator" className="relative min-w-0 scroll-mt-36">
              <div className="bg-white text-gray-900 rounded-xl border border-gray-100 p-3 sm:p-6 lg:p-8 min-w-0">
                <div className="text-center mb-6">
                  <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="h-8 w-8 text-orange-600" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">Personal Loan Calculator</h2>
                </div>
                <EMICalculator 
                  defaultPrincipal={500000}
                  defaultRate={10.5}
                  defaultTenure={3}
                  primaryColor="orange"
                  accentColor="orange"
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
              Why Choose CreditMax for Personal Loan Assistance?
            </h2>
            <p className="text-base md:text-xl text-gray-600 max-w-2xl mx-auto">
              Compare suitable financing options based on your income, credit profile and repayment capacity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl border border-gray-100 p-4 md:p-8 hover:shadow-xl transition-shadow">
                <div className="bg-orange-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <feature.icon className="h-8 w-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Loan Purposes Section */}
      <section className="py-10 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-7 md:mb-16">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
              Use Your Personal Loan For
            </h2>
            <p className="text-base md:text-xl text-gray-600 max-w-2xl mx-auto">
              Personal loans may be used for eligible expenses, subject to lender end-use restrictions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {loanPurposes.map((purpose, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-4 md:p-6 text-center hover:bg-orange-50 transition-colors">
                <div className="text-lg font-semibold text-gray-900 mb-2">{purpose}</div>
                <div className="w-12 h-1 bg-orange-600 mx-auto"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility & Documents Section */}
      <section className="py-10 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Personal Loan Eligibility</h2>
              <div className="space-y-4">
                {eligibility.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-orange-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Commonly Required Documents</h2>
              <div className="space-y-4">
                {documents.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <ArrowRight className="h-6 w-6 text-orange-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-10 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-7 md:mb-16">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
              Personal Loan Benefits
            </h2>
            <p className="text-base md:text-xl text-gray-600 max-w-2xl mx-auto">
              Understand the costs and repayment options before applying.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
            <div className="bg-gray-50 rounded-xl border border-gray-100 p-4 md:p-8 text-center">
              <div className="text-4xl font-bold text-orange-600 mb-4">10.5%*</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Compare Interest Rates</h3>
              <p className="text-gray-600">Indicative annual rate, subject to lender assessment</p>
            </div>
            <div className="bg-gray-50 rounded-xl border border-gray-100 p-4 md:p-8 text-center">
              <div className="text-4xl font-bold text-orange-600 mb-4">Need-based</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Loan Amount Assessment</h3>
              <p className="text-gray-600">Based on income, existing EMIs, credit profile and lender limits</p>
            </div>
            <div className="bg-gray-50 rounded-xl border border-gray-100 p-4 md:p-8 text-center">
              <div className="text-4xl font-bold text-orange-600 mb-4">Flexible</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Repayment Tenure</h3>
              <p className="text-gray-600">Compare available tenures and total repayment costs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-10 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-7 md:mb-16">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
              Simple Application Process
            </h2>
            <p className="text-base md:text-xl text-gray-600 max-w-2xl mx-auto">
              Our team assists you from initial enquiry through the lender’s decision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
            {[
              { step: '01', title: 'Apply Online', description: 'Share your loan requirement through our enquiry form' },
              { step: '02', title: 'Document Review', description: 'We guide you on the documents required by suitable lenders' },
              { step: '03', title: 'Lender Assessment', description: 'The lender assesses eligibility and decides on sanction and disbursement' },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-orange-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Borrower guidance */}
      <section className="py-10 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Personal Loan Options in Mumbai</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              ['Salaried employees', 'Lenders generally consider net monthly salary, employer profile, existing EMIs and repayment history.'],
              ['Self-employed borrowers', 'Some lenders consider self-employed applicants based on ITR, bank statements and income stability. Product availability varies.'],
              ['Personal loan balance transfer', 'An existing personal loan may be transferred to another lender. Compare remaining interest, processing fees and foreclosure charges before switching.'],
              ['Debt consolidation', 'Combining eligible debts into one loan may simplify repayments, but a longer tenure can increase total interest. Compare total costs, not just EMI.'],
            ].map(([title, description]) => (
              <div key={title} className="bg-orange-50 rounded-xl p-4 md:p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
                <p className="text-gray-700">{description}</p>
              </div>
            ))}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">How is personal loan eligibility calculated?</h2>
          <p className="text-gray-700 mb-4">Lenders assess your income, existing monthly obligations, credit history, age and proposed tenure. For example, if a lender allows total monthly debt payments of ₹40,000 and your existing EMIs are ₹25,000, the illustrative remaining EMI capacity is ₹15,000. Actual limits and eligible loan amounts vary by lender.</p>
          <p className="text-gray-700">Use our <Link to="/emi-calculator" className="text-orange-700 underline">loan EMI calculator</Link> to estimate repayments, or explore <Link to="/debt-payoff" className="text-orange-700 underline">loan prepayment calculations</Link>. For business funding, see our <Link to="/business-loan" className="text-orange-700 underline">business loan options</Link>.</p>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-10 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Personal Loan FAQs</h2>
          <div className="space-y-4">
            {[
              ['Can I get a personal loan without collateral?', 'Yes, unsecured personal loans generally do not require property collateral. Approval depends on the lender’s credit and income assessment.'],
              ['Can I get a personal loan of ₹10 lakh or more?', 'It may be possible depending on your income, repayment capacity, existing loans, credit history and the lender’s product limits.'],
              ['Can self-employed individuals apply?', 'Some lenders offer suitable products for self-employed borrowers. Income proof, business history and lender policy determine eligibility.'],
              ['Can I apply if I already have a personal loan?', 'Yes, an existing loan does not automatically prevent another application. Lenders assess your total obligations and repayment record.'],
              ['Can I transfer my personal loan to another bank?', 'A balance transfer may be available subject to approval. Compare the total remaining cost including any applicable charges.'],
              ['How long does approval take?', 'Processing times vary by lender, documentation and credit assessment. CreditMax does not guarantee approval or disbursement timelines.'],
              ['Does CreditMax directly lend money?', 'No. CreditMax is a loan consultancy that assists borrowers with lender selection and applications. Banks and NBFCs make the lending decision.'],
            ].map(([question, answer]) => (
              <details key={question} className="bg-white border border-gray-200 rounded-lg p-4 md:p-5">
                <summary className="cursor-pointer font-semibold text-gray-900">{question}</summary>
                <p className="mt-3 text-gray-700 leading-relaxed">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="personal-loan-enquiry" className="py-10 md:py-20 bg-white scroll-mt-36">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-6">
                Ready to Get Your Personal Loan?
              </h2>
              <p className="text-base md:text-xl text-gray-600 mb-8">
                Share your loan requirement with CreditMax. We can help you compare suitable personal loan options and understand the application process.
              </p>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <Clock className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Application Assistance</h3>
                    <p className="text-gray-600">Support with application preparation and lender coordination</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <Shield className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">No Collateral</h3>
                    <p className="text-gray-600">No property collateral required for unsecured personal loans</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <Users className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Flexible Use</h3>
                    <p className="text-gray-600">Use funds for purposes permitted by the lender</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl border border-gray-100 p-4 md:p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PersonalLoan;
