---
title: 'Checkpoint: a card for a real shop'
summary: Sade saw the salon's page. She has a shop too, and she's got forty dresses to sell.
order: 10
level: 2
minutes: 10
hook: One card is easy. How do you make three of them stand side by side and behave?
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
<div class="chat">
<b>Sade (Sade's Closet)</b>
<p>Hi! Kemi gave me your number. Are you the one who did the page for Bimpe's Braids?</p>
<p class="me">I AM Bimpe 😄</p>
<p>Ah! I love it. I sell clothes on WhatsApp. I need something fine to show each dress. Picture, name, price, button. Can you do it?</p>
</div>

(Yes, *that* Sade. If you've done Cybersecurity, you'll be glad to hear that nobody has stolen her WhatsApp since.)

## The whole shop is one card

Open any shopping app you have. Go on, look. Do you see it?

It's **one card**. The same one, again and again and again, with different things inside. A picture, a name, a price, a button. If you can make one, you've made four hundred.

So you want to get this one right.

## Three questions, with a pencil

1. **Where's the space *inside*?** That's padding. The words shouldn't touch the edge.
2. **Where's the space *between* things?** That's margin. Between the picture and the name, and between the name and the price.
3. **What's the one thing they should see first?**

Bimpe drew it and put a star on the shadow.

"People buy shadows?" asked Amaka.

She moved the star to the **price**.

<figure><img src="../img/lessons/product-card.svg" alt="A sketch of a card with notes: padding inside, margin between things, and a star beside the price" width="720" height="400"></figure>

## The picture that burst out

Sade's photos were big. The first one she sent was 600 wide, and Bimpe's card was 300. The dress was hanging out of the side of the card, like somebody who'd eaten too much.

These two lines fix it. Put them in *every* project:

```css
img {
  max-width: 100%;
  height: auto;
}
```

*"Never be wider than the box you're in. And when you shrink, keep your shape."*

If you forget the second line, the dress gets short and fat. Sade's customers wouldn't forgive that.

```live
<style>
  .frame { width: 180px; background: #dddddd; padding: 10px; }
  .good img { max-width: 100%; height: auto; }
</style>

<div class="frame good">
  <img src="img/plate.svg" alt="A plate of rice" width="600" height="400">
</div>
```

Take out the word `good` from the first div, and watch it burst.

## When it looks wrong

- **The button is squashed?** `display: inline-block`.
- **The card is wider than you said?** `box-sizing: border-box`. The box is lying again.
- **There's a big gap at the top?** Headings bring their own margin with them, and nobody told you. Set it yourself.
- **It's all correct, but it feels *busy*?** Take something away. The border, or the shadow.
- **It feels scattered?** Your spaces don't agree with each other. If it's 16 here, 13 there and 22 there, people feel it. Choose a few sizes, and keep repeating them.

And if you want the *whole card* to respond when somebody points at it, call the card itself: `.card:hover`.

## It's yours now

This is the practice for this session. Build the card. When you've finished, open it on a phone, stretch out your arm, and close your eyes. Then open them quickly.

**What did you see first?** If it was the price, you did it.

<details class="think"><summary>Why is it better to get one card perfect than to build ten quickly?</summary><p>Because all the others are copies. If there's one mistake in the card, you have forty mistakes. If the card is right, you have a shop. Bimpe says it's like the first braid: everybody will compare the rest to that one.</p></details>

Sade put it up on a Wednesday night. On Thursday morning she sent only one message, and it was a photo of an empty rail.

<p class="keep"><b>Keep this one</b> Padding inside, margin between, one star. And max-width: 100% with height: auto on every picture, forever.</p>
