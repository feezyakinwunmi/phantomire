---
title: Pictures that fit
summary: Different photos, one tidy shape, nobody stretched.
order: 17
level: 4
minutes: 12
challenge:
  task: These photos come in different sizes. Make them the same shape, without stretching any.
  start: |
    <style>
      * { box-sizing: border-box; }
      .team { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
    </style>
    <div class="team">
      <img src="img/plate.svg" alt="Tunde at the grill" width="600" height="400">
      <img src="img/plate.svg" alt="Amaka serving a customer" width="300" height="700">
      <img src="img/plate.svg" alt="The team outside" width="900" height="300">
    </div>
  checks:
  - say: Every photo fills its column and no more
    find: .team img
    prop: width
    max: 280
    count: 3
  - say: 'All are the same shape: square'
    find: .team img
    ratio: width/height
    min: 0.97
    max: 1.03
    count: 3
  - say: Cropped, not stretched
    find: .team img
    prop: object-fit
    is: ^cover$
    count: 3
  - say: They sit in one row
    find: .team img
    row: 3
  - say: The first one keeps its top in view
    find: .team img:first-child
    prop: object-position
    is: \s0%$
quiz:
- q: 'What does object-fit: cover do?'
  options:
  - Stretches the photo
  - Fills the box and crops what is left over
  - Hides the photo
  answer: 1
  why: The shape of the photo stays right. You lose a little at the edges.
- q: 'When would you use object-fit: contain?'
  options:
  - For a logo that must not be cut
  - For every photo
  - To make it load faster
  answer: 0
  why: contain shows the whole picture and leaves empty space.
- q: People's heads are being cut off. Which property helps?
  options:
  - object-position
  - font-size
  - gap
  answer: 0
  why: 'object-position: top keeps the top part of the photo in view.'
- q: Which photo should be a CSS background and not an <img>?
  options:
  - The product being sold
  - A pattern that is only decoration
  - A photo of the staff
  answer: 1
  why: If the picture means something, use img with alt text, so everyone gets it.
---
Customers send photos in every shape. Your job is to make them look like a set.

```live
<style>
  img { width: 140px; height: 140px; }

  .stretch { object-fit: fill; }
  .crop    { object-fit: cover; }
  .whole   { object-fit: contain; background: #eeeeee; }
</style>

<img class="stretch" src="img/plate.svg" alt="Stretched plate">
<img class="crop" src="img/plate.svg" alt="Cropped plate">
<img class="whole" src="img/plate.svg" alt="Whole plate">
```

The first is stretched, which is what happens when you set both sizes and nothing else. Never do that to a person's face.

## The recipe

```css
.photo {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
}
```

- `width: 100%` fills the column.
- `aspect-ratio` sets the shape. Try `4 / 3`, `16 / 9` or `4 / 5`.
- `object-fit: cover` crops instead of stretching.

If the HTML has `height="400"`, the `aspect-ratio` may be ignored. Add `height: auto` and it works.

## Which part to keep

`object-position: top` keeps heads in the picture. `50% 20%` gives you finer control.

## Text on a photo

Put a dark layer between them, or the words will vanish on a bright photo:

```live
<style>
  .hero {
    background:
      linear-gradient(rgb(0 0 0 / 55%), rgb(0 0 0 / 55%)),
      url("img/plate.svg") center / cover;
    color: white;
    padding: 50px 20px;
  }
</style>

<div class="hero"><h2>Lunch is ready</h2></div>
```
