/* =====================================================================
   PHANTOMIRE LEARN: everything interactive, in plain JavaScript.
   1 Helpers      2 Home demo     3 Try-it boxes   4 Challenge
   5 Quiz         6 Opening and passing a lesson
   7 Account page and header      8 Home page movement
   Accounts themselves are handled in account.js.
   ===================================================================== */
{
  /** The folder this file lives in, used to find images. */
  const ROOT = new URL(".", document.currentScript.src).href;

  const find = (selector, from = document) => from.querySelector(selector);
  const findAll = (selector, from = document) => [...from.querySelectorAll(selector)];

  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- 1. Helpers ---------- */

  /**
   * Show a learner's code in a frame.
   * The frame is sandboxed, so code typed there cannot touch this site.
   */
  function show(frame, code) {
    if (find("[data-lesson^='javascript/']")) { frame.srcdoc = window.Runner.pageFor(withImages(code)); return; }

    // CSS lessons start from a plain page, so students see what their own styles do.
    const plain = find("[data-lesson^='css/']");
    const base = plain
      ? "<style>body{font-family:system-ui,sans-serif}</style>"
      : "<style>body{font:17px/1.5 system-ui,sans-serif;margin:16px;color:#14121c}h1{font-size:28px;line-height:1.15;margin:0 0 12px}img,video,iframe{max-width:100%;height:auto}</style>";
    frame.srcdoc = "<!doctype html>" + base + withImages(code);
  }

  /** Point the lesson pictures at this site's folder. */
  const withImages = (code) => code.replace(/(src="|url\(["']?)img\//g, `$1${ROOT}img/`);

  /** Wait until typing pauses before redrawing. */
  function later(work, wait = 250) {
    let timer;
    return () => { clearTimeout(timer); timer = setTimeout(work, wait); };
  }

  /* ---------- 2. Home demo ---------- */

  const DEMO = [
    '<h1>Iya Bola Foods</h1>',
    '<img src="img/plate.svg">',
    '<p>Hot jollof, every day',
    'from 11am to 8pm.</p>',
    '',
    '<ul>',
    '  <li>Jollof rice</li>',
    '  <li>Fried plantain</li>',
    '</ul>',
    '',
    '<a href="#">Order now</a>',
  ].join("\n");

  function startDemo() {
    const stage = find("[data-demo]");
    if (!stage) return;

    const box = find("textarea", stage);
    const frame = find("iframe", stage);
    const draw = () => show(frame, box.value);

    let place = 0;
    let taken = false; // true once the visitor starts typing

    box.addEventListener("pointerdown", () => {
      if (!taken && place < DEMO.length) box.value = DEMO;
      taken = true;
      draw();
    });
    box.addEventListener("focus", () => { if (!taken) { box.value = DEMO; taken = true; draw(); } });
    box.addEventListener("input", later(draw));

    if (calm.matches) { box.value = DEMO; taken = true; draw(); return; }

    // Type one character at a time. Redraw the page at the end of each line.
    const type = () => {
      if (taken || !box.isConnected) return;

      place += 1;
      box.value = DEMO.slice(0, place);

      const lineDone = DEMO[place] === "\n" || place === DEMO.length;
      if (lineDone) draw();
      if (place < DEMO.length) setTimeout(type, lineDone ? 240 : 26);
    };

    // Wait until the editor is on screen before typing.
    const watcher = new IntersectionObserver(([item]) => {
      if (item.isIntersecting) { watcher.disconnect(); type(); }
    }, { threshold: 0.35 });
    watcher.observe(stage);
  }

  /* ---------- 3. Try-it boxes ---------- */

  /**
   * In a lesson, a code block marked ```live becomes an editor
   * with its result beside it.
   */
  function startEditors() {
    findAll("pre > code.language-live, pre[data-language=live] > code").forEach((block, number) => {
      const first = block.textContent.trimEnd();
      const lines = first.split("\n").length;
      const isChallenge = Boolean(block.closest("[data-challenge]"));

      const box = document.createElement("div");
      box.className = "try";
      box.innerHTML = `
        <div class="try-bar"><span>${isChallenge ? "Your answer" : "Change the code and watch"}</span><button type="button">Start again</button></div>
        <textarea spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Code editor ${number + 1}"></textarea>
        <iframe title="Result ${number + 1}" sandbox="allow-scripts${find("[data-lesson^='javascript/']") ? " allow-forms" : ""}" loading="lazy"></iframe>`;

      const area = find("textarea", box);
      const frame = find("iframe", box);
      const draw = () => show(frame, area.value);

      area.id = `try-${number + 1}`;
      area.rows = Math.min(Math.max(lines + 1, isChallenge ? 14 : 6), 26);
      area.value = first;
      area.addEventListener("input", later(draw));

      find("button", box).addEventListener("click", () => { area.value = first; draw(); area.dispatchEvent(new Event("input")); });

      block.parentElement.replaceWith(box);
      draw();
    });
  }

  /* ---------- 4. Challenge ---------- */

  /** Does the learner's code satisfy one check? The checks are written in each lesson file. */
  function satisfies(check, page, code) {
    if (check.source) return new RegExp(check.source).test(code);

    let found = [...page.querySelectorAll(check.find)];
    if (check.text) {
      const pattern = new RegExp(check.text, "i");
      found = found.filter((element) => pattern.test(element.textContent));
    }
    for (const name of ["alt", "title", "content"]) {
      if (check[name]) found = found.filter((element) => (element.getAttribute(name) ?? "").trim().length >= check[name]);
    }
    if (check.contentMax) found = found.filter((element) => element.getAttribute("content").length <= check.contentMax);

    if (check.absent) return found.length === 0;
    if (check.sameName && new Set(found.map((element) => element.getAttribute("name"))).size !== 1) return false;

    const needed = check.count ?? 1;
    return check.exact ? found.length === needed : found.length >= needed;
  }

  /* ----- CSS lessons: draw the page out of sight, then measure it ----- */

  /** Draw the code on a hidden screen of this width. Scripts cannot run in it. */
  function drawAt(width, code) {
    let frame = find(`iframe[data-ruler="${width}"]`);
    if (!frame) {
      frame = document.createElement("iframe");
      frame.dataset.ruler = width;
      frame.setAttribute("sandbox", "allow-same-origin");
      frame.setAttribute("aria-hidden", "true");
      frame.tabIndex = -1;
      frame.style.cssText = `position:fixed;left:-9999px;top:0;width:${width}px;height:900px;border:0;visibility:hidden`;
      find("[data-challenge]").append(frame);
    }
    return new Promise((ready) => {
      frame.onload = () => ready(frame.contentDocument);
      frame.srcdoc = "<!doctype html>" + withImages(code);
    });
  }

  /** The brightness of a colour, from 0 (black) to 1 (white), as contrast rules define it. */
  function brightness([r, g, b]) {
    const part = (value) => { const v = value / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    return 0.2126 * part(r) + 0.7152 * part(g) + 0.0722 * part(b);
  }

  function contrastOf(element, look) {
    const numbers = (colour) => colour.match(/[\d.]+/g).map(Number);
    let behind = element;
    while (behind && (numbers(look(behind).backgroundColor)[3] ?? 1) < 0.5) behind = behind.parentElement;
    const [light, dark] = [brightness(numbers(look(element).color)), brightness(behind ? numbers(look(behind).backgroundColor) : [255, 255, 255])].sort((a, b) => b - a);
    return (light + 0.05) / (dark + 0.05);
  }

  /** Does the drawn page satisfy one check? */
  function measures(check, page) {
    const look = (element) => page.defaultView.getComputedStyle(element);
    const place = (element) => element.getBoundingClientRect();
    const between = (value) => Number.isFinite(value) && value >= (check.min ?? -Infinity) && value <= (check.max ?? Infinity);
    const found = [...page.querySelectorAll(check.find)];
    const screen = page.documentElement;

    if (check.fits) return screen.scrollWidth <= screen.clientWidth + 1;

    if (check.row || check.notRow) {
      // Two things share a row when the middle of one is level with some part of the other
      const level = (a, b) => { const middle = (place(b).top + place(b).bottom) / 2; return middle >= place(a).top && middle <= place(a).bottom; };
      const most = Math.max(0, ...found.map((each) => found.filter((other) => level(each, other)).length));
      return check.row ? most >= check.row : found.length > 0 && most < check.notRow;
    }

    const good = found.filter((element) => {
      if (check.centred) return place(element).left > 1 && Math.abs(place(element).left - (screen.clientWidth - place(element).right)) <= 2;
      if (check.contrast) return contrastOf(element, look) >= check.contrast;
      if (check.box) return between(place(element)[check.box]);
      if (check.wider) return between(place(element).width / place(page.querySelector(check.wider)).width);
      if (check.gapAbove) return place(element).top - place(element.previousElementSibling).bottom >= check.gapAbove;
      if (check.ratio) {
        const [top, bottom] = check.ratio.split("/").map((name) => (name === "width" || name === "height" ? place(element)[name] : parseFloat(look(element).getPropertyValue(name))));
        return between(top / bottom);
      }
      const value = look(element).getPropertyValue(check.prop);
      if (check.is) return new RegExp(check.is).test(value);
      if (check.not) return !new RegExp(check.not).test(value);
      return between(parseFloat(value));
    });
    return good.length >= (check.count ?? 1);
  }

  const isMeasured = (check) => ["prop", "box", "ratio", "contrast", "row", "notRow", "wider", "gapAbove", "centred", "fits"].some((name) => check[name]);

  /* ----- Writing lessons ----- */

  const wordsIn = (text) => text.trim().split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
  const linesIn = (text) => text.split("\n").map((line) => line.trim()).filter(Boolean);

  const numbersIn = (text) => (text.replace(/,(?=\d{3})/g, "").match(/-?\d+(\.\d+)?/g) ?? []).map(Number);

  /** Do the student's own words satisfy one check? Empty boxes never pass. */
  function reads(check, answers) {
    const texts = check.field.map((number) => answers[number - 1].trim());
    if (texts.some((text) => !text)) return false;
    if (check.different && new Set(texts.map((text) => text.toLowerCase())).size < texts.length) return false;

    return texts.every((text) => {
      const lines = linesIn(text);
      const words = wordsIn(text);
      const tags = (text.match(/#[\p{L}\p{N}_]+/gu) ?? []).length;

      return (check.equals === undefined || numbersIn(text).some((number) => Math.abs(number - check.equals) <= (check.near ?? 0.001)))
        && (!check.atLeast || numbersIn(text).some((number) => number >= check.atLeast))
        && (!check.formula || new RegExp(check.formula).test(text.replace(/\s+/g, "").replace(/;/g, ",").toUpperCase()))
        && (!check.pick || text === check.pick)
        && (!check.minWords || words >= check.minWords)
        && (!check.maxWords || words <= check.maxWords)
        && (!check.minLines || lines.length >= check.minLines)
        && (!check.minLine || lines.every((line) => wordsIn(line) >= check.minLine))
        && (!check.maxLine || lines.every((line) => wordsIn(line) <= check.maxLine))
        && (!check.maxSentence || text.split(/[.!?\n]+/).every((sentence) => wordsIn(sentence) <= check.maxSentence))
        && (!check.text || new RegExp(check.text, "iu").test(text))
        && (!check.absent || !new RegExp(check.absent, "iu").test(text))
        && (!check.linesWith || lines.filter((line) => new RegExp(check.linesWith, "iu").test(line)).length >= check.min)
        && (!check.hashtags || (tags >= check.min && tags <= check.max))
        && (!check.notCaps || !(/\p{L}{3}/u.test(text) && text === text.toUpperCase()));
    });
  }

  /* ----- Marking ----- */

  /** Marks the challenge while the learner types. Returns a function that says if it is done. */
  function startChallenge(changed) {
    const part = find("[data-challenge]");
    const areas = findAll("textarea, select", part);
    const note = find(".challenge-note", part);
    const checks = JSON.parse(part.dataset.challenge);
    const lines = findAll(".checks li", part);
    const writing = Boolean(find(".write", part));
    let done = false;
    let turn = 0;

    if (writing) startWriting(part, areas);

    /** One true or false for each check. */
    const markAll = async () => {
      if (writing) return checks.map((check) => reads(check, areas.map((area) => area.value)));

      const code = areas[0].value;
      const page = new DOMParser().parseFromString(code, "text/html");
      const widths = [...new Set(checks.filter(isMeasured).map((check) => check.width ?? 800))];
      const ran = checks.some((check) => check.run) ? await window.Runner.test(withImages(code), checks.filter((check) => check.run).map((check) => check.run)) : [];
      const drawn = Object.fromEntries(await Promise.all(widths.map(async (width) => [width, await drawAt(width, code)])));
      return checks.map((check) => (check.run ? ran.shift() : isMeasured(check) ? measures(check, drawn[check.width ?? 800]) : satisfies(check, page, code)));
    };

    const mark = async () => {
      const mine = ++turn;
      const results = await markAll();
      if (mine !== turn || !part.isConnected) return; // the student typed again while we were measuring

      lines.forEach((line, i) => line.classList.toggle("ok", results[i]));
      const left = results.filter((ok) => !ok).length;
      done = left === 0;
      note.textContent = done ? "Challenge done." : `${left} of ${checks.length} still to do.`;
      changed();
    };

    areas.forEach((area) => area.addEventListener("input", later(mark, 300)));
    mark();
    return () => done;
  }

  /** Word counts, a copy button, and a draft kept on this device so nothing is lost. */
  function startWriting(part, areas) {
    const name = `learn-draft:${find("[data-lesson]").dataset.lesson}`;
    try { JSON.parse(localStorage.getItem(name))?.forEach((text, i) => { if (areas[i]) areas[i].value = text; }); } catch { /* start empty */ }

    const count = (area) => { if (!area.nextElementSibling) return; const n = wordsIn(area.value); find(".write-count", area.parentElement).textContent = n === 1 ? "1 word" : `${n} words`; };
    areas.forEach((area) => {
      count(area);
      area.addEventListener("input", () => {
        count(area);
        try { localStorage.setItem(name, JSON.stringify(areas.map((each) => each.value))); } catch { /* storage blocked */ }
      });
    });

    // Tabs and new lines paste into a spreadsheet as cells
    const table = find("[data-copy-table]", part);
    table?.addEventListener("click", async () => {
      const text = findAll("tr:not(.letters)", part).map((row) => findAll("th, td:not(.number)", row).map((cell) => cell.textContent.trim()).join("\t")).join("\n");
      try { await navigator.clipboard.writeText(text); table.textContent = "Copied. Paste it into cell A1"; } catch { table.textContent = "Copying is blocked here. Select the table instead."; }
      setTimeout(() => { table.textContent = "Copy the table into a sheet"; }, 3000);
    });

    const copy = find("[data-copy]", part);
    copy.addEventListener("click", async () => {
      const text = areas.map((area) => `${find("label", area.parentElement).textContent}\n${area.value.trim()}`).join("\n\n");
      try { await navigator.clipboard.writeText(text); copy.textContent = "Copied"; } catch { copy.textContent = "Copying is blocked here. Select the words instead."; }
      setTimeout(() => { copy.textContent = "Copy my answers"; }, 2500);
    });
  }

  /* ---------- 5. Quiz ---------- */

  const shuffle = (parent, items) => items.map((item) => [Math.random(), item]).sort((a, b) => a[0] - b[0]).forEach(([, item]) => parent.insertBefore(item, find(".why", parent)));

  /** All answers must be right. A failed try mixes the options again. */
  function startQuiz(changed) {
    const form = find("[data-quiz]");
    const note = find(".quiz-note", form);
    const questions = findAll("fieldset", form);
    let done = false;
    let attempts = 0;

    const mix = () => questions.forEach((question) => shuffle(question, findAll("label", question)));
    mix();

    form.addEventListener("change", (event) => event.target.closest("fieldset").classList.remove("missed"));

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (done) return;
      attempts += 1;

      const missed = questions.filter((question) => find("input:checked", question)?.value !== question.dataset.answer);
      questions.forEach((question) => question.classList.toggle("missed", missed.includes(question)));

      if (missed.length) {
        note.textContent = `${questions.length - missed.length} of ${questions.length} right. Look at the marked ones, read that part again, then try once more.`;
        missed.forEach((question) => { const picked = find("input:checked", question); if (picked) picked.checked = false; });
        mix();
        missed[0].scrollIntoView({ block: "center" });
        return;
      }

      done = true;
      note.textContent = "All correct.";
      questions.forEach((question) => { question.disabled = true; question.classList.add("right"); find(".why", question).hidden = false; });
      find("button", form).hidden = true;
      changed();
    });

    return { done: () => done, attempts: () => Math.max(attempts, 1) };
  }

  /* ---------- 6. Opening and passing a lesson ---------- */

  const button = (text, href) => Object.assign(document.createElement("a"), { className: "btn", textContent: text, href });

  async function startLesson() {
    const lesson = find("[data-lesson]");
    if (!lesson) return;

    const id = lesson.dataset.lesson;
    const gate = find("[data-gate]");
    const body = find("[data-body]");
    const links = findAll(".side a", lesson);

    if (innerWidth < 900) find(".side", lesson).open = false;

    const say = (text, ...actions) => {
      const line = document.createElement("p");
      line.textContent = text;
      gate.replaceChildren(line, ...actions);
    };

    let me;
    try {
      me = await window.Account.me();
    } catch (problem) {
      const again = Object.assign(document.createElement("button"), { className: "btn", type: "button", textContent: "Try again" });
      again.addEventListener("click", startLesson);
      return say(problem.message, again);
    }

    if (!me) {
      try { sessionStorage.setItem("learn-next", id); } catch { /* they will start from the courses */ }
      return say("Create a free account or log in to open this lesson.", button("Create free account", `${ROOT}join.html`), Object.assign(button("Log in", `${ROOT}join.html#login`), { className: "btn second" }));
    }

    // A lesson is open when every lesson before it has been passed.
    const order = links.map((link) => link.dataset.id);
    const firstOpen = order.findIndex((each) => !me.passed.includes(each));
    const reached = firstOpen === -1 ? order.length : firstOpen;

    links.forEach((link, i) => {
      link.classList.toggle("done", me.passed.includes(link.dataset.id));
      link.classList.toggle("locked", i > reached);
    });

    if (order.indexOf(id) > reached) {
      return say("This lesson is still locked. Pass the ones before it first.", button(`Go to: ${links[reached].textContent.trim()}`, links[reached].getAttribute("href")));
    }

    gate.hidden = true;
    body.hidden = false;
    window.Account.open(id);
    startEditors();

    const turn = find("[data-turn]");
    if (me.passed.includes(id)) turn.hidden = false;

    let saving = false;
    const changed = async () => {
      if (!challengeDone || !challengeDone() || !quiz.done() || saving || !turn.hidden) return;
      saving = true;
      try {
        await window.Account.pass(id, quiz.attempts());
        turn.hidden = false;
        turn.scrollIntoView({ block: "center" });
        links[order.indexOf(id)].classList.add("done");
        links[order.indexOf(id) + 1]?.classList.remove("locked");
      } catch (problem) {
        const again = Object.assign(document.createElement("button"), { className: "btn", type: "button", textContent: "Save again" });
        again.addEventListener("click", changed);
        find(".quiz-note").replaceChildren(`${problem.message} `, again);
      } finally {
        saving = false;
      }
      return undefined;
    };

    let challengeDone;
    const quiz = startQuiz(() => {
      if (!challengeDone()) find(".quiz-note").textContent = "All correct. Now finish the challenge above to open the next lesson.";
      changed();
    });
    challengeDone = startChallenge(changed);
  }

  /* ---------- 7. Account page and header ---------- */

  async function startAccount() {
    const link = find("[data-me]");
    const page = find(".join");

    // The sign-up page works even when nobody is logged in.
    if (page) startJoin(page);

    // Hide the form while the profile loads, so it does not flash.
    if (page) page.hidden = window.Account.saved();
    const me = await window.Account.me().catch(() => null);
    if (page) page.hidden = Boolean(me);
    if (!me) return;

    link.textContent = me.name.split(" ")[0];

    showProgress(me);
    if (page) showProfile(me);
  }

  /* ----- Progress, used by the landing page and the profile ----- */

  /** How far the student is in each course, with the course they studied last first. */
  function progressIn(outline, me) {
    const opened = window.Account.opened();
    const last = [...new Set([...opened, ...me.passed.map((id) => id.split("/")[0]).reverse()])];

    return Object.entries(outline).map(([id, course]) => {
      const done = course.lessons.filter(([lesson]) => me.passed.includes(lesson)).length;
      return {
        id,
        name: course.name,
        total: course.lessons.length,
        done,
        percent: Math.round((done / course.lessons.length) * 100),
        started: done > 0 || opened.includes(id),
        next: course.lessons.find(([lesson]) => !me.passed.includes(lesson)),
        first: course.lessons[0],
      };
    }).sort((a, b) => (last.indexOf(a.id) + 1 || 99) - (last.indexOf(b.id) + 1 || 99));
  }

  /** Make an element: make("p", { className: "x", textContent: "Hi" }, child, child) */
  function make(tag, details = {}, ...children) {
    const element = Object.assign(document.createElement(tag), details);
    element.append(...children);
    return element;
  }

  function bar({ done, total }) {
    const fill = make("i");
    fill.style.width = `${(done / total) * 100}%`;
    return make("i", { className: "bar" }, fill);
  }

  const photo = (id) => make("img", { src: `${ROOT}img/${id}.webp`, alt: "", width: 760, height: 507 });
  const lessonLink = ([id]) => `${ROOT}${id}.html`;

  /** Landing page: "Continue studying", and small bars on the course cards. */
  function showProgress(me) {
    const section = find("[data-carry]");
    if (!section) return;

    const courses = progressIn(JSON.parse(section.dataset.carry), me).filter((course) => course.started);
    const open = courses.filter((course) => course.next);

    find("ul", section).replaceChildren(...open.map((course) => make("li", {},
      make("a", { href: lessonLink(course.next) },
        photo(course.id),
        make("span", {},
          make("b", { textContent: course.name }),
          make("small", { textContent: `Next: ${course.next[1]}` }),
          bar(course),
          make("small", { textContent: `${course.percent}% done, ${course.done} of ${course.total} lessons` }))))));
    section.hidden = !open.length;

    const resume = find("[data-resume]");
    if (open.length) { resume.textContent = "Continue learning"; resume.href = lessonLink(open[0].next); }

    courses.forEach((course) => {
      const foot = find(`.card-${course.id} .card-foot`);
      foot.replaceChildren(make("b", { className: "go", textContent: course.next ? "Continue" : "Finished" }), make("span", { textContent: `${course.percent}% done` }));
      if (course.next) find(`.card-${course.id} a`).href = lessonLink(course.next);
      foot.after(bar(course));
    });
  }

  /* ----- The profile ----- */

  /** One name for a day in the student's own time, such as 2027-1-14. */
  const dayName = (date) => `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  const daysAgo = (number) => { const date = new Date(); date.setDate(date.getDate() - number); return date; };

  /** Days studied in a row. Today does not break it until the day is over. */
  function streakOf(days) {
    let from = days.has(dayName(daysAgo(0))) ? 0 : 1;
    let streak = 0;
    while (days.has(dayName(daysAgo(from)))) { streak++; from++; }
    return streak;
  }

  function showProfile(me) {
    const page = find("[data-profile]");
    const courses = progressIn(JSON.parse(page.dataset.profile), me);
    const days = new Set(me.days.map((day) => dayName(new Date(day))));

    page.hidden = false;
    if (!me.known) return askDetails(page);
    document.title = `${me.name.split(" ")[0]} | Phantomire Learn`;

    /* The card */
    const school = (name) => { find("[data-my-school]").textContent = name || "Add your school below"; };
    find("[data-my-name]").textContent = me.name;
    school(me.campus);
    find("[data-my-letters]").textContent = me.name.split(/\s+/).slice(0, 2).map((name) => name[0]).join("").toUpperCase();
    find("[data-my-since]").textContent = me.since ? `Student since ${new Date(me.since).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}` : "";

    /* What to do next */
    const next = courses.find((course) => course.started && course.next) ?? courses.find((course) => course.id === me.wanted) ?? courses.find((course) => course.next);
    const card = find("[data-next-up]");
    if (next) {
      card.href = lessonLink(next.next);
      find("img", card).src = `${ROOT}img/${next.id}.webp`;
      find("small", card).textContent = next.started ? `${next.name}, lesson ${next.done + 1} of ${next.total}` : `Start with ${next.name}`;
      find("b", card).textContent = next.next[1];
      find(".bar i", card).style.width = `${(next.done / next.total) * 100}%`;
      find("em", card).textContent = next.started ? "Continue" : "Start";
    } else {
      card.hidden = true;
    }

    /* The three numbers */
    const total = me.passed.length;
    const fill = (name, number, one, many) => { find(`[data-${name}]`).textContent = number; find(`[data-${name}-word]`).textContent = number === 1 ? one : many; };
    fill("total", total, "lesson passed", "lessons passed");
    fill("streak", streakOf(days), "day in a row", "days in a row");
    fill("finished", courses.filter((course) => !course.next).length, "course done", "courses done");

    /* This week, ending today */
    find("[data-week]").replaceChildren(...[6, 5, 4, 3, 2, 1, 0].map((ago) => {
      const date = daysAgo(ago);
      const count = me.days.filter((day) => dayName(new Date(day)) === dayName(date)).length;
      const label = date.toLocaleDateString("en-GB", { weekday: "long" });
      return make("li", { className: count ? "studied" : "", title: `${label}: ${count === 1 ? "1 lesson" : `${count} lessons`}` },
        make("b", { textContent: count || "" }),
        make("span", { textContent: ago ? label.slice(0, 3) : "Today" }));
    }));

    /* The courses they have started */
    const started = courses.filter((course) => course.started);
    find("[data-no-courses]").hidden = started.length > 0;
    find("[data-more-courses]").hidden = !started.length;
    find("[data-my-courses]").replaceChildren(...started.map((course) => make("li", { className: course.next ? "" : "finished" },
      make("a", { href: lessonLink(course.next ?? course.first) },
        photo(course.id),
        make("span", {}, make("b", { textContent: course.name }), bar(course)),
        make("small", { textContent: course.next ? `${course.percent}%` : "Finished" }),
        make("em", { textContent: course.next ? "Continue" : "Revise" })))));

    /* Share */
    const studying = courses.filter((course) => course.done).map((course) => course.name);
    const link = "It’s free, and you can do it on your phone. Come and learn with me: https://learn.phantomiretechnologies.com";
    const message = total
      ? `I’ve passed ${total === 1 ? "1 lesson" : `${total} lessons`} on Phantomire Learn (${studying.join(", ")}). ${link}`
      : `I just joined Phantomire Learn. ${link}`;
    find("[data-share]").href = `https://wa.me/?text=${encodeURIComponent(message)}`;

    /* Details */
    const form = find("#details-form");
    form.campus.value = me.campus;
    form.wants_live_class.checked = me.liveClass;
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const note = find(".form-note", form);
      const campus = form.campus.value.trim();
      note.textContent = "Saving...";
      try {
        await window.Account.update({ campus: campus || null, wants_live_class: form.wants_live_class.checked });
        school(campus);
        note.textContent = "Saved.";
      } catch (problem) {
        note.textContent = problem.message;
      }
    });
  }

  /** For a login without student details, such as the admin's. Nothing can be saved until these are added. */
  function askDetails(page) {
    const form = find("#missing-form");
    findAll(".profile-side, .profile-main", page).forEach((part) => { part.hidden = true; });
    find("[data-missing]").hidden = false;

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const note = find(".form-note", form);
      if (!form.reportValidity()) return;
      note.textContent = "Saving...";
      try {
        await window.Account.complete({ full_name: form.full_name.value.trim(), whatsapp: form.whatsapp.value.trim(), campus: form.campus.value.trim(), agreed: form.agreed.checked });
        location.reload();
      } catch (problem) {
        note.textContent = problem.message;
      }
    });
    findAll("[data-leave]", page).forEach((part) => part.addEventListener("click", () => find("[data-logout]").click()));
  }

  function startJoin(page) {
    const signup = find("#signup-form");
    const login = find("#login-form");
    const card = find(".id-card");
    const steps = findAll("[data-step]", signup);
    const next = find("[data-next]", signup);
    const noteOf = (form) => find(".form-note", form);
    let at = 0;

    const picked = () => find("[name=interested_in]:checked", signup);
    const firstName = () => signup.full_name.value.trim().split(/\s+/)[0];

    /* ----- Switch between signing up and logging in ----- */
    const show = (which) => {
      signup.hidden = which !== "signup";
      login.hidden = which !== "login";
      find("[data-side]").hidden = which !== "signup";
      find("[data-login-art]").hidden = which !== "login";
      page.classList.toggle("logging-in", which === "login");
      document.title = which === "login" ? "Log in | Phantomire Learn" : "Create your free account | Phantomire Learn";
      const other = which === "login" ? ["New here? ", "Create an account", "signup"] : ["Already have an account? ", "Log in", "login"];
      const change = Object.assign(document.createElement("button"), { type: "button", textContent: other[1] });
      change.addEventListener("click", () => show(other[2]));
      find("[data-switch]").replaceChildren(other[0], change);
    };
    show(location.hash === "#login" ? "login" : "signup");

    /* ----- The student card copies the answers ----- */
    const fillCard = () => {
      find("[data-card-name]").textContent = signup.full_name.value.trim() || "Your name here";
      find("[data-card-school]").textContent = signup.campus.value.trim() || "Your school";
      find("[data-card-course]").textContent = picked().dataset.name;
      find("[data-card-photo]").src = `${ROOT}img/${picked().value}.webp`;
      findAll("[data-hey]", page).forEach((part) => { part.textContent = firstName() ? `, ${firstName()}` : ""; });
      findAll("[data-school]", signup).forEach((chip) => chip.classList.toggle("on", chip.dataset.school === signup.campus.value));
    };
    const nudge = () => { card.classList.remove("changed"); void card.offsetWidth; card.classList.add("changed"); };

    signup.addEventListener("input", (event) => {
      event.target.classList.remove("wrong");
      noteOf(signup).textContent = "";
      fillCard();
      if (event.target.type === "radio") nudge();
    });
    findAll("[data-school]", signup).forEach((chip) => chip.addEventListener("click", () => {
      signup.campus.value = chip.dataset.school;
      fillCard();
      nudge();
    }));
    findAll("[data-peek]", page).forEach((press) => press.addEventListener("click", () => {
      const box = press.form.password;
      const hidden = box.type === "password";
      box.type = hidden ? "text" : "password";
      press.textContent = hidden ? "Hide" : "Show";
      press.setAttribute("aria-pressed", String(hidden));
    }));

    /* ----- Moving between the steps ----- */
    const go = (to) => {
      signup.classList.toggle("backwards", to < at);
      const moved = to !== at;
      at = to;
      steps.forEach((step, i) => { step.hidden = i !== at; });
      findAll(".steps li", signup).forEach((bar, i) => bar.classList.toggle("on", i <= at));
      find("[data-step-count]").textContent = `${at + 1} of ${steps.length}`;
      find("[data-back]").hidden = at === 0;
      next.textContent = at === steps.length - 1 ? "Open my account" : "Next";
      noteOf(signup).textContent = "";
      if (moved) find("legend", steps[at]).focus();
    };
    find("[data-back]").addEventListener("click", () => go(at - 1));

    /** The first answer in this part that is missing or wrong, with a friendly note. */
    const problemIn = (part, form) => {
      findAll("input", part).forEach((input) => input.classList.remove("wrong"));
      const wrong = findAll("input", part).find((input) => !input.checkValidity() || (input.id === "whatsapp" && input.value.replace(/\D/g, "").length < 10));
      if (!wrong) return false;
      wrong.classList.add("wrong");
      noteOf(form).textContent = wrong.dataset.wrong;
      wrong.focus();
      return true;
    };

    /** Send something, showing that it is busy and any problem that comes back. */
    const send = async (form, work) => {
      const press = find("button[type=submit]", form);
      const note = noteOf(form);
      press.disabled = true;
      note.classList.add("busy");
      note.textContent = "One moment...";
      try {
        await work();
        note.textContent = "";
        return true;
      } catch (problem) {
        // A used number or email is fixed on step three
        window.turnstile?.reset(); // each robot check works once
        if (form === signup && /number|email/i.test(problem.message)) go(2);
        note.textContent = problem.message;
        return false;
      } finally {
        note.classList.remove("busy");
        press.disabled = false;
      }
    };

    /** The lesson they were trying to open before they came here, if any. */
    const wantedLesson = () => {
      let lesson = "";
      try { lesson = sessionStorage.getItem("learn-next") ?? ""; sessionStorage.removeItem("learn-next"); } catch { /* none */ }
      return /^[a-z-]+\/[a-z0-9-]+$/.test(lesson) ? `${ROOT}${lesson}.html` : "";
    };

    /* ----- Create the account ----- */
    signup.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (problemIn(steps[at], signup)) return;
      if (at < steps.length - 1) { nudge(); return go(at + 1); }

      const text = (name) => signup[name].value.trim();
      const made = await send(signup, async () => {
        if (signup.robot.checked) throw new Error("We could not check your form. Please reload the page and try again."); // a robot ticked the hidden box
        await window.Account.signUp({
          full_name: text("full_name"),
          whatsapp: text("whatsapp"),
          email: text("email"),
          password: signup.password.value,
          campus: text("campus"),
          interested_in: picked().value,
          ambassador_code: text("ambassador_code"),
          wants_live_class: signup.wants_live_class.checked,
          agreed: signup.agreed.checked,
          robot_check: window.turnstile?.getResponse() ?? "",
        });
      });
      if (!made) return;

      const first = picked().dataset.first;
      signup.hidden = true;
      find("[data-switch]").hidden = true;
      find("[data-me]").textContent = firstName();
      find("[data-done-line]").textContent = first
        ? "Your card is ready. The first lesson is short, so why not now?"
        : `We will message you when ${picked().dataset.name} opens. You can start another course today.`;
      find("[data-done-link]").href = wantedLesson() || (first ? `${ROOT}${first}.html` : `${ROOT}index.html#courses`);
      if (!first) find("[data-done-link]").textContent = "See the open courses";
      find("[data-done]").hidden = false;
      find("[data-done] h1").focus();
      card.classList.add("stamped");
    });

    /* ----- Log in ----- */
    login.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (problemIn(login, login)) return;
      if (!(await send(login, () => window.Account.logIn(login.email.value, login.password.value)))) return;

      const link = Object.assign(document.createElement("a"), { href: wantedLesson() || `${ROOT}index.html#courses` });
      document.body.append(link);
      link.click();
      link.remove();
    });

    find("[data-logout]").addEventListener("click", async () => {
      await window.Account.logOut();
      location.reload();
    });

    /* ----- Start: join#css picks CSS, and join?ref=CODE fills in the ambassador's code ----- */
    const wanted = findAll("[name=interested_in]", signup).find((option) => option.value === location.hash.slice(1));
    if (wanted) wanted.checked = true;
    signup.ambassador_code.value = new URLSearchParams(location.search).get("ref")?.slice(0, 30) ?? "";
    if (signup.ambassador_code.value) find("[data-code]").open = true;
    fillCard();
    go(0);
  }

  /* ---------- 8. Home page: filters, hero movement, scroll reveal ---------- */

  function startFilters() {
    const buttons = findAll("[data-filter]");

    buttons.forEach((press) => press.addEventListener("click", () => {
      buttons.forEach((each) => each.setAttribute("aria-pressed", String(each === press)));

      const group = press.dataset.filter;
      findAll(".card").forEach((card) => { card.hidden = group !== "all" && card.dataset.group !== group; });
    }));
  }

  /** The floating pieces drift gently away from the mouse. Mouse only, never on touch. */
  function startParallax() {
    const hero = find("[data-parallax]");
    if (!hero || calm.matches || !matchMedia("(pointer: fine)").matches) return;

    hero.addEventListener("pointermove", (event) => {
      hero.style.setProperty("--x", (event.clientX / innerWidth - 0.5).toFixed(3));
      hero.style.setProperty("--y", (event.clientY / innerHeight - 0.5).toFixed(3));
    });
    findAll("[data-depth]", hero).forEach((piece) => piece.style.setProperty("--depth", `${piece.dataset.depth}px`));
  }

  function startReveal() {
    if (calm.matches || !("IntersectionObserver" in window)) return;

    const watcher = new IntersectionObserver((items) => {
      items.filter((item) => item.isIntersecting).forEach((item) => {
        item.target.classList.add("seen");
        watcher.unobserve(item.target);
      });
    }, { rootMargin: "0px 0px -8% 0px" });

    findAll(".card, .catalog-head, .tryout-copy, .together-card, .faq h2, .faq details").forEach((part) => {
      part.classList.add("rise");
      watcher.observe(part);
    });
  }

  function start() {
    startDemo();
    startFilters();
    startParallax();
    startReveal();
    startAccount();
    startLesson();
  }

  window.startLearn = start;
  start();
}
