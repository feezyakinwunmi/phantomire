---
title: Colours people can actually read
summary: '"This page is blank," said Alhaji, standing in the sun. It wasn''t blank. It was pale grey.'
order: 2
level: 1
minutes: 7
hook: The colours are right now. But people still get tired after two lines. It isn't the words. It's the spaces between them.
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
Bimpe found a soft, light grey for the text. On her phone, inside the salon, with the brightness up, it was beautiful. *Expensive* beautiful.

She ran across the road to show Alhaji at the car wash. It was noon.

He held the phone close. He held it far. He turned it over.

"This page is blank," he said.

## Who's in the sun?

This is where nearly every new designer falls. We choose colours in a cool room, on a good screen, with young eyes. Then people open them outside, on a cracked phone, at noon.

See the difference:

```live
<style>
  .bad  { background-color: #ffffff; color: #cccccc; }
  .good { background-color: #ffffff; color: #333333; }
</style>

<p class="bad">Can you read this quickly?</p>
<p class="good">Can you read this quickly?</p>
```

How far the letters stand out from what's behind them is called **contrast**. There's even a number for it. For normal text you need at least **4.5 to 1**. You don't calculate it yourself. On a laptop, right-click the text, choose **Inspect**, click the colour, and the browser tells you.

Or do it Alhaji's way. Walk outside with it.

<figure><img src="../img/lessons/contrast.svg" alt="Two phones in bright sun. On one, pale grey text has nearly disappeared. On the other, dark text is clear" width="720" height="360"></figure>

## What are those funny codes?

You saw `#cccccc` up there. What's that?

Names like `purple` are easy, but there are only about 140 of them. What if Bimpe wants *her* purple, the exact one on her signboard?

So every colour also has a code. It's called a **hex code**, and it's a `#` with six characters. Think of a paint shop that has only three tins: **red**, **green** and **blue**. The code says how much of each one to pour:

- The first two are how much **red**.
- The next two are how much **green**.
- The last two are how much **blue**.

`00` means *none*, and `ff` means *full*. So:

- `#ff0000` is full red, and nothing else.
- `#000000` is nothing at all. The lights are off. **Black.**
- `#ffffff` is everything, full. **White.**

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

Do you have to work these out? Never. Open Canva, or any colour picker, choose with your eyes, and copy the code. Bimpe took a photo of her signboard and picked the purple from it.

## Glass

Sometimes you want a colour you can see through, like tinted glass on a car:

`rgb(0 0 0 / 50%)`

It's the same three tins, red, green and blue, and here they're all zero, so it's black. The last number is **how solid it is**. 50% is half see-through. You'll use it later to make a photo darker, so that words can sit on top.

## How to not spoil it

Bimpe was excited now, and she used six colours. The page looked like a birthday party.

"When you're doing someone's hair," said Amaka, "do you use six colours of attachment?"

"God forbid. One. Maybe two."

"So."

Here's a set that's very hard to spoil:

1. **One** colour that's yours. Use it for the buttons and the headings.
2. **One** nearly-black for the text.
3. **White**, and one very pale tint for some of the backgrounds.

That's it. Add a fourth only if you can say what it's *for*.

<details class="think"><summary>Think about it: pale grey text looks stylish in many famous designs. So why shouldn't you copy it?</summary><p>Because many people can't read it, and they won't tell you. They'll think their eyes are bad, or that the page is broken, and they'll leave. Style that people can't read isn't style. It's a locked door that looks nice.</p></details>

<p class="keep"><b>Keep this one</b> One colour that's yours, one dark for text, and white. Then take it outside at noon, like Alhaji.</p>
