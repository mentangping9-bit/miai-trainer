const CACHE_NAME = "miai-trainer-shell-v19";

const PRECACHE_URLS = [
  "/miai-trainer/manifest.webmanifest",
  "/miai-trainer/icon.svg",
  "/miai-trainer/mikiri/mikiri.mjs",
  "/miai-trainer/mikiri/mikiri.wasm",
  "/miai-trainer/mikiri/mikiri.json",
  "/miai-trainer/mikiri/mikiri_v1.wgsl",
  "/miai-trainer/licenses/MODEL-LICENSE.txt",
  "/miai-trainer/licenses/Mikiri-MIT.txt",
  "/miai-trainer/licenses/TILES-CC0.txt",
  "/miai-trainer/licenses/AUDIO-LICENSES.txt",
  "/miai-trainer/sounds/sfx/dahai_0.wav",
  "/miai-trainer/sounds/sfx/dahai_1.wav",
  "/miai-trainer/sounds/sfx/dahai_2.wav",
  "/miai-trainer/sounds/sfx/dahai_3.wav",
  "/miai-trainer/sounds/sfx/dahai_4.wav",
  "/miai-trainer/sounds/sfx/dahai_5.wav",
  "/miai-trainer/sounds/sfx/draw.wav",
  "/miai-trainer/sounds/sfx/riichi_stick.wav",
  "/miai-trainer/sounds/sfx/call_slap.wav",
  "/miai-trainer/sounds/voice-male/chi.mp3",
  "/miai-trainer/sounds/voice-male/pon.mp3",
  "/miai-trainer/sounds/voice-male/kan.mp3",
  "/miai-trainer/sounds/voice-male/riichi.mp3",
  "/miai-trainer/sounds/voice-male/ron.mp3",
  "/miai-trainer/sounds/voice-male/tsumo.mp3",
  "/miai-trainer/sounds/voice-male/ryukyoku.mp3",
  "/miai-trainer/sounds/voice-female/chi.mp3",
  "/miai-trainer/sounds/voice-female/pon.mp3",
  "/miai-trainer/sounds/voice-female/kan.mp3",
  "/miai-trainer/sounds/voice-female/riichi.mp3",
  "/miai-trainer/sounds/voice-female/ron.mp3",
  "/miai-trainer/sounds/voice-female/tsumo.mp3",
  "/miai-trainer/sounds/voice-female/ryukyoku.mp3",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(async (cache) => {
        await cache.addAll(PRECACHE_URLS);
        // Fetch fresh index.html bypassing HTTP cache for offline fallback
        try {
          const freshHtml = await fetch("/miai-trainer/index.html", { cache: "no-store" });
          if (freshHtml.ok) {
            await cache.put("/miai-trainer/index.html", freshHtml);
          }
        } catch {
          // Ignore offline install error
        }
      })
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k.startsWith("miai-trainer-shell-") && k !== CACHE_NAME).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  // Skip cross-origin requests and large .safetensors weights (managed directly in OPFS with SHA-256)
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith(".safetensors")) return;

  // Navigation requests: network-first (bypassing HTTP cache) with cached shell fallback for offline boot
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req, { cache: "no-store" })
        .then((resp) => {
          if (resp.ok) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put("/miai-trainer/index.html", copy));
          }
          return resp;
        })
        .catch(() => caches.match("/miai-trainer/index.html")),
    );
    return;
  }

  // Static app assets, WASM runtime, tiles, sounds, and license texts: cache-first with network backfill
  if (
    url.pathname.startsWith("/miai-trainer/assets/") ||
    url.pathname.startsWith("/miai-trainer/mikiri/") ||
    url.pathname.startsWith("/miai-trainer/tiles/") ||
    url.pathname.startsWith("/miai-trainer/sounds/") ||
    url.pathname.startsWith("/miai-trainer/licenses/") ||
    url.pathname === "/miai-trainer/icon.svg" ||
    url.pathname === "/miai-trainer/manifest.webmanifest"
  ) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((resp) => {
          if (resp.ok) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return resp;
        });
      }),
    );
  }
});
