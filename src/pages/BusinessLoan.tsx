import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, CheckCircle, Clock, Shield, ArrowRight } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import EMICalculator from '../components/EMICalculator';
import { Helmet } from 'react-helmet';

const BusinessLoan: React.FC = () => {
  const features = [
    {
      icon: TrendingUp,
      title: 'Grow Your Business',
      description: 'Expand operations, purchase equipment, or invest in new opportunities',
    },
    {
      icon: Clock,
      title: 'Loan Processing Assistance',
      description: 'We coordinate documentation and lender follow-ups through disbursement',
    },
    {
      icon: Shield,
      title: 'No Collateral Required',
      description: 'Explore unsecured funding without pledging property, subject to lender requirements',
    },
    {
      icon: CheckCircle,
      title: 'Flexible Terms',
      description: 'Compare repayment periods based on lender policy and business cash flow',
    },
  ];

  const eligibility = [
    'Established businesses, typically operating for at least 2 years',
    'Annual turnover and profitability assessed according to lender policy',
    'Satisfactory promoter and business credit history',
    'Valid business registration documents',
    'Stable banking transactions and sufficient repayment capacity',
  ];

  const documents = [
    'Business registration certificate',
    'PAN and KYC of the business and relevant promoters or directors',
    'Income tax returns, typically for the last 2–3 years',
    'Bank statements for last 12 months',
    'GST registration and returns, where applicable',
    'Financial statements (P&L, Balance Sheet)',
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Unsecured Business Loan in Mumbai | CreditMax</title>
        <meta
          name="description"
          content="Explore collateral-free business loans in Mumbai with CreditMax. Compare lender options, eligibility, documentation and repayment terms for established SMEs."
        />
        <link rel="canonical" href="https://creditmax.in/business-loan" />
        <meta property="og:url" content="https://creditmax.in/business-loan" />
        <meta property="og:title" content="Unsecured Business Loan in Mumbai | CreditMax" />
      </Helmet>

      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              '@id': 'https://creditmax.in/business-loan#service',
              name: 'Unsecured Business Loan Consultancy in Mumbai',
              serviceType: 'Business loan consultancy and application assistance',
              url: 'https://creditmax.in/business-loan',
              description: 'CreditMax helps established SMEs in Mumbai compare unsecured business loan options from banks and NBFCs, assess eligibility and coordinate applications. Loan approval and terms are determined by the lender.',
              provider: { '@id': 'https://creditmax.in/#organization' },
              areaServed: { '@type': 'City', name: 'Mumbai' },
            },
            {
              '@type': 'BreadcrumbList',
              '@id': 'https://creditmax.in/business-loan#breadcrumb',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://creditmax.in/' },
                { '@type': 'ListItem', position: 2, name: 'Business Loan', item: 'https://creditmax.in/business-loan' },
              ],
            },
          ],
        })}
      </script>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-blue-100 mb-6">
            <Link to="/" className="hover:underline">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Business Loan</span>
          </nav>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Unsecured Business Loan in Mumbai for SMEs
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                CreditMax helps established SMEs in Mumbai compare unsecured business loan options from banks and NBFCs for working capital, inventory, expansion and other eligible business needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold">12.5%*</div>
                  <div className="text-sm">Preferential Rate</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold">Need-based</div>
                  <div className="text-sm">Loan Amount</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold">Flexible</div>
                  <div className="text-sm">Repayment Tenure</div>
                </div>
              </div>
              <p className="text-sm text-blue-100 mb-6">
                *Preferential annual rates from 12.5% may be available from select banks for eligible unsecured term loans above ₹50 lakh from an individual bank. Not available to every borrower. Other rates and charges depend on lender policy, credit assessment and negotiation. The calculator uses an illustrative rate of 15%. Approval is at the lender's discretion.
              </p>
              <a href="#business-loan-enquiry"
                className="inline-flex items-center justify-center bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50">
                Discuss Your Business Loan
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </div>
            <div className="relative">
              <div className="bg-white rounded-xl shadow-2xl p-8">
                <div className="text-center mb-6">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Business Loan Calculator</h3>
                </div>
                <EMICalculator 
                  defaultPrincipal={1000000}
                  defaultRate={15}
                  defaultTenure={3}
                  primaryColor="blue"
                  accentColor="blue"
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
              Why Choose CreditMax for Business Loan Assistance?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Compare suitable financing options based on your business profile and funding requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
                <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <feature.icon className="h-8 w-8 text-blue-600" />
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
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Typical Business Loan Eligibility</h2>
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
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Common Documents Required</h2>
              <div className="space-y-4">
                {documents.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <ArrowRight className="h-6 w-6 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="mt-8 text-sm text-gray-600">
            Eligibility and documentation requirements vary by lender, entity type and loan amount.
          </p>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Simple Application Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our team helps coordinate your application from initial assessment to lender disbursement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discuss Your Requirement', description: 'Share your funding needs, business vintage and turnover' },
              { step: '02', title: 'Profile Assessment', description: 'Review financials, banking and credit history to shortlist suitable lenders' },
              { step: '03', title: 'Lender Evaluation', description: 'Coordinate documentation, lender queries and sanction terms' },
              { step: '04', title: 'Disbursement', description: 'Complete lender formalities after approval and acceptance of terms' },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business funding guidance */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Business Funding for SMEs in Mumbai</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            An unsecured business loan can help an established enterprise finance
            business expenses without mortgaging property. Lenders generally assess
            turnover, profitability, banking conduct, existing debt and credit history.
            Personal guarantees or other contractual conditions may still apply.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Manufacturers', text: 'Funding for raw materials, machinery and production expenses.' },
              { title: 'Traders and Distributors', text: 'Funding for inventory, supplier payments and seasonal demand.' },
              { title: 'Service Businesses', text: 'Funding for operating expenses, equipment and expansion.' },
            ].map(item => (
              <div key={item.title} className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                <h3 className="font-semibold text-xl text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-700">{item.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-gray-700">
  Planning to raise substantial business funding? Read our guide on{' '}
  <Link
    to="/blog/1-crore-business-loan-without-collateral"
    className="text-blue-700 underline"
  >
    how to get a ₹1 crore business loan without collateral
  </Link>
  . You can also explore our{' '}
  <Link
    to="/blog/business-loan-documentation-checklist"
    className="text-blue-700 underline"
  >
    business loan documentation checklist
  </Link>
  {' '}or consider a{' '}
  <Link
    to="/mortgage-loan"
    className="text-blue-700 underline"
  >
    loan against property
  </Link>
  {' '}if you have suitable collateral.
</p>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Business Loan FAQs</h2>
          <div className="space-y-4">
            {[
              { question: 'Can I get a business loan without property collateral?', answer: 'Yes, eligible businesses may qualify for unsecured loans. Lenders may still require personal guarantees and assess repayment capacity.' },
              { question: 'Can I apply for a business loan above ₹50 lakh?', answer: 'You can discuss larger funding requirements with CreditMax. Availability depends on the business profile, lender limits and existing obligations.' },
              { question: 'How much turnover is required?', answer: 'Minimum turnover varies by lender and product. Financial statements, GST returns, banking activity and profitability may also be assessed.' },
              { question: 'Can I apply if my business already has loans?', answer: 'Existing borrowing does not automatically disqualify you. Lenders evaluate outstanding debt, repayment history, cash flow and additional repayment capacity.' },
              { question: 'How long does approval take?', answer: 'Timelines depend on document completeness, lender assessment and verification. CreditMax coordinates the process but cannot guarantee approval or disbursement dates.' },
              { question: 'Does CreditMax directly lend money?', answer: 'CreditMax provides loan consultancy and application assistance. Loan sanction, pricing and disbursement are determined by the respective bank or NBFC.' },
            ].map(item => (
              <details key={item.question} className="bg-white border border-gray-200 rounded-lg p-5">
                <summary className="font-semibold text-gray-900 cursor-pointer">{item.question}</summary>
                <p className="mt-3 text-gray-700 leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="business-loan-enquiry" className="py-20 bg-white scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Ready to Grow Your Business?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Share your business loan requirement with CreditMax. We will help assess your profile and identify suitable lender options.
              </p>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Clock className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Quick Processing</h4>
                    <p className="text-gray-600">Application coordination and lender follow-ups</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Shield className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">No Collateral</h4>
                    <p className="text-gray-600">Unsecured loans with minimal documentation</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Competitive Rates</h4>
                    <p className="text-gray-600">Compare indicative rates and applicable lender charges</p>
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

export default BusinessLoan;
