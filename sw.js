const CACHE_NAME = "miai-trainer-shell-v43";
const scoped = path => new URL(path, self.registration.scope).href;
const files = [ ["assets/BookmarkDetailView-CPCm-rt8.js","assets/ConfirmDelete-CGlEL7rJ.js","assets/HistoryView-CV7w9aFb.js","assets/MatchReportView-CUsMxHOv.js","assets/NotebookView-BP-HNxWk.js","assets/PositionEditorView-DoSEv_sY.js","assets/QuizView-DiUBNm5f.js","assets/ReviewViewer-BZM8m2mF.js","assets/WeaknessReportView-qze-a6Id.js","assets/engine-riichi-Bv1nlDJq.js","assets/index-DuYqboV5.css","assets/index-G9nvbvED.js","assets/multiSessionWorker-DvWGgoUP.js","assets/ort.webgpu.min-Dw7Xhf9n.js","assets/ortAssets-CYFPS3Lo.js","assets/prismAdapter-4CtIdWMO.js","assets/prismV4Adapter-DvrPztFX.js","assets/prismV4Worker-Bg1rqexJ.js","assets/prismWorker-CR0CT0_w.js","assets/pxrAdapter-DG6SIS-7.js","assets/pxrWorker-BHtn3U_e.js","assets/vendor-dexie-DXXbGjSY.js","assets/vendor-icons-CZVzaB6k.js","assets/vendor-react-C83MwftR.js","assets/vendor-runtime-D_P5QiTl.js","assets/webEngineAdapter-BJeV-yzz.js","icon.svg","index.html","licenses/AUDIO-LICENSES.txt","licenses/MODEL-LICENSE.txt","licenses/Mikiri-MIT.txt","licenses/ORT-MIT.txt","licenses/PRISM-V4-WEIGHTS-MIT.txt","licenses/PRISM-WEIGHTS-MIT.txt","licenses/PXR-MIT.txt","licenses/PXR-WEIGHTS-CC-BY-NC-4.0.txt","licenses/RiichiEnv-Apache-2.0.txt","licenses/TILES-CC0.txt","licenses/Yamawake-MIT.txt","manifest.webmanifest","mikiri/mikiri.json","mikiri/mikiri.mjs","mikiri/mikiri.wasm","mikiri/mikiri_v1.wgsl","sounds/sfx/call_slap.wav","sounds/sfx/dahai_0.wav","sounds/sfx/dahai_1.wav","sounds/sfx/dahai_2.wav","sounds/sfx/dahai_3.wav","sounds/sfx/dahai_4.wav","sounds/sfx/dahai_5.wav","sounds/sfx/draw.wav","sounds/sfx/riichi_stick.wav","sounds/voice-female/chi.mp3","sounds/voice-female/kan.mp3","sounds/voice-female/pon.mp3","sounds/voice-female/riichi.mp3","sounds/voice-female/ron.mp3","sounds/voice-female/ryukyoku.mp3","sounds/voice-female/tsumo.mp3","sounds/voice-male/chi.mp3","sounds/voice-male/kan.mp3","sounds/voice-male/pon.mp3","sounds/voice-male/riichi.mp3","sounds/voice-male/ron.mp3","sounds/voice-male/ryukyoku.mp3","sounds/voice-male/tsumo.mp3","tiles/1m.svg","tiles/1p.svg","tiles/1s.svg","tiles/2m.svg","tiles/2p.svg","tiles/2s.svg","tiles/3m.svg","tiles/3p.svg","tiles/3s.svg","tiles/4m.svg","tiles/4p.svg","tiles/4s.svg","tiles/5m.svg","tiles/5mr.svg","tiles/5p.svg","tiles/5pr.svg","tiles/5s.svg","tiles/5sr.svg","tiles/6m.svg","tiles/6p.svg","tiles/6s.svg","tiles/7m.svg","tiles/7p.svg","tiles/7s.svg","tiles/8m.svg","tiles/8p.svg","tiles/8s.svg","tiles/9m.svg","tiles/9p.svg","tiles/9s.svg","tiles/C.svg","tiles/E.svg","tiles/F.svg","tiles/N.svg","tiles/P.svg","tiles/S.svg","tiles/W.svg"] ].flat();
const shell = new Set(files.map(scoped));

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll([...shell].map(url => new Request(url, { cache: "reload" })));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith("miai-trainer-shell-") && k !== CACHE_NAME)
      .map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET" || !req.url.startsWith(self.registration.scope)) return;
  if (req.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(req, { cache: "no-store" });
        if (response.ok) await cache.put(scoped("index.html"), response.clone());
        return response;
      } catch {
        return (await cache.match(scoped("index.html"))) || Response.error();
      }
    })());
    return;
  }

  // The versioned tile and sound requests share the precached file.
  const url = new URL(req.url);
  url.search = "";
  if (!shell.has(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(url.href);
    if (cached) return cached;
    const response = await fetch(req);
    if (response.status === 200) await cache.put(url.href, response.clone());
    return response;
  })());
});
