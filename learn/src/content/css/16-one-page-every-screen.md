---
title: One page, every screen
summary: '"It''s perfect," said Bimpe. Then Alhaji took out his phone.'
order: 16
level: 4
minutes: 7
hook: Sade's photos are all different shapes. One of them made a very fine girl look like a wardrobe.
challenge:
  task: One column on a phone. From 700px, put the text and the order box side by side.
  start: |
    <style>
      * { box-sizing: border-box; }
      body { margin: 0; padding: 16px; }
      .order { background: #fff1cc; padding: 16px; }
      h1 { font-size: 26px; }
    </style>
    <div class="layout">
      <div class="text">
        <h1>Small chops for 50 guests</h1>
        <p>Puff puff, samosa, spring rolls and peppered chicken, delivered hot.</p>
      </div>
      <div class="order">
        <p>₦85,000</p>
        <p>Needs two days' notice.</p>
      </div>
    </div>
  checks:
    - say: You used a min-width media query
      source: '@media[^{]*(min-width|width\s*>=)'
    - say: On a phone, the order box is under the text
      find: .layout > *
      notRow: 2
      width: 360
    - say: At 800px they are side by side
      find: .layout > *
      row: 2
      width: 800
    - say: The text gets more room than the order box
      find: .text
      wider: .order
      min: 1.3
      width: 800
    - say: The heading is bigger on a laptop
      find: h1
      prop: font-size
      min: 34
      width: 800
    - say: But not on a phone
      find: h1
      prop: font-size
      max: 30
      width: 360
    - say: Nothing slides sideways
      find: body
      fits: true
      width: 340
quiz:
  - q: What does "mobile first" mean?
    options:
      - Only phones matter
      - Write the phone design first, then add rules for bigger screens
      - Build an app first
    answer: 1
    why: The phone version is the simplest, so it is the best base to build on.
  - q: 'When does @media (min-width: 700px) apply?'
    options:
      - On screens 700px or wider
      - On screens under 700px
      - Only at exactly 700px
    answer: 0
    why: min-width means "at least this wide".
  - q: What must be in the HTML for media queries to work on phones?
    options:
      - The viewport meta tag
      - A script
      - Two CSS files
    answer: 0
    why: Without it, a phone pretends to be a wide screen and shrinks everything.
  - q: How do you choose where to change the layout?
    options:
      - Copy the iPhone's exact width
      - Change it where your design starts to look bad
      - Always 1000px
    answer: 1
    why: New phone sizes appear every year. Your content is the better guide.
---
Bimpe had built the whole thing on the laptop. It was wide and beautiful, with the words on the left, and the booking box on the right.

Then Alhaji opened it. The words were a thin line, three letters wide. The booking box was crushed against the wall.

"This is for giants," he said.

## One dress, many bodies

Nobody sews one dress for tall people and a different *website* for short people. You make **one**, and you make it so that it can adjust.

But where do you begin? With the phone, or with the laptop?

"With the laptop," said Bimpe. "It's bigger, so it's more important."

"How many of your customers have a laptop?" asked Amaka.

Bimpe thought about it. "...Two."

> **Start with the phone. Then add things for the bigger screens.**

It's called **mobile first**. It's also easier. On a phone, everything just goes under everything else, and HTML does that already, for free. If you start with the laptop, you'll build something complicated, and then you'll have to *break* it for the phone.

## "When there's enough space, do this"

This is how you say it:

```live
<style>
  .box { background: #ffe08a; padding: 16px; }

  @media (min-width: 400px) {
    .box { background: #9fe3c0; }
  }
</style>

<div class="box">
  I'm yellow when it's narrow, and green when there's space.
</div>
```

If you're on a phone, turn it sideways. Did it change colour? If you're on a laptop, make the window smaller, slowly, until it becomes yellow.

It's called a **media query**. Read it like a sentence: *"If the screen is **at least** 400 wide, then do this."*

Now something useful. On a phone, the booking box goes *under* the words. When there's space, it goes *beside* them:

```css
.layout {
  display: grid;
  gap: 16px;
}

@media (min-width: 700px) {
  .layout {
    grid-template-columns: 2fr 1fr;
  }
}
```

First, one plain crate, with everything in one column. Then, *from 700 and up*, two columns: two shares for the words, and one for the box.

<figure><img src="../img/lessons/mobile-first.svg" alt="On a phone, the words are on top and the booking box is under them. On a laptop, they are side by side" width="720" height="370"></figure>

## So which number should I use?

People ask, "What's the correct number for phones?" There isn't one. There are thousands of phones.

Do this instead. Open your page and **slowly make the window wider**. Keep looking. At some point it'll start to look silly: the lines are too long, and there's too much empty space. *That's* your number. Change it there.

Let your **design** choose the number, and not a phone's brand.

## You may not need it at all

Here's the best part. Many of the things you've already learnt adjust *by themselves*:

- `max-width` in place of `width`
- `flex-wrap: wrap`
- `repeat(auto-fit, minmax(...))`

And there's one for letters: `font-size: clamp(26px, 5vw, 44px)`. *"Never smaller than 26, never bigger than 44, and in between, follow the screen."*

So use a media query when the **arrangement** has to change. For everything else, use rubber.

## The line that switches it all on

If your page looks tiny on a phone, and *none* of this seems to be working, look inside your `<head>`:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

You met it in HTML. Without it, the phone pretends to be a laptop. So it'll say, *"I'm 980 wide!"*, and all your careful phone work will never wake up.

<details class="think"><summary>Think about it: why does "add for bigger" work better than "remove for smaller"?</summary><p>Think of packing. If you start with a small bag, you put in only what matters, and with a bigger bag, you add nice things. If you start with a big box and somebody gives you a small bag, you're standing there throwing things away and forgetting your toothbrush.</p></details>

<p class="keep"><b>Keep this one</b> Phone first. Then "at least this wide, do this". Let your design choose the number, and don't forget the viewport line.</p>
