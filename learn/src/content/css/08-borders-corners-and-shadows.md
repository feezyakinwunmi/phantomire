---
title: Corners, lines and shadows
summary: Bimpe discovers shadows. For one terrible afternoon, everything on the page is floating.
order: 8
level: 2
minutes: 6
hook: It's beautiful. But when people press the button, it doesn't answer them. It just stares.
challenge:
  task: 'Turn this into a clean profile card: rounded, softly raised, with a round picture.'
  start: |
    <style>
      body  { background-color: #eef1f4; }
      .card { background-color: #ffffff; padding: 20px; width: 260px; }
    </style>
    <div class="card">
      <img src="img/plate.svg" alt="A plate of rice" width="80" height="80">
      <h2>Chef Halima</h2>
      <p class="role">Private meals for events</p>
    </div>
  checks:
    - say: Corners between 8px and 24px
      find: .card
      prop: border-top-left-radius
      min: 8
      max: 24
    - say: A shadow with some blur
      find: .card
      prop: box-shadow
      is: rgba?\([^)]+\) -?\d+px \d+px ([4-9]|[1-9]\d)px
    - say: The shadow is soft, not solid
      find: .card
      prop: box-shadow
      is: rgba\([^)]*0\.\d+\)
    - say: The picture is a circle
      find: img
      prop: border-top-left-radius
      is: ^(50%|[4-9]\dpx|\d{3,}px)$
    - say: The picture is still 80 by 80
      find: img
      box: width
      min: 79
      max: 88
    - say: A thin line above the role
      find: .role
      prop: border-top-style
      is: ^(solid|dashed|dotted)$
quiz:
  - q: 'What three things does border: 1px solid #ccc set?'
    options:
      - Width, style and colour
      - Width, height and colour
      - Top, side and bottom
    answer: 0
    why: Leave out the style and nothing shows, because the default is none.
  - q: How do you make a square picture into a circle?
    options:
      - 'border-radius: 50%'
      - 'border: circle'
      - 'shape: round'
    answer: 0
    why: Half of the size on every corner meets in the middle as a circle.
  - q: 'In box-shadow: 0 4px 12px, what is 12px?'
    options:
      - How far down
      - How blurred
      - How dark
    answer: 1
    why: The order is across, down, blur, then colour.
  - q: A card has a border, a heavy shadow and a bright background. What would a good designer do?
    options:
      - Add a gradient
      - Choose one of them
      - Make the border thicker
    answer: 1
    why: One clear way to separate things is enough. Three at once look noisy.
---
This was the lesson Bimpe had been waiting for.

"Can I make the corners round?" she asked. "And that thing where it looks like it's *lifted* from the page?"

"You can," said Amaka. "But let me first show you, and then I'll stop you."

```live
<style>
  .card {
    width: 240px;
    padding: 18px;
    background: white;
    border: 1px solid #dddddd;
    border-radius: 12px;
  }
</style>

<div class="card">
  <h3>Knotless braids</h3>
  <p>From ₦12,000</p>
</div>
```

## The line around it

`border: 1px solid #dddddd;` has three words after it. **How thick, what kind, what colour.** Always in that order: *one pixel, solid, light grey.*

You can also draw it on one side only. That's a very neat way to separate the things in a list:

```css
li { border-bottom: 1px solid #dddddd; }
```

## The corners

`border-radius` is how round the corners are.

- `4px` is strict, like a bank.
- `12px` is friendly, like a salon.
- `50%` on a square turns it into a **circle**. That's how profile pictures are made!
- `999px` on a button makes it look like a capsule.

<figure><img src="../img/lessons/corners.svg" alt="Four shapes with different corners: 4px is strict, 12px is friendly, 50 percent is a circle, and 999px is a pill" width="720" height="310"></figure>

Bimpe used all four on one page. It looked like four different people had decorated it.

"Choose **one**," said Amaka, "and use it everywhere. If your corners don't agree with each other, people feel that something's wrong, even when they can't say what."

## The shadow

Hold your hand above a table, near a window. Do you see the shadow? Now lift it higher. The shadow gets softer and wider, and it falls **below** your hand.

That's all a shadow on a page is trying to be.

```live
<style>
  body { background: #eef1f4; }
  div  { width: 200px; padding: 18px; margin: 20px; background: white; border-radius: 12px; }

  .soft  { box-shadow: 0 4px 14px rgb(0 0 0 / 12%); }
  .heavy { box-shadow: 0 0 30px black; }
</style>

<div class="soft">I'm resting on the page</div>
<div class="heavy">I'm in a horror film</div>
```

It has four parts: `0 4px 14px rgb(0 0 0 / 12%)`

1. **How far to the side.** `0`. Straight down.
2. **How far down.** `4px`. Light comes from above, so shadows fall down.
3. **How blurred.** `14px`. Soft edges.
4. **What colour.** Black, but only 12% solid. (Do you remember the tinted glass?)

If you can clearly *see* the shadow, it's probably too much. You should feel it more than you see it.

## The afternoon everything floated

Of course, Bimpe didn't listen. For one afternoon, everything had a shadow. The cards, the buttons, the pictures, the *headings*. Iya Bola came in to borrow salt, looked at the screen, and held on to the table.

"Why's everything flying?"

A card can have a border, **or** a shadow, **or** a different background. Any one of them is enough to say, *"I'm a separate thing."* If you use all three, it's like wearing a hat, a cap and a gele together.

<details class="think"><summary>Think about it: a card has a border, a heavy shadow AND a bright yellow background. What do you do?</summary><p>Take away two. Then look at it. If you can't choose, keep the softest one. Most of the time, the best thing a designer can do is remove something. Bimpe knows this from hair: you can always add one more bead, and that's usually the one that spoils it.</p></details>

<p class="keep"><b>Keep this one</b> One kind of corner everywhere. Shadows fall down, and they're soft. A border, a shadow or a colour. Not all three.</p>
