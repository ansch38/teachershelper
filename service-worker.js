// Bei Änderungen an App-Dateien die Cache-Version erhöhen.
const cachePrefix = "lehrerhelfer:" + self.registration.scope + ":";
const cacheName = cachePrefix + "0.8.0";
const files = [
    "index.html", "styles.css", "manifest.webmanifest", "storage.js", "backup.js", "app.js", "pwa.js",
    "illustrations.js", "pages/dashboard.js", "pages/materials.js", "pages/classes.js", "pages/holidays.js",
    "pages/wheel.js", "pages/number.js", "pages/calendar.js", "pages/timetable.js",
    "pages/timer.js", "pages/settings.js", "pages/about.js",
    "assets/fonts/Quicksand.ttf", "assets/fonts/OFL.txt", "LICENSE",
    "assets/icons/icon-180.png", "assets/icons/icon-192.png", "assets/icons/icon-512.png"
];
const appUrls = new Set(files.map(file => new URL(file, self.registration.scope).href));

self.addEventListener("install", event => {
    event.waitUntil(caches.open(cacheName).then(cache =>
        cache.addAll([...appUrls].map(url => new Request(url, { cache: "reload" })))
    ));
});

self.addEventListener("activate", event => {
    event.waitUntil((async () => {
        for (const key of await caches.keys()) {
            if (key.startsWith(cachePrefix) && key !== cacheName) await caches.delete(key);
        }
        await self.clients.claim();
    })());
});

self.addEventListener("message", event => {
    if (event.data === "activate-update") event.waitUntil(self.skipWaiting());
});

self.addEventListener("fetch", event => {
    if (event.request.method !== "GET") return;
    const url = new URL(event.request.url);
    url.search = "";
    const target = url.href === self.registration.scope
        ? new URL("index.html", self.registration.scope).href : url.href;
    // Nur Programmdateien zwischenspeichern. Externe Dienste wie OpenHolidays bleiben unberührt.
    if (!appUrls.has(target)) return;
    event.respondWith((async () => {
        const cache = await caches.open(cacheName);
        return (await cache.match(target)) || fetch(event.request);
    })());
});
