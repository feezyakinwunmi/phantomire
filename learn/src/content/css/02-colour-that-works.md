---
title: Colour that works
summary: Pick exact colours, and make sure people can read them in the sun.
order: 2
level: 1
minutes: 12
challenge:
  task: 'This shop chose colours nobody can read. Keep the brand green #0b6e4f, but make every line readable.'
  start: |
    <style>
      .banner { background-color: #0b6e4f; color: #2f8f6d; }
      .note   { background-color: #ffffff; color: #d5d5d5; }
      .price  { background-color: #ffe08a; color: #ffffff; }
    </style>
    <p class="banner">Free delivery this week</p>
    <p class="note">Orders close at 4pm.</p>
    <p class="price">₦4,500</p>
  checks:
  - say: The banner keeps the brand green
    find: .banner
    prop: background-color
    is: ^rgb\(11, 110, 79\)$
  - say: The banner text can be read
    find: .banner
    contrast: 4.5
  - say: The note can be read
    find: .note
    contrast: 4.5
  - say: The price can be read
    find: .price
    contrast: 4.5
  - say: The price still has a coloured background
    find: .price
    prop: background-color
    not: ^(rgba\(0, 0, 0, 0\)|rgb\(255, 255, 255\))$
quiz:
- q: 'What does #000000 mean?'
  options:
  - White
  - Black
  - No colour
  answer: 1
  why: Each pair is red, green and blue. All at zero means no light, which is black.
- q: Pale grey text on white looks stylish. What is the problem?
  options:
  - It uses more data
  - Many people cannot read it
  - Browsers block it
  answer: 1
  why: Low contrast is hard to read outside, on a cheap screen or with weak eyes.
- q: What contrast should normal text have at least?
  options:
  - 1.5 to 1
  - 4.5 to 1
  - 21 to 1
  answer: 1
  why: 4.5 to 1 is the common accessibility standard for normal-size text. 21 to 1 is black on white.
- q: What does the last number in rgb(0 0 0 / 50%) do?
  options:
  - Makes it half see-through
  - Makes it half as big
  - Makes it grey for ever
  answer: 0
  why: It is the opacity. 50% lets half of what is behind show through.
---
Names like `purple` are quick, but there are only about 140 of them. Brands need exact colours.

## Hex codes

A hex code is `#` and six characters. Each pair is an amount of red, green and blue, from `00` (none) to `ff` (full).

```live
<style>
  .one   { background-color: #ff0000; }
  .two   { background-color: #0b6e4f; }
  .three { background-color: #3b1173; }
  p { color: #ffffff; }
</style>

<p class="one">#ff0000 is full red</p>
<p class="two">#0b6e4f is a deep green</p>
<p class="three">#3b1173 is the purple on this site</p>
```

You don't have to calculate them. Pick a colour in Canva or any colour picker and copy the code.

## See-through colours

`rgb(0 0 0 / 50%)` is black at half strength. It's useful for darkening a photo so text can sit on top.

## Can people read it?

This is where most new designers fail. Hold your phone outside at noon: pale grey on white disappears.

```live
<style>
  .bad  { background-color: #ffffff; color: #cccccc; }
  .good { background-color: #ffffff; color: #333333; }
</style>

<p class="bad">Can you read this quickly?</p>
<p class="good">Can you read this quickly?</p>
```

The difference between text and background is called **contrast**. Normal text needs at least 4.5 to 1. Your browser's inspector shows the number when you click a colour.

## A palette that is hard to spoil

1. One brand colour, for buttons and headings.
2. One near-black, for text.
3. White, and one very pale tint for sections.

Add a fourth only when you can say what it's for.
