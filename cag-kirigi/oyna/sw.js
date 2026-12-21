// Çevrimdışı oynama (yalnızca web sürümü). Her istek önce ağdan denenir; ağ yoksa ya da 4 sn'de yanıt
// gelmezse önbellekteki kopya verilir. İlk açılışta oyunun tüm dosyaları arka planda önbelleğe alınır.
// Yayın betiği (web/stamp-sw.mjs) ad, sürüm ve dosya listesini doldurur; her yayın yeni önbellek demektir.
const C = 'ilen-riftlords-202612211535', FILES = ["./","assets/index-BMZLfF5v.js","assets/index-CyCb50R6.css","emblem.png","fonts/Cinzel-latin-e3007b.woff2","fonts/Cinzel-latin-ext-de1b04.woff2","fonts/Inter-latin-1795f6.woff2","fonts/Inter-latin-ext-cd91c1.woff2","fonts/fonts.css","icon-192.png","icon-512.png","ilen-logo.png","logo.png","manifest.webmanifest","models/LICENSE-KayKit-CC0.txt","models/anims/Rig_Medium_CombatMelee.glb","models/anims/Rig_Medium_CombatRanged.glb","models/anims/Rig_Medium_General.glb","models/anims/Rig_Medium_MovementBasic.glb","models/props/CombatMech_Minigun.bin","models/props/CombatMech_Minigun.gltf","models/props/Marksman_Rifle.bin","models/props/Marksman_Rifle.gltf","models/props/Orc_Axe.gltf.glb","models/props/axe_1handed.bin","models/props/axe_1handed.gltf","models/props/axe_2handed.bin","models/props/axe_2handed.gltf","models/props/barbarian_texture.png","models/props/bow_withString.bin","models/props/bow_withString.gltf","models/props/combatmech_texture.png","models/props/dagger.bin","models/props/dagger.gltf","models/props/druid_texture.png","models/props/engineer_texture.png","models/props/knight_texture.png","models/props/mage_texture.png","models/props/marksman_foliage_texture.png","models/props/marksman_texture.png","models/props/ranger_texture.png","models/props/rogue_texture.png","models/props/shield_round_color.bin","models/props/shield_round_color.gltf","models/props/shotgun.bin","models/props/shotgun.gltf","models/props/spaceranger_texture.png","models/props/staff.bin","models/props/staff.gltf","models/props/sword_1handed.bin","models/props/sword_1handed.gltf","models/units/Barbarian.glb","models/units/BlackKnight.glb","models/units/Caveman.glb","models/units/Clanker.glb","models/units/CombatMech.glb","models/units/Engineer.glb","models/units/FrostGolem.glb","models/units/Knight.glb","models/units/Marksman.glb","models/units/Monstrosity.glb","models/units/Ninja.glb","models/units/OrcBrute.glb","models/units/OrcRaider.glb","models/units/PlantWarrior.glb","models/units/Ranger.glb","models/units/SpaceRanger.glb","models/units/Tiefling.glb","models/units/orc_texture.png"];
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
