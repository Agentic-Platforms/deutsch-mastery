const CACHE = 'dm-my4ksazt'
const FILES = ["./","./assets/fraunces-extra-wght-normal-DKqyemGo.woff2","./assets/fraunces-latin-ext-wght-normal-Dsj5qaSl.woff2","./assets/fraunces-latin-wght-normal-C_9eyBM5.woff2","./assets/fraunces-vietnamese-wght-normal-DnVBDsxX.woff2","./assets/index-DCKQbMaq.js","./assets/index-DjxArtQu.css","./assets/inter-cyrillic-ext-wght-normal-BG0jYTdU.woff2","./assets/inter-cyrillic-wght-normal-D0yUc97B.woff2","./assets/inter-extra-wght-normal-CwWlnjR_.woff2","./assets/inter-greek-ext-wght-normal-C3crNfvN.woff2","./assets/inter-greek-wght-normal-BtSaepdR.woff2","./assets/inter-latin-ext-wght-normal-DZcvxkTI.woff2","./assets/inter-latin-wght-normal-CPo4TwZS.woff2","./assets/inter-vietnamese-wght-normal-DKY3fCyw.woff2","./favicon.svg","./icon-180.png","./icon-192.png","./icon-512.png","./index.html","./lid/q130.png","./lid/q176.png","./lid/q181.png","./lid/q187.png","./lid/q209.png","./lid/q21.png","./lid/q216.png","./lid/q226.png","./lid/q235.png","./lid/q301.png","./lid/q308.png","./lid/q55.png","./lid/q70.png","./manifest.webmanifest"]
// cache: 'reload' bypasses the browser's HTTP cache so a new version never re-caches stale files
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())) })
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())) })
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  // App page: network first when online (always the newest version), cached copy when offline
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request, { cache: 'no-store' }).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put('./', copy)); return res }).catch(() => caches.match('./')))
    return
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).catch(() => caches.match('./'))))
})
