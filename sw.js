/* OleMissGrove.com service worker — makes the site work in the Grove with no signal.
   - App shell: precached on install, refreshed in the background.
   - Map tiles: cache-first, capped. The Grove's tiles are prefetched by app.js.
   - Supabase API: never cached (always live), queued by app.js when offline. */
const VERSION = "2026.12.23";
const SHELL = "grove-shell-" + VERSION;
const TILES = "grove-tiles-v1";
const RUNTIME = "grove-runtime-v1";
const TILE_CAP = 900;

const SHELL_URLS = [
  "./", "./index.html", "./map.html", "./tents.html", "./tent.html", "./claim.html",
  "./dashboard.html", "./scholarship.html", "./about.html",
  "./assets/style.css", "./assets/app.js", "./assets/config.js", "./manifest.webmanifest",
  "./assets/icons/icon-192.png", "./assets/icons/icon-512.png",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",
  "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(SHELL).then((c) =>
      Promise.allSettled(SHELL_URLS.map((u) => c.add(new Request(u, { cache: "reload" }))))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith("grove-shell-") && k !== SHELL).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

const isTile = (u) => /arcgisonline\.com\/.*\/tile\//.test(u.href) || /tile\.openstreetmap\.org/.test(u.href);
const isApi  = (u) => /supabase\.(co|in)/.test(u.hostname);
const isFont = (u) => /fonts\.(googleapis|gstatic)\.com/.test(u.hostname);

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (isApi(url)) return; // live only; app.js handles offline queueing

  if (isTile(url)) { e.respondWith(cacheFirst(req, TILES, TILE_CAP)); return; }
  if (isFont(url)) { e.respondWith(cacheFirst(req, RUNTIME)); return; }

  // HTML and our own JS/CSS go network-first so a fresh page never runs a stale script;
  // offline they fall back to the precached copy.
  if (req.mode === "navigate" || req.headers.get("accept")?.includes("text/html")
      || (url.origin === location.origin && /\.(js|css|webmanifest)$/.test(url.pathname))) {
    e.respondWith(networkFirst(req)); return;
  }
  e.respondWith(staleWhileRevalidate(req));
});

async function cacheFirst(req, name, cap) {
  const c = await caches.open(name);
  const hit = await c.match(req);
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res.ok || res.type === "opaque") { c.put(req, res.clone()); if (cap) trim(c, cap); }
    return res;
  } catch { return hit || Response.error(); }
}
async function networkFirst(req) {
  const c = await caches.open(SHELL);
  try {
    const res = await fetch(req);
    if (res.ok) c.put(req, res.clone());
    return res;
  } catch {
    const url = new URL(req.url);
    return (await c.match(req)) || (await c.match(url.pathname.split("/").pop() ? "./" + url.pathname.split("/").pop() : "./index.html"))
      || (await c.match("./index.html"));
  }
}
async function staleWhileRevalidate(req) {
  const c = await caches.open(SHELL);
  const hit = await c.match(req);
  const net = fetch(req).then((res) => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit);
  return hit || net;
}
async function trim(c, cap) {
  const keys = await c.keys();
  if (keys.length > cap) await Promise.all(keys.slice(0, keys.length - cap).map((k) => c.delete(k)));
}

/* Prefetch a list of tile URLs (sent by app.js) and report progress */
self.addEventListener("message", async (e) => {
  if (e.data?.type !== "PREFETCH_TILES") return;
  const urls = e.data.urls || [];
  const c = await caches.open(TILES);
  let done = 0, failed = 0;
  const work = urls.map(async (u) => {
    try {
      if (!(await c.match(u))) {
        const r = await fetch(u, { mode: "cors" });
        if (r.ok || r.type === "opaque") await c.put(u, r);
        else failed++;
      }
    } catch { failed++; }
    done++;
    if (done % 10 === 0 || done === urls.length) e.source?.postMessage({ type: "PREFETCH_PROGRESS", done, total: urls.length, failed });
  });
  await Promise.all(work);
  e.source?.postMessage({ type: "PREFETCH_DONE", total: urls.length, failed });
});
