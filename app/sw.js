// Service worker do ZENITTE CAPITAL (app web). Guarda os arquivos do app no
// aparelho para abrir sem internet. Os DADOS não passam por aqui: ficam no
// IndexedDB do aparelho. A versão é carimbada por empacotar-pwa.js; quando
// muda, o aparelho baixa a nova versão e a usa na próxima abertura.
const VERSAO = "1.7.16-web.202612070018-linhas1";
const CACHE = `zenitte-${VERSAO}`;
const ARQUIVOS = ["./", "index.html", "app.js", "sql-wasm.wasm", "tw-output.css", "manifest.webmanifest", "icones/icone-180.png", "icones/icone-192.png", "icones/icone-512.png"];

self.addEventListener("install", (ev) => {
  ev.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (ev) => {
  ev.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(nomes.filter((n) => n.startsWith("zenitte-") && n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (ev) => {
  if (ev.request.method !== "GET") return;
  const url = new URL(ev.request.url);
  if (url.origin !== self.location.origin) return;
  ev.respondWith(
    caches.match(ev.request, { ignoreSearch: true }).then((r) => r || fetch(ev.request))
  );
});
