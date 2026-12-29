---
title: Everything is a box
summary: Padding, border and margin explain almost every spacing problem.
order: 6
level: 2
minutes: 14
challenge:
  task: This price tag is cramped. Give it space, and keep it exactly 260px wide.
  start: |
    <style>
      .tag {
        width: 260px;
        border: 2px solid #222222;
      }
    </style>
    <div class="tag">Ankara tote bag<br>₦6,500</div>
    <div class="tag">Leather wallet<br>₦9,000</div>
  checks:
  - say: Padding of 16px or more inside each tag
    find: .tag
    prop: padding-top
    min: 16
    count: 2
  - say: The same on the sides
    find: .tag
    prop: padding-left
    min: 16
    count: 2
  - say: Each tag is still 260px on screen
    find: .tag
    box: width
    min: 259.5
    max: 260.5
    count: 2
  - say: The border is still 2px
    find: .tag
    prop: border-top-width
    is: ^2px$
    count: 2
  - say: At least 12px between the two tags
    find: .tag + .tag
    gapAbove: 12
quiz:
- q: Which one is the space inside the border?
  options:
  - Margin
  - Padding
  - Gap
  answer: 1
  why: Padding is inside, between the content and the border. Margin is outside.
- q: You want more space between two cards. What do you change?
  options:
  - Margin
  - Padding
  - Font size
  answer: 0
  why: Margin pushes other boxes away.
- q: 'What does box-sizing: border-box do?'
  options:
  - Adds a border
  - Counts padding and border inside the width
  - Removes margins
  answer: 1
  why: 'So width: 300px stays 300px on screen, whatever padding you add.'
- q: 'What does padding: 10px 20px mean?'
  options:
  - 10px top and bottom, 20px left and right
  - 10px left, 20px right
  - 10px now, 20px on hover
  answer: 0
  why: Two values mean vertical, then horizontal.
---
Every element is a rectangle, even a round button. Once you see the boxes, spacing stops being guesswork.

```live
<style>
  .box {
    background-color: #ffe08a;
    padding: 20px;
    border: 4px solid #222222;
    margin: 30px;
  }
</style>

<div class="box">Padding is the yellow space around me.</div>
<div class="box">Margin is the white space between us.</div>
```

From the inside out:

1. **Content:** the words or picture.
2. **Padding:** space inside the border. It takes the background colour.
3. **Border:** the line.
4. **Margin:** space outside. It's always see-through.

## Shortcuts

```css
padding: 20px;            /* all four sides */
padding: 10px 20px;       /* top and bottom, then left and right */
padding-left: 20px;       /* one side */
margin: 0 auto;           /* centre a box that has a width */
```

## The width surprise

Normally `width` means only the content. Add padding and the box grows past the width you asked for.

```live
<style>
  div    { width: 200px; padding: 20px; background: gold; margin-bottom: 10px; }
  .fixed { box-sizing: border-box; }
</style>

<div>I am 240px wide</div>
<div class="fixed">I am 200px wide</div>
```

Professionals switch this on for everything, at the top of the file:

```css
* { box-sizing: border-box; }
```

## One strange habit

When two margins meet, one above the other, they don't add up. The bigger one is used. So `20px` below and `30px` above gives `30px`, not `50px`.
