---
title: One list, a hundred cards
summary: Instagram doesn't have a page for each photo. Neither will the scoreboard.
order: 17
level: 4
minutes: 6
hook: It's perfect. Then Bola refreshes the page, and all the scores are gone.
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
Twelve people had played by now. Segun opened the HTML and began to type:

`<li>Bola, 420</li>`
`<li>Bimpe, 385</li>`

Then Bimpe played again and got 460. He had to move her to the top. Then Halima played.

"Segun," said Amaka. "Do you think that somebody at Instagram is typing every post?"

He stopped typing.

## Data here, page there

```live
<ul id="board"></ul>

<script>
  const scores = [
    { name: "Bimpe", points: 460 },
    { name: "Bola", points: 420 },
    { name: "Halima", points: 310 },
  ];

  function draw(list) {
    const items = list.map((player) => {
      const item = document.createElement("li");
      item.textContent = `${player.name}: ${player.points}`;
      return item;
    });

    document.querySelector("#board").replaceChildren(...items);
  }

  draw(scores);
</script>
```

Add a new line to the list: `{ name: "You", points: 999 },`. The board grew. You didn't touch any HTML!

The `<ul>` is **empty** in the HTML. JavaScript takes the list and makes one `<li>` for each card. Three people, three lines. Ten thousand people? It's the same code.

<figure><img src="../img/lessons/data-cards.svg" alt="On the left, a list of data with names and points. An arrow labelled draw. On the right, the same data as neat cards on a page" width="720" height="360"></figure>

## Slowly now

1. **`document.createElement("li")`** makes a new `<li>`, but it isn't on the page yet. It's still in your hand.
2. You put words in it.
3. **`replaceChildren(...items)`** says, *"Page, throw away what you have there, and put these."* The three dots pour them out of the bag, one by one.

And `map` turned each **card of data** into a **thing on the page**. You learnt it on names. It works on anything.

If your list keeps **doubling** every time you draw it, it means that you're adding the new ones without throwing away the old ones. `replaceChildren` does both.

## Search is only a filter

This is the part that made Segun stand up and walk around the room.

```js
search.addEventListener("input", () => {
  const word = search.value.trim().toLowerCase();
  draw(scores.filter((player) => player.name.toLowerCase().includes(word)));
});
```

*"Each time they type a letter, keep the players whose name includes it, and draw those."*

That's it. **That's a search box.** The one on Jumia, the one in your contacts, all of them. They filter the list, and they draw it again.

Why `toLowerCase()` on both sides? Because somebody will type **BIMPE** and somebody else will type **bimpe**. If you whisper both of them before you compare, they're the same.

## When there's nothing

Search for *Zzzz*. The list is empty, so the page shows... nothing. A white space.

The person thinks, *"Is it broken? Is it loading? Is it my network?"*

> **Every list will be empty one day.** The first day of a new shop. A search that found nothing. An inbox you've finished. Decide what to say.

*"We couldn't find Zzzz. Check the spelling, or see everybody."* It takes one line, and it's the difference between a broken page and a kind one.

<details class="think"><summary>Open an app that shows a list. Can you see the cards behind it?</summary><p>On Jumia: name, price, picture, rating. In your bank app: who, how much, when, in or out. The designer drew <b>one</b> card. The code draws the rest. Bimpe said it in CSS, and now you know what happens on the other side.</p></details>

<p class="keep"><b>Keep this one</b> Keep the data in a list, and let one function draw it. Search is filter, then draw. And always have something to say when it's empty.</p>
