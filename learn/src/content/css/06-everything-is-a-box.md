---
title: Everything is a box
summary: Bimpe wanted "a little space here". Amaka asked, "Inside the frame, or outside it?"
order: 6
level: 2
minutes: 8
hook: The boxes are tidy. Then somebody opens the page on a small phone, and it slides sideways like a drunk man.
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
Bimpe has photos of her best work on the salon wall. Each one is in a frame.

"I need more space *here*," she told Bola, pointing at the page.

"Where's here?"

"*Here.* Around the picture."

"Inside, or outside?"

They argued about it for ten minutes. Then Amaka took one of the frames off the wall and put it on the table.

## The frame explains everything

<figure><img src="../img/lessons/box-model.svg" alt="A framed photo. The photo is the content, the white card around it is padding, the wooden frame is the border, and the space to the next frame is the margin" width="720" height="400"></figure>

Start from the middle, and come out:

1. **The photo itself** is the **content**.
2. **The white card around the photo, inside the frame.** That's **padding**. It stops the photo from touching the wood.
3. **The wooden frame.** That's the **border**.
4. **The space on the wall between this frame and the next.** That's **margin**.

Every single thing on a web page is like this. A heading, a button, a word. Even a round picture is sitting inside a square box. Once you see it, you'll see it everywhere.

```live
<style>
  .box {
    background-color: #ffe08a;
    padding: 20px;
    border: 4px solid #222222;
    margin: 30px;
  }
</style>

<div class="box">The yellow space around these words is padding.</div>
<div class="box">The white space between us is margin.</div>
```

Change the `padding` to `50px`. Then put it back, and change the `margin` to `5px`. Do it slowly. **This is the most useful minute in the whole course.**

So which one do you need?

> **Is it too tight *inside* the box? Padding. Are two boxes too *close to each other*? Margin.**

(Another way to tell: padding takes the background colour. Margin is always see-through.)

## Saying it quickly

| You write | It means |
|---|---|
| `padding: 20px;` | 20 on all four sides |
| `padding: 10px 20px;` | 10 at the top and bottom, 20 at the left and right |
| `padding-left: 20px;` | Only the left |
| `margin: 0 auto;` | Put this box in the middle of the page |

The last one is like magic. `auto` means *"share the space that's left, equally"*. If the left and the right get the same amount, where does the box stand? In the middle.

## The box that lied

Bimpe asked for a box that was 200 wide. She measured it. It was **240**.

"It's lying to me!"

Think of the frame again. When you tell the carpenter, "I want 200", do you mean the *photo*, or the *whole frame*?

You mean the whole frame. But the browser thinks you mean the photo! So it adds the padding and the border *on top*: 20 on the left, 20 on the right, and there's your extra 40.

One line fixes this, forever:

```live
<style>
  div    { width: 200px; padding: 20px; background: gold; margin-bottom: 10px; }
  .fixed { box-sizing: border-box; }
</style>

<div>I'm really 240 wide</div>
<div class="fixed">I'm 200, as you said</div>
```

**`box-sizing: border-box`** tells it, *"When I say 200, I mean everything, frame included."* Professionals put it at the very top of the file, for everybody:

```css
* { box-sizing: border-box; }
```

The `*` means *everyone*. Copy that line into every project you ever do.

## One strange habit

If one box has 20 of space below it, and the next one has 30 above it, how much space is between them? You'd say 50. The browser says **30**.

When two margins meet, one on top of the other, they don't add up. The bigger one wins. Don't fight it. Just remember it on the day your maths doesn't work.

<details class="think"><summary>Look around you: what has padding in real life?</summary><p>A carton of eggs. A mattress. The inside of a shoe. And margin? The gap between two cars in a car park, or the space people leave between chairs in an exam hall. Padding protects what's inside. Margin keeps the peace outside.</p></details>

<p class="keep"><b>Keep this one</b> Photo, card, frame, wall. Content, padding, border, margin. Tight inside is padding, too close together is margin.</p>
