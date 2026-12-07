/* Puerta de entrada: guarda en el teléfono la página, el icono y las tipografías para poder abrir sin cobertura.
   Solo atiende ficheros de esta misma carpeta; las peticiones a otros sitios pasan sin tocar. */
const CAJA = "puerta-1";
const FICHEROS = ["./", "index.html", "manifest.webmanifest", "icono-180.png", "icono-192.png", "icono-512.png", "favicon.png",
  "tipos/exo-2-latin-600-normal.woff2", "tipos/exo-2-latin-700-normal.woff2", "tipos/exo-2-latin-800-normal.woff2",
  "tipos/lato-latin-400-normal.woff2", "tipos/lato-latin-700-normal.woff2", "tipos/lato-latin-900-normal.woff2",
  "tipos/lato-latin-400-italic.woff2", "tipos/lato-latin-700-italic.woff2"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CAJA).then(c => c.addAll(FICHEROS)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CAJA).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== self.location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(guardado => {
    const red = fetch(e.request).then(r => { if (r && r.ok) { const copia = r.clone(); caches.open(CAJA).then(c => c.put(e.request, copia)); } return r; }).catch(() => guardado);
    return guardado || red;
  }));
});
