// School app (/school/) offline support. Pages and scripts are cached on install; pictures are cached the first
// time you view them, or all at once with "Save everything for offline" (~50 MB, so not on install).
const CACHE = '__CACHE__';
const CORE = __CORE__;
const ALL = __ALL__;
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  // only delete old School caches, never 70 Hard's
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('school-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => {
  if (e.data !== 'cache-all') return;
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ALL)).then(() => e.ports[0].postMessage(true), () => e.ports[0].postMessage(false)));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const save = res => { if (res.ok && (url.origin === location.origin || url.hostname === 'fonts.gstatic.com' || url.hostname === 'fonts.googleapis.com')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return res; };
  if (e.request.mode === 'navigate') {
    // network first so a new deploy shows straight away; cached copy when offline or slow
    e.respondWith(Promise.race([fetch(e.request).then(save), new Promise((_, rej) => setTimeout(() => rej(new Error('slow')), 4000))])
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(save)));
});
