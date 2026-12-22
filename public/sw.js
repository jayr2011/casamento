const CACHE_VERSION = "v1";
const STATIC_CACHE = `casamento-static-${CACHE_VERSION}`;
const PAGES_CACHE = `casamento-pages-${CACHE_VERSION}`;
const NAVIGATION_TIMEOUT_MS = 3000;

const PRECACHE_URLS = [
  "/offline",
  "/icon-192.png",
  "/icon.png",
  "/apple-icon.png",
  "/favicon.ico",
];

const PUBLIC_ASSET_PATHS = new Set([
  "/icon-192.png",
  "/icon.png",
  "/icon-maskable-192.png",
  "/icon-maskable-512.png",
  "/apple-icon.png",
  "/favicon.ico",
  "/og-image.jpg",
]);

function isCacheableBasicResponse(response) {
  return (
    Boolean(response) &&
    response.ok &&
    response.status === 200 &&
    response.type === "basic"
  );
}

function shouldBypassRequest(request, url) {
  if (request.method !== "GET") return true;
  if (url.origin !== self.location.origin) return true;
  if (request.headers.get("RSC") === "1") return true;
  if (request.headers.has("Next-Router-Prefetch")) return true;
  if (request.headers.has("Next-Router-Segment-Prefetch")) return true;
  if (request.headers.has("Next-Action")) return true;
  if (request.headers.has("X-Rsc-Action")) return true;
  if (url.searchParams.has("_rsc")) return true;
  if (url.pathname.startsWith("/__vinext/")) return true;
  if (url.pathname.startsWith("/api/")) return true;
  if (url.pathname === "/sw.js") return true;
  if (url.pathname === "/manifest.webmanifest") return true;
  return false;
}

async function cacheFirst(request) {
  const cache = await caches.open(STATIC_CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;

  const response = await fetch(request);
  if (isCacheableBasicResponse(response)) {
    await cache.put(request, response.clone());
  }
  return response;
}

async function staleWhileRevalidate(request, event) {
  const cache = await caches.open(STATIC_CACHE);
  const cached = await cache.match(request);

  const networkPromise = fetch(request)
    .then((response) => {
      if (isCacheableBasicResponse(response)) {
        return cache.put(request, response.clone()).then(() => response);
      }
      return response;
    })
    .catch(() => null);

  if (cached) {
    event.waitUntil(networkPromise);
    return cached;
  }

  const networkResponse = await networkPromise;
  if (networkResponse) return networkResponse;
  return new Response("", { status: 504 });
}

async function fetchWithTimeout(request, timeoutMs) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(request, { signal: controller.signal });
  } finally {
    clearTimeout(timeoutId);
  }
}

async function networkFirstNavigation(request) {
  const pagesCache = await caches.open(PAGES_CACHE);
  try {
    const response = await fetchWithTimeout(request, NAVIGATION_TIMEOUT_MS);
    const contentType = response.headers.get("Content-Type") || "";
    if (isCacheableBasicResponse(response) && contentType.includes("text/html")) {
      await pagesCache.put(request, response.clone());
    }
    return response;
  } catch {
    const cachedPage = await pagesCache.match(request);
    if (cachedPage) return cachedPage;

    const staticCache = await caches.open(STATIC_CACHE);
    const offlinePage = await staticCache.match("/offline");
    if (offlinePage) return offlinePage;

    return new Response("Você está sem conexão com a internet.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) =>
        Promise.allSettled(
          PRECACHE_URLS.map(async (url) => {
            const response = await fetch(url, { cache: "reload" });
            if (response.ok && response.status === 200) {
              await cache.put(url, response);
            }
          }),
        ),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== STATIC_CACHE && key !== PAGES_CACHE)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (shouldBypassRequest(request, url)) return;

  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(cacheFirst(request));
    return;
  }

  if (
    PUBLIC_ASSET_PATHS.has(url.pathname) ||
    url.pathname.startsWith("/screenshots/")
  ) {
    event.respondWith(staleWhileRevalidate(request, event));
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(networkFirstNavigation(request));
  }
});
