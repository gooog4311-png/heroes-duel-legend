const CACHE_NAME = "heroes-duel-legend-v5";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./game.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-192.png",
  "./icon-maskable-512.png",
  "./assets/audio/bgm_boss.mp3",
  "./assets/audio/bgm_dark.mp3",
  "./assets/audio/bgm_forest.mp3",
  "./assets/audio/bgm_ice.mp3",
  "./assets/audio/sfx_crit.mp3",
  "./assets/audio/sfx_defeat.mp3",
  "./assets/audio/sfx_enemy_fall.mp3",
  "./assets/audio/sfx_heal.mp3",
  "./assets/audio/sfx_hit.mp3",
  "./assets/audio/sfx_hurt.mp3",
  "./assets/audio/sfx_parry.mp3",
  "./assets/audio/sfx_pet_bear.mp3",
  "./assets/audio/sfx_pet_falcon.mp3",
  "./assets/audio/sfx_pet_phoenix.mp3",
  "./assets/audio/sfx_pet_wolf.mp3",
  "./assets/audio/sfx_victory.mp3"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith("heroes-duel-legend-") && k !== CACHE_NAME)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request).then((res) => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
      }
      return res;
    }).catch(() => caches.match("./index.html")))
  );
});
