// Service worker for the hosted page. It keeps a copy of the page so that it opens without a connection.
// The page file holds the data too. The map file sits beside it and is kept as well, so the maps open offline.
//
// Each request is answered from the copy at once, and checked against the server in the background.
// When the server has a newer page, the copy is replaced and the open page is told, so it can offer a reload.

const CACHE = "parcel-lookup-v1";
const SHELL = ["./", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "data/lots.bin"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

const version = (r) => r?.headers.get("etag") || r?.headers.get("last-modified") || "";

self.addEventListener("fetch", (event) => {
  const req = event.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  // Only the page and its few fixed files are kept. Anything else beside the page, such as the
  // promotional video, goes straight to the network: a video is asked for in parts, which cannot be kept.
  const root = new URL("./", self.registration.scope);
  const isPage = url.pathname === root.pathname || url.pathname === root.pathname + "index.html";
  const isShell = SHELL.some((f) => new URL(f, root).pathname === url.pathname);
  if (!isPage && !isShell) return;
  if (req.headers.has("range")) return;
  // The page is always stored under the folder address, whatever follows a "?".
  const key = isPage ? new Request(root) : req;
  event.respondWith(caches.open(CACHE).then(async (cache) => {
    const copy = await cache.match(key, { ignoreSearch: true });
    const fresh = fetch(key, { cache: "no-cache" }).then(async (res) => {
      if (!res.ok) return res;
      const changed = copy && version(copy) && version(res) && version(copy) !== version(res);
      await cache.put(key, res.clone());
      if (changed && isPage) for (const c of await self.clients.matchAll()) c.postMessage("updated");
      return res;
    }).catch(() => null);
    if (copy) { event.waitUntil(fresh); return copy; }
    return (await fresh) || Response.error();
  }));
});
