// Fox Chess Lab moved to https://fox-chess.foxchess.workers.dev/ (18 Dec 2026). This replaces the old app's service
// worker at the old address: it removes the old app's saved copy and itself, so the moving page loads from the network.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("fcl-")) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: "window" })) c.navigate(c.url);
  })());
});
