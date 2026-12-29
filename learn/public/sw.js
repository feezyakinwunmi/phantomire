/* =====================================================================
   HOME SCREEN APP: keeps pages the student has opened, for bad network.

   It always tries the internet first, so students get new lessons as soon
   as they are published. The saved copy is used when there is no network,
   or when the network takes longer than 4 seconds.
   Student accounts and progress are never saved here.
   ===================================================================== */
const STORE = "learn-2"; // change the number to clear what phones have saved
const START = ["offline.html", "index.html", "join.html", "site.css", "home.css", "app.js", "account.js", "runner.js", "install.js", "hero.js", "img/logo.png"];
const PATIENCE = 4000;

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(STORE).then((store) => store.addAll(START)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter((name) => name.startsWith("learn-") && name !== STORE);
    await Promise.all(old.map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

/** The saved copy. /join and /join.html are the same page, and so are / and /index.html. */
async function find(store, request) {
  if (request.mode !== "navigate") return store.match(request);

  const page = request.url.split(/[?#]/)[0];
  const name = page.endsWith("/") ? `${page}index.html` : page.endsWith(".html") ? page : `${page}.html`;
  return (await store.match(name)) ?? store.match(page);
}

async function answer(request) {
  const store = await caches.open(STORE);
  const saved = await find(store, request);

  const fresh = fetch(request).then((response) => {
    // Only keep complete pages from this site
    if (response.ok && response.type === "basic" && !response.redirected) store.put(request, response.clone());
    return response;
  });

  try {
    if (!saved) return await fresh;
    const tooSlow = new Promise((give) => setTimeout(() => give(saved), PATIENCE));
    fresh.catch(() => {}); // the saved copy is already being used
    return await Promise.race([fresh, tooSlow]);
  } catch {
    return saved ?? (request.mode === "navigate" ? store.match("offline.html") : Response.error());
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith(answer(request));
});
