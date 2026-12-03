import StructuredData from '../components/StructuredData';
import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';

const SITE = 'https://creditmax.in';
const URL = `${SITE}/about-us`;
const description = 'CreditMax is a Mumbai-based SME loan consultancy established in 2015. Explore business loan eligibility, lender selection and financing guidance backed by 15+ years of industry experience.';
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'AboutPage', '@id': `${URL}#webpage`, url: URL, name: 'About CreditMax Loan Solution', description, inLanguage: 'en-IN', isPartOf: { '@id': `${SITE}/#website` }, mainEntity: { '@id': `${SITE}/#organization` }, breadcrumb: { '@id': `${URL}#breadcrumb` } },
    { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'CreditMax Loan Solution', url: `${SITE}/`, foundingDate: '2015', founder: { '@id': `${URL}#founder` } },
    { '@type': 'Person', '@id': `${URL}#founder`, name: 'Hitaksha Puthran', jobTitle: 'Founder & Loan Consultant', url: `${URL}#founder`, worksFor: { '@id': `${SITE}/#organization` }, hasCredential: { '@type': 'EducationalOccupationalCredential', name: 'MBA in Marketing' } },
    { '@type': 'BreadcrumbList', '@id': `${URL}#breadcrumb`, itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'About Us', item: URL }
    ] }
  ]
};
const services = [
  { title: 'Unsecured Business Loans', to: '/business-loan', description: 'Financing assistance for established businesses requiring funds for working capital, inventory, expansion and project execution.' },
  { title: 'Loans Against Property', to: '/mortgage-loan', description: 'Assistance with property-backed financing against eligible residential, commercial and industrial properties.' },
  { title: 'Home Loans', to: '/home-loan', description: 'Guidance on home purchase financing, eligibility, documentation and balance transfers.' },
  { title: 'Personal Loans', to: '/personal-loan', description: 'Assistance with unsecured personal financing, balance transfers and eligible debt consolidation requirements.' }
];
const steps = ['Understand your financing requirements', 'Assess your financial profile and repayment capacity', 'Identify suitable banks and NBFCs', 'Coordinate documentation and lender evaluation', 'Assist with sanction terms and disbursement formalities'];

const AboutUs: React.FC = () => (
  <div className="bg-gray-50 min-h-screen">
    <Helmet>
      <title>About CreditMax | SME &amp; Business Loan Consultants in Mumbai</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={URL} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content="About CreditMax Loan Solution" />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={URL} />
      <meta name="twitter:title" content="About CreditMax Loan Solution" />
      <meta name="twitter:description" content={description} />
    </Helmet>
    <StructuredData data={schema} />
    <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex gap-2 text-sm text-blue-100 mb-8"><Link to="/" className="hover:underline">Home</Link><span aria-hidden="true">/</span><span aria-current="page">About Us</span></nav>
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-blue-100 font-semibold tracking-widest uppercase mb-4">About CreditMax</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Behind Every Business Loan Is a Business Ambition</h1>
          <p className="text-lg md:text-xl text-blue-100">A new factory. A larger purchase order. More inventory. An opportunity that cannot wait. We help SMEs in Mumbai explore financing that fits their business.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto mt-10">
          {[['2015','Established'],['15+ years','Founder’s industry experience'],['30+','Bank and NBFC network']].map(([value,label]) => <div key={label} className="bg-white/10 rounded-xl p-6 text-center border border-white/20"><div className="text-3xl font-bold mb-2">{value}</div><div className="text-blue-100">{label}</div></div>)}
        </div>
      </div>
    </section>
    <section className="py-16 bg-white"><div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">We Understand Your Business Before We Discuss Your Loan</h2>
      <div className="space-y-4 text-gray-700 leading-relaxed">
        <p>For an SME owner, finance is not just about borrowing money. It is about keeping the business moving forward. Established in 2015, CreditMax Loan Solution is a Mumbai-based SME and business loan consultancy helping entrepreneurs navigate the lending process.</p>
        <p>A manufacturer may need funds for machinery. A distributor may need additional inventory. A service business may need capital to execute a confirmed project. Each requires a different assessment of cash flow, existing obligations and repayment capacity.</p>
        <p>Different lenders assess turnover, profitability, banking conduct and credit history differently. A rejection may reflect a lender’s criteria rather than the full potential of a business. We help identify possible eligibility concerns and suitable alternatives before proceeding.</p>
      </div>
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 md:p-8 mt-8">
        <h3 className="text-2xl font-bold text-blue-900 mb-3">Assess First. Borrow Better.</h3>
        <p className="text-gray-700 leading-relaxed">The largest available loan is not always the most suitable one. Our focus is on understanding your funding purpose, assessing repayment capacity and comparing lender terms and total borrowing costs before you decide.</p>
        <Link to="/contact" className="inline-block mt-4 font-semibold text-blue-700 hover:underline">Discuss your business loan readiness &rarr;</Link>
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Built Around the Needs of SMEs</h3>
      <p className="text-gray-700 leading-relaxed">We assist businesses in manufacturing, engineering, trading, distribution and services. Our network of 30+ banks and NBFCs helps us explore options for unsecured business loans, property-backed finance and balance transfers, subject to lender criteria. We also assist individuals with home and personal loans.</p>
    </div></section>
    <section id="founder" className="py-16 scroll-mt-32 bg-gray-50"><div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Meet Our Founder</h2>
      <div className="bg-white border border-gray-200 rounded-xl p-6 md:p-10 shadow-sm">
        <div className="border-l-4 border-blue-600 pl-5 mb-6">
          <h3 className="text-2xl md:text-3xl font-bold text-blue-900">Hitaksha Puthran</h3>
          <p className="font-semibold text-gray-700 mt-2">Founder &amp; Loan Consultant</p>
          <p className="text-gray-600 mt-1">MBA in Marketing | 15+ Years of Industry Experience</p>
        </div>
        <div className="space-y-4 leading-relaxed text-gray-700">
          <p>Hitaksha Puthran founded CreditMax Loan Solution in 2015 to simplify the borrowing journey for businesses and individuals. His MBA in Marketing and 15+ years of industry experience support a practical approach to understanding business requirements and lender selection.</p>
          <p>Every business has a story behind its financial statements. Understanding that story — alongside turnover, profitability, banking transactions and existing commitments — is an important part of identifying appropriate financing options.</p>
          <p>His work focuses on borrower assessment, financial analysis, loan documentation, lender coordination and negotiation of loan terms, particularly for unsecured business loans and loans against eligible residential, commercial and industrial properties.</p>
          <p>His philosophy is simple: understand the business before recommending finance, and help clients make informed borrowing decisions.</p>
        </div>
      </div>
    </div></section>
    <section className="py-16 bg-white"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Areas of Expertise</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">{services.map(service => <div key={service.to} className="bg-gray-50 border border-gray-200 rounded-xl p-6 flex flex-col"><h3 className="text-xl font-bold text-blue-900 mb-3">{service.title}</h3><p className="text-gray-700 mb-5 flex-1">{service.description}</p><Link to={service.to} className="text-blue-700 font-semibold hover:underline">Explore {service.title} &rarr;</Link></div>)}</div>
    </div></section>
    <section className="py-16"><div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">How We Work</h2>
      <ol className="space-y-4">{steps.map((step,i) => <li key={step} className="flex items-center gap-4 bg-white border border-gray-200 rounded-xl p-5"><span aria-hidden="true" className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center shrink-0 font-bold">{i+1}</span><span className="font-medium text-gray-800">{step}</span></li>)}</ol>
      <div className="mt-10"><h2 className="text-2xl font-bold text-gray-900 mb-4">A Relationship Beyond a Single Loan</h2><p className="text-gray-700 leading-relaxed">Businesses evolve and funding requirements change. Our goal is to build lasting professional relationships and help clients evaluate suitable financing options at different stages of growth.</p></div>
      <div className="mt-10 border border-blue-200 bg-blue-50 rounded-xl p-6 md:p-8"><h2 className="text-2xl font-bold text-blue-900 mb-4">Our Commitment to Transparency</h2><p className="text-gray-800 font-semibold mb-3">CreditMax Loan Solution is a loan consultancy, not a direct lender.</p><p className="text-gray-700 mb-3">Loan approval, interest rates, processing fees, eligibility, sanction amounts and disbursement decisions are determined by the respective banks and NBFCs.</p><p className="text-gray-700">Our role is to help clients understand their financing options and navigate the borrowing process with greater clarity.</p></div>
    </div></section>
    <section className="bg-blue-900 text-white py-16"><div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><h2 className="text-3xl font-bold mb-5">Let Us Understand Your Business</h2><p className="text-blue-100 text-lg mb-8">Whether you are planning business expansion, purchasing property or reviewing your existing loan obligations, CreditMax can help you explore suitable financing options.</p><div className="flex flex-wrap justify-center gap-4"><Link to="/contact" className="bg-white text-blue-900 font-semibold rounded-lg px-7 py-3 hover:bg-blue-50">Discuss Your Funding Requirement</Link><Link to="/blog" className="border border-white rounded-lg px-7 py-3 font-semibold hover:bg-blue-800">Read Our Loan Guides</Link></div></div></section>
  </div>
);
export default AboutUs;
