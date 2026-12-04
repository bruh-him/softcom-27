// Writes out/sw.js, precaching every exported file under a version taken from their contents.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const root = 'out';
const walk = (dir) => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? walk(path) : [path];
});
const hash = createHash('sha256');
const urls = walk(root)
  .filter((path) => !/(^|[\\/])(sw\.js|download[\\/])/.test(relative(root, path)))
  .sort()
  .map((path) => {
    const url = '/' + relative(root, path).split(sep).join('/');
    hash.update(url).update(readFileSync(path));
    return url.replace(/index\.html$/, '');
  });
const version = hash.digest('hex').slice(0, 12);

writeFileSync(join(root, 'sw.js'), `const CACHE = 'my-helper-${version}';
const URLS = ${JSON.stringify(urls)};
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE)
    .then((cache) => cache.addAll(URLS.map((url) => new Request(url, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((key) => key.startsWith('my-helper-') && key !== CACHE).map((key) => caches.delete(key))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/download/')) return;
  const cached = () => caches.open(CACHE).then((cache) => cache.match(request, { ignoreSearch: true }));
  // Pages: network first so a new deployment shows; cache when offline. Assets: cache first.
  event.respondWith(request.mode === 'navigate'
    ? fetch(request).catch(() => cached().then((hit) => hit || caches.match('/app/')))
    : cached().then((hit) => hit || fetch(request)));
});
`);
console.log(`sw.js: ${urls.length} files, version ${version}`);
