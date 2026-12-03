// Service Worker: App offline nutzbar
const CACHE = 'lernapp-csharp-oop-20261203-1526';
const LOKAL = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "pdfs/01_oop_grundlagen.pdf", "pdfs/02_this.pdf", "pdfs/03_array_aus_objekten.pdf", "pdfs/04_konstruktor.pdf", "pdfs/05_getter_setter.pdf", "pdfs/06_static_info.pdf", "pdfs/07_static_member_uebung.pdf", "pdfs/08_klassendiagramm.pdf", "pdfs/09_aufgabe_6_1.pdf", "pdfs/10_alte_kurzarbeiten.pdf"];
const CDN = ["https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css", "https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js", "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js", "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js", "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(LOKAL.map(u => new Request(u, { cache: 'reload' })));
    await Promise.all(CDN.map(u => fetch(u, { mode: 'cors' }).then(r => r.ok && c.put(u, r)).catch(() => {})));
  }).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('lernapp-csharp-oop-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: e.request.url.startsWith(self.location.origin) }).then(hit => hit || fetch(e.request).then(r => {
    if (r && (r.ok || r.type === 'opaque')) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match('index.html'))));
});
