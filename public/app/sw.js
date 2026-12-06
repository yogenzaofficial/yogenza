// Yogenza prototype: network first, cache as fallback, so updates show at once and it still opens offline.
const CACHE = "yogenza-app-v32";
const SHELL = ["./", "index.html", "app.css?v=9", "app.js?v=9", "live.js?v=9", "manifest.webmanifest", "icons/icon-192.png", "img/octo.png", "img/octo-arc.png", "img/logo-mask.png"];
self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL))); });
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/api/")) return; // never cache other sites (videos) or the API
  e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {}); return r; }).catch(() => caches.match(e.request).then((h) => h || caches.match("index.html"))));
});
