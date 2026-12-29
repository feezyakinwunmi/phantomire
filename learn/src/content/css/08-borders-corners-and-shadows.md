---
title: Borders, corners and shadows
summary: Small details that separate one thing from the next.
order: 8
level: 2
minutes: 11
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
These are finishing touches. A little goes far.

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
  <h3>Tailoring class</h3>
  <p>Saturdays, 10am</p>
</div>
```

## Borders

`border: 1px solid #dddddd` is width, style, colour. You can also draw one side only, which is a neat way to divide a list:

```css
li { border-bottom: 1px solid #dddddd; }
```

## Corners

- `4px` feels strict.
- `12px` feels friendly.
- `50%` on a square makes a circle.
- `999px` on a button makes a pill.

Choose one size and use it everywhere. Mixed corners are what make a page look unplanned.

## Shadows

```live
<style>
  body { background: #eef1f4; }
  div  { width: 200px; padding: 18px; margin: 20px; background: white; border-radius: 12px; }

  .soft  { box-shadow: 0 4px 14px rgb(0 0 0 / 12%); }
  .heavy { box-shadow: 0 0 30px black; }
</style>

<div class="soft">Soft and believable</div>
<div class="heavy">Too much</div>
```

The order is: across, down, blur, colour. Light comes from above, so shadows fall **down**. Keep the colour faint, about 10% to 20%.
