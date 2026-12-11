// Çevrimdışı oynama (yalnızca web sürümü). Her istek önce ağdan denenir; ağ yoksa ya da 4 sn'de yanıt
// gelmezse önbellekteki kopya verilir. İlk açılışta oyunun tüm dosyaları arka planda önbelleğe alınır.
// Yayın betiği (web/stamp-sw.mjs) ad, sürüm ve dosya listesini doldurur; her yayın yeni önbellek demektir.
const C = 'ilen-cargo-202612111604', FILES = ["./","config.js","fonts/Barlow-400-latin-ext.woff2","fonts/Barlow-400-latin.woff2","fonts/Barlow-500-latin-ext.woff2","fonts/Barlow-500-latin.woff2","fonts/Barlow-600-latin-ext.woff2","fonts/Barlow-600-latin.woff2","fonts/Barlow-700-latin-ext.woff2","fonts/Barlow-700-latin.woff2","fonts/BarlowCondensed-500-latin-ext.woff2","fonts/BarlowCondensed-500-latin.woff2","fonts/BarlowCondensed-600-latin-ext.woff2","fonts/BarlowCondensed-600-latin.woff2","fonts/BarlowCondensed-700-latin-ext.woff2","fonts/BarlowCondensed-700-latin.woff2","fonts/SairaStencilOne-400-latin-ext.woff2","fonts/SairaStencilOne-400-latin.woff2","fonts/fonts.css","gameanalytics.min.js","manifest.webmanifest","three.min.js"];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(C).then((x) => x.addAll(FILES)).catch(() => {})); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys()
  .then((ks) => Promise.all(ks.filter((k) => k.startsWith('ilen-cargo-') && k !== C).map((k) => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET' || r.headers.has('range')) return;
  if (new URL(r.url).origin !== location.origin) return;
  const nav = r.mode === 'navigate';
  e.respondWith(caches.open(C).then((x) => new Promise((done) => {
    let ok = false; const fin = (v) => { if (!ok && v) { ok = true; done(v); } };
    const hit = () => x.match(r, { ignoreSearch: nav }).then((m) => m || (nav ? x.match(self.registration.scope) : undefined));
    const net = fetch(r).then((res) => { if (res.status === 200 && res.type === 'basic') x.put(nav ? self.registration.scope : r, res.clone()).catch(() => {}); return res; });
    net.then(fin, () => hit().then((m) => { if (m) fin(m); else if (!ok) { ok = true; done(Response.error()); } }));
    setTimeout(() => hit().then(fin), 4000);
    e.waitUntil(net.catch(() => {}));
  })));
});
