import { Helmet } from 'react-helmet';
import { Link, useLocation } from 'react-router-dom';
import StructuredData from '../components/StructuredData';

const site = 'https://creditmax.in';
const indexPath = '/case-studies';
const casePath = '/case-studies/business-loan-with-minus-one-cibil';
const headline = 'How CreditMax Arranged a ₹10 Lakh Unsecured Business Loan Despite a Reported CIBIL Score of -1';
const excerpt = 'An anonymised retail business case: how financial assessment and lender selection helped an applicant obtain unsecured funding after initial rejections.';
const faqs = [
  ['Can I get an unsecured business loan with a CIBIL score of -1?', 'It may be possible. Some lenders consider applicants without an established credit history using business vintage, financial performance, banking transactions and repayment capacity. Approval depends on lender policy.'],
  ['What does a CIBIL score of -1 mean?', 'A reported -1 may indicate insufficient or unavailable credit history, depending on the report format. Check the report legend or ask the credit bureau to confirm its meaning.'],
  ['Is a CIBIL score of -1 the same as a low CIBIL score?', 'Not necessarily. A low numerical score and an unavailable score are different situations. The meaning of the reported code should be confirmed with the bureau.'],
  ['Can I get a business loan without previous loan history?', 'Some lenders consider first-time borrowers using business stability, financial statements, banking behaviour and repayment capacity.'],
  ['Can a business with turnover below ₹1 crore obtain an unsecured business loan?', 'It may qualify. Turnover is only one factor alongside profitability, business vintage, existing obligations and banking transactions.'],
  ['Can I get a ₹10 lakh business loan without property collateral?', 'Eligible borrowers may obtain unsecured funding of this size. The amount and terms depend on lender assessment; other guarantees or conditions may apply.'],
  ['Can beer shop and liquor shop owners obtain business loans?', 'Some lenders may consider legally operating liquor retailers subject to applicable licences, financial eligibility and sector restrictions. Not every lender funds this category.'],
  ['Do banks consider cash deposits when assessing business loan eligibility?', 'Regular, explainable cash deposits may form part of banking assessment. They must be consistent with business activity and declared financial records; deposits alone do not establish eligibility.'],
  ['How important is business vintage for unsecured business loans?', 'An operating history helps lenders assess stability. Minimum vintage requirements vary by lender.'],
  ['Can I get a business loan after rejection from multiple banks?', 'It may be possible. Review the reasons for rejection, correct any issues and identify suitable lenders before submitting further applications.'],
  ['Does applying to multiple banks affect my CIBIL score?', 'Multiple credit enquiries in a short period may affect your credit profile. Assess eligibility and shortlist lenders before applying.'],
  ['What documents are required for an unsecured business loan without an established credit history?', 'Depending on the lender: KYC, business registration and licences, bank statements, income tax returns, profit and loss statements, balance sheets, applicable GST returns and existing loan details.'],
  ['Will a CIBIL score of -1 result in a higher business loan interest rate?', 'Not necessarily. Rates depend on the lender’s overall risk assessment, financial performance, business category and eligibility. An unavailable score may limit options.'],
  ['How can CreditMax help businesses facing loan rejection?', 'CreditMax reviews financial profiles, identifies eligibility challenges, assesses repayment capacity, shortlists suitable lenders and coordinates applications.'],
  ['Does CreditMax guarantee loan approval with a CIBIL score of -1?', 'No. CreditMax is a consultancy, not a direct lender. Approval, amount, rate and terms are determined by the bank or NBFC.'],
];

export default function CaseStudies() {
  const isCase = useLocation().pathname.replace(/\/$/, '') === casePath;
  const path = isCase ? casePath : indexPath;
  const title = isCase ? '₹10 Lakh Business Loan with Reported CIBIL -1 | CreditMax' : 'Business Loan Case Studies | CreditMax';
  const description = isCase ? excerpt : 'Explore anonymised CreditMax business loan advisory case studies and practical lessons for business owners.';
  return <div className="bg-gray-50 min-h-screen">
    <Helmet>
      <title>{title}</title><meta name="description" content={description} />
      <link rel="canonical" href={site + path} />
      <meta property="og:type" content={isCase ? 'article' : 'website'} />
      <meta property="og:title" content={title} /><meta property="og:description" content={description} />
      <meta property="og:url" content={site + path} />
    </Helmet>
    <StructuredData data={{ '@context': 'https://schema.org', '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' },
        { '@type': 'ListItem', position: 2, name: 'Case Studies', item: site + indexPath },
        ...(isCase ? [{ '@type': 'ListItem', position: 3, name: headline, item: site + casePath }] : [])
      ] },
      ...(isCase ? [{ '@type': 'Article', headline, description, url: site + casePath, mainEntityOfPage: { '@type': 'WebPage', '@id': site + casePath }, author: { '@type': 'Organization', name: 'CreditMax Team', url: site + '/about-us' }, publisher: { '@id': site + '/#organization' }, inLanguage: 'en-IN' }] : [])
    ] }} />
    <section className="bg-white border-b border-gray-200 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-gray-600 mb-5"><Link to="/" className="underline">Home</Link><span>/</span>{isCase ? <><Link to={indexPath} className="underline">Case Studies</Link><span>/</span><span aria-current="page">Success Story</span></> : <span aria-current="page">Case Studies</span>}</nav>
        <p className="text-sm font-semibold text-blue-800 mb-3">CREDITMAX SUCCESS STORIES</p>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">{isCase ? headline : 'Business Loan Case Studies'}</h1>
        <p className="mt-4 text-gray-700 text-lg">{description}</p>
      </div>
    </section>
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {!isCase ? <article className="bg-white border border-gray-200 rounded-xl p-6"><p className="text-blue-800 font-semibold mb-2">Unsecured business loan · ₹10 lakh approved</p><h2 className="text-2xl font-bold text-gray-900">{headline}</h2><p className="my-4 text-gray-700">{excerpt}</p><Link to={casePath} className="text-blue-700 font-semibold underline">Read the case study and FAQs</Link></article> :
      <article className="bg-white rounded-xl border border-gray-200 p-5 sm:p-8 space-y-7 text-gray-700 leading-relaxed">
        <p className="text-sm">By <Link to="/about-us" className="text-blue-700 underline">CreditMax Team</Link></p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">{[['₹10 lakh','Loan approved'],['-1','Reported credit score'],['5+ years','Business vintage']].map(([v,k]) => <div key={k} className="bg-blue-50 rounded-lg p-4"><p className="text-2xl font-bold text-blue-900">{v}</p><p className="text-sm">{k}</p></div>)}</div>
        <section><h2 className="text-2xl font-bold text-gray-900 mb-3">Customer profile</h2><dl className="divide-y divide-gray-200">{[['Business','Retail proprietorship'],['Annual turnover','Approximately ₹75–80 lakh'],['Annual net profit','Approximately ₹6 lakh'],['Net profit margin','Approximately 8%'],['Funding purpose','Inventory purchase'],['Loan type','Unsecured business loan']].map(([k,v]) => <div key={k} className="grid grid-cols-2 gap-3 py-3"><dt className="font-medium">{k}</dt><dd>{v}</dd></div>)}</dl><p className="text-sm mt-3">Financial figures are rounded historical figures, not current financial statements.</p></section>
        <section><h2 className="text-2xl font-bold text-gray-900 mb-3">The challenge</h2><p>The business owner needed funds to stock inventory before a seasonal rise in demand. CreditMax explored more than 30 banking options and shortlisted five lenders. The reported CIBIL score of -1 led to initial rejections.</p></section>
        <section><h2 className="text-2xl font-bold text-gray-900 mb-3">CreditMax’s approach</h2><p>Rather than treating the score as the only factor, CreditMax assessed the business fundamentals:</p><ul className="list-disc pl-6 my-3 space-y-1">{['Consistent banking transactions and cash deposits','Established business vintage','Positive profitability','Business sales patterns and inventory funding requirements'].map(x=><li key={x}>{x}</li>)}</ul><p>CreditMax presented these factors to a shortlisted lender for further assessment and coordinated multiple discussions.</p></section>
        <section><h2 className="text-2xl font-bold text-gray-900 mb-3">The outcome</h2><p>The lender ultimately approved a ₹10 lakh unsecured business loan. This is an individual outcome reported by CreditMax, not a guarantee of approval for similar borrowers.</p></section>
        <section><h2 className="text-2xl font-bold text-gray-900 mb-3">What business owners can learn</h2><p>An unavailable credit score is not necessarily evidence of defaults. The precise meaning of a reported -1 must be checked against the credit report. Assess the reasons for rejection and shortlist appropriate lenders before formal applications rather than applying indiscriminately.</p><p className="mt-3">For general credit information, consult <a className="text-blue-700 underline" href="https://www.cibil.com/contact-us-faq">TransUnion CIBIL’s FAQs</a>.</p></section>
        <section><h2 className="text-2xl font-bold text-gray-900 mb-3">Frequently asked questions</h2><div className="space-y-3">{faqs.map(([q,a])=><details key={q} className="border border-gray-200 rounded-lg p-4"><summary className="cursor-pointer font-semibold text-gray-900">{q}</summary><p className="mt-3">{a}</p></details>)}</div></section>
        <aside className="bg-blue-50 rounded-xl p-5"><h2 className="text-xl font-bold text-gray-900 mb-3">Related business loan guidance</h2><ul className="space-y-2">{[['/business-loan','Unsecured business loan advisory in Mumbai'],['/blog/business-loan-rejection-reasons','Common business loan rejection reasons'],['/blog/improve-credit-score-loan-approval','Understanding and improving your credit profile'],['/blog/business-loan-eligibility-based-on-turnover','Business loan eligibility based on turnover']].map(([to,label])=><li key={to}><Link to={to} className="text-blue-700 underline">{label}</Link></li>)}</ul></aside>
        <p className="text-sm border-t pt-4">Customer identity and identifying details have been withheld. Loan approval and terms are subject to lender assessment. CreditMax is a loan consultancy, not a direct lender.</p>
      </article>}
      <section className="mt-8 bg-blue-900 text-white rounded-xl p-6 sm:p-8"><h2 className="text-2xl font-bold">Facing a similar business loan challenge?</h2><p className="my-3">Assess First. Borrow Better.</p><Link to="/business-loan" className="inline-block bg-white text-blue-900 rounded-lg px-5 py-3 font-semibold">Explore business loan assessment</Link></section>
    </div>
  </div>;
}
