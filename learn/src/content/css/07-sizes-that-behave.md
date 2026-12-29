---
title: Sizes that behave
summary: Stop pages from sliding sideways on a phone.
order: 7
level: 2
minutes: 13
challenge:
  task: On a phone this page slides sideways. Fix it, but keep the page 720px wide on a laptop.
  start: |
    <style>
      * { box-sizing: border-box; }
      body  { margin: 0; }
      .page { width: 720px; padding: 0 16px; }
      .ad   { width: 500px; background: #ffe08a; padding: 12px; }
    </style>
    <div class="page">
      <h1>Second-hand textbooks</h1>
      <p>Physics, chemistry and law. Meet at the library gate.</p>
      <p class="ad">Selling yours? Send a clear photo of the cover.</p>
    </div>
  checks:
  - say: Nothing slides sideways on a phone
    find: body
    fits: true
    width: 360
  - say: The page is 720px wide on a laptop
    find: .page
    box: width
    min: 719
    max: 721
    width: 1100
  - say: The page sits in the middle on a laptop
    find: .page
    centred: true
    width: 1100
  - say: The ad is never wider than 500px
    find: .ad
    box: width
    max: 500
    width: 1100
  - say: There is still space at the sides on a phone
    find: h1
    box: left
    min: 12
    width: 360
quiz:
- q: 'Why is max-width: 600px often better than width: 600px?'
  options:
  - It loads faster
  - The box can shrink on a small phone
  - It is newer
  answer: 1
  why: A 360px phone cannot fit 600px, so a fixed width makes the page slide sideways.
- q: 'What does width: 50% depend on?'
  options:
  - The screen
  - The box it sits in
  - The text
  answer: 1
  why: Percentages measure the parent, not the screen.
- q: What usually makes a page slide sideways on a phone?
  options:
  - Something wider than the screen
  - Too much text
  - A slow network
  answer: 0
  why: Often it is one wide image, table or box with a fixed width.
- q: What does min(100%, 400px) give on a 360px screen?
  options:
  - 400px
  - 100% of the space
  - 460px
  answer: 1
  why: min takes the smaller one. 100% of a small space is less than 400px.
---
If your page slides left and right on a phone, people notice before they read a word.

## The usual cause

A box with a fixed `width` bigger than the screen.

```live
<style>
  .fixed    { width: 600px; background: #ffc9c9; }
  .flexible { max-width: 600px; background: #c9f2d6; }
</style>

<p class="fixed">I am always 600px, even when there is no room.</p>
<p class="flexible">I go up to 600px, then shrink to fit.</p>
```

## Units and what they measure

| Unit | Measured against |
|---|---|
| `px` | Nothing. It is fixed |
| `%` | The box it sits in |
| `rem` | The main text size |
| `vw`, `vh` | 1% of the screen's width or height |
| `ch` | The width of a "0", good for line length |

## The wrapper you will write a hundred times

```css
.page {
  max-width: 720px;
  margin: 0 auto;
  padding: 0 16px;
}
```

- `max-width` stops it growing too wide.
- `margin: 0 auto` puts it in the middle.
- `padding` keeps words off the edge of a phone.

## Heights

Avoid fixed heights on anything with text. If someone uses larger letters, the words spill out. Let the content decide, or use `min-height`, which can grow.
