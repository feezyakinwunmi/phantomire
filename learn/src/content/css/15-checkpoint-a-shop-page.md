---
title: 'Checkpoint: Sade''s whole shop'
summary: '"I want a real shop," said Sade. "Like the big ones." Bimpe cracked her knuckles.'
order: 15
level: 3
minutes: 12
hook: Everything's perfect on Bimpe's laptop. But most of Sade's customers have never touched a laptop.
challenge:
  task: Lay out this shop. Use everything from this level.
  start: |
    <style>
      * { box-sizing: border-box; }
      body { margin: 0; font-family: system-ui, sans-serif; }

      /* Write your CSS here */
    </style>
    <header class="top">
      <b class="logo">Zuri Crafts</b>
      <a href="#">Basket (2)</a>
    </header>
    <main class="page">
      <h1>Handmade in Osun</h1>
      <div class="products">
        <article class="card"><h2>Raffia fan</h2><p>₦2,000</p><span class="badge">Low stock</span></article>
        <article class="card"><h2>Clay cup</h2><p>₦3,500</p></article>
        <article class="card"><h2>Bead tray with a carved wooden edge</h2><p>₦12,000</p></article>
        <article class="card"><h2>Woven mat</h2><p>₦8,000</p></article>
      </div>
    </main>
  checks:
    - say: Logo and basket at opposite ends of one row
      find: .top > *
      row: 2
      width: 1000
    - say: The basket is on the right
      find: .top a
      box: right
      min: 900
      width: 1000
    - say: The header sticks to the top
      find: .top
      prop: position
      is: ^sticky$
    - say: The page stops at 1100px or less and is centred
      find: .page
      centred: true
      width: 1500
    - say: It does have a limit
      find: .page
      box: width
      max: 1100
      width: 1500
    - say: Three or more products in a row on a laptop
      find: .card
      row: 3
      width: 1000
    - say: Fewer on a phone
      find: .card
      notRow: 3
      width: 360
    - say: The badge sits on its card
      find: .badge
      prop: position
      is: ^absolute$
    - say: The card is its anchor
      find: .card
      prop: position
      is: ^relative$
      count: 4
    - say: Space inside every card
      find: .card
      prop: padding-left
      min: 12
      count: 4
    - say: Nothing slides sideways on a phone
      find: body
      fits: true
      width: 340
quiz:
  - q: Cards in a row have different heights. With grid, what happens by default?
    options:
      - They stretch to match the tallest in the row
      - They overlap
      - The short ones are hidden
    answer: 0
    why: align-items is stretch by default, so rows stay tidy.
  - q: A sticky header hides behind the cards. What does it need?
    options:
      - z-index
      - opacity
      - overflow
    answer: 0
    why: A higher z-index puts it on top.
  - q: 'What do you use for the page: flexbox, grid or position?'
    options:
      - Only one of them, always
      - Each for what it is good at
      - Position for everything
    answer: 1
    why: Grid for the cards, flexbox for the header, position for the badge.
  - q: What should you test before showing a client?
    options:
      - Only your own laptop
      - A narrow phone and a wide screen
      - The code's length
    answer: 1
    why: Most of your client's customers will open it on a phone.
---
<div class="chat">
<b>Sade (Sade's Closet)</b>
<p>The cards are selling!! I want the full shop now.</p>
<p>My name on top and the basket on the other side. It should stay there when they scroll. Then all the dresses. And one of them should have a SALE sticker.</p>
<p>Can you do it by Friday?</p>
<p class="me">Friday is fine ✂️</p>
</div>

Bimpe read it again. She got a pencil, and she started drawing circles around the words.

## Hear what she said

Do it with her. For each thing Sade asked for, which tool is it?

<details class="think"><summary>What did you hear?</summary><p>"My name on top and the basket on the other side" is a <b>bench</b>, with space-between. "It should stay there when they scroll" is <b>sticky</b>. "All the dresses" is a <b>crate</b>, with that one clever line. "A SALE sticker" is <b>relative</b> on the card and <b>absolute</b> on the sticker. It's four small jobs. You've done every one of them already.</p></details>

That's the secret of big pages. There are no big pages. There are only small jobs, standing next to each other.

## A good order

1. **The page.** `max-width`, in the middle, with space at the sides. The wrapper.
2. **The header.** Make the bench first. When that works, *then* make it sticky.
3. **The crate.** One line, and it counts by itself.
4. **The card.** Padding, background, and then the sticker, last.

**Look after every one.** Remember the twenty lines that Bimpe wrote in one breath. Never again.

## The red line trick

I promised you this one in lesson 7. When something's in the wrong place and you can't see why, put this at the top:

```live
<style>
  * { outline: 1px solid red; }

  .row { display: flex; gap: 10px; }
</style>

<div class="row">
  <p>Now I can see</p>
  <p>where every box ends</p>
</div>
```

*"Everybody, wear a red line."* Suddenly all the boxes that were hiding are standing there, caught. The one that's sticking out of the page? You'll see it immediately.

An outline doesn't take up any space, so nothing moves. When you've finished, just delete the line.

(Bimpe calls it *switching on the light*.)

## If you get stuck

- **All the cards are in one long line downwards?** You put the grid on the *card*. It goes on the box that's **holding** the cards.
- **The sticker flew away?** Its card forgot to say `position: relative`.
- **The header is hiding behind the dresses?** `z-index`.
- **It slides sideways?** Somebody has a fixed `width`. Switch on the light and catch them.

And here's a happy thing about the crate. If one dress has a long name and its card is taller, the others in that row will **stretch to match it**, all by themselves.

## Before you show anybody

Test it on **a very narrow phone** and on **a very wide screen**. If it's good at both ends, it's nearly always good in the middle.

This is the practice for this session, and it's the big one. This is what people pay for. Take your time.

## Friday

Bimpe sent the link at 4pm. For a long time there was nothing. Then:

<div class="chat">
<b>Sade (Sade's Closet)</b>
<p>I showed my mum</p>
<p>She asked me which company did it</p>
<p>I said it's a girl that braids hair 😭</p>
</div>

Bimpe read it out loud to the whole salon. Then she asked for ₦40,000. Her hand was shaking when she typed it, but she typed it.

*"Send account,"* said Sade.

<p class="keep"><b>Keep this one</b> There are no big pages, only small jobs standing together. And when you can't see the problem, switch on the red light.</p>
