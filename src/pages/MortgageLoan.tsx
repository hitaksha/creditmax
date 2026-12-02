import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Shield, CheckCircle, Clock, TrendingUp, ArrowRight } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import EMICalculator from '../components/EMICalculator';

const serviceSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://creditmax.in/mortgage-loan#service",
      "url": "https://creditmax.in/mortgage-loan",
      "name": "Loan against property consultancy in Mumbai",
      "serviceType": "Loan against property consultancy",
      "description": "Assistance comparing loans against residential, commercial and eligible industrial property, including eligibility, documentation and lender selection.",
      "provider": {
        "@id": "https://creditmax.in/#organization"
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Mumbai"
        }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://creditmax.in/mortgage-loan#breadcrumb",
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
          "name": "Mortgage Loan",
          "item": "https://creditmax.in/mortgage-loan"
        }
      ]
    }
  ]
};

const MortgageLoan: React.FC = () => {
  const features = [
    {
      icon: Shield,
      title: 'Property-backed Funding',
      description: 'Property-backed loans with competitive interest rates',
    },
    {
      icon: Clock,
      title: 'Application Assistance',
      description: 'Guidance on documentation and lender assessment',
    },
    {
      icon: TrendingUp,
      title: 'Flexible Terms',
      description: 'Repayment tenure based on lender policy and eligibility',
    },
    {
      icon: CheckCircle,
      title: 'Need-based Funding',
      description: 'Funding based on property valuation and repayment capacity',
    },
  ];

  const eligibility = [
    'Applicant age within the selected lender’s criteria',
    'Demonstrable income or business cash flow sufficient for repayment',
    'Credit history acceptable to the lender',
    'Property documents should be clear',
    'Stable employment/business history',
  ];

  const documents = [
    'Property documents (Sale deed, Title deed)',
    'Income proof (Salary slips, ITR)',
    'Recent bank statements (period varies by lender)',
    'Identity and address proof',
    'Property valuation and legal verification as required by lender',
    'Society or builder NOC, where applicable',
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Loan Against Property in Mumbai | Mortgage Loan | CreditMax</title>
        <meta name="description" content="Compare loans against residential, commercial and eligible industrial property in Mumbai with CreditMax. Get assistance with eligibility, documents and lender selection." />
        <link rel="canonical" href="https://creditmax.in/mortgage-loan" />
        <meta property="og:title" content="Loan Against Property in Mumbai | CreditMax" />
        <meta property="og:description" content="Mortgage loan advisory for business owners and individuals in Mumbai." />
        <meta property="og:url" content="https://creditmax.in/mortgage-loan" />
        <meta name="twitter:title" content="Loan Against Property in Mumbai | CreditMax" />
        <meta name="twitter:description" content="Compare property-backed financing options with CreditMax in Mumbai." />
      </Helmet>
      <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-900 to-green-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-green-100 mb-6">
                <Link to="/" className="hover:underline">Home</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Mortgage Loan</span>
              </nav>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Loan Against Property in Mumbai
              </h1>
              <p className="text-xl mb-8 text-green-100">
                Unlock the value of your residential, commercial or eligible industrial property. CreditMax helps business owners and individuals in Mumbai compare mortgage loan options from banks and NBFCs for business expansion, working capital and other permitted needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold">8.5%*</div>
                  <div className="text-sm">Starting Rate</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold">Need-based</div>
                  <div className="text-sm">Loan Amount</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold">Lender-based</div>
                  <div className="text-sm">Property LTV</div>
                </div>
              </div>
              <p className="text-sm text-green-100 mb-6">
                *Indicative annual interest rate. Rates, fees, amount, LTV and tenure depend on lender policy and borrower eligibility. Approval is at the lender’s discretion.
              </p>
              <a href="#mortgage-enquiry" className="inline-flex items-center bg-white text-green-900 px-6 py-3 rounded-lg font-semibold hover:bg-green-50">
                Discuss Your Mortgage Loan <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </div>
            <div className="relative">
              <div className="bg-white rounded-xl shadow-2xl p-8">
                <div className="text-center mb-6">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Mortgage Calculator</h3>
                </div>
                <EMICalculator 
                  defaultPrincipal={2000000}
                  defaultRate={8.5}
                  defaultTenure={15}
                  primaryColor="green"
                  accentColor="green"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose CreditMax for a Loan Against Property?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Compare suitable property-backed financing options with guidance throughout the application process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
                <div className="bg-green-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <feature.icon className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility & Documents Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Eligibility Criteria</h2>
              <p className="text-gray-600 mb-4">Indicative assessment factors; exact criteria vary by lender.</p>
              <div className="space-y-4">
                {eligibility.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Required Documents</h2>
              <p className="text-gray-600 mb-4">Common documents; additional records may be required.</p>
              <div className="space-y-4">
                {documents.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <ArrowRight className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How Much Loan Can You Get Against Your Property?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Loan eligibility depends on the lender’s valuation, permissible loan-to-value ratio (LTV), income, existing obligations and property title.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <div className="text-4xl font-bold text-green-600 mb-4">8.5%*</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Competitive Rates</h3>
              <p className="text-gray-600">Indicative annual starting rate, subject to lender terms</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <div className="text-4xl font-bold text-green-600 mb-4">Lender-based</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Property-based Funding</h3>
              <p className="text-gray-600">Funding based on property valuation and repayment capacity</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <div className="text-4xl font-bold text-green-600 mb-4">Flexible</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Flexible Tenure</h3>
              <p className="text-gray-600">Repayment tenure based on lender policy and eligibility</p>
            </div>
          </div>
        </div>
      </section>

      {/* Property types and funding purposes */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Properties and Funding Requirements We Can Assess</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              ['Residential property', 'Owned flats, houses and other eligible residential properties.'],
              ['Commercial property', 'Shops, offices and other eligible commercial premises.'],
              ['Industrial property', 'Eligible factories, warehouses and industrial premises, subject to title, permitted use and lender policy.'],
            ].map(([title, description]) => (
              <div key={title} className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
                <p className="text-gray-700">{description}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-gray-700">A loan against property may help fund business expansion, machinery, working capital, or the execution of a confirmed project or work order, subject to permitted end use. The order alone does not establish loan eligibility.</p>
          <p className="mt-4 text-gray-700">For example, if a lender values a property at ₹2 crore and permits a 60% LTV, the illustrative property-based ceiling is ₹1.2 crore. The actual sanction may be lower depending on income, existing loans and underwriting. Existing mortgage balances may reduce the additional funding available.</p>
          <p className="mt-4 text-gray-700">A mortgage creates a charge on your property. Failure to repay may result in enforcement against the property in accordance with applicable law.</p>
          <p className="mt-6 text-gray-700">Do not want to pledge property? Explore our <Link to="/business-loan" className="text-green-700 underline font-semibold">unsecured business loan options</Link> or read our <Link to="/blog/loan-against-property-complete-guide" className="text-green-700 underline font-semibold">loan against property guide</Link>.</p>
        </div>
      </section>

      {/* Frequently asked questions */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Loan Against Property FAQs</h2>
          {[
            ['Can I get a loan against my existing home or office?', 'Yes, eligible properties may be accepted by lenders subject to ownership, title, valuation and repayment assessment.'],
            ['Can I get a mortgage loan of ₹1 crore or more?', 'Larger loan requirements can be assessed. The actual amount depends on property value, lender LTV, income and existing liabilities.'],
            ['Can I get funding to execute a large project?', 'Property-backed finance may be an option if your project and end use are acceptable to the lender and you meet its repayment and collateral requirements.'],
            ['Can I transfer my existing mortgage loan?', 'A balance transfer or top-up may be available subject to lender eligibility, outstanding balance, property valuation and applicable charges. Compare the total cost before proceeding.'],
            ['How long does approval take?', 'Timelines vary with document readiness, credit appraisal, legal checks and property valuation. Approval and disbursement are not guaranteed.'],
            ['Does CreditMax directly provide loans?', 'CreditMax is a loan consultancy that assists with lender selection and applications. Banks and NBFCs determine eligibility, sanction and disbursement.'],
          ].map(([question, answer]) => (
            <details key={question} className="bg-white rounded-lg border border-gray-200 p-5 mb-4">
              <summary className="font-semibold text-gray-900 cursor-pointer">{question}</summary>
              <p className="mt-3 text-gray-700 leading-relaxed">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="mortgage-enquiry" className="py-20 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Discuss Your Loan Against Property Requirement
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Share your property type, approximate value, funding requirement and income or business profile. We can help identify suitable lender options and guide you through the application.
              </p>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Clock className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Application Support</h4>
                    <p className="text-gray-600">Assistance with lender requirements and documentation</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Shield className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Property-backed Financing</h4>
                    <p className="text-gray-600">Compare property-backed loan options and applicable charges</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">High Loan Amount</h4>
                    <p className="text-gray-600">Loan amount depends on valuation, repayment capacity and lender policy</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl shadow-lg p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MortgageLoan;
