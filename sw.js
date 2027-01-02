/* Easy Research service worker.
   Precache CSS, JS, icons, and the offline fallback pages.
   HTML is network-first. Cross-origin requests, POST, and form submissions
   are never intercepted. */
var CACHE_NAME = "easy-research-static-v5";
var PRECACHE_URLS = [
  "./css/styles.css",
  "./js/site.js",
  "./favicon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-512-maskable.png",
  "./icons/apple-touch-icon.png",
  "./offline.html",
  "./th/offline.html"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(PRECACHE_URLS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== CACHE_NAME) return caches.delete(key);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

function isHtmlRequest(request) {
  if (request.mode === "navigate") return true;
  var accept = request.headers.get("accept") || "";
  return accept.indexOf("text/html") !== -1;
}

function offlineFallback(request) {
  var path = new URL(request.url).pathname;
  var fallback = path.indexOf("/th/") === 0 || path === "/th" ? "./th/offline.html" : "./offline.html";
  return caches.match(fallback);
}

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.indexOf("/go/") === 0 || url.pathname.indexOf("/th/go/") === 0) return;
  if (url.pathname.indexOf("/_vercel/") === 0) return;

  if (isHtmlRequest(request)) {
    event.respondWith(
      fetch(request).then(function (response) {
        if (response && response.ok) {
          var copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(request, copy);
          });
        }
        return response;
      }).catch(function () {
        return caches.match(request).then(function (cached) {
          return cached || offlineFallback(request);
        });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(function (cached) {
      return cached || fetch(request);
    })
  );
});
