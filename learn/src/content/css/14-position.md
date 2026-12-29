---
title: Position
summary: Badges on corners, headers that stay, and how not to lose things.
order: 14
level: 3
minutes: 15
challenge:
  task: Add a "New" badge to the corner of the card, and make the header stay at the top while scrolling.
  start: |
    <style>
      body  { margin: 0; }
      .top  { background: #14121c; color: white; padding: 12px; }
      .card { width: 220px; height: 140px; margin: 40px; background: #e6dbf6; }
      .badge { background: crimson; color: white; padding: 4px 10px; }
    </style>
    <header class="top">Kemi Fabrics</header>
    <div class="card"><span class="badge">New</span></div>
    <p style="height: 900px">Scroll down.</p>
  checks:
  - say: The header sticks
    find: .top
    prop: position
    is: ^sticky$
  - say: At the very top
    find: .top
    prop: top
    is: ^0px$
  - say: It stays above the card
    find: .top
    prop: z-index
    min: 1
  - say: The badge is placed freely
    find: .badge
    prop: position
    is: ^absolute$
  - say: The card is its anchor
    find: .card
    prop: position
    is: ^relative$
  - say: The badge is on the right-hand corner
    find: .badge
    box: right
    min: 240
    max: 276
    width: 800
quiz:
- q: 'A badge with position: absolute flies to the top of the page. Why?'
  options:
  - 'No parent has position: relative'
  - The badge is too small
  - Absolute is broken
  answer: 0
  why: It looks for the nearest positioned parent. If there is none, it uses the page.
- q: 'What does position: sticky need to work?'
  options:
  - 'A value such as top: 0'
  - JavaScript
  - A fixed height
  answer: 0
  why: It scrolls normally until it reaches that distance, then stays.
- q: What is the difference between fixed and sticky?
  options:
  - None
  - Fixed never scrolls, sticky scrolls until it reaches its place
  - Fixed is for phones
  answer: 1
  why: A fixed item also leaves its space, so it can cover the content beneath it.
- q: Two things overlap. Which property decides what is on top?
  options:
  - z-index
  - top
  - order
  answer: 0
  why: The higher number wins, as long as the elements are positioned.
---
Normally, each element sits after the one before it. `position` lets you break that rule, on purpose.

```live
<style>
  .photo {
    position: relative;
    width: 200px;
    height: 120px;
    background: #cfd8e3;
  }

  .badge {
    position: absolute;
    top: 8px;
    right: 8px;
    background: crimson;
    color: white;
    padding: 2px 8px;
  }
</style>

<div class="photo">
  <span class="badge">-20%</span>
</div>
```

## The pair to remember

- The **parent** gets `position: relative`. It doesn't move. It becomes the anchor.
- The **child** gets `position: absolute` and a corner: `top`, `right`, `bottom`, `left`.

Forget the first one and your badge flies to the corner of the page. Try it above.

## All of them

| Value | What it does |
|---|---|
| `static` | Normal. The default |
| `relative` | Normal, but children can anchor to it |
| `absolute` | Taken out of the flow, placed against its anchor |
| `fixed` | Stuck to the screen |
| `sticky` | Scrolls, then stays when it reaches its place |

## Sticky headers

```css
.top {
  position: sticky;
  top: 0;
  z-index: 10;
}
```

Keep a sticky header thin. On a phone, a tall one steals the space people came to read.

## Don't build layouts with it

New developers use `absolute` to push boxes into place. It looks right on their screen and falls apart on every other one. Use flexbox and grid for layout, and position only for things that sit **on top** of something.
