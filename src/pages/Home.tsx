import { Helmet } from 'react-helmet';
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Calculator, Users, Clock, Shield, TrendingUp, Wallet, ClipboardCheck, Landmark, Route } from 'lucide-react';
import ContactForm from '../components/ContactForm';

const Home: React.FC = () => {
  const products = [
    {
      title: 'Business Loan',
      rate: '15%',
      tagline: 'Grow your business with flexible financing',
      description: 'Unsecured business loans to fuel your entrepreneurial dreams',
      href: '/business-loan',
      icon: TrendingUp,
      color: 'bg-blue-600',
    },
    {
      title: 'Mortgage Loan',
      rate: '8.5%',
      tagline: 'Secure your property investment',
      description: 'Competitive mortgage rates for your dream property',
      href: '/mortgage-loan',
      icon: Shield,
      color: 'bg-green-600',
    },
    {
      title: 'Home Loan',
      rate: '7.5%',
      tagline: 'Turn your dream home into reality',
      description: 'Home loan guidance with lender assessment and application support',
      href: '/home-loan',
      icon: Users,
      color: 'bg-purple-600',
    },
    {
      title: 'Personal Loan',
      rate: '10.5%',
      tagline: 'Meet your personal financial needs',
      description: 'Personal loans based on your eligibility',
      href: '/personal-loan',
      icon: Clock,
      color: 'bg-orange-600',
    },
  ];

  const features = [
    {
      icon: CheckCircle,
      title: 'Loan Processing Assistance',
      description: 'Assistance with efficient loan processing',
    },
    {
      icon: Shield,
      title: 'Secure Process',
      description: 'Confidential handling of financial documents',
    },
    {
      icon: Calculator,
      title: 'Transparent Rates',
      description: 'Guidance on rates and lender charges',
    },
    {
      icon: Users,
      title: 'Expert Support',
      description: 'Personalised loan advisory support',
    },
  ];

  return (
    <div>
  <Helmet>
    <title>
      CreditMax | Business & Mortgage Loan Consultant in Mumbai
    </title>
    <meta
      name="description"
      content="CreditMax helps SMEs in Mumbai assess business loan readiness, compare unsecured business loans and loans against property, and explore home and personal loan options."
    />
    <link rel="canonical" href="https://creditmax.in/" />
    <meta property="og:url" content="https://creditmax.in/" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="CreditMax | Loan Consultant in Mumbai" />
    <meta property="og:description" content="Business, mortgage, home and personal loan consultancy for SMEs and individuals in India." />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="CreditMax | Loan Consultant in Mumbai" />
    <meta name="twitter:description" content="Helping Indian businesses and individuals find suitable loan solutions." />
  </Helmet>

  {/* Hero Section */}
  <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center">
        <div>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4 md:mb-6">
            Business & Mortgage
            <span className="text-blue-300"> Loan Consultants</span>
            <br />
            in Mumbai
          </h1>

          <p className="text-blue-200 text-lg font-bold mb-3">Assess First. Borrow Better.</p>
          <p className="text-base md:text-xl mb-5 md:mb-8 text-blue-100">
            <span className="lg:hidden">Helping SMEs assess borrowing capacity and find suitable business and mortgage loans. We also assist with home and personal loans.</span>
            <span className="hidden lg:inline">We help SMEs assess borrowing capacity and find suitable business loans and loans against property. We also assist with home and personal loans.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            <Link
              to="/contact"
              className="bg-white text-blue-900 px-4 sm:px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center"
            >
              Discuss Your Loan
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>

            <Link
              to="/emi-calculator"
              className="border border-white text-white px-4 sm:px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors flex items-center justify-center"
            >
              Calculate EMI
              <Calculator className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>

        <div className="hidden lg:block relative">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 md:p-8 border border-white/20">
            <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-5">Before You Apply, Understand Your Options.</h2>
            <ul className="space-y-3 md:space-y-4 mb-5 md:mb-6">
              {['Understand your borrowing capacity', 'Identify suitable lenders for your profile', 'Compare interest, fees and repayment costs', 'Get personalised loan application guidance'].map(item => (
                <li key={item} className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-blue-300 shrink-0 mt-0.5" /><span>{item}</span></li>
              ))}
            </ul>
            <a href="#loan-readiness" className="inline-flex bg-white text-blue-900 rounded-lg px-5 py-3 font-semibold hover:bg-blue-50 items-center gap-2">Explore Loan Readiness <ArrowRight className="w-4 h-4" /></a>
            <p className="text-sm text-blue-100 mt-5">Established in 2015 · 15+ years of founder experience · 30+ banks and NBFCs</p>
            <Link to="/about-us" className="inline-block text-blue-100 underline text-sm mt-3">Meet our founder and learn about our approach</Link>
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* Mobile loan guidance: white section outside the blue hero */}
  <section className="lg:hidden bg-white py-8 text-gray-900">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <dl className="grid grid-cols-3 gap-2 text-center border-b border-gray-200 pb-6 mb-6">
        {[
          ['15+', 'Years of founder experience'],
          ['30+', 'Banks & NBFCs'],
          ['2015', 'Established'],
        ].map(([value, label]) => (
          <div key={label} className="min-w-0">
            <dd className="text-2xl font-bold text-blue-900">{value}</dd>
            <dt className="text-xs text-gray-600 mt-1 leading-snug">{label}</dt>
          </div>
        ))}
      </dl>
      <h2 className="text-xl font-bold mb-5">Before You Apply, Understand Your Options.</h2>
      <ul className="space-y-3 mb-6">
        {['Understand your borrowing capacity', 'Identify suitable lenders for your profile', 'Compare interest, fees and repayment costs', 'Get personalised loan application guidance'].map(item => (
          <li key={item} className="flex items-start gap-3 text-sm text-gray-700"><CheckCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" /><span>{item}</span></li>
        ))}
      </ul>
      <a href="#loan-readiness" className="flex justify-center items-center gap-2 bg-blue-50 text-blue-900 rounded-lg px-4 py-3 font-semibold hover:bg-blue-100">Explore Loan Readiness <ArrowRight className="w-4 h-4 shrink-0" /></a>
      <Link to="/about-us" className="inline-block text-blue-700 underline text-sm mt-4">Meet our founder and learn about our approach</Link>
    </div>
  </section>

      <section id="loan-readiness" className="py-10 md:py-16 bg-white scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">Business Loan Readiness Assessment</h2>
            <p className="text-base md:text-lg text-gray-600">Planning expansion, funding a purchase order or managing existing business loans? Start with a discussion about your financial profile before applying.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
            {([
              [TrendingUp, 'Financial profile', 'Review turnover, profitability and banking conduct.'],
              [Wallet, 'Existing debt', 'Understand existing EMIs and repayment capacity.'],
              [ClipboardCheck, 'Documentation readiness', 'Identify potential gaps in financial records and application documents.'],
              [Landmark, 'Lender suitability', 'Explore lenders whose criteria may suit your business profile.'],
              [Calculator, 'Borrowing costs', 'Compare indicative rates, fees and repayment terms.'],
              [Route, 'Next steps', 'Discuss practical options based on your funding purpose and eligibility.'],
            ] as const).map(([Icon, title, description]) => <div key={title} className="border border-gray-200 rounded-xl p-4 md:p-6 bg-gray-50"><Icon className="w-6 h-6 text-blue-600 mb-2 md:mb-3" /><h3 className="font-bold text-base md:text-lg text-gray-900 mb-1 md:mb-2">{title}</h3><p className="text-sm md:text-base text-gray-600">{description}</p></div>)}
          </div>
          <div className="text-center mt-8"><a href="#loan-enquiry" className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-lg bg-blue-700 text-white px-4 sm:px-6 py-3 font-semibold hover:bg-blue-800">Request a Business Loan Assessment <ArrowRight className="w-5 h-5" /></a><p className="text-sm text-gray-600 mt-4">An initial advisory assessment is not a loan approval or a guaranteed offer. Final eligibility and terms are determined by the lender.</p><Link to="/blog/business-loan-eligibility-based-on-turnover" className="inline-block text-blue-700 underline mt-3">Read our guide to turnover-based business loan eligibility</Link></div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-10 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Loan Products
            </h2>
            <p className="text-base md:text-xl text-gray-600 max-w-2xl mx-auto">
              Choose from our wide range of loan products designed to meet your specific needs
            </p>
          </div>

         <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8">
  {products.map((product, index) => (
    <div
      key={index}
      className="bg-white rounded-xl shadow-lg p-4 md:p-8 hover:shadow-xl transition-shadow duration-300 border border-gray-100"
    >
      <div className={`${product.color} w-12 h-12 md:w-16 md:h-16 rounded-lg flex items-center justify-center mb-3 md:mb-6`}>
        <product.icon className="h-6 w-6 md:h-8 md:w-8 text-white" />
      </div>

      <h3 className="text-base md:text-xl font-bold text-gray-900 mb-2">
        {product.title}
      </h3>

      <p className="text-sm md:text-base text-gray-600 mb-3 md:mb-4">
        {product.tagline}
      </p>

      <div className="text-xl md:text-3xl font-bold text-blue-600 mb-3 md:mb-4">
        Starting from {product.rate}*
      </div>

      <p className="text-xs md:text-sm text-gray-500 mb-4 md:mb-6">
        {product.description}
      </p>

      <Link
        to={product.href}
        className="inline-flex items-center text-sm md:text-base text-blue-600 hover:text-blue-800 font-semibold"
      >
        Explore {product.title}
        <ArrowRight className="ml-2 h-4 w-4 shrink-0" />
      </Link>
    </div>
  ))}
</div>

<p className="text-sm text-gray-500 text-center mt-8">
  *Interest rates are indicative and subject to lender policies,
  borrower eligibility, credit profile and applicable charges.
  Loan approval is at the sole discretion of the lender.
</p>

</div>
</section>

{/* Features Section */}
      <section className="py-10 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose CreditMax?
            </h2>
            <p className="text-base md:text-xl text-gray-600 max-w-2xl mx-auto">
              We focus on your funding purpose, repayment capacity and lender suitability before proceeding with an application.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-100 w-14 h-14 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="h-7 w-7 md:h-10 md:w-10 text-blue-600" />
                </div>
                <h3 className="text-base md:text-xl font-semibold text-gray-900 mb-2 md:mb-4">{feature.title}</h3>
                <p className="text-sm md:text-base text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="loan-enquiry" className="py-10 md:py-20 bg-gray-50 scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-6">
                Discuss Your Financing Requirement
              </h2>
              <p className="text-base md:text-xl text-gray-600 mb-8">
                Share your loan requirements, and we will help you identify suitable financing options based on your financial profile and lender eligibility criteria.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span className="text-gray-700">Assistance with fee comparison</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span className="text-gray-700">Simplified application process</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span className="text-gray-700">Competitive interest rates</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span className="text-gray-700">Flexible repayment options</span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-4 md:p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
