
const { readFileSync, writeFileSync, mkdirSync } = require('fs');
const { join } = require('path');

const SITE = 'https://creditmax.in';

const staticPages = [
  '/',
  '/about-us',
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
try {
  const source = readFileSync(
    join(__dirname, 'src', 'data', 'blogPosts.ts'),
    'utf8'
  );

  const slugs = Array.from(
    source.matchAll(
      /^\s*["']?slug["']?\s*:\s*(['"])([a-z0-9]+(?:-[a-z0-9]+)*)\1\s*,?[ \t]*\r?$/gm
    ),
    match => match[2]
  );

  const articleCount = Array.from(
    source.matchAll(
      /^\s*["']?id["']?\s*:\s*\d+\s*,[ \t]*\r?$/gm
    )
  ).length;

  if (!slugs.length || slugs.length !== articleCount) {
    throw new Error(
      `Expected ${articleCount} blog slugs but found ${slugs.length}. Check blogPosts.ts formatting.`
    );
  }

  const pages = [
    ...staticPages,
    ...slugs.map(slug => `/blog/${slug}`)
  ];

  if (new Set(pages).size !== pages.length) {
    throw new Error('Duplicate sitemap URL detected.');
  }

  const escapeXml = value => value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages.map(page =>
      `  <url><loc>${escapeXml(SITE + page)}</loc></url>`
    ).join('\n') +
    '\n</urlset>\n';

  const publicDir = join(__dirname, 'public');

  mkdirSync(publicDir, { recursive: true });

  writeFileSync(
    join(publicDir, 'sitemap.xml'),
    xml,
    'utf8'
  );

  console.log(
    `Sitemap generated successfully: ${pages.length} URLs (${slugs.length} blog articles)`
  );

} catch (error) {
  console.error('Sitemap generation failed:', error);
  process.exitCode = 1;
}
