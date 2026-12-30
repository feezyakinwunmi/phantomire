---
title: 'Final project: a shop that works'
summary: Sade's shop is beautiful. But when people press Buy, nothing happens. Segun, it's your turn.
order: 20
level: 5
minutes: 15
hook: ''
challenge:
  task: Build the shop. Then put a real seller's products in it.
  start: |
    <h1>Zuri Crafts</h1>
    <div id="products"></div>

    <h2>Basket (<span id="count">0</span>)</h2>
    <ul id="basket"></ul>
    <p id="total">₦0</p>
    <a id="order" href="#" hidden>Order on WhatsApp</a>

    <script>
      const PHONE = "2348030000000";

      const products = [
        { id: 1, name: "Raffia fan", price: 2000 },
        { id: 2, name: "Clay cup", price: 3500 },
        { id: 3, name: "Woven mat", price: 8000 },
      ];

      // basket: a list such as [{ id: 1, quantity: 2 }], saved under "basket"

      // 1. Draw each product with a button that has data-add="ID"
      // 2. Pressing it adds one. The same product again raises its quantity.
      // 3. Each basket line:  2 x Raffia fan, ₦4,000
      //    with a button that has data-remove="ID", which takes the line away
      // 4. #count is the number of things, #total is the money
      // 5. The order link shows only when the basket has something, and opens
      //    https://wa.me/PHONE?text=...  with the lines and the total in it

    </script>
  checks:
    - say: Three products, each with a button
      run: document.querySelectorAll("#products [data-add]").length === 3
    - say: The order link is hidden at first
      run: $("#order").hidden === true
    - say: Adding one puts it in the basket
      run: (click('[data-add="1"]'), document.querySelectorAll("#basket li").length === 1)
    - say: Adding it again raises the quantity
      run: (click('[data-add="1"]'), document.querySelectorAll("#basket li").length === 1 && text("#basket li").includes("2 x Raffia fan, ₦4,000"))
    - say: The count and total follow
      run: (click('[data-add="3"]'), text("#count") === "3" && text("#total") === "₦12,000")
    - say: The basket is saved
      run: JSON.parse(localStorage.getItem("basket")).length === 2
    - say: The WhatsApp link holds the order
      run: $("#order").hidden === false && $("#order").href.startsWith("https://wa.me/2348030000000?text=") && decodeURIComponent($("#order").href).includes("2 x Raffia fan") && decodeURIComponent($("#order").href).includes("12,000")
    - say: Removing takes the whole line away
      run: (click('[data-remove="1"]'), document.querySelectorAll("#basket li").length === 1 && text("#total") === "₦8,000")
    - say: An empty basket hides the link again
      run: (click('[data-remove="3"]'), text("#total") === "₦0" && $("#order").hidden === true)
    - say: The saved basket is read at the start
      source: localStorage\.getItem\(
quiz:
  - q: Where does the basket's truth live?
    options:
      - In a variable, saved and then drawn
      - In the page's text
      - In the CSS
    answer: 0
    why: Change the data, save it, draw it. Always in that order.
  - q: Why use encodeURIComponent for the WhatsApp message?
    options:
      - So spaces, new lines and ₦ survive inside a link
      - To hide the message
      - To make it shorter
    answer: 0
    why: Links can't hold those characters as they are.
  - q: A customer changes the price in their browser before ordering. What protects the seller?
    options:
      - Nothing can
      - Checking the order against the real prices before accepting it
      - Hiding the code
    answer: 1
    why: Never trust a price that came from someone's phone.
  - q: What comes next after this course?
    options:
      - Building real things, then a framework such as React
      - Learning everything again
      - Nothing
    answer: 0
    why: 'React uses what you already know: data, map, events and drawing.'
---
<div class="chat">
<b>Sade (Sade's Closet)</b>
<p>Bimpe says you're the electrician 😂</p>
<p>People are pressing "Buy" on my page and nothing happens. They still have to come to WhatsApp and TYPE everything</p>
<p>Can they choose what they want, see the total, and just send it to me?</p>
<p class="me">You mean a real basket?</p>
<p>YES</p>
</div>

Segun read it three times. Bola built the walls. Bimpe painted them. And now somebody was asking *him* to switch on the light.

He put the danfo to one side.

## Seven small jobs

You've heard this before, from Bimpe. There are no big pages. There are only small jobs, standing next to each other. And look, you've done **every one of them**:

| | The job | Where you did it |
|---|---|---|
| 1 | Draw the products | Lesson 17 |
| 2 | Add to the basket | 10 and 12 |
| 3 | Draw the basket | 17 |
| 4 | Count it, and add it up | 13 |
| 5 | Remove something | 11 |
| 6 | Remember it | 18 |
| 7 | Send it to WhatsApp | HTML, lesson 4! |

**Finish one, test it, and then start the next.** For number two, don't even look at the page. Just change the data, and `console.log(basket)`. When the data is right, *then* draw it.

## One function that rules them all

```js
function update() {
  localStorage.setItem("basket", JSON.stringify(basket));
  drawBasket();
}
```

Every button does the same two things: it changes `basket`, and then it calls `update()`. Nobody else is allowed to touch the page.

*Change the truth. Save it. Draw it.* If you build it like that, it'll be nearly impossible for it to lie.

<figure><img src="../img/lessons/shop-flow.svg" alt="Products, then a basket with a total, then a WhatsApp message with the order written in it" width="720" height="360"></figure>

## Which dress did they press?

Each button carries a small number: `data-add="2"`. You find the product that has it:

```live
const products = [{ id: 1, name: "Ankara gown" }, { id: 2, name: "Denim jacket" }];

const wanted = products.find((product) => product.id === 2);
console.log(wanted.name);
```

Careful! What you read from `dataset` is a **card**, and the `id` is a **coin**. `"2" === 2` is false! So: `Number(button.dataset.add)`. It's the last time we'll warn you about this. (It isn't.)

## Fold the order into a link

```live
const lines = ["2 x Ankara gown, ₦28,000", "Total: ₦28,000"];

const link = `https://wa.me/2348030000000?text=${encodeURIComponent(lines.join("\n"))}`;
console.log(link);
```

Do you remember when Bola typed `%20` by hand for every space? **`encodeURIComponent`** does all of that for you. And `"\n"` means *new line*.

The customer presses one button, WhatsApp opens, and the whole order is already written. Sade only has to say *yes*.

## Can they cheat?

Yes! The basket is on the customer's phone. Someone who knows how could change ₦14,000 to ₦14.

So **before she accepts**, Sade looks at the order and compares it with her real prices. For a small shop on WhatsApp, a human being checks it, and that's enough. When there's online payment, a *server* has to do it. Never trust a number that comes from somebody else's phone.

## Then make it real

Use a **real** seller's things. Real photos, real prices. Then put the phone in their hand, and let *them* place an order. Watch where their thumb goes. Don't help.

When Sade's phone made that sound, and she opened it, and the whole order was there, with the sizes, and the total already added...

<div class="chat">
<b>Sade (Sade's Closet)</b>
<p>SEGUN</p>
<p>SEGUN IT ADDED IT BY ITSELF</p>
<p class="me">😎 that's what electricity does</p>
</div>

## And the danfo?

Of course he finished it. It's small. There's one road and one bus. No rain, no seven drivers. But it *starts*, and it *ends*, and people can't stop playing it.

Here. It's yours now.

```live
<style>
  .road { position: relative; height: 210px; max-width: 260px; background: #4a4458; border-radius: 12px; overflow: hidden; }
  .road p { position: absolute; margin: 0; width: 60px; text-align: center; border-radius: 8px; font-size: 13px; line-height: 34px; }
  .bus { top: 0; background: #f5b921; }
  .boy { bottom: 8px; background: #fff; }
</style>

<div class="road"><p class="bus">DANFO</p><p class="boy">YOU</p></div>
<p>
  <button id="left">Left</button>
  <button id="right">Right</button>
  <b id="score"></b>
</p>

<script>
  // The truth
  let lane = 1;
  let busLane = 0;
  let down = 0;
  let score = 0;
  let playing = true;

  const bus = document.querySelector(".bus");
  const boy = document.querySelector(".boy");
  const words = document.querySelector("#score");

  // One function draws everything
  function draw() {
    bus.style.transform = `translate(${10 + busLane * 90}px, ${down}px)`;
    boy.style.left = `${10 + lane * 90}px`;
    words.textContent = playing ? `Dodged: ${score}` : `Enter with your change o! You dodged ${score}. Press to play again.`;
  }

  // The game loop: a little further down each time
  setInterval(() => {
    if (!playing) return;
    down = down + 4 + score;

    if (down > 140 && down < 200 && busLane === lane) playing = false;

    if (down > 210) {
      down = -40;
      busLane = Math.floor(Math.random() * 3);
      score++;
    }
    draw();
  }, 40);

  function move(step) {
    if (!playing) { playing = true; score = 0; down = -40; }
    lane = Math.min(2, Math.max(0, lane + step));
    draw();
  }

  document.querySelector("#left").addEventListener("click", () => move(-1));
  document.querySelector("#right").addEventListener("click", () => move(1));

  draw();
</script>
```

Read it slowly. Variables. Functions. `if`. `&&`. `Math.random`. A click. *Change the truth, then draw.* There isn't a single thing in there that you don't know.

Change something. Make it faster. Add a second bus. Change what the conductor shouts. **Look at what you can do now.**

## What's next?

Before you run to React, build **two more small things** of your own, from beginning to end. A quiz. A savings calculator. Something for your mother. You'll learn more from those two than from twenty tutorials.

Then go to React. You'll open it and say, *"Wait... this is just change the truth, then draw."* Yes. It is.

And if you want the scores to reach your cousin in Abuja, you'll need a kitchen and a big exercise book. That's the backend, and it's a beautiful road too.

<details class="think"><summary>On the first day, Segun wanted to build everything. What do you think he'd tell a beginner now?</summary><p>He says, "Make it say one word. Then make it remember one thing. Then make it move one time." Then he shows them the danfo. They play it for twenty minutes, and forget to ask the next question.</p></details>

You started with one line that said something back to you. Now you can build something that a real person will use on Monday morning. Show us: tag **@phantomire01**. And please, tell us your highest score.

<p class="keep"><b>Keep this one</b> Seven small jobs. Change the truth, save it, draw it. And finish the small one before you dream about the big one.</p>
