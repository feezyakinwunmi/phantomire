/* =====================================================================
   LANDING PAGE HERO: the living background

   A field of small symbols from the seven courses. The woman in the photo
   touches it, and a ripple of light spreads from her fingertips. The
   visitor's mouse or finger does the same.

   Change the look here:
     SYMBOLS   what the field is made of
     GAP       space between symbols, in pixels
     EVERY     time between her touches, in milliseconds
   ===================================================================== */
{
  const SYMBOLS = ["<", ">", "/", "{", "}", "+", "#", "=", "₦", "*", "%", "0", "1", ";", "▸", "?"];
  const GAP = 36;
  const EVERY = 3400;
  const SPEED = 0.26;  // how fast a ripple grows, in pixels per millisecond
  const LIFE = 3200;   // how long a ripple lasts, in milliseconds

  const hero = document.querySelector(".hero");
  const canvas = hero.querySelector("[data-field]");
  const hand = hero.querySelector("[data-hand]");
  const words = hero.querySelector(".hero-copy");
  const pen = canvas.getContext("2d");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let field = [];      // every symbol: { x, y, symbol, quiet }
  let ripples = [];    // { x, y, born, strength }
  let mouse = null;    // where the mouse is, or null
  let last = 0;        // time of her last touch
  let frame = 0;

  /** Where an element's middle is, measured from the hero's corner. */
  const middleOf = (element) => {
    const box = element.getBoundingClientRect();
    const edge = hero.getBoundingClientRect();
    return { x: box.left - edge.left + box.width / 2, y: box.top - edge.top + box.height / 2 };
  };

  /** Fill the hero with symbols. Runs again when the screen changes size. */
  function plant() {
    const { width, height, left, top } = hero.getBoundingClientRect();
    const sharp = Math.min(devicePixelRatio || 1, 2);
    canvas.width = width * sharp;
    canvas.height = height * sharp;
    pen.setTransform(sharp, 0, 0, sharp, 0, 0);
    pen.font = "600 13px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    pen.textAlign = "center";
    pen.textBaseline = "middle";

    // Symbols behind the words stay dim, so the words are easy to read
    const copy = words.getBoundingClientRect();
    const nearWords = (x, y) => x > copy.left - left - 20 && x < copy.right - left - 20 && y > copy.top - top - 20 && y < copy.bottom - top + 20;

    field = [];
    for (let row = 0, y = GAP / 2; y < height; y += GAP, row++) {
      for (let x = row % 2 ? GAP : GAP / 2; x < width; x += GAP) {
        field.push({ x, y, symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)], quiet: nearWords(x, y) ? 0.3 : 1 });
      }
    }
  }

  const touch = (x, y, strength = 1) => {
    ripples.push({ x, y, strength, born: performance.now() });
    if (ripples.length > 6) ripples.shift();
  };

  function draw(now) {
    pen.clearRect(0, 0, hero.clientWidth, hero.clientHeight);
    ripples = ripples.filter((ripple) => now - ripple.born < LIFE);

    for (const spot of field) {
      let glow = 0;
      let pushX = 0;
      let pushY = 0;

      // Light up, and move a little, when the edge of a ripple passes
      for (const ripple of ripples) {
        const age = now - ripple.born;
        const dx = spot.x - ripple.x;
        const dy = spot.y - ripple.y;
        const away = Math.hypot(dx, dy) || 1;
        const fromEdge = Math.abs(away - age * SPEED);
        if (fromEdge > 70) continue;

        const power = (1 - fromEdge / 70) ** 2 * (1 - age / LIFE) ** 0.6 * ripple.strength;
        glow += power;
        pushX += (dx / away) * power * 9;
        pushY += (dy / away) * power * 9;
      }

      // A soft light follows the mouse
      if (mouse) glow += Math.max(0, 1 - Math.hypot(spot.x - mouse.x, spot.y - mouse.y) / 150) * 0.7;

      glow = Math.min(glow, 1) * spot.quiet;
      pen.globalAlpha = 0.16 * (0.5 + spot.quiet / 2) + glow * 0.87;
      pen.fillStyle = glow > 0.55 ? "#ffffff" : glow > 0.12 ? "#f07bff" : "#c9a6ff";
      pen.fillText(spot.symbol, spot.x + pushX, spot.y + pushY);
    }
    pen.globalAlpha = 1;
  }

  function tick(now) {
    if (now - last > EVERY) {
      const { x, y } = middleOf(hand);
      touch(x, y);
      last = now;
    }
    draw(now);
    frame = requestAnimationFrame(tick);
  }

  plant();
  new ResizeObserver(() => { plant(); if (!frame) draw(performance.now()); }).observe(hero);

  if (calm) {
    draw(0); // a still picture for people who turned animations off
  } else {
    hero.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      const edge = hero.getBoundingClientRect();
      mouse = { x: event.clientX - edge.left, y: event.clientY - edge.top };
    });
    hero.addEventListener("pointerleave", () => { mouse = null; });
    hero.addEventListener("pointerdown", (event) => {
      const edge = hero.getBoundingClientRect();
      touch(event.clientX - edge.left, event.clientY - edge.top, 1.2);
    });

    // Rest when the hero is off the screen, to save the phone's battery
    new IntersectionObserver(([hall]) => {
      cancelAnimationFrame(frame);
      frame = hall.isIntersecting ? requestAnimationFrame(tick) : 0;
    }).observe(hero);

    last = performance.now() - EVERY + 900; // her first touch comes just after she appears
  }
}
