#!/usr/bin/env node
// Serves the browser build (packages/desktop-client/build) on $PORT, for the
// pairrun replay. The same file on every replayed commit, so a change to the
// app's own dev servers never shows up as a difference.
//
// - COOP/COEP/CORP headers: the app needs SharedArrayBuffer (SQLite in a worker).
// - SPA fallback: paths without a file extension get index.html.
// - /sw.js is replaced by an empty service worker. The real one precaches
//   the whole bundle on every first visit (each pairrun run is a first
//   visit), which would add megabytes of background traffic to every step
//   and hide the app's own requests from pairrun.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(here, '..', 'packages', 'desktop-client', 'build');
const INDEX = path.join(ROOT, 'index.html');
const PORT = Number(process.env.PORT) || 3001;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.wasm': 'application/wasm',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain; charset=utf-8',
  '.sql': 'text/plain; charset=utf-8',
  '.sqlite': 'application/octet-stream',
};

const EMPTY_SW =
  "self.addEventListener('install', () => self.skipWaiting());\n" +
  "self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));\n";

function resolveFile(urlPath) {
  let clean;
  try {
    clean = decodeURIComponent(urlPath);
  } catch {
    return null;
  }
  if (clean.includes('\0')) return null;
  const candidate = path.resolve(ROOT, clean.replace(/^\/+/, ''));
  const rel = path.relative(ROOT, candidate);
  if (rel.startsWith('..') || path.isAbsolute(rel)) return null;
  try {
    return fs.statSync(candidate).isFile() ? candidate : null;
  } catch {
    return null;
  }
}

const server = http.createServer((req, res) => {
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Cross-Origin-Embedder-Policy', 'require-corp');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');

  const urlPath = (req.url || '/').split('?')[0].split('#')[0];
  if (urlPath === '/sw.js') {
    res.setHeader('Content-Type', MIME['.js']);
    res.setHeader('Cache-Control', 'no-store');
    res.end(EMPTY_SW);
    return;
  }
  let file = resolveFile(urlPath);
  if (!file) {
    if (path.extname(urlPath) !== '') {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    file = INDEX;
  }
  res.setHeader('Content-Type', MIME[path.extname(file).toLowerCase()] || 'application/octet-stream');
  fs.createReadStream(file)
    .on('error', err => {
      res.writeHead(500);
      res.end(String(err));
    })
    .pipe(res);
});

server.listen(PORT, () => {
  console.log(`serve: ${ROOT} on http://localhost:${PORT}`);
});
