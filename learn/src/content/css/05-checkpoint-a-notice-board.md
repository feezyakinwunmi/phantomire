---
title: 'Checkpoint: Halima''s notice board'
summary: '"You did my hair well," said Halima. "Now do my page."'
order: 5
level: 1
minutes: 10
hook: Everything on a page is a box, even the round things. Once you see it, you can't stop seeing it.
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
Halima looked at her hair in the mirror, turned her head, and nodded. Then she took out her phone.

"This is our notice board," she said. "Bola did the HTML. It's correct, but nobody reads it. One of the notices is urgent and it looks like all the others. Can you fix it before 6?"

"Can I change the HTML?" asked Bimpe.

"No. Only how it looks."

That's how it often is in real work. Someone has already built the wall, and you're only given the paint.

## Don't pour everything at once

Bimpe wrote twenty lines in one breath, and pressed save. Nothing worked. And because she'd written twenty lines, she had no idea which one was wrong.

"How do you start a new hairstyle?" asked Amaka. "Do you begin with the tiny one at the front?"

"No! You part it first. The big sections. Then you go smaller."

"Then do that."

**From big to small:**

1. **The page.** The background, the letters and the text colour, all on `body`.
2. **The heading.** Its size and its space.
3. **The thing that repeats.** One notice, by its class. The others will follow it.
4. **The one that's different.** The urgent one.
5. **The small print** at the bottom.

And **look at the page after every step.** Then, if something breaks, it's the last line you typed. You don't have to search the whole head for one bad braid.

## Can you find the three?

This was Bimpe's first try. There are three mistakes in it. Before you open the answer, hunt for them.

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

<details class="think"><summary>Show me the three</summary><p><b>One:</b> there's no semicolon after <code>#f4f0e6</code>, so both lines were thrown away. <b>Two:</b> <code>notice</code> has no dot, so she's calling a <i>tag</i> named notice, and there's no such tag. <b>Three:</b> <code>.Notice</code> has a capital N, but the uniform says <code>notice</code>. To the browser, those are two different schools.</p></details>

If you found all three without help, well done. If you found two, you're where most of us were.

## Two things worth remembering

**The same rule for two things?** Use the comma. `h2, h3 { color: purple; }` paints both.

**It works on one page and not on another?** Before you check anything else, see if the second page is even *linked* to the CSS file. A page that nobody introduced to the painter will never be painted.

And choose names that'll still be true next year. Call the urgent one `.deadline`, not `.red-one`. One day someone will decide that urgent things should be orange.

## This is the practice

The task below is Halima's real notice board. The HTML is locked, and the paint is yours. Try it, even if you skip the others. It's the first time everything comes together: colour, text, and calling the right person.

## Ten minutes to six

Bimpe sent it. The page had a soft cream background, and dark, calm text. And the one urgent notice sat in its own pale red box, so you saw it before you even knew you were looking.

<div class="chat">
<b>Halima (Editor)</b>
<p>Eleven people have asked me about the deadline since 6pm.</p>
<p>That notice has been there for NINE DAYS.</p>
<p class="me">😌</p>
</div>

<p class="keep"><b>Keep this one</b> Page first, then heading, then the thing that repeats, then the exception. And look after every step.</p>
