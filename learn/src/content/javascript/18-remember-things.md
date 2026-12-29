---
title: Remember things
summary: Save on the person's device, so a refresh doesn't lose their work.
order: 18
level: 5
minutes: 13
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
Refresh a page and every variable is gone. `localStorage` is a small notebook the browser keeps.

```live
localStorage.setItem("name", "Uche");

console.log(localStorage.getItem("name"));
console.log(localStorage.getItem("age"));
```

Inside these lesson boxes the notebook is a practice one, and it's thrown away. On your own page it really stays.

## It only holds text

```live
const scores = [10, 25];

const asText = JSON.stringify(scores);
console.log(asText);

const back = JSON.parse(asText);
console.log(back[1]);
```

**JSON** is a way to write lists and objects as text. `stringify` packs, `parse` unpacks.

## The pattern

```js
// At the start: what was saved, or an empty list
let tasks = JSON.parse(localStorage.getItem("tasks")) ?? [];

// After every change
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
```

`??` means "if that's null, use this".

## Know its limits

- It stays on **one browser, on one device**.
- People can clear it at any time.
- Any script on your page can read it, so **no passwords, no card numbers, no private details**.

For anything that matters, or must follow a person from phone to laptop, you need a database. That's how your progress on this site is saved.
