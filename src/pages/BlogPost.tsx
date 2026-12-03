import StructuredData from '../components/StructuredData';
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Calendar, User, Clock, ArrowRight } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';

const SITE = 'https://creditmax.in';
const services = {
  business: { to: '/business-loan', label: 'Business loans in Mumbai' },
  mortgage: { to: '/mortgage-loan', label: 'Loan against property in Mumbai' },
  home: { to: '/home-loan', label: 'Home loans in Mumbai' },
  personal: { to: '/personal-loan', label: 'Personal loans in Mumbai' },
  emi: { to: '/emi-calculator', label: 'Calculate your loan EMI' },
};
const serviceMap: Record<string, (keyof typeof services)[]> = {
  'improve-credit-score-loan-approval': ['business', 'personal'],
  'home-loan-vs-personal-loan': ['home', 'personal'],
  'fixed-vs-floating-interest-rates': ['home', 'mortgage', 'emi'],
  'business-loan-documentation-checklist': ['business', 'mortgage'],
  'emi-calculator-loan-repayment-planning': ['emi', 'home'],
  'loan-against-property-complete-guide': ['mortgage', 'business'],
};

// Render the existing Markdown-style content safely as React elements.
const inline = (value: string): React.ReactNode[] => value.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(\/?[^\s)]+\))/g).map((part, i) => {
  if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
  const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
  if (link && /^\/(?!\/)[a-zA-Z0-9/_#?&=.%+-]*$/.test(link[2])) return <Link key={i} to={link[2]} className="text-blue-700 underline">{link[1]}</Link>;
  if (link && /^https?:\/\//i.test(link[2])) return <a key={i} href={link[2]} className="text-blue-700 underline">{link[1]}</a>;
  return part;
});

const formatContent = (content: string, title: string) => {
  const lines = content.split(/\r?\n/);
  const output: React.ReactNode[] = [];
  let i = 0;
  let tableNumber = 0;
  const cells = (line: string) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
  const separator = (line: string) => cells(line).every(c => /^:?-{3,}:?$/.test(c));
  while (i < lines.length) {
    const line = lines[i].trim();
    const key = i;
    if (!line) { i++; continue; }
    if (line.includes('|') && i + 1 < lines.length && lines[i + 1].includes('|') && separator(lines[i + 1])) {
      const headers = cells(line);
      const rows: string[][] = [];
      i += 2;
      while (i < lines.length && lines[i].includes('|') && lines[i].trim()) { rows.push(cells(lines[i])); i++; }
      tableNumber++;
      output.push(<div key={key} role="region" aria-label={`Article table ${tableNumber}`} tabIndex={0} className="overflow-x-auto mb-6"><table className="w-full border-collapse text-sm sm:text-base"><thead className="bg-blue-50"><tr>{headers.map((c,j) => <th key={j} scope="col" className="border border-gray-300 px-3 py-2 text-left">{inline(c)}</th>)}</tr></thead><tbody>{rows.map((row,j) => <tr key={j}>{headers.map((_,k) => <td key={k} className="border border-gray-300 px-3 py-2">{inline(row[k] || '')}</td>)}</tr>)}</tbody></table></div>);
      continue;
    }
    if (/^[-*]\s+/.test(line) || /^\d+\.\s+/.test(line)) {
      const ordered = /^\d+\.\s+/.test(line);
      const pattern = ordered ? /^\d+\.\s+/ : /^[-*]\s+/;
      const items: React.ReactNode[] = [];
      while (i < lines.length && pattern.test(lines[i].trim())) {
        items.push(<li key={i} className="mb-2">{inline(lines[i].trim().replace(pattern, ''))}</li>); i++;
      }
      output.push(ordered ? <ol key={key} className="list-decimal pl-6 mb-5 text-gray-700">{items}</ol> : <ul key={key} className="list-disc pl-6 mb-5 text-gray-700">{items}</ul>);
      continue;
    }
    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      const text = heading[2];
      if (!(heading[1].length === 1 && text.trim().toLowerCase() === title.trim().toLowerCase())) {
        output.push(heading[1].length <= 2 ? <h2 key={key} className="text-2xl font-bold text-gray-900 mt-8 mb-4">{inline(text)}</h2> : <h3 key={key} className="text-xl font-semibold text-gray-900 mt-6 mb-3">{inline(text)}</h3>);
      }
    } else if (/^---+$/.test(line)) {
      output.push(<hr key={key} className="my-6" />);
    } else {
      output.push(<p key={key} className="text-gray-700 mb-4 leading-relaxed">{inline(line)}</p>);
    }
    i++;
  }
  return output;
};

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find(p => p.slug === slug);
  if (!post) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <Helmet><title>Post Not Found | CreditMax</title><meta name="robots" content="noindex, follow" /></Helmet>
      <div className="text-center"><h1 className="text-4xl font-bold mb-4">Post Not Found</h1><p className="text-gray-600 mb-8">The blog post you're looking for doesn't exist.</p><Link to="/blog" className="bg-blue-600 text-white px-6 py-3 rounded-lg">Back to Blog</Link></div>
    </div>
  );
  const url = `${SITE}/blog/${post.slug}`;
  const title = `${post.title} | CreditMax`;
  const description = post.excerpt.trim();
  const image = new URL(post.image, SITE).href;
  const parsedDate = Date.parse(post.date);
  const published = Number.isFinite(parsedDate) ? new Date(parsedDate).toISOString().slice(0, 10) : undefined;
  const articleSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        url,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        headline: post.title,
        description,
        image: [image],
        ...(published ? { datePublished: published } : {}),
        ...(post.author === 'CreditMax Team' ? { author: { '@type': 'Organization', name: post.author, url: SITE } } : {}),
        publisher: { '@id': `${SITE}/#organization` },
        isPartOf: { '@id': `${SITE}/#website` },
        articleSection: post.category,
        inLanguage: 'en-IN',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
  const related = blogPosts.filter(p => p.id !== post.id).sort((a,b) => Number(b.category === post.category) - Number(a.category === post.category)).slice(0,3);
  const links = (serviceMap[post.slug] || ['business', 'emi']).map(key => services[key]);
  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={image} />
        {published && <meta property="article:published_time" content={published} />}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />
      </Helmet>
      <StructuredData data={articleSchema} />
      <section className="bg-white text-gray-900 py-6 md:py-12 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
  aria-label="Breadcrumb"
  className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-5"
>
  <Link to="/" className="hover:text-blue-700">Home</Link>
  <span>/</span>
  <Link to="/blog" className="hover:text-blue-700">Blog</Link>
  <span>/</span>
  <span aria-current="page">Article</span>
</nav>
          <div className="mb-6"><span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">{post.category}</span></div>
          <h1 className="text-[26px] md:text-4xl font-bold mb-4 leading-tight text-blue-900">{post.title}</h1>
          <p className="text-base md:text-lg text-gray-600 mb-5 leading-relaxed">{post.excerpt}</p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-500">
            <div className="flex items-center gap-2"><User className="h-5 w-5" /><span>{post.author}</span></div>
            <div className="flex items-center gap-2"><Calendar className="h-5 w-5" /><time dateTime={published}>{post.date}</time></div>
            <div className="flex items-center gap-2"><Clock className="h-5 w-5" /><span>{post.readTime}</span></div>
          </div>
        </div>
      </section>
      <section className="py-8"><div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"><div className="max-w-md mx-auto aspect-square overflow-hidden rounded-xl border border-gray-100"><img src={post.image} alt={post.title} className="w-full h-full object-contain" /></div></div></section>
      <section className="py-8 md:py-12"><div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <article className="bg-white rounded-xl border border-gray-100 p-4 sm:p-8 md:p-10 break-words min-w-0">
          <div className="prose prose-lg max-w-none">{formatContent(post.content, post.title)}</div>
          <p className="mt-8 text-sm text-gray-600 border-t pt-4">This article is for general information. Loan terms, eligibility, rates and charges vary by lender and may change after publication. Verify current terms before applying.</p>
          <aside className="mt-8 bg-blue-50 rounded-xl p-5"><h2 className="text-xl font-bold text-gray-900 mb-3">Explore relevant loan options</h2><ul className="space-y-2">{links.map(link => <li key={link.to}><Link to={link.to} className="text-blue-700 font-medium hover:underline inline-flex items-center gap-2">{link.label}<ArrowRight className="w-4 h-4" /></Link></li>)}</ul></aside>
        </article>
      </div></section>
      {related.length > 0 && <section className="py-16 bg-white"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Related Articles</h2><div className="grid grid-cols-1 md:grid-cols-3 gap-8">{related.map(item => <article key={item.id} className="bg-gray-50 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"><div className="aspect-square overflow-hidden bg-gray-50"><img src={item.image} alt={item.title} loading="lazy" className="w-full h-full object-cover" /></div><div className="p-6"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">{item.category}</span><h3 className="text-xl font-bold text-gray-900 mt-3 mb-3">{item.title}</h3><p className="text-gray-600 mb-4 line-clamp-3">{item.excerpt}</p><div className="flex flex-wrap gap-3 text-sm text-gray-500 mb-4"><span>{item.author}</span><span>{item.readTime}</span></div><Link to={`/blog/${item.slug}`} className="inline-flex items-center text-blue-600 hover:text-blue-800 font-semibold">Read article<ArrowRight className="ml-2 h-4 w-4 shrink-0" /></Link></div></article>)}</div></div></section>}
      <section className="py-16 bg-blue-900 text-white"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"><h2 className="text-3xl md:text-4xl font-bold mb-6">Need Loan Assistance in Mumbai?</h2><p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">CreditMax helps borrowers compare loan options and prepare applications with banks and NBFCs. Approval and terms are determined by the lender.</p><div className="flex flex-col sm:flex-row gap-4 justify-center"><Link to="/contact" className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50">Discuss Your Loan Requirement</Link><Link to="/emi-calculator" className="border border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900">Calculate EMI</Link></div></div></section>
    </div>
  );
};
export default BlogPost;
