---
title: 'Checkpoint: a product card'
summary: Build a card you could use in a real shop.
order: 10
level: 2
minutes: 25
challenge:
  task: Style this card for a real shop. You can add classes, but keep all the content.
  start: |
    <style>
      * { box-sizing: border-box; }
      body { background-color: #f3f1ec; }

      /* Write your CSS here */
    </style>
    <div class="card">
      <img src="img/plate.svg" alt="Bowl of peppered snails" width="600" height="400">
      <h2>Peppered snails</h2>
      <p class="price">₦5,500</p>
      <a class="btn" href="#">Add to order</a>
    </div>
  checks:
  - say: The card is white and never wider than 320px
    find: .card
    box: width
    min: 200
    max: 320
  - say: It has a white background
    find: .card
    prop: background-color
    is: ^rgb\(255, 255, 255\)$
  - say: 'Nothing spills out: the picture fits the card'
    find: .card img
    box: width
    min: 100
    max: 320
  - say: The picture keeps its shape
    find: .card img
    ratio: width/height
    min: 1.45
    max: 1.55
  - say: Space inside the card, 14px or more
    find: .card
    prop: padding-left
    min: 14
  - say: Rounded corners
    find: .card
    prop: border-top-left-radius
    min: 6
  - say: The price is bold and bigger than normal text
    find: .price
    prop: font-size
    min: 18
  - say: Really bold
    find: .price
    prop: font-weight
    min: 600
  - say: The button looks like a button
    find: .btn
    prop: background-color
    not: ^rgba\(0, 0, 0, 0\)$
  - say: The button text can be read
    find: .btn
    contrast: 4.5
  - say: It is at least 40px tall
    find: .btn
    box: height
    min: 40
  - say: It fits a small phone
    find: body
    fits: true
    width: 320
quiz:
- q: A 300px card with 20px padding shows as 340px. Which line fixes it?
  options:
  - 'margin: 0'
  - 'box-sizing: border-box'
  - 'display: none'
  answer: 1
  why: Now the padding is counted inside the 300px.
- q: Text touches the edge of a card. What is missing?
  options:
  - Margin on the card
  - Padding on the card
  - A border
  answer: 1
  why: Space inside a box is padding.
- q: Cards look scattered because each corner and gap is different. What helps most?
  options:
  - Repeating the same few sizes
  - More colours
  - Bigger shadows
  answer: 0
  why: Using the same radius and spacing everywhere is what makes a design look planned.
- q: Where should the hover effect of a whole card go?
  options:
  - .card:hover
  - :hover.card p only
  - body:hover
  answer: 0
  why: The state goes straight after the thing it belongs to.
---
Look at any shop app. The whole thing is one card, repeated.

## Plan before you type

Draw it on paper first. Mark:

- where the space is **inside** the card (padding)
- where the space is **between** things (margin)
- which **one** thing should catch the eye

For a shop, that's usually the price or the button, not the shadow.

## The picture

An image with a real size of 600px will burst out of a 300px card. This line belongs in every project:

```css
img {
  max-width: 100%;
  height: auto;
}
```

`max-width: 100%` lets it shrink. `height: auto` keeps its shape while it does.

```live
<style>
  .frame { width: 180px; background: #dddddd; padding: 10px; }
  .good img { max-width: 100%; height: auto; }
</style>

<div class="frame good">
  <img src="img/plate.svg" alt="A plate of rice" width="600" height="400">
</div>
```

## Common traps

- The button looks squashed: a link needs `display: inline-block`.
- A big gap at the top: headings come with their own margin. Set it yourself.
- It looks busy: remove something. Take away the border *or* the shadow.
