/* =====================================================================
   ADD TO HOME SCREEN
   Android and computers can install with one press. iPhones cannot be
   asked by a website, so those students are shown the two steps instead.
   ===================================================================== */
{
  const root = document.currentScript.src.replace(/install\.js.*$/, "");
  const buttons = document.querySelectorAll("[data-install]");
  const steps = document.querySelector("[data-install-steps]");
  const show = (visible) => buttons.forEach((button) => { button.hidden = !visible; });

  navigator.serviceWorker?.register(`${root}sw.js`).catch(() => {}); // the site works without it

  const isApp = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/.test(navigator.userAgent);
  const insideAnotherApp = /Instagram|FBAN|FBAV|WhatsApp|TikTok|musical_ly|Snapchat/i.test(navigator.userAgent);

  let ask = null; // the browser's own install question, once it is ready

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    ask = event;
    show(true);
  });
  window.addEventListener("appinstalled", () => show(false));

  // Phones always see the button. Computers see it only when they can really install.
  show(!isApp && (isApple || isAndroid));

  buttons.forEach((button) => button.addEventListener("click", async () => {
    if (ask) {
      ask.prompt();
      const { outcome } = await ask.userChoice;
      ask = null; // it can only be used once
      if (outcome === "accepted") show(false);
      return;
    }

    const kind = insideAnotherApp ? "inside" : isApple ? "apple" : "android";
    steps.querySelectorAll("[data-for]").forEach((part) => { part.hidden = part.dataset.for !== kind; });
    steps.showModal();
  }));
}
