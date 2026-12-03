import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';

const root = resolve('dist');
const redirects = (await readFile(resolve(root, '_redirects'), 'utf8'))
  .trim().split('\n').map(rule => rule.trim().split(/\s+/));
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
};

function sendFile(response, file, status = 200) {
  response.writeHead(status, { 'Content-Type': contentTypes[extname(file)] || 'application/octet-stream' });
  createReadStream(file).pipe(response);
}

createServer(async (request, response) => {
  try {
    const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const rule = redirects.find(([from, , status]) => from === path && status?.endsWith('!'));
    if (rule?.[2] === '301!') {
      response.writeHead(301, { Location: rule[1] }).end();
      return;
    }

    const target = rule?.[2] === '200!' ? rule[1] : path;
    let file = resolve(root, '.' + target);
    if (file !== root && !file.startsWith(root + sep)) {
      response.writeHead(400).end();
      return;
    }
    const info = await stat(file).catch(() => null);
    if (info?.isDirectory()) file = resolve(file, 'index.html');
    if ((await stat(file).catch(() => null))?.isFile()) {
      sendFile(response, file);
      return;
    }
    sendFile(response, resolve(root, '404.html'), 404);
  } catch {
    response.writeHead(400).end();
  }
}).listen(Number(process.env.PORT || 4173), 'localhost');
