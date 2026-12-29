---
title: Stickers, and things that stay
summary: Bimpe put a "NEW" sticker on a photo. It flew to the top of the page and sat on her name.
order: 14
level: 3
minutes: 6
hook: You've got the bench, the crate and the stickers. Sade wants her whole shop.
challenge:
  task: Add a "New" badge to the corner of the card, and make the header stay at the top while scrolling.
  start: |
    <style>
      body  { margin: 0; }
      .top  { background: #14121c; color: white; padding: 12px; }
      .card { width: 220px; height: 140px; margin: 40px; background: #e6dbf6; }
      .badge { background: crimson; color: white; padding: 4px 10px; }
    </style>
    <header class="top">Kemi Fabrics</header>
    <div class="card"><span class="badge">New</span></div>
    <p style="height: 900px">Scroll down.</p>
  checks:
    - say: The header sticks
      find: .top
      prop: position
      is: ^sticky$
    - say: At the very top
      find: .top
      prop: top
      is: ^0px$
    - say: It stays above the card
      find: .top
      prop: z-index
      min: 1
    - say: The badge is placed freely
      find: .badge
      prop: position
      is: ^absolute$
    - say: The card is its anchor
      find: .card
      prop: position
      is: ^relative$
    - say: The badge is on the right-hand corner
      find: .badge
      box: right
      min: 240
      max: 276
      width: 800
quiz:
  - q: 'A badge with position: absolute flies to the top of the page. Why?'
    options:
      - 'No parent has position: relative'
      - The badge is too small
      - Absolute is broken
    answer: 0
    why: It looks for the nearest positioned parent. If there is none, it uses the page.
  - q: 'What does position: sticky need to work?'
    options:
      - 'A value such as top: 0'
      - JavaScript
      - A fixed height
    answer: 0
    why: It scrolls normally until it reaches that distance, then stays.
  - q: What is the difference between fixed and sticky?
    options:
      - None
      - Fixed never scrolls, sticky scrolls until it reaches its place
      - Fixed is for phones
    answer: 1
    why: A fixed item also leaves its space, so it can cover the content beneath it.
  - q: Two things overlap. Which property decides what is on top?
    options:
      - z-index
      - top
      - order
    answer: 0
    why: The higher number wins, as long as the elements are positioned.
---
Bimpe wanted a small red **NEW** on the corner of the latest photo. She wrote it, she put it in the corner, and she looked.

It wasn't on the photo. It was at the very top of the page, sitting on top of the salon's name.

"It ran away!"

"It didn't run," said Amaka. "You told it to go to the corner. You didn't say *whose* corner."

## A sticker needs something to stick to

```live
<style>
  .photo {
    position: relative;
    width: 200px;
    height: 120px;
    background: #cfd8e3;
  }

  .sticker {
    position: absolute;
    top: 8px;
    right: 8px;
    background: crimson;
    color: white;
    padding: 2px 8px;
  }
</style>

<div class="photo">
  <span class="sticker">NEW</span>
</div>
```

There are two people in this story, and they always come together:

- The **photo** gets **`position: relative`**. It doesn't move at all. It's only saying, *"You can stick things on me."*
- The **sticker** gets **`position: absolute`**, and then a corner: `top` and `right`.

Now delete the line `position: relative` from the photo, and watch the sticker run. It's looking for somebody who'll hold it. When it finds nobody, it goes all the way up to the page itself.

<figure><img src="../img/lessons/sticker.svg" alt="On the left, a photo with a sticker on its corner, labelled relative and absolute. On the right, the sticker has flown to the top of the page" width="720" height="380"></figure>

> **Parent: relative. Sticker: absolute.** If a sticker runs away, the parent forgot to say, "I'll hold you."

## The one that follows you

Do you know those pages where the strip at the top stays there, even when you scroll down?

```css
.top {
  position: sticky;
  top: 0;
  z-index: 10;
}
```

**`sticky`** walks with everybody else. But when it gets to the top, it stops and holds on, like a conductor holding the door of a moving danfo.

It needs that `top: 0`. That's you telling it *where* to hold. Without it, it just keeps walking.

There's also **`fixed`**. That one never moved in the first place. It's stuck to the *screen*, like the sticker on a windscreen. You'll see it on those round WhatsApp buttons at the bottom of many pages.

## Who's in front?

When two things are standing in the same place, one of them has to be in front. **`z-index`** decides. The bigger number stands closer to you.

If your sticky header is sliding *under* the photos when you scroll, it doesn't need a prayer. It needs a `z-index`.

And please keep that header thin. On a small phone, a fat one eats the space that people came to read.

## Don't build your house with stickers

When Bimpe learnt this, she stopped using the bench and the crate. She just stuck everything where she wanted it. *This one 40 from the top. That one 200 from the left.*

On her phone, it was perfect. On Amaka's laptop, it looked as if somebody had thrown the page from a moving car.

> **Bench and crate for *arranging*. Position only for things that sit *on top of* something.**

A sticker. A close button in a corner. A header that follows you. That's all it's for.

<details class="think"><summary>A small red number should sit on the corner of a basket picture, like "3". Who gets relative, and who gets absolute?</summary><p>The basket gets <code>relative</code>, because it's the one holding. The number gets <code>absolute</code>, with a <code>top</code> and a <code>right</code>. You've seen this exact thing on every notification you've ever received. Now you know how it's made.</p></details>

<p class="keep"><b>Keep this one</b> The parent is relative, the sticker is absolute. Sticky holds on at the top. And never build the whole house with stickers.</p>
