import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), match => new URL(match[1]));
const paths = new Set(urls.map(url => url.pathname));

test('sitemap contains unique metadata and required routes', async ({ request }) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  expect(paths.size).toBe(urls.length);
  expect(paths.size).toBeGreaterThan(20);
  expect(paths.has('/partner-signup')).toBe(true);
  for (const path of paths) {
    const html = readFileSync(`dist${path === '/' ? '' : path}/index.html`, 'utf8');
    const title = html.match(/<title[^>]*>([^<]+)<\/title>/)?.[1];
    const description = html.match(/<meta[^>]*name="description"[^>]*content="([^"]+)"/)?.[1];
    expect(title, path).toBeTruthy();
    expect(description, path).toBeTruthy();
    expect(titles.has(title!), path).toBe(false);
    expect(descriptions.has(description!), path).toBe(false);
    titles.add(title!);
    descriptions.add(description!);
  }
  expect(readFileSync('dist/robots.txt', 'utf8')).toContain('Sitemap: https://creditmax.in/sitemap.xml');
  for (const [asset, type] of [['/llms.txt', 'text/plain'], ['/favicon.svg', 'image/svg+xml'], ['/sitemap.xml', 'application/xml']]) {
    const response = await request.get(asset);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain(type);
  }
  const redirects = readFileSync('dist/_redirects', 'utf8');
  expect(redirects).toMatch(/\/unsecured-business-loan-mumbai\s+\/business-loan\s+301!/);
  expect(redirects).toMatch(/\/\.well-known\/ard\.json\s+\/404\.html\s+404/);
  expect(redirects).toMatch(/\/\*\s+\/404\.html\s+404/);
});

for (const url of urls) {
  test(`crawlers and browsers can use ${url.pathname}`, async ({ page, request }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const response = await request.get(url.pathname);
    expect(response.ok()).toBe(true);
    const html = await response.text();
    expect(html).toContain(`rel="canonical" href="${url.href}"`);
    expect(html).toMatch(/<h1\b/);
    expect(html).not.toContain('Loading page...');
    const structuredData = Array.from(
      html.matchAll(/<script type="application\/ld\+json">([^]*?)<\/script>/g),
      match => JSON.parse(match[1]),
    ).flatMap(data => data['@graph'] ?? [data]);
    expect(structuredData.map(item => item['@type'])).toEqual(expect.arrayContaining(['Organization', 'WebSite']));
    const expectedType = url.pathname.startsWith('/blog/')
      ? 'BlogPosting'
      : url.pathname === '/about-us'
        ? 'Person'
        : ['/business-loan', '/home-loan', '/mortgage-loan', '/personal-loan'].includes(url.pathname)
          ? 'Service'
          : null;
    if (expectedType) expect(structuredData.some(item => item['@type'] === expectedType)).toBe(true);

    const exceptions: string[] = [];
    page.on('pageerror', error => exceptions.push(error.message));
    const failedAssets: string[] = [];
    page.on('response', response => {
      if (response.status() >= 400 && ['image', 'script', 'stylesheet'].includes(response.request().resourceType())) {
        failedAssets.push(response.url());
      }
    });
    await page.goto(url.pathname);
    await expect(page.locator('#root')).toHaveAttribute('data-interactive', 'true');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', url.href);
    const links = await page.locator('a[href]').evaluateAll(anchors => anchors.map(anchor => anchor.getAttribute('href')!));
    for (const link of links) {
      const target = new URL(link, url);
      if (target.origin !== url.origin) continue;
      expect(paths.has(target.pathname) || target.pathname === '/unsecured-business-loan-mumbai', link).toBe(true);
      if (target.pathname === url.pathname && target.hash) {
        expect(await page.evaluate(id => !!document.getElementById(id), decodeURIComponent(target.hash.slice(1))), link).toBe(true);
      }
    }
    const images = await page.locator('img, source').evaluateAll(nodes => nodes.map(node => node.getAttribute('src') || node.getAttribute('srcset')));
    for (const image of new Set(images.filter(Boolean))) {
      const asset = await request.get(image!);
      expect(asset.headers()['content-type'], image!).toMatch(/^image\//);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(391);
    const viewports = url.pathname.startsWith('/blog/') ? [390] : [390, 1280];
    for (const width of viewports) {
      await page.setViewportSize({ width, height: 844 });
      const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
      expect(result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) })), `Width ${width}`).toEqual([]);
    }
    expect(failedAssets).toEqual([]);
    expect(exceptions).toEqual([]);
  });
}

test('legacy URL redirects and missing resources return 404', async ({ request }) => {
  const legacy = await request.get('/unsecured-business-loan-mumbai', { maxRedirects: 0 });
  expect(legacy.status()).toBe(301);
  expect(legacy.headers().location).toBe('/business-loan');
  for (const path of ['/.well-known/ard.json', '/unknown-page', '/blog/missing-post']) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(404);
    expect(await response.text(), path).toContain('name="robots" content="noindex"');
  }
});
