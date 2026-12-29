---
title: 'Checkpoint: a notice board'
summary: Colour, text and selectors together, with no hints.
order: 5
level: 1
minutes: 20
challenge:
  task: Design the notice board. The HTML stays as it is, and every check must pass.
  start: |
    <style>
      /* Write your CSS here */
    </style>
    <h1>Hostel notices</h1>
    <p class="notice urgent">Water will be off on Saturday from 6am.</p>
    <p class="notice">Room swaps close on the 30th.</p>
    <p class="notice">Lost: one blue umbrella. Room B12.</p>
    <p class="small">Porter's lodge, Block B</p>
  checks:
  - say: The page has a pale background, not plain white
    find: body
    prop: background-color
    not: ^(rgba\(0, 0, 0, 0\)|rgb\(255, 255, 255\))$
  - say: Everything uses your font, with a fallback
    find: body
    prop: font-family
    is: ',\s*(sans-serif|serif|system-ui)'
  - say: The heading is 28px or more
    find: h1
    prop: font-size
    min: 28
  - say: Every notice is comfortable to read
    find: .notice
    ratio: line-height/font-size
    min: 1.4
    count: 3
  - say: Only the urgent notice has its own background
    find: .urgent
    prop: background-color
    not: ^rgba\(0, 0, 0, 0\)$
  - say: The urgent notice can still be read
    find: .urgent
    contrast: 4.5
  - say: So can the small print
    find: .small
    contrast: 4.5
  - say: The small print is smaller, but not under 13px
    find: .small
    prop: font-size
    min: 13
    max: 15.5
  - say: The HTML is untouched
    find: p.notice:not([style])
    count: 3
quiz:
- q: You want one rule for h2 and h3. How do you write it?
  options:
  - h2 h3 { }
  - h2, h3 { }
  - h2 + h3 { }
  answer: 1
  why: The comma means "and also this one". A space would mean h3 inside h2.
- q: A rule works on one page but not another. What do you check first?
  options:
  - Whether that page links to the CSS file
  - The computer's date
  - The font
  answer: 0
  why: A missing or wrong link tag is the usual cause.
- q: Which paragraph is easiest to read?
  options:
  - 13px with line-height 1
  - 17px with line-height 1.6
  - 17px with line-height 3
  answer: 1
  why: Big enough, with room between lines, but not so much that the lines fall apart.
- q: Which name will still make sense after a redesign?
  options:
  - .red-text
  - .deadline
  - .big
  answer: 1
  why: Name what it is. If deadlines turn orange next year, .deadline is still right.
---
No new ideas here. You have everything you need.

## How to start

Don't write all the CSS at once. Work from big to small:

1. **The page:** background, font and text colour on `body`.
2. **The heading:** size and space.
3. **The repeated thing:** one notice, styled with its class. The others follow.
4. **The exception:** the urgent one.
5. **The small print.**

Check the result after every step. When something breaks, you'll know it was the last line you typed.

## Warm up

This one has three mistakes. Find them before you start the challenge.

```live
<style>
  body {
    background-color: #f4f0e6
    color: #222222;
  }

  notice {
    line-height: 1.6;
  }

  .Notice {
    font-size: 17px;
  }
</style>

<h1>Fix me</h1>
<p class="notice">This should be bigger, with more space.</p>
```

The mistakes: a missing semicolon, a missing dot, and a capital letter. CSS class names must match exactly.
