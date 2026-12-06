// Service Worker: macht die App offline nutzbar – inklusive aller Sprachaufnahmen (Spracherkennung braucht Internet).
const CACHE = "magyar-v6";
const FILES = ["./", "./index.html", "./styles.css", "./data.js", "./art.js", "./landmarks.js", "./legal.js", "./prep.js", "./app.js", "./audio/index.js", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png", "./fonts/baloo2-latin.woff2", "./fonts/baloo2-latin-ext.woff2", "./images/emoji/index.js", "./images/kilim-band.svg", "./images/kilim-diamond.svg", "./images/flag-hu.svg", "./images/flag-de.svg", "./images/budapest-hero-800.jpg"];
const LATER = Array.from({ length: 13 }, (_, i) => "./images/lm-" + String(i + 1).padStart(2, "0") + ".jpg").concat(["./images/budapest-hero.jpg"]);

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});
// Große Pakete erst auf Zuruf der App (kurz nach dem Start) nachladen – langsam, 4 Dateien gleichzeitig,
// damit der erste Start und das Lernen nicht ausgebremst werden.
let warming = false;
async function warm() {
  if (warming) return; warming = true;
  const c = await caches.open(CACHE);
  const grab = async list => { for (let i = 0; i < list.length; i += 4) await Promise.all(list.slice(i, i + 4).map(async url => { if (!(await c.match(url))) { try { await c.add(url); } catch (err) {} } })); };
  try { await grab(LATER); } catch (err) {}
  try {
    const t = await (await fetch("./images/emoji/index.js")).text();
    await grab(JSON.parse(t.slice(t.indexOf("["), t.lastIndexOf("]") + 1)).map(k => "./images/emoji/" + k + ".svg"));
  } catch (err) {}
  try {
    const t = await (await fetch("./audio/index.js")).text();
    await grab([...new Set(Object.values(JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1))))].map(f => "./audio/" + f));
  } catch (err) {}
  warming = false;
}
self.addEventListener("message", e => { if (e.data === "warm") e.waitUntil ? e.waitUntil(warm()) : warm(); });
// Tägliche Erinnerung (Push vom Beta-Server) anzeigen; Tippen öffnet die App bzw. holt sie nach vorne
self.addEventListener("push", e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (err) {}
  e.waitUntil(self.registration.showNotification(d.title || "Beszélj magyarul", {
    body: d.body || "Zeit für ein paar Minuten Ungarisch!", icon: "icons/icon-192.png", badge: "icons/icon-192.png", tag: "erinnerung", lang: "de" }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    for (const c of list) if ("focus" in c) return c.focus();
    return self.clients.openWindow("./");
  }));
});
// Aufnahmen: Cache zuerst. App-Dateien: Netzwerk zuerst (damit Updates ankommen), sonst Cache.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.pathname.endsWith("config.json")) return; // Start-Prüfung immer live, nie aus dem Speicher
  if (url.pathname.endsWith(".mp3") || url.pathname.includes("/images/emoji/")) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res;
    })));
    return;
  }
  // App-Dateien immer beim Server nachfragen (no-cache = kurz prüfen, ob neu) – so kommen Updates sofort an
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => {
    const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("./index.html"))));
});
