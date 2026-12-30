---
title: Make it remember
summary: Bola refreshed the page. His high score disappeared. He didn't speak to Segun until evening.
order: 18
level: 5
minutes: 6
hook: Segun's cousin in Abuja wants to see the scores too. But they're stuck inside Bola's phone.
challenge:
  task: Make this to-do list remember itself.
  start: |
    <form id="form">
      <input id="task" aria-label="New task">
      <button>Add</button>
    </form>
    <ul id="list"></ul>

    <script>
      // Save under the name  "tasks"
      let tasks = [];

      function draw() {
        const items = tasks.map((task) => {
          const item = document.createElement("li");
          item.textContent = task;
          return item;
        });
        document.querySelector("#list").replaceChildren(...items);
      }

      document.querySelector("#form").addEventListener("submit", (event) => {
        event.preventDefault();
        // 1. Add the task, unless it is empty
        // 2. Save, draw, and empty the box
      });

      // 3. At the start, tasks should come from what was saved
      draw();
    </script>
  checks:
    - say: Adding shows it on the page
      run: (type("#task", "Buy data"), send("#form"), document.querySelectorAll("#list li").length === 1 && text("#list li") === "Buy data")
    - say: An empty task is ignored
      run: (type("#task", "  "), send("#form"), document.querySelectorAll("#list li").length === 1)
    - say: The box is emptied after adding
      run: (type("#task", "Read"), send("#form"), $("#task").value === "")
    - say: Both are saved as a list
      run: JSON.stringify(JSON.parse(localStorage.getItem("tasks"))) === '["Buy data","Read"]'
    - say: The saved list is read at the start
      source: localStorage\.getItem\(\s*["'`]tasks
    - say: The first visit works, when nothing is saved
      source: JSON\.parse\([\s\S]*?(\?\?|\|\|)
quiz:
  - q: What can localStorage hold?
    options:
      - Only text
      - Anything
      - Only numbers
    answer: 0
    why: Lists and objects must be turned into text with JSON.stringify first.
  - q: Where is it saved?
    options:
      - On your server
      - In that browser, on that device
      - In the person's email
    answer: 1
    why: Open the site on another phone and it won't be there.
  - q: Which of these must never go there?
    options:
      - A favourite colour
      - A password or card number
      - A shopping list
    answer: 1
    why: Any script on the page can read it.
  - q: getItem finds nothing. What do you get?
    options:
      - '""'
      - 'null'
      - An error
    answer: 1
    why: 'So give a starting value: ?? [].'
---
Bola had 620 points. It was the highest anyone had ever got. He held up the phone for everybody to see.

Then his thumb slipped, and the page refreshed.

**1st place: nobody. 0 points.**

He looked at the screen. He looked at Segun. He put the phone in his pocket and went home.

## Why did it forget?

Variables live in the computer's *head*. When the page closes or refreshes, it's like going to sleep and waking up with no memory. Everything's gone.

But the browser keeps a small **notebook** for each website. It's called `localStorage`. What you write there stays, even if you switch off the phone.

```live
localStorage.setItem("best", "620");

console.log(localStorage.getItem("best"));
console.log(localStorage.getItem("worst"));
```

- **`setItem("best", "620")`** is *write 620 on the page called "best"*.
- **`getItem("best")`** is *read the page called "best"*.

There's no page called *worst*, so you get `null`. Nothing there.

(In our boxes here, it's only a practice notebook. It's thrown away when you leave. On your own page, it really stays.)

## The notebook only accepts writing

You can only put **text** in it. If you try to put a whole list there, it becomes rubbish.

So you have to *pack* it first, the way you fold clothes to fit in a bag. And when you take it out, you *unpack* it.

```live
const scores = [10, 25];

const packed = JSON.stringify(scores);
console.log(packed);

const back = JSON.parse(packed);
console.log(back[1]);
```

<figure><img src="../img/lessons/json.svg" alt="A list is folded into a line of text to go into a notebook, and unfolded again when it comes out" width="720" height="340"></figure>

- **`JSON.stringify`** packs it into text.
- **`JSON.parse`** unpacks it.

**JSON** is just a way of writing lists and cards as plain text. (You say it like the name *Jason*.) Computers everywhere use it to send things to each other, so you'll see it again very soon.

## Three lines for every app

```js
// When the page opens: what did I keep last time? If nothing, an empty list
let scores = JSON.parse(localStorage.getItem("scores")) ?? [];

// Each time something changes
function save() {
  localStorage.setItem("scores", JSON.stringify(scores));
}
```

Do you remember `??`? *"If there's really nothing, use this."* On somebody's **first visit**, the notebook is empty. If you forget that, your page will work perfectly for you, and crash for every new person. And you'll never see it, because *you're* not new.

It fits nicely with the last big idea. *Change the truth. **Save it.** Draw it.*

## What it can't do

- **It stays on that one phone, in that one browser.** Bola's score isn't on his laptop.
- **People can clear it** whenever they like.
- **It isn't a safe.** Any script on the page can read it. So never put a password, a card number, or anybody's private matter in there.

It's lovely for small things: a high score, a half-finished message, dark or light, the things in a basket.

But if it *matters*, or it has to follow a person from their phone to their laptop, then you need a **database**. The big exercise book, in the kitchen. That's where this site keeps your progress, and that's why you can log in on another phone and find your lessons waiting.

<details class="think"><summary>Notebook or database? Your place in a story you're reading. A customer's order. "Don't show me this message again".</summary><p>The place in the story: the notebook is fine. The order: database! If he clears his browser, did he never buy it? The "don't show me again": the notebook, that's exactly what it's for. The question is always, "What happens if this disappears tonight?"</p></details>

That evening, Segun walked to Bola's house and gave him the phone without a word.

Bola played for an hour. 635. He refreshed the page, with his eyes closed. Then he opened one eye.

**1st place: Bola. 635 points.**

"We're friends again," said Bola.

<p class="keep"><b>Keep this one</b> stringify to pack, parse to unpack, ?? for the first visit. It's a notebook, not a safe.</p>
