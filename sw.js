/* Philosophia, lecture sans connexion.
   Avec du réseau, le site affiche toujours la version en ligne. Sans réseau, il affiche la dernière copie gardée.
   Rien à changer ici quand on modifie ou ajoute une page. Rien n'est envoyé nulle part. */
const CACHE = "philosophia-1", BASE = new URL("./", self.location).href, DELAI = 4000;
const DEBUT = ["./", "hors-connexion.html", "sujet.css", "interface.css", "site.js", "installer.js", "recherche.js", "personnages.js", "jour.js", "semaine.js", "parcours.js", "manifest.webmanifest", "polices/geist.woff2", "polices/instrument-serif-romain.woff2", "images/icone.svg", "icones/icone-192.png"];

/* Une seule copie par page : sans ?parcours=, avec .html, et l'accueil sous son adresse courte */
const cle = u => { u = new URL(u, BASE); let p = u.pathname; if (p.endsWith("/index.html")) p = p.slice(0, -10); else if (!p.endsWith("/") && !/\.[a-z0-9]+$/i.test(p)) p += ".html"; return u.origin + p; };
const garder = async (c, u) => { const r = await fetch(u, {cache: "no-cache"}); if (r.ok) await c.put(cle(u), r.clone()); return r; };

self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => Promise.all(DEBUT.map(async u => { const r = await garder(c, new URL(u, BASE).href); if (!r.ok) throw new Error(u); }))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith("philosophia-") && k !== CACHE) await caches.delete(k); await self.clients.claim(); })()));

async function repondre(req) {
  const c = await caches.open(CACHE), k = cle(req.url);
  const enLigne = fetch(req).then(async r => { if (r.ok && r.type === "basic") await c.put(k, r.clone()).catch(() => {}); return r; });
  const r = await Promise.race([enLigne.catch(() => null), new Promise(f => setTimeout(f, DELAI, null))]);
  if (r) return r;
  return (await c.match(k)) || (await enLigne.catch(() => null)) || (req.mode === "navigate" && await c.match(cle("hors-connexion.html"))) || Response.error();
}
self.addEventListener("fetch", e => {
  const u = e.request.url;
  if (e.request.method === "GET" && u.startsWith(BASE) && !u.includes("/images/partage/")) e.respondWith(repondre(e.request));
});

/* Application installée : toutes les pages du plan du site et leurs dessins sont gardés, par petits groupes */
async function toutGarder() {
  const c = await caches.open(CACHE), plan = await (await fetch(BASE + "sitemap.xml", {cache: "no-cache"})).text();
  const pages = [...plan.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1].split("/philosophia/")[1] || "./", BASE).href), autres = new Set();
  const lot = async (l, f) => { for (let i = 0; i < l.length; i += 6) await Promise.all(l.slice(i, i + 6).map(u => f(u).catch(() => {}))); };
  await lot(pages, async u => { const t = await (await garder(c, u)).text(); for (const m of t.matchAll(/(?:src|href)="([^"#?]+\.(?:svg|png|jpg|webp|js|css|woff2))"/g)) { const x = new URL(m[1], u).href; if (x.startsWith(BASE) && !x.includes("/images/partage/")) autres.add(x); } });
  await lot([...autres], async u => { if (!await c.match(cle(u))) await garder(c, u); });
}
self.addEventListener("message", e => { if (e.data === "tout-garder") e.waitUntil(toutGarder()); });
