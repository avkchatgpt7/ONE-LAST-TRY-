const CACHE = "jarvis-kurukshetra-42d-v2";
const CORE = ["./", "./index.html", "./sw.js", "./manifest.webmanifest"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => (k.startsWith("gotham-protocol-") || k.startsWith("jarvis-kurukshetra-")) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  if (!sameOrigin) return;
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then((res) => {
      if (!res.ok) throw new Error(`Navigation failed: ${res.status}`);
      if (res.headers.get("content-type")?.includes("text/html")) {
        const copy = res.clone();
        e.waitUntil(caches.open(CACHE).then((c) => c.put("./", copy)));
      }
      return res;
    }).catch(() => caches.match("./")));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});