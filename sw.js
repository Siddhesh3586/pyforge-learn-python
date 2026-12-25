/* PyForge service worker.
   App shell: network-first for pages and code assets (no stale-code mix), cache-first for icons.
   Pyodide CDN: best-effort runtime cache (first Run still needs internet
   once so the engine can download; after that it can work offline). */
"use strict";

var CACHE_VERSION = "pyforge-v6";
var SHELL_CACHE = CACHE_VERSION + "-shell";
var RUNTIME_CACHE = CACHE_VERSION + "-runtime";
var APP_SHELL = [
  "./",
  "index.html",
  "style.css?v=6",
  "uniqueness.css?v=6",
  "lessons.js?v=6",
  "auth.js?v=6",
  "script.js?v=6",
  "features.js?v=6",
  "gsap-enhance.js?v=6",
  "manifest.webmanifest",
  "icon-192.png",
  "icon-512.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then(function (cache) { return cache.addAll(APP_SHELL.map(function (u) { return new Request(u, { cache: "reload" }); })); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key.indexOf(CACHE_VERSION) !== 0) return caches.delete(key);
        return null;
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

function isPyodideRequest(url) {
  return url.hostname === "cdn.jsdelivr.net" && url.pathname.indexOf("/pyodide/") !== -1;
}
function isSupabaseRequest(url) {
  return /\.supabase\.co$/.test(url.hostname);
}

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;

  var url;
  try { url = new URL(request.url); } catch (e) { return; }

  /* Login/sync always from network — never from cache. */
  if (isSupabaseRequest(url)) return;

  /* Pyodide engine: cache-first best-effort, then fill from network. */
  if (isPyodideRequest(url)) {
    event.respondWith(
      caches.open(RUNTIME_CACHE).then(function (cache) {
        return cache.match(request).then(function (cached) {
          if (cached) return cached;
          return fetch(request).then(function (response) {
            if (response && (response.ok || response.type === "opaque")) {
              cache.put(request, response.clone());
            }
            return response;
          });
        });
      })
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  /* Page navigation: network-first, cached shell when offline. */
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then(function (response) {
        var copy = response.clone();
        caches.open(SHELL_CACHE).then(function (cache) {
          cache.put("index.html", copy);
        });
        return response;
      }).catch(function () {
        return caches.match("index.html").then(function (cached) {
          if (cached) return cached;
          return new Response(
            "<!DOCTYPE html><html lang=\"hi\"><meta charset=\"utf-8\">" +
            "<title>PyForge is offline</title>" +
            "<body style=\"font-family:system-ui;background:#0e1420;color:#f2f5fb;padding:32px\">" +
            "<h1>📴 No internet right now</h1><p>Open PyForge once while online and the lessons " +
            "will work offline too. Refresh when the net is back — your progress is safe.</p></body></html>",
            { headers: { "Content-Type": "text/html; charset=utf-8" } }
          );
        });
      })
    );
    return;
  }

  /* Code assets (JS/CSS/manifest): network-first so a new version
     never mixes with old cached code; cache fallback when offline. */
  if (/\.(js|css|webmanifest)$/.test(url.pathname)) {
    event.respondWith(
      fetch(request).then(function (response) {
        if (response && response.ok) {
          var copy = response.clone();
          caches.open(SHELL_CACHE).then(function (cache) {
            cache.put(request, copy);
          });
        }
        return response;
      }).catch(function () { return caches.match(request); })
    );
    return;
  }

  /* Static assets like icons: cache-first, background refresh. */
  event.respondWith(
    caches.match(request).then(function (cached) {
      var network = fetch(request).then(function (response) {
        if (response && response.ok) {
          var copy = response.clone();
          caches.open(SHELL_CACHE).then(function (cache) {
            cache.put(request, copy);
          });
        }
        return response;
      }).catch(function () { return cached; });
      return cached || network;
    })
  );
});
