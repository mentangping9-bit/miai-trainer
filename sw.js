const CACHE_NAME = "miai-trainer-shell-v24";

const scoped = path => new URL(path.slice(1), self.registration.scope).href;
const PRECACHE_URLS = [
  "/manifest.webmanifest",
  "/icon.svg",
  "/mikiri/mikiri.mjs",
  "/mikiri/mikiri.wasm",
  "/mikiri/mikiri.json",
  "/mikiri/mikiri_v1.wgsl",
  "/licenses/MODEL-LICENSE.txt",
  "/licenses/Mikiri-MIT.txt",
  "/licenses/PRISM-WEIGHTS-MIT.txt",
  "/licenses/PXR-MIT.txt",
  "/licenses/PXR-WEIGHTS-CC-BY-NC-4.0.txt",
  "/licenses/TILES-CC0.txt",
  "/licenses/AUDIO-LICENSES.txt",
  "/sounds/sfx/dahai_0.wav",
  "/sounds/sfx/dahai_1.wav",
  "/sounds/sfx/dahai_2.wav",
  "/sounds/sfx/dahai_3.wav",
  "/sounds/sfx/dahai_4.wav",
  "/sounds/sfx/dahai_5.wav",
  "/sounds/sfx/draw.wav",
  "/sounds/sfx/riichi_stick.wav",
  "/sounds/sfx/call_slap.wav",
  "/sounds/voice-male/chi.mp3",
  "/sounds/voice-male/pon.mp3",
  "/sounds/voice-male/kan.mp3",
  "/sounds/voice-male/riichi.mp3",
  "/sounds/voice-male/ron.mp3",
  "/sounds/voice-male/tsumo.mp3",
  "/sounds/voice-male/ryukyoku.mp3",
  "/sounds/voice-female/chi.mp3",
  "/sounds/voice-female/pon.mp3",
  "/sounds/voice-female/kan.mp3",
  "/sounds/voice-female/riichi.mp3",
  "/sounds/voice-female/ron.mp3",
  "/sounds/voice-female/tsumo.mp3",
  "/sounds/voice-female/ryukyoku.mp3",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(async (cache) => {
        await cache.addAll(PRECACHE_URLS.map(scoped));
        // Fetch fresh index.html bypassing HTTP cache for offline fallback
        try {
          const freshHtml = await fetch(scoped("/index.html"), { cache: "no-store" });
          if (freshHtml.ok) {
            await cache.put(scoped("/index.html"), freshHtml);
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
  const local = "/" + url.href.slice(self.registration.scope.length);
  // Skip cross-origin requests and large model weights (managed directly in OPFS with SHA-256)
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith(".safetensors") || local.startsWith("/models/")) return;

  // Navigation requests: network-first (bypassing HTTP cache) with cached shell fallback for offline boot
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req, { cache: "no-store" })
        .then((resp) => {
          if (resp.ok) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(scoped("/index.html"), copy));
          }
          return resp;
        })
        .catch(() => caches.match(scoped("/index.html"))),
    );
    return;
  }

  // Static app assets, WASM runtime, tiles, sounds, and license texts: cache-first with network backfill
  if (
    local.startsWith("/assets/") || local.startsWith("/ort/") ||
    local.startsWith("/mikiri/") ||
    local.startsWith("/tiles/") ||
    local.startsWith("/sounds/") ||
    local.startsWith("/licenses/") ||
    local === "/icon.svg" ||
    local === "/manifest.webmanifest"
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
