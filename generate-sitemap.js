const { SitemapStream, streamToPromise } = require('sitemap');
const { createWriteStream } = require('fs');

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
  '/partner-program'
];

pages.forEach(url => sitemap.write({ url }));

sitemap.end();

streamToPromise(sitemap).then(data => {
  createWriteStream('./public/sitemap.xml').end(data);
});
