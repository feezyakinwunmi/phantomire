---
title: Touch the page
summary: For thirteen lessons the code has only talked to Segun. Today it talks to everybody.
order: 14
level: 4
minutes: 6
hook: The words change when WE say so. But what about when a finger touches the button?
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
"Aunty Amaka," said Segun. "I can calculate, I can loop, I can filter. But when I show people, they see *black writing on a white box*. When will it look like something?"

"Now," she said. "Remember the house with three workers? The bricklayer has built it. The painter has painted it. You've been outside all this time learning about electricity. Come inside."

```live
<h1>Danfo Dodge</h1>
<p class="shout">...</p>

<script>
  const line = document.querySelector(".shout");
  line.textContent = "Enter with your change o!";
</script>
```

The HTML said `...`. But that isn't what you see! **JavaScript walked into the page and changed the words.**

## Find it, then change it

There are always two steps, and you'll do them ten thousand times:

<figure><img src="../img/lessons/find-change.svg" alt="Step one, a magnifying glass finds one element on the page. Step two, a pencil changes its words" width="720" height="340"></figure>

**1. Find it.** `document` is the whole page. `querySelector` means *"find me the first one that matches this"*. And how do you say which one? **Exactly as you did in CSS.** `".shout"` is a class, `"#score"` is an id, and `"h1"` is a tag. You know this already.

**2. Change it.** `textContent` is the words inside.

If you want *all* of the matching ones, use `querySelectorAll`. It gives you a list, and you know what to do with a list:

```live
<ul>
  <li>Ojota</li>
  <li>Ketu</li>
</ul>

<script>
  const stops = document.querySelectorAll("li");

  for (const stop of stops) {
    stop.textContent = `${stop.textContent} last bus stop!`;
  }
</script>
```

## What else can you change?

| You write | It changes |
|---|---|
| `el.textContent = "Hi"` | The words |
| `el.classList.add("full")` | Puts a uniform on it |
| `el.classList.remove("full")` | Takes it off |
| `el.classList.toggle("full", isFull)` | On if it's true, off if it's false |
| `el.hidden = true` | Hides it |
| `el.src`, `el.alt`, `el.href` | Its attributes |
| `el.dataset.price` | Reads `data-price` from the HTML. It's always a card, not a coin |

Look at the `classList` ones. When the bus is full, Segun wants it to be red. He shouldn't paint it red *from JavaScript*. He should put the uniform called `full` on it, and let **CSS** decide what *full* looks like.

> **JavaScript says *what happened*. CSS says how that looks.** Let everybody do their own job, and Bimpe will never be angry with you.

## "It says null!"

Segun's code was correct. But the red message said *Cannot set properties of null*.

**`null`** means *"I looked, and I didn't find anything."* There are usually two reasons:

1. **The name is wrong.** He wrote `"shout"` and forgot the dot.
2. **He looked too early.** The browser reads from top to bottom. If your script is at the top of the page, it's looking for a paragraph that *hasn't been built yet*. It's like calling a baby's name before the baby is born.

So put your script at the **bottom** of the body. Or use `defer`: *"Come in, but sit down first."* You met it in HTML.

## One rule for safety

There's also something called `innerHTML`. It's like `textContent`, but it can put **real tags** in the page. You'll see it a lot.

Never, ever use it with something that *a person typed*. If a wicked person types some code in the name box, your page will **run it**, for every visitor. (Chinedu from Cybersecurity would like to speak with you.) `textContent` shows it as harmless words.

<details class="think"><summary>Think about it: what on your favourite app is changing without the page reloading?</summary><p>The number of likes. "typing..." in WhatsApp. The seconds on a video. The small red number on the bell. Every one of them is somebody's code saying: find it, then change it. That's really all it is.</p></details>

<p class="keep"><b>Keep this one</b> Find it with querySelector, then change it. null means it wasn't there. And textContent for anything a person typed.</p>
