importScripts("items.js");
const CACHE = "pocket-" + VERSION;
const CORE = ["./", "items.js", "manifest.webmanifest", "icons/180.png", "icons/192.png"];
const FILES = ITEMS.map(i => i.file).filter(f => !/^https?:/.test(f));
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll([...CORE, ...FILES].map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("pocket-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// 通信できる時は常に最新版、4秒以内に届かない時だけ保存版を出す
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const saved = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request, { cache: "no-cache" }).then(r => { if (r.status === 200) e.waitUntil(c.put(e.request, r.clone())); return r; });
    if (!saved) return net;
    net.catch(() => {});
    return Promise.race([net.then(r => r.ok ? r : saved), new Promise(r => setTimeout(r, 4000, saved))]).catch(() => saved);
  })());
});
