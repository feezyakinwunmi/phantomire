---
title: 'Final project: a shop that works'
summary: Products, a basket, a total and an order on WhatsApp.
order: 20
level: 5
minutes: 90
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
This is a real product. Small sellers pay for exactly this: a page where people choose, see a total, and send the order on WhatsApp.

## Build it in this order

Test each step before the next one.

1. **Draw the products.** You did this in lesson 17.
2. **Add to the basket.** Change the data, then `console.log(basket)`. Ignore the page for now.
3. **Draw the basket.** One function, called after every change.
4. **Count and total.** `reduce`, from lesson 13.
5. **Remove.** `filter`, from lesson 11.
6. **Save and load.** Lesson 18.
7. **The WhatsApp link.**

## One function to rule the page

```js
function update() {
  localStorage.setItem("basket", JSON.stringify(basket));
  drawBasket();
}
```

Every button changes `basket`, then calls `update()`. Nothing else touches the page.

## Finding a product from its id

```live
const products = [{ id: 1, name: "Fan" }, { id: 2, name: "Cup" }];

const wanted = products.find((product) => product.id === 2);
console.log(wanted.name);
```

Remember: `dataset.add` is text and `id` is a number, so use `Number(button.dataset.add)`.

## Text inside a link

```live
const lines = ["2 x Fan, ₦4,000", "Total: ₦4,000"];

const link = `https://wa.me/2348030000000?text=${encodeURIComponent(lines.join("\n"))}`;
console.log(link);
```

`"\n"` is a new line. `encodeURIComponent` packs it safely.

## When it works

- Style it with what you learned in CSS.
- Put in a real seller's products and photos.
- Show them on your phone. Let *them* place an order.

You began with `console.log`. You've now built something a business can use tomorrow. Do two more on your own before you touch a framework.
