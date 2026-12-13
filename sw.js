// Hors ligne : garde le portfolio en mémoire sur le téléphone. Change VERSION à chaque mise à jour.
const VERSION = "portfolio-v7";
const FILES = ["./","index.html","manifest.json","icon-180.png","icon-192.png","icon-512.png","img/coline-2026.jpg","img/compromis-1.jpg","img/compromis-2.jpg","img/compromis-3.jpg","img/concierge-1.jpg","img/concierge-2.jpg","img/expat-1.jpg","img/expat-2.jpg","img/fraise-1.jpg","img/fraise-2.jpg","img/fraise-3.jpg","img/fraise-4.jpg","img/legal-1.jpg","img/legal-2.jpg","img/makgood-1.jpg","img/masante-1.jpg","img/masante-2.jpg","img/masante-3.jpg","img/masante-4.jpg","img/masante-ap045.jpg","img/masante-ap046.jpg","img/masante-ap047.jpg","img/masante-ap048.jpg","img/masante-ap049.jpg","img/masante-ap050.jpg","img/missparty-1.jpg","img/missparty-2.jpg","img/missparty-3.jpg","img/missparty-4.jpg","img/missparty-5.jpg","img/missparty-6.jpg","img/missparty-7.jpg","img/missparty-8.jpg","img/missparty-9.jpg","img/nao-1.jpg","img/nao-2.jpg","img/nao-3.jpg","img/nao-4.jpg","img/nao-5.jpg","img/podcast-1.jpg","img/podcast-2.jpg","img/polesante-1.jpg","img/polesante-2.jpg","img/sense-1.jpg","img/sense-2.jpg","img/sense-3.jpg","img/sense-4.jpg","img/solaire-1.jpg","img/solaire-2.jpg","img/solaire-3.jpg","img/solaire-4.jpg","img/solaire-5.jpg","img/solaire-6.jpg","img/tosca-1.jpg","img/vsp-1.jpg","img/vsp-2.jpg","img/vsp-3.jpg","img/vsp-4.jpg","img/vsp-5.jpg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("portfolio-") && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const fresh = new URL(e.request.url).origin === location.origin ? fetch(e.request.url, {cache: "no-cache"}) : fetch(e.request);
  e.respondWith(fresh.then(r => { if (r.ok) { const cp = r.clone(); caches.open(VERSION).then(c => c.put(e.request, cp)); } return r; })
    .catch(() => caches.match(e.request, {ignoreSearch: true})));
});
