const CACHE = 'dm-my5wi3tm'
const FILES = ["./","./assets/fraunces-extra-wght-normal-DKqyemGo.woff2","./assets/fraunces-latin-ext-wght-normal-Dsj5qaSl.woff2","./assets/fraunces-latin-wght-normal-C_9eyBM5.woff2","./assets/fraunces-vietnamese-wght-normal-DnVBDsxX.woff2","./assets/index-BiPC9KDa.js","./assets/index-CyMT29Ze.css","./assets/inter-cyrillic-ext-wght-normal-BG0jYTdU.woff2","./assets/inter-cyrillic-wght-normal-D0yUc97B.woff2","./assets/inter-extra-wght-normal-CwWlnjR_.woff2","./assets/inter-greek-ext-wght-normal-C3crNfvN.woff2","./assets/inter-greek-wght-normal-BtSaepdR.woff2","./assets/inter-latin-ext-wght-normal-DZcvxkTI.woff2","./assets/inter-latin-wght-normal-CPo4TwZS.woff2","./assets/inter-vietnamese-wght-normal-DKY3fCyw.woff2","./drive/signs/z101.svg","./drive/signs/z102.svg","./drive/signs/z103.svg","./drive/signs/z105.svg","./drive/signs/z108.svg","./drive/signs/z112.svg","./drive/signs/z114.svg","./drive/signs/z120.svg","./drive/signs/z123.svg","./drive/signs/z124.svg","./drive/signs/z125.svg","./drive/signs/z131.svg","./drive/signs/z133.svg","./drive/signs/z136.svg","./drive/signs/z138.svg","./drive/signs/z142.svg","./drive/signs/z151.svg","./drive/signs/z156.svg","./drive/signs/z201.svg","./drive/signs/z205.svg","./drive/signs/z206.svg","./drive/signs/z208.svg","./drive/signs/z209.svg","./drive/signs/z214.svg","./drive/signs/z215.svg","./drive/signs/z220.svg","./drive/signs/z222.svg","./drive/signs/z237.svg","./drive/signs/z239.svg","./drive/signs/z240.svg","./drive/signs/z241.svg","./drive/signs/z242_1.svg","./drive/signs/z244_1.svg","./drive/signs/z250.svg","./drive/signs/z251.svg","./drive/signs/z254.svg","./drive/signs/z260.svg","./drive/signs/z262.svg","./drive/signs/z264.svg","./drive/signs/z265.svg","./drive/signs/z267.svg","./drive/signs/z268.svg","./drive/signs/z270_1.svg","./drive/signs/z274_1.svg","./drive/signs/z274_100.svg","./drive/signs/z274_30.svg","./drive/signs/z274_50.svg","./drive/signs/z274_70.svg","./drive/signs/z275.svg","./drive/signs/z276.svg","./drive/signs/z277.svg","./drive/signs/z278.svg","./drive/signs/z280.svg","./drive/signs/z282.svg","./drive/signs/z283.svg","./drive/signs/z286.svg","./drive/signs/z290_1.svg","./drive/signs/z293.svg","./drive/signs/z294.svg","./drive/signs/z295.svg","./drive/signs/z297.svg","./drive/signs/z299.svg","./drive/signs/z301.svg","./drive/signs/z306.svg","./drive/signs/z307.svg","./drive/signs/z308.svg","./drive/signs/z310.svg","./drive/signs/z311.svg","./drive/signs/z314.svg","./drive/signs/z325_1.svg","./drive/signs/z330_1.svg","./drive/signs/z331_1.svg","./drive/signs/z340.svg","./drive/signs/z350.svg","./drive/signs/z357.svg","./drive/signs/z720.svg","./favicon.svg","./icon-180.png","./icon-192.png","./icon-512.png","./index.html","./lid/q130.png","./lid/q176.png","./lid/q181.png","./lid/q187.png","./lid/q209.png","./lid/q21.png","./lid/q216.png","./lid/q226.png","./lid/q235.png","./lid/q301.png","./lid/q308.png","./lid/q55.png","./lid/q70.png","./manifest.webmanifest","./silence.wav"]
// cache: 'reload' bypasses the browser's HTTP cache so a new version never re-caches stale files
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())) })
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k !== 'dm-audio-v3').map((k) => caches.delete(k)))).then(() => self.clients.claim())) })
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  // Recorded audio: cache-first in its own long-lived cache; answer Range requests with 206 (Safari needs this for media)
  const url = new URL(e.request.url)
  if (url.pathname.includes('/audio/')) {
    e.respondWith((async () => {
      const cache = await caches.open('dm-audio-v3')
      let res = await cache.match(url.pathname)
      if (!res) {
        try { res = await fetch(url.href, { cache: 'reload' }); if (res.ok) await cache.put(url.pathname, res.clone()) } catch { return new Response('', { status: 504 }) }
      }
      const range = e.request.headers.get('range')
      if (!range || !res.ok) return res
      const buf = await res.arrayBuffer(), m = /bytes=(\d*)-(\d*)/.exec(range) || []
      const start = Number(m[1] || 0), end = m[2] ? Math.min(Number(m[2]), buf.byteLength - 1) : buf.byteLength - 1
      return new Response(buf.slice(start, end + 1), { status: 206, headers: { 'Content-Type': 'audio/mp4', 'Content-Range': 'bytes ' + start + '-' + end + '/' + buf.byteLength, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } })
    })())
    return
  }
  // App page: network first when online (always the newest version), cached copy when offline
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request, { cache: 'no-store' }).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put('./', copy)); return res }).catch(() => caches.match('./')))
    return
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).catch(() => caches.match('./'))))
})
