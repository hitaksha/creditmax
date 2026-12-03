import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { build } from 'vite';

const server = resolve('dist-ssr');
try {
  await build({
    build: { ssr: 'src/entry-static.tsx', outDir: server, copyPublicDir: false },
  });

  const { paths, render } = await import('../dist-ssr/entry-static.mjs');
  if (new Set(paths).size !== paths.length || paths.some(path => !/^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)*)?$/.test(path))) {
    throw new Error('Invalid or duplicate site route.');
  }
  const template = await readFile('dist/index.html', 'utf8');
  if (!template.includes('<!-- Route metadata -->') || !template.includes('<div id="root"></div>')) {
    throw new Error('The HTML template is missing a prerender placeholder.');
  }
  for (const path of paths) {
    const { body, head } = await render(path);
    if (!head.includes('<link') || !body.includes('<h1')) throw new Error(`Incomplete render for ${path}`);
    const html = template
      .replace('<!-- Route metadata -->', () => head)
      .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
    const file = resolve('dist', '.' + path, 'index.html');
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html);
  }

  const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n'
    + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + paths.map(path => `  <url><loc>https://creditmax.in${path}</loc></url>`).join('\n')
    + '\n</urlset>\n';
  await writeFile('dist/sitemap.xml', sitemap);

  const redirectFile = 'dist/_redirects';
  const baseRules = await readFile(redirectFile, 'utf8');
  const canonicalRewrites = paths.filter(path => path !== '/')
    .map(path => `${path}  ${path}/index.html  200!`).join('\n');
  await writeFile(redirectFile, baseRules.replace(/^\/\*.*$/m, rule => canonicalRewrites + '\n' + rule));
  console.log(`Rendered ${paths.length} pages and generated the sitemap.`);
} finally {
  await rm(server, { recursive: true, force: true });
}
