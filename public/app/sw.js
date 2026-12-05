// Yogenza prototype: network first, cache as fallback, so updates show at once and it still opens offline.
const CACHE = "yogenza-app-v8";
const SHELL = ["./", "index.html", "app.css?v=8", "app.js?v=8", "live.js?v=8", "manifest.webmanifest", "icons/icon-192.png", "img/octo.png", "img/octo-arc.png", "img/logo-mask.png"];
self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL))); });
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).pathname.startsWith("/api/")) return;
  e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {}); return r; }).catch(() => caches.match(e.request).then((h) => h || caches.match("index.html"))));
});
