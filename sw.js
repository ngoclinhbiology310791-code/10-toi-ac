const CACHE = 'thap-tong-toi-v39';
const ASSETS = ["./", "./index.html", "./manifest.json", "./assets/icon-192.png", "./assets/icon-512.png", "./data/chap-0.js", "./data/chap-1.js", "./data/chap-2.js", "./data/chap-3.js", "./data/chap-4.js", "./data/chap-5.js", "./data/chap-6.js", "./data/chap-7.js", "./data/chap-8.js", "./data/chap-9.js", "./data/chap-10.js", "./assets/friends-kids.jpg", "./assets/friends-adults.jpg", "./assets/char-dat.jpg", "./assets/char-trung.jpg", "./assets/char-quyen.webp", "./assets/char-linh.webp", "./assets/char-hieu.webp", "./assets/char-hai.webp", "./assets/char-duc.webp", "./assets/char-nguyet.webp"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((hit) => {
      const net = fetch(e.request).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
