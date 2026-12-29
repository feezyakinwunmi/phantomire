---
title: Grid
summary: Rows and columns together, for galleries, prices and whole pages.
order: 13
level: 3
minutes: 16
challenge:
  task: Make a gallery that chooses its own number of columns, with the first photo twice as wide on a laptop.
  start: |
    <style>
      * { box-sizing: border-box; }
      body { margin: 0; padding: 16px; }
      .photo { background: #cfd8e3; height: 120px; }
    </style>
    <div class="gallery">
      <div class="photo first"></div>
      <div class="photo"></div>
      <div class="photo"></div>
      <div class="photo"></div>
      <div class="photo"></div>
    </div>
  checks:
  - say: The gallery is a grid
    find: .gallery
    prop: display
    is: ^grid$
  - say: The number of columns is automatic
    source: repeat\(\s*auto-(fit|fill)\s*,\s*minmax\(
  - say: Three or more in a row on a laptop
    find: .photo
    row: 3
    width: 900
  - say: A gap between photos
    find: .gallery
    prop: column-gap
    min: 8
  - say: The first photo covers two columns
    find: .first
    wider: .photo:last-child
    min: 1.8
    width: 900
  - say: Nothing spills off a phone
    find: body
    fits: true
    width: 360
quiz:
- q: 'What does grid-template-columns: 1fr 1fr 1fr make?'
  options:
  - Three equal columns
  - Three rows
  - One column
  answer: 0
  why: fr is a share of the free space. Three equal shares, three equal columns.
- q: When is grid a better choice than flexbox?
  options:
  - For one line of buttons
  - When rows and columns must line up
  - Never
  answer: 1
  why: Flexbox handles one direction. Grid handles both.
- q: What does repeat(auto-fit, minmax(200px, 1fr)) do?
  options:
  - Makes 200 columns
  - Fits as many columns of at least 200px as there is room for
  - Repeats the page
  answer: 1
  why: The number of columns changes with the screen, and you write no extra code.
- q: How do you make one item cover two columns?
  options:
  - 'grid-column: span 2'
  - 'width: 2'
  - 'columns: 2'
  answer: 0
  why: span counts how many tracks the item covers.
---
Flexbox is for a line of things. Grid is for a table of things.

```live
<style>
  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 10px;
  }

  .grid div { background: #0b6e4f; color: white; padding: 16px; }
</style>

<div class="grid">
  <div>1</div> <div>2</div> <div>3</div>
  <div>4</div> <div>5</div> <div>6</div>
</div>
```

`1fr` means "one share of the free space". Try `2fr 1fr 1fr`, or `100px 1fr`.

## The line that does the thinking for you

```live
<style>
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 10px;
  }

  .grid div { background: #0b6e4f; color: white; padding: 16px; }
</style>

<div class="grid">
  <div>Bags</div> <div>Shoes</div> <div>Caps</div> <div>Belts</div>
</div>
```

In words: *fit as many columns as you can, each at least 120px, and share the rest.* A phone may get two, a laptop six.

## Bigger items

```css
.first { grid-column: span 2; }
```

Be careful: on a very small screen with room for one column, `span 2` can push past the edge. Choose a minimum small enough for two columns to fit on a phone.

## Flexbox or grid?

- **One direction:** a header, buttons, tags. Use flexbox.
- **Rows and columns that line up:** galleries, price cards, whole pages. Use grid.

Real pages use both, one inside the other.
