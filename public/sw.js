const SW_REV = 4;

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (
    event.request.method !== "GET" ||
    url.origin !== self.location.origin || // cross-origin (e.g. Turnstile) — SW's CSP blocks these
    url.pathname.startsWith("/api/") ||
    url.pathname.startsWith("/banners/")
  ) {
    return; // browser default
  }
  event.respondWith(fetch(event.request));
});

void SW_REV;
