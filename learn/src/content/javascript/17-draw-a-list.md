---
title: Draw a page from data
summary: One list of data, any number of cards.
order: 17
level: 4
minutes: 16
challenge:
  task: Draw the products, and make the search box work.
  start: |
    <label for="search">Search</label>
    <input id="search">
    <ul id="list"></ul>
    <p id="empty" hidden>Nothing found.</p>

    <script>
      const products = [
        { name: "Black soap", price: 1500 },
        { name: "Shea butter", price: 2200 },
        { name: "Coconut oil", price: 3000 },
        { name: "Shea and honey soap", price: 2800 },
      ];

      // draw(list): one <li> for each, such as  Black soap, ₦1,500
      // Typing in the search box shows only the names that match.
      // Capitals should not matter. If nothing matches, show #empty.

    </script>
  checks:
  - say: All four are drawn at the start
    run: document.querySelectorAll("#list li").length === 4
  - say: Each line is exact
    run: text("#list li") === "Black soap, ₦1,500"
  - say: Searching for soap leaves two
    run: (type("#search", "soap"), document.querySelectorAll("#list li").length === 2)
  - say: SHEA in capitals works
    run: (type("#search", "SHEA"), document.querySelectorAll("#list li").length === 2)
  - say: Nothing found shows the message
    run: (type("#search", "zzz"), document.querySelectorAll("#list li").length === 0 && $("#empty").hidden === false)
  - say: Clearing the search brings all four back
    run: (type("#search", ""), document.querySelectorAll("#list li").length === 4 && $("#empty").hidden === true)
  - say: No innerHTML
    source: ^(?![\s\S]*innerHTML)
quiz:
- q: Where should the products of a shop live?
  options:
  - Typed into the HTML twenty times
  - In a list of objects, drawn by a function
  - In the CSS
  answer: 1
  why: Change the data, call the function again, and the page is right.
- q: What does document.createElement("li") do?
  options:
  - Puts an li on the page
  - Makes an li that isn't on the page yet
  - Finds an li
  answer: 1
  why: You still have to place it with append.
- q: Your list doubles each time you draw it. Why?
  options:
  - You didn't empty it first
  - The data doubled
  - The browser cached it
  answer: 0
  why: Use replaceChildren to remove the old ones.
- q: What should you show when a search finds nothing?
  options:
  - A blank page
  - A short message and what to try
  - An alert
  answer: 1
  why: A blank space looks broken.
---
Instagram doesn't have a page for each post. It has a list of data, and code that draws one card for each.

```live
<ul id="list"></ul>

<script>
  const towns = ["Epe", "Badagry", "Ikorodu"];

  function draw(names) {
    const items = names.map((name) => {
      const item = document.createElement("li");
      item.textContent = name;
      return item;
    });

    document.querySelector("#list").replaceChildren(...items);
  }

  draw(towns);
</script>
```

1. `createElement` makes a tag in memory.
2. You fill it.
3. `replaceChildren` removes the old ones and puts in the new ones. The three dots spread the list out.

Add a town to the list. One word, and the page grows.

## Search is just filter

```js
search.addEventListener("input", () => {
  const word = search.value.trim().toLowerCase();
  draw(towns.filter((town) => town.toLowerCase().includes(word)));
});
```

Make both sides small letters before you compare, so `EPE` finds `Epe`.

## Don't forget "nothing"

Every list has a day when it's empty: no results, no orders yet, no messages. Decide what to show, because a blank space looks like a broken page.
