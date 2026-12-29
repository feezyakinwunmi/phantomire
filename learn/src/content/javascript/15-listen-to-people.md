---
title: Listen to people
summary: Clicks, taps and keys.
order: 15
level: 4
minutes: 14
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
```live
<button id="hi">Greet me</button>
<p id="out"></p>

<script>
  const button = document.querySelector("#hi");
  const out = document.querySelector("#out");

  button.addEventListener("click", () => {
    out.textContent = "Welcome!";
  });
</script>
```

In words: *when this is clicked, run this function.*

## The pattern behind every app

```live
<button id="add">Clap</button>
<p id="claps">0 claps</p>

<script>
  let claps = 0;

  function draw() {
    document.querySelector("#claps").textContent = `${claps} claps`;
  }

  document.querySelector("#add").addEventListener("click", () => {
    claps++;
    draw();
  });

  draw();
</script>
```

1. The **truth** lives in a variable: `claps`.
2. Something happens, and you change the truth.
3. One function, `draw`, makes the page match.

Don't read numbers back from the page. Don't update the page in five places. Change the truth, then draw. React is built on exactly this idea.

## Other events

| Event | When |
|---|---|
| `click` | tapped or clicked |
| `input` | every time someone types |
| `change` | a choice was made |
| `submit` | a form was sent |
| `keydown` | a key was pressed. `event.key` says which |

## Turning a button off

`button.disabled = true` stops it from being pressed and tells screen readers too.
