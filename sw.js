/* Orbitale app-v4-23-0 — en ligne uniquement : purge tout cache et se désinscrit. */
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil((async function () {
  try { var ks = await caches.keys(); await Promise.all(ks.map(function (k) { return caches.delete(k); })); } catch (x) {}
  try { await self.registration.unregister(); } catch (x) {}
  try { var cs = await self.clients.matchAll({ type: 'window' }); cs.forEach(function (c) { c.navigate(c.url); }); } catch (x) {}
})()); });