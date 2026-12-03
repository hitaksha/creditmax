import StructuredData from '../components/StructuredData';
import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowRight, Clock } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';

const title = 'Business Loan Guides & Financial Insights | CreditMax Mumbai';
const description = 'Explore CreditMax guides on SME business loans, loan eligibility, loans against property, interest rates, credit scores and repayment planning.';
const url = 'https://creditmax.in/blog';
const preferredCategories = ['Business Loans', 'Property Loans', 'Loan Comparison', 'Interest Rates', 'Credit Score', 'Financial Planning'];

const Blog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const availableCategories: string[] = Array.from(new Set(blogPosts.map(post => post.category)));
  const categories = ['All', ...preferredCategories.filter(category => availableCategories.includes(category)), ...availableCategories.filter(category => !preferredCategories.includes(category))];
  const filteredPosts = selectedCategory === 'All' ? blogPosts : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
      </Helmet>
      <StructuredData data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://creditmax.in/' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: url },
        ],
      }} />

      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-9 md:pt-8 md:pb-14">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-7">
            <Link to="/" className="hover:text-blue-700">Home</Link>
            <span aria-hidden="true">/</span><span aria-current="page">Blog</span>
          </nav>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-3">CreditMax Insights</p>
            <h1 className="text-3xl md:text-5xl font-bold text-blue-900 leading-tight mb-4">Business Loans &amp; Financial Insights</h1>
            <p className="text-base md:text-lg text-gray-600 leading-relaxed">Practical guides for SMEs, business owners and individuals. Understand loan eligibility, compare borrowing options and make informed financing decisions.</p>
          </div>
        </div>
      </section>

      <section aria-label="Filter articles" className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex gap-2 overflow-x-auto pb-2 md:flex-wrap md:overflow-visible md:pb-0">
            {categories.map(category => (
              <button key={category} type="button" aria-pressed={selectedCategory === category} onClick={() => setSelectedCategory(category)} className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${selectedCategory === category ? 'bg-blue-700 text-white' : 'bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-700'}`}>
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3 mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900">{selectedCategory === 'All' ? 'All articles' : selectedCategory}</h2>
            <p aria-live="polite" className="text-sm text-gray-500 shrink-0">{filteredPosts.length} articles</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredPosts.map((post, index) => (
              <article key={post.id} className="min-w-0 flex flex-col bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                <Link to={`/blog/${post.slug}`} tabIndex={-1} aria-label={post.title} className="block aspect-square bg-gray-100 overflow-hidden">
                  <img src={post.image} alt={post.title} width={1200} height={1200} loading={index < 3 ? 'eager' : 'lazy'} decoding="async" className="w-full h-full object-contain" />
                </Link>
                <div className="flex flex-col flex-1 p-5 md:p-6">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-gray-500 mb-3">
                    <span className="font-semibold text-blue-700">{post.category}</span>
                    <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" aria-hidden="true" />{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 leading-snug mb-3">
                    <Link to={`/blog/${post.slug}`} className="hover:text-blue-700">{post.title}</Link>
                  </h3>
                  <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-4 flex-1">{post.excerpt}</p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 mb-4">
                    <span>{post.author}</span><span>{post.date}</span>
                  </div>
                  <Link to={`/blog/${post.slug}`} aria-label={`Read article: ${post.title}`} className="inline-flex self-start items-center gap-2 py-2 text-sm font-semibold text-blue-700 hover:text-blue-900">Read article <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /></Link>
                </div>
              </article>
            ))}
          </div>
          {filteredPosts.length === 0 && <p className="text-gray-600 py-8">No articles in this category yet.</p>}
        </div>
      </section>

      <section className="bg-blue-900 text-white py-10 md:py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-blue-200 font-semibold text-sm mb-3">Assess First. Borrow Better.</p>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Need clarity on your financing options?</h2>
          <p className="text-blue-100 leading-relaxed mb-6">Discuss your loan requirement with CreditMax and explore suitable lender options based on your financial profile.</p>
          <Link to="/contact" className="inline-flex justify-center items-center gap-2 bg-white text-blue-900 rounded-lg px-6 py-3 font-semibold hover:bg-blue-50">Discuss Your Loan <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          <p className="text-xs text-blue-200 mt-5">CreditMax is a loan consultancy, not a direct lender. Approval and terms are determined by the lender.</p>
        </div>
      </section>
    </div>
  );
};

export default Blog;
