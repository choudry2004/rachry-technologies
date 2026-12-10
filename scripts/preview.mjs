import { existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';
const root = resolve('dist');
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.webm': 'video/webm',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
};
export function createPreviewServer() {
  return createServer((req, res) => {
    let path;
    try {
      path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    } catch {
      res.writeHead(400).end();
      return;
    }
    if (path !== '/' && path.endsWith('/')) {
      res
        .writeHead(308, {
          Location: path.replace(/\/+$/, '') + new URL(req.url, 'http://localhost').search,
        })
        .end();
      return;
    }
    if (path.endsWith('.html') && path !== '/404.html') {
      res.writeHead(308, { Location: path === '/index.html' ? '/' : path.slice(0, -5) }).end();
      return;
    }
    const candidate = resolve(root, '.' + (path === '/' ? '/index.html' : path));
    if (!candidate.startsWith(root + sep)) {
      res.writeHead(403).end();
      return;
    }
    let file =
      existsSync(candidate) && statSync(candidate).isFile() ? candidate : candidate + '.html';
    const found = existsSync(file) && statSync(file).isFile();
    if (!found) file = resolve(root, '404.html');
    const isErrorPage = !found || file === resolve(root, '404.html');
    let body;
    try {
      if (req.method !== 'HEAD') body = readFileSync(file);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
      res.writeHead(503, { 'Retry-After': '1' }).end('The local build is being refreshed.');
      return;
    }
    const mime = types[extname(file)] || 'application/octet-stream';
    const compress =
      (mime.startsWith('text/') ||
        mime.startsWith('application/javascript') ||
        mime.startsWith('image/svg')) &&
      /\bgzip\b/.test(req.headers['accept-encoding'] || '');
    const headers = {
      'Content-Type': mime,
      'X-Content-Type-Options': 'nosniff',
      Vary: 'Accept-Encoding',
      'Cache-Control': path.startsWith('/assets/')
        ? 'public, max-age=31536000, immutable'
        : 'no-cache',
    };
    if (compress) {
      headers['Content-Encoding'] = 'gzip';
      if (body) body = gzipSync(body);
    }
    res.writeHead(isErrorPage ? 404 : 200, headers);
    res.end(body);
  });
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  createPreviewServer().listen(4173, '127.0.0.1', () =>
    console.log('Local static preview: http://127.0.0.1:4173'),
  );
}
