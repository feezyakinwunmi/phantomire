---
title: Change the page
summary: Reach into the HTML and move things.
order: 14
level: 4
minutes: 14
challenge:
  task: Make this page tell the truth, using JavaScript only. Leave the HTML alone.
  start: |
    <h1 id="title">Loading...</h1>
    <p class="status">Open</p>
    <ul id="menu">
      <li data-left="0">Ofada rice</li>
      <li data-left="7">Fried yam</li>
      <li data-left="0">Goat meat</li>
    </ul>
    <img id="photo" src="img/plate.svg" width="120">

    <style>
      .closed { color: crimson; }
      .gone   { text-decoration: line-through; }
    </style>

    <script>
      // 1. Change the title to  Iya Moria's Kitchen
      // 2. The status should say  Closed  and have the class  closed
      // 3. Every item with none left gets the class  gone
      // 4. Give the photo a description

    </script>
  checks:
  - say: The title is right
    run: text("#title") === "Iya Moria's Kitchen"
  - say: The status says Closed
    run: text(".status") === "Closed"
  - say: And has the class
    run: $(".status").classList.contains("closed")
  - say: Two dishes are crossed out
    run: document.querySelectorAll("#menu .gone").length === 2
  - say: Fried yam is not
    run: '!$("#menu li:nth-child(2)").classList.contains("gone")'
  - say: The photo has a description
    run: $("#photo").alt.trim().length >= 5
  - say: JavaScript did it, not the HTML
    source: <h1 id="title">Loading\.\.\.</h1>\s*<p class="status">Open</p>
quiz:
- q: What does document.querySelector(".price") give you?
  options:
  - Every price
  - The first element with the class price
  - The text of the price
  answer: 1
  why: It takes a CSS selector. Use querySelectorAll for all of them.
- q: Why is textContent safer than innerHTML?
  options:
  - It treats what people typed as plain text
  - It is shorter
  - It works offline
  answer: 0
  why: With innerHTML, someone could type code and your page would run it.
- q: What is the tidy way to change an element's look?
  options:
  - Many style lines in JavaScript
  - Add or remove a class, and let CSS do the rest
  - Write a new page
  answer: 1
  why: The look stays in CSS, and the decision stays in JavaScript.
- q: querySelector returns null. What does that mean?
  options:
  - Nothing matched, or the script ran before the HTML existed
  - The value is zero
  - The page is empty
  answer: 0
  why: Check the spelling, then check that the script comes after the HTML.
---
Until now your code talked only to you. Now it can change what people see.

```live
<h1>Hello</h1>
<p class="line">The old words.</p>

<script>
  const line = document.querySelector(".line");
  line.textContent = "JavaScript wrote this.";
</script>
```

- `document` is the page.
- `querySelector` takes the same selectors as CSS and finds the **first** match.
- `textContent` is the words inside.

## What you can change

| Code | Changes |
|---|---|
| `el.textContent = "Hi"` | the words |
| `el.classList.add("big")` | adds a class |
| `el.classList.remove("big")` | removes it |
| `el.classList.toggle("big", true)` | adds if true, removes if false |
| `el.src`, `el.alt`, `el.href` | attributes |
| `el.hidden = true` | hides it |
| `el.dataset.left` | reads `data-left="..."`. It's always text |

## All of them at once

```live
<ul>
  <li>Garri</li>
  <li>Beans</li>
</ul>

<script>
  const items = document.querySelectorAll("li");

  for (const item of items) {
    item.textContent = `Fresh ${item.textContent}`;
  }
</script>
```

## Where the script goes

The browser reads from top to bottom. A script in the `<head>` runs before the page exists, so it finds nothing. Put it at the end of the body, or use `<script src="app.js" defer></script>`, which waits.

## One safety rule

Never put what a person typed into `innerHTML`. Someone can type code, and your page will run it for every visitor. `textContent` shows it as harmless words.
