---
title: 'Checkpoint: a shop page'
summary: Header, grid and cards on one page. This is what clients pay for.
order: 15
level: 3
minutes: 30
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
This is the biggest one so far. Break it into pieces and it's four small jobs.

## A good order

1. **The page:** a `max-width`, centred, with padding at the sides.
2. **The header:** one flex row, then make it sticky.
3. **The products:** one grid line with `auto-fit` and `minmax`.
4. **The card:** padding, a background, then the badge.

After each job, look at the result before you go on.

## A trick for seeing the boxes

When something is in the wrong place, draw every box:

```live
<style>
  * { outline: 1px solid red; }

  .row { display: flex; gap: 10px; }
</style>

<div class="row">
  <p>Now I can see</p>
  <p>where each box ends</p>
</div>
```

`outline` takes up no space, so it doesn't move anything. Delete the line when you're done.

## If you are stuck

- **Cards in one long column?** The grid goes on the parent, `.products`, not on `.card`.
- **The badge is at the top of the page?** Its card needs `position: relative`.
- **The page slides sideways?** Something has a fixed width. Use the red outline to find it.
