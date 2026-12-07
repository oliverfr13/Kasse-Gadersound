// Offline-Speicher der Festival-Kasse.
// Speichert das Programm beim ersten Öffnen auf dem Gerät, damit es danach auch ohne Internet startet.
// Mit Internet wird immer zuerst die neueste Version geladen (und gespeichert);
// ohne Internet wird die zuletzt gespeicherte Version verwendet.
// Die Verkaufsdaten liegen NICHT hier, sondern im Browser-Speicher (localStorage) und werden nie verschickt.

const CACHE = 'festival-kasse';
const PRECACHE = ['./', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
const NETWORK_TIMEOUT_MS = 4000; // bei schlechtem Netz nicht ewig warten

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(PRECACHE.map(u => c.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('timeout')), ms);
    promise.then(r => { clearTimeout(t); resolve(r); }, e => { clearTimeout(t); reject(e); });
  });
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const fromCache = async () =>
      (await cache.match(req, { ignoreSearch: true })) ||
      (req.mode === 'navigate' ? await cache.match('./') : undefined);
    const network = fetch(req).then(res => {
      if (res.ok) cache.put(req, res.clone());
      return res;
    });
    try {
      // Netzwerk zuerst, damit Updates sofort ankommen
      const res = await withTimeout(network, NETWORK_TIMEOUT_MS);
      if (res.ok) return res;
      // Seite nicht (mehr) erreichbar, z. B. 404 weil offline genommen oder Serverfehler:
      // dann lieber die gespeicherte Kasse zeigen als eine Fehlerseite
      return (await fromCache()) || res;
    } catch (e) {
      network.catch(() => {}); // läuft im Hintergrund weiter und aktualisiert ggf. den Speicher
      return (await fromCache()) || Response.error();
    }
  })());
});
