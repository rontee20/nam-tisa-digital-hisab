/* TISA Digital Hisab — Service Worker (PWA, free, offline)
   Hosting (Netlify / GitHub Pages) theke cholle ei file ta app ta
   phone/PC te install korte ar offline khulte sahajjo kore.
   file:// diye khulle service worker cholbe na — seta normal, app tobu cholbe. */
var CACHE_NAME = "tisa-hisab-v5";
var FILES_TO_CACHE = [
  "./",
  "index.html",
  "manifest.json",
  "icon.svg",
  "icon-192.png",
  "icon-512.png",
  "firebase-config.js"
];
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(FILES_TO_CACHE);
    }).catch(function () {})
  );
  self.skipWaiting();
});
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); }));
    })
  );
  self.clients.claim();
});
self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then(function (cached) {
      return cached || fetch(event.request).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE_NAME).then(function (cache) { cache.put(event.request, copy); }).catch(function () {});
        return res;
      }).catch(function () { return cached; });
    })
  );
});
