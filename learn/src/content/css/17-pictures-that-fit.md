---
title: Pictures that behave
summary: One of the models saw her photo on the site. She called Bimpe, and she was not happy.
order: 17
level: 4
minutes: 6
hook: Sade says, "Can the purple be small darker?" It's written in 43 places.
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
The phone rang at 8am.

"Is it you that did Sade's website?" said a voice. "Why am I *short and wide*? Do I look like a wardrobe to you?"

Bimpe opened the page. *Oh no.*

The photo was tall. The space was square. Bimpe had told it, "Be 300 by 300," and it obeyed. It squashed the poor girl until she fit.

## Three ways to put a photo in a box

```live
<style>
  img { width: 140px; height: 140px; }

  .stretch { object-fit: fill; }
  .crop    { object-fit: cover; }
  .whole   { object-fit: contain; background: #eeeeee; }
</style>

<img class="stretch" src="img/bimpe.webp" alt="Bimpe, squashed until she is short and wide">
<img class="crop" src="img/bimpe.webp" alt="Bimpe, with the top and bottom of the photo cut">
<img class="whole" src="img/bimpe.webp" alt="Bimpe, the whole photo with space at the sides">
```

That's Bimpe herself. She offered, so that nobody else would have to suffer. It's the same tall photo three times.

Imagine that you have a big photo and a small frame.

<figure><img src="../img/lessons/object-fit.svg" alt="The same portrait in three square frames. Fill squashes her, cover cuts the edges, contain leaves empty space at the sides" width="720" height="350"></figure>

- **`fill`** pushes the photo until it fits. Everybody becomes a wardrobe. This is what happens if you don't say anything.
- **`cover`** *covers the whole frame*, and cuts off what's left over at the edges. Nobody gets squashed.
- **`contain`** makes sure that you see *all of it*, even if there's empty space at the sides.

> **`cover` for people, food and dresses. `contain` for logos, because you must never cut a logo.**

## Forty photos, one shape

Sade's photos came from everywhere. Some were tall, some were wide, and one had somebody's thumb in it. On the page, they looked like a queue where nobody was the same height.

These three lines turned them into a set:

```css
.photo {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
}
```

- **`width: 100%`** fills its column.
- **`aspect-ratio`** is the *shape*. `1 / 1` is a square. `4 / 5` is a bit tall, which is lovely for clothes. `16 / 9` is wide, like a TV.
- **`object-fit: cover`** makes sure that nobody suffers for it.

(If the shape is being ignored, the picture probably has a `height` written in the HTML. Add `height: auto` and it'll listen.)

## "You cut off my head"

There was one more call. `cover` keeps the *middle* of the photo. And in one tall photo, the head wasn't in the middle.

```css
.photo { object-position: top; }
```

*"When you cut, keep the top."* If it's still not right, you can be more exact: `object-position: 50% 20%`. Half of the way across, and a little way down.

## Words on top of a picture

Bimpe wanted *"New arrivals"* in white, on a photo. The photo was bright. The words disappeared, just as they did for Alhaji in the sun.

Put some **tinted glass** between them:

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

The first line is the glass: black, 55% solid. The second line is the photo. Things you write first are on top.

Change both `55%` to `0%`, and try to read the words.

One question, though. Here, the picture is in the *CSS* and not in an `<img>`. When is that okay? **When it's only decoration.** Mrs Ade's phone can't describe it to her. So if the picture *matters*, like a dress for sale, it has to be a real `<img>` with an `alt`.

<details class="think"><summary>Cover or contain? The logos of five companies that support an event.</summary><p>Contain. If you use cover, one of them will lose a letter, and that company will call you too. For faces and food, people don't mind losing a bit of the edge. For a logo, the edge is the whole point.</p></details>

Bimpe fixed it in two minutes, and sent the girl the link.

*"Ehen,"* came the answer. *"Now I look like myself."*

<p class="keep"><b>Keep this one</b> cover for people and food, contain for logos. aspect-ratio makes them a set. And put tinted glass under words.</p>
