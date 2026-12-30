---
title: When somebody touches it
summary: '"I pressed it, and the danfo MOVED!" Everybody in the shop came running.'
order: 15
level: 4
minutes: 7
hook: There's a scoreboard now, so the game has to ask, "What's your name?" Bola types only a space.
challenge:
  task: Finish this ticket counter. People can buy from 1 to 6.
  start: |
    <h2>Tech and Tides</h2>
    <button id="less" type="button">-</button>
    <b id="count">1</b>
    <button id="more" type="button">+</button>
    <p id="total">₦5,000</p>
    <p id="note"></p>

    <script>
      const price = 5000;
      let count = 1;

      // Make both buttons work.
      // The total follows the count.
      // At 6, the note says  That is the limit.  Below 6, the note is empty.
      // At 1, the "less" button is disabled.

    </script>
  checks:
    - say: + makes it 2, and the total ₦10,000
      run: (click("#more"), text("#count") === "2" && text("#total") === "₦10,000")
    - say: '- brings it back to 1'
      run: (click("#less"), text("#count") === "1" && text("#total") === "₦5,000")
    - say: It never goes under 1
      run: (click("#less"), click("#less"), text("#count") === "1")
    - say: At 1, the less button is disabled
      run: $("#less").disabled === true
    - say: It stops at 6
      run: ([1, 2, 3, 4, 5, 6, 7, 8].forEach(() => click("#more")), text("#count") === "6" && text("#total") === "₦30,000")
    - say: The note shows at the limit
      run: text("#note") === "That is the limit."
    - say: It goes away below the limit
      run: (click("#less"), text("#count") === "5" && text("#note") === "")
    - say: At the start, less is already disabled
      source: disabled
quiz:
  - q: What does addEventListener("click", save) do?
    options:
      - Runs save now
      - Runs save each time it is clicked
      - Saves the click
    answer: 1
    why: Notice there are no brackets after save. You're handing over the function, not calling it.
  - q: What goes wrong with addEventListener("click", save())?
    options:
      - save runs once, straight away
      - Nothing
      - It runs twice
    answer: 0
    why: The brackets call it now, and the button gets whatever it returned.
  - q: Why use a real <button> and not a <div>?
    options:
      - It works with the keyboard and screen readers by itself
      - It is bigger
      - div can't be clicked
    answer: 0
    why: You'd have to rebuild all of that by hand.
  - q: Where should a counter's number live?
    options:
      - In a variable, then shown on the page
      - Only in the page's text
      - In the CSS
    answer: 0
    why: Keep the truth in your code, and let the page display it.
---
There was a scream from the back of the shop. Iya Bola dropped the ladle.

"It *moved*!" shouted Segun. "I pressed it, and it **moved**!"

Press the buttons. Go on.

```live
<style>
  .road { height: 70px; background: #4a4458; border-radius: 10px; overflow: hidden; }
  .bus  { width: 64px; margin-top: 18px; padding: 6px; background: #f5b921; border-radius: 8px; text-align: center; transition: transform 0.2s; }
</style>

<div class="road"><div class="bus">DANFO</div></div>
<p>
  <button id="left">Left</button>
  <button id="right">Right</button>
</p>

<script>
  let place = 0;
  const bus = document.querySelector(".bus");

  function draw() {
    bus.style.transform = `translateX(${place}px)`;
  }

  document.querySelector("#right").addEventListener("click", () => {
    place = place + 40;
    draw();
  });

  document.querySelector("#left").addEventListener("click", () => {
    place = place - 40;
    draw();
  });
</script>
```

It's a yellow box moving on a grey one. To Segun, it was the most beautiful thing that anybody had ever made.

## "When this happens, do that"

```js
button.addEventListener("click", greet);
```

Think of the shop's gateman. You tell him, *"When somebody knocks, call me."* He doesn't call you now. He sits there and **listens**. When the knock comes, he calls.

- **`button`** is the gate he's watching.
- **`"click"`** is the knock he's listening for.
- **`greet`** is what to do when it comes.

A click or a tap is called an **event**. There are others: `"input"`, each time somebody types a letter. `"change"`, when they choose something. `"submit"`, when a form is sent. `"keydown"`, when a key is pressed.

## The two small brackets that ruin everything

```js
button.addEventListener("click", greet);     // right
button.addEventListener("click", greet());   // wrong!
```

With `greet`, you're giving the gateman your **phone number**. *"Call this when they knock."*

With `greet()`, you're **making the call yourself**, right now, before anybody has knocked. It runs once, immediately, and then never again. If your button is doing its work before you press it, check for those brackets.

## The most important idea in this course

Look at Segun's danfo code again. Did you notice that the buttons **don't move the bus**?

They change a number, `place`. Then they call `draw()`. And only `draw()` touches the page.

<figure><img src="../img/lessons/truth-draw.svg" alt="A circle: something happens, change the truth, then draw the page. Then it waits for the next thing" width="720" height="380"></figure>

> **1. The truth lives in a variable.**<br>
> **2. Something happens, so you change the truth.**<br>
> **3. One function makes the page match the truth.**

Why not just move the bus directly? Because next week there'll be ten things on the screen: the score, the lives, the fuel. If every button changes the page by itself, they'll start to disagree. The score says 5 at the top, and 4 at the bottom, and you won't know who's lying.

When there's only one truth, and one person who draws it, nobody can lie.

React, the famous one that everybody talks about? It's this idea. You've understood the heart of it before you've even opened it.

## Not now, please

The bus shouldn't leave the road. When it reaches the edge, switch the button off: `button.disabled = true`. It turns grey, and it won't accept a press. It also tells Mrs Ade's phone that it's off. That's one more reason to use a real `<button>` and not a painted carton.

<details class="think"><summary>Where should the score live? On the page, or in a variable?</summary><p>In a variable. The page is only a <i>photo</i> of the truth. If you read the number back from the page to add one to it, you're asking a photo for information. And it'll hand you a card, not a coin, so 5 + 1 will be 51.</p></details>

<p class="keep"><b>Keep this one</b> Listen for the knock. Don't add the brackets. Change the truth, then draw.</p>
