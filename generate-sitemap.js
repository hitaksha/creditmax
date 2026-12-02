const { SitemapStream, streamToPromise } = require('sitemap');
const { writeFileSync } = require('fs');

const sitemap = new SitemapStream({
  hostname: 'https://creditmax.in'
});

const pages = [
  '/',
  '/business-loan',
  '/mortgage-loan',
  '/home-loan',
  '/personal-loan',
  '/emi-calculator',
  '/debt-payoff',
  '/blog',
  '/contact',
  '/partner-program',

    // Blog articles
  '/blog/improve-credit-score-loan-approval',
  '/blog/home-loan-vs-personal-loan',
  '/blog/fixed-vs-floating-interest-rates',
  '/blog/business-loan-documentation-checklist',
  '/blog/emi-calculator-loan-repayment-planning',
  '/blog/loan-against-property-complete-guide',
  '/blog/1-crore-business-loan-without-collateral'
];

pages.forEach(url => sitemap.write({ url }));

sitemap.end();

streamToPromise(sitemap)
  .then(data => {
    writeFileSync('./public/sitemap.xml', data);
    console.log('Sitemap generated successfully');
  })
  .catch(error => {
    console.error('Sitemap generation failed:', error);
    process.exitCode = 1;
  });
