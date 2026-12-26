// Çevrimdışı oynama (yalnızca web sürümü). Her istek önce ağdan denenir; ağ yoksa ya da 4 sn'de yanıt
// gelmezse önbellekteki kopya verilir. İlk açılışta oyunun tüm dosyaları arka planda önbelleğe alınır.
// Yayın betiği (web/stamp-sw.mjs) ad, sürüm ve dosya listesini doldurur; her yayın yeni önbellek demektir.
const C = 'ilen-riftlords-202612261023', FILES = ["./","assets/fflate.module-D9aMRCjS.js","assets/index-BF1c5n_a.js","assets/index-D3j2-fnM.css","emblem.png","fonts/Cinzel-latin-e3007b.woff2","fonts/Cinzel-latin-ext-de1b04.woff2","fonts/Inter-latin-1795f6.woff2","fonts/Inter-latin-ext-cd91c1.woff2","fonts/fonts.css","icon-192.png","icon-512.png","ilen-logo.png","logo.png","manifest.webmanifest","models/LICENSE-KayKit-CC0.txt","models/pack-0df2f53942.bin","portraits/demir-nisanci.webp","portraits/demir-parali.webp","portraits/demir-piyade.webp","portraits/demir-sok.webp","portraits/gunes-nisanci.webp","portraits/gunes-parali.webp","portraits/gunes-piyade.webp","portraits/gunes-sok.webp","portraits/kok-nisanci.webp","portraits/kok-parali.webp","portraits/kok-piyade.webp","portraits/kok-sok.webp","portraits/merc-barbar.webp","portraits/merc-buhar.webp","portraits/merc-buz.webp","portraits/merc-golem.webp","portraits/merc-muhafiz.webp","portraits/merc-muhendis.webp","portraits/merc-ninja.webp","portraits/merc-sifaci.webp","portraits/vael-nisanci.webp","portraits/vael-parali.webp","portraits/vael-piyade.webp","portraits/vael-sok.webp","portraits/yildiz-nisanci.webp","portraits/yildiz-parali.webp","portraits/yildiz-piyade.webp","portraits/yildiz-sok.webp"];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(C).then((x) => x.addAll(FILES)).catch(() => {})); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys()
  .then((ks) => Promise.all(ks.filter((k) => k.startsWith('ilen-riftlords-') && k !== C).map((k) => caches.delete(k))))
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
