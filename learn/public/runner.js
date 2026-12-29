/* =====================================================================
   JAVASCRIPT LESSONS: runs the student's code safely.
   1 Stop endless loops   2 The page the code runs in   3 Checking answers

   The code runs inside a sandboxed frame. It cannot reach this site,
   the student's account or their saved data.
   ===================================================================== */
{
  /* ---------- 1. Stop endless loops ---------- */

  /**
   * Adds a small counter to every while and for loop, so a mistake
   * shows a message instead of freezing the phone.
   */
  function guardLoops(code) {
    let out = "";
    let i = 0;

    /** Position just after the string or comment that starts here, or the same position if none does. */
    const skip = (at) => {
      const two = code.slice(at, at + 2);
      if (two === "//") { const end = code.indexOf("\n", at); return end < 0 ? code.length : end; }
      if (two === "/*") { const end = code.indexOf("*/", at); return end < 0 ? code.length : end + 2; }
      if (!"'\"`".includes(code[at])) return at;
      let end = at + 1;
      while (end < code.length && code[end] !== code[at]) end += code[end] === "\\" ? 2 : 1;
      return end + 1;
    };

    while (i < code.length) {
      const next = skip(i);
      if (next > i) { out += code.slice(i, next); i = next; continue; }

      const word = /^(while|for)\s*\(/.exec(code.slice(i, i + 40));
      if (!word || /[\w$.]/.test(code[i - 1] ?? "")) { out += code[i++]; continue; }

      // Read what is inside the brackets, noting any semicolons that split a for loop
      const from = i + word[0].length;
      const cuts = [];
      let depth = 1;
      let at = from;
      while (at < code.length && depth) {
        const jump = skip(at);
        if (jump > at) { at = jump; continue; }
        if ("([{".includes(code[at])) depth++;
        if (")]}".includes(code[at])) depth--;
        if (code[at] === ";" && depth === 1) cuts.push(at);
        at++;
      }

      const inside = code.slice(from, at - 1);
      if (depth) { out += code.slice(i); break; }
      if (word[1] === "while") out += `while(__tick(),(${inside}))`;
      else if (cuts.length === 2) out += `for(${code.slice(from, cuts[0])};__tick(),(${code.slice(cuts[0] + 1, cuts[1]).trim() || "true"});${code.slice(cuts[1] + 1, at - 1)})`;
      else out += `for(${inside})`;
      i = at;
    }
    return out;
  }

  /* ---------- 2. The page the code runs in ---------- */

  /** Runs inside the frame, before the student's code. */
  function prepare(visible) {
    let ticks = 0;
    window.__fresh = () => { ticks = 0; };
    window.__tick = () => { if (++ticks > 200000) throw new Error("This loop never ends. Check what should stop it."); return true; };

    const words = (value) => {
      if (typeof value === "string") return value;
      if (value instanceof Error) return value.message;
      if (value && typeof value === "object") { try { return JSON.stringify(value, null, Array.isArray(value) && typeof value[0] !== "object" ? 0 : 2); } catch { return String(value); } }
      return String(value);
    };

    window.__logs = [];
    let lines = 0;
    const print = (text, wrong) => {
      if (!visible || (++lines > 200 && !wrong)) return; // enough to see what is happening
      let box = document.querySelector("#__console");
      if (!box) {
        box = document.createElement("div");
        box.id = "__console";
        (document.body ?? document.documentElement).append(box);
      }
      const line = document.createElement("pre");
      line.textContent = text;
      if (wrong) line.className = "wrong";
      box.append(line);
    };

    for (const name of ["log", "info", "warn", "error", "table"]) {
      console[name] = (...values) => { const text = values.map(words).join(" "); if (window.__logs.length < 2000) window.__logs.push(text); print(text); };
    }
    window.addEventListener("error", (event) => print(event.message.replace(/^Uncaught /, ""), true));
    window.addEventListener("unhandledrejection", (event) => print(words(event.reason), true));

    // A practice notebook, thrown away with the frame
    const notes = new Map();
    Object.defineProperty(window, "localStorage", { configurable: true, value: {
      getItem: (name) => notes.get(String(name)) ?? null,
      setItem: (name, value) => { notes.set(String(name), String(value)); },
      removeItem: (name) => { notes.delete(String(name)); },
      clear: () => notes.clear(),
    } });

    // A practice internet with one address that works
    window.fetch = (address) => new Promise((give, fail) => setTimeout(() => {
      if (String(address) === "https://practice.example/buses") give(new Response(JSON.stringify([{ to: "Ikeja", time: "7:30" }, { to: "Yaba", time: "8:00" }, { to: "Ajah", time: "8:45" }])));
      else if (String(address).startsWith("https://practice.example/") && !String(address).endsWith("/offline")) give(new Response("Not found", { status: 404 }));
      else fail(new TypeError("Failed to fetch"));
    }, 60));
  }

  const safe = (code) => code.replace(/<\/script/gi, "<\\/script");

  /** A whole page made from the student's code. Plain JavaScript is put inside a script tag. */
  function pageFor(code, visible, after = "") {
    const body = /^\s*</.test(code)
      ? code.replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi, (all, open, inside, close) => open + guardLoops(inside) + close)
      : `<script>${safe(guardLoops(code))}</script>`;
    const look = "<style>body{font:16px/1.5 system-ui,sans-serif;margin:16px;color:#14121c}#__console pre{margin:0;padding:3px 0;font:14px/1.5 ui-monospace,Menlo,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere}#__console .wrong{color:#b3261e}</style>";
    return `<!doctype html><meta charset="utf-8">${visible ? look : ""}<script>(${prepare})(${visible})</script><body>${body}${after}`;
  }

  /* ---------- 3. Checking answers ---------- */

  /** Runs inside the frame, after the student's code. Tries each check in order and reports back. */
  function report(tests) {
    window.addEventListener("load", async () => {
      const results = [];
      for (const test of tests) {
        window.__fresh();
        try { results.push(Boolean(await test())); } catch { results.push(false); }
      }
      parent.postMessage({ learnResults: results }, "*");
    });
  }

  /** What the checks in the lesson files can use: $, text, click, type, send, wait and logs. */
  const TOOLS = `
    const $ = (selector) => document.querySelector(selector);
    const text = (selector) => $(selector).textContent.trim();
    const click = (selector) => $(selector).click();
    const type = (selector, value) => { const box = $(selector); box.value = value; box.dispatchEvent(new Event("input", { bubbles: true })); box.dispatchEvent(new Event("change", { bubbles: true })); };
    const send = (selector) => $(selector).dispatchEvent(new SubmitEvent("submit", { bubbles: true, cancelable: true }));
    const wait = (time) => new Promise((done) => setTimeout(done, time));
    const logs = window.__logs;`;

  /** Run the code out of sight and answer each question about it with true or false. */
  function test(code, questions) {
    const after = `<script>{${TOOLS}\n(${report})([${questions.map((question) => `async () => (${question})`).join(",\n")}]);}</script>`;

    return new Promise((ready) => {
      const frame = document.createElement("iframe");
      frame.setAttribute("sandbox", "allow-scripts");
      frame.setAttribute("aria-hidden", "true");
      frame.tabIndex = -1;
      frame.style.cssText = "position:fixed;left:-9999px;top:0;width:800px;height:600px;border:0;visibility:hidden";

      const finish = (results) => { removeEventListener("message", hear); clearTimeout(tired); frame.remove(); ready(results); };
      const hear = (event) => { if (event.source === frame.contentWindow && Array.isArray(event.data?.learnResults)) finish(event.data.learnResults); };
      const tired = setTimeout(() => finish(questions.map(() => false)), 5000);

      addEventListener("message", hear);
      frame.srcdoc = pageFor(code, false, after);
      document.body.append(frame);
    });
  }

  window.Runner = { pageFor: (code) => pageFor(code, true), test };
}
