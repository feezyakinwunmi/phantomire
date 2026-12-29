---
title: Flexbox
summary: Put things side by side, and space them properly.
order: 11
level: 3
minutes: 16
challenge:
  task: Line up these three services in a row on a laptop. On a phone they must drop onto new lines.
  start: |
    <style>
      * { box-sizing: border-box; }
      .service { background: #e8f3ee; padding: 16px; width: 200px; }
    </style>
    <div class="services">
      <div class="service">Haircut</div>
      <div class="service">Beard trim</div>
      <div class="service">Home service, anywhere on the island</div>
    </div>
  checks:
  - say: The box around them is a flex container
    find: .services
    prop: display
    is: ^flex$
  - say: All three sit side by side on a laptop
    find: .service
    row: 3
    width: 900
  - say: A gap of 12px or more, set on the parent
    find: .services
    prop: column-gap
    min: 12
  - say: The group is in the middle
    find: .services
    prop: justify-content
    is: center|space-(evenly|around)
  - say: Nothing spills off a phone
    find: body
    fits: true
    width: 360
  - say: On a phone they are not all in one row
    find: .service
    notRow: 3
    width: 360
quiz:
- q: 'Where do you write display: flex?'
  options:
  - On each item
  - On the box around the items
  - On body only
  answer: 1
  why: The parent becomes the flex container. Its direct children line up.
- q: What does justify-content control in a normal row?
  options:
  - Spacing from left to right
  - Spacing from top to bottom
  - Text alignment
  answer: 0
  why: It works along the row. align-items works across it.
- q: 'What does flex-wrap: wrap do?'
  options:
  - Wraps text
  - Lets items move to a new line when there is no room
  - Puts a border around them
  answer: 1
  why: Without it, items squeeze or spill off a small screen.
- q: What is the easiest way to put 16px between flex items?
  options:
  - 'gap: 16px on the parent'
  - Spaces in the HTML
  - margin on every item, then remove the last
  answer: 0
  why: gap puts space only between items, never at the ends.
---
For years, putting two boxes side by side was a headache. Flexbox fixed it with one line.

```live
<style>
  .row {
    display: flex;
    gap: 12px;
  }

  .row div {
    background: #3b1173;
    color: white;
    padding: 14px;
  }
</style>

<div class="row">
  <div>One</div>
  <div>Two</div>
  <div>Three</div>
</div>
```

Take out `display: flex` and they fall into a column again.

You write it on the **parent**. Its children line up.

## Two directions

| Property | Direction (in a row) | Values to try |
|---|---|---|
| `justify-content` | Left to right | `center`, `space-between`, `flex-end` |
| `align-items` | Top to bottom | `center`, `stretch`, `flex-start` |

```live
<style>
  .box {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 160px;
    background: #ffe08a;
  }
</style>

<div class="box">
  <p>Exactly in the middle</p>
</div>
```

That's the famous "how do I centre a div" question, answered.

## When there is no room

Flex items squeeze before they give up. Add `flex-wrap: wrap` and they move to a new line instead.

## Column

`flex-direction: column` stacks children. The two directions swap: `justify-content` now works from top to bottom.
