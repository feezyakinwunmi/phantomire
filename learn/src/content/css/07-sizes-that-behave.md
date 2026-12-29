---
title: The page that slides sideways
summary: On Alhaji's phone, you had to push the page left and right to read it. He refused.
order: 7
level: 2
minutes: 6
hook: 'Now the small beautiful things. Bimpe has been waiting for this one: corners and shadows.'
challenge:
  task: On a phone this page slides sideways. Fix it, but keep the page 720px wide on a laptop.
  start: |
    <style>
      * { box-sizing: border-box; }
      body  { margin: 0; }
      .page { width: 720px; padding: 0 16px; }
      .ad   { width: 500px; background: #ffe08a; padding: 12px; }
    </style>
    <div class="page">
      <h1>Second-hand textbooks</h1>
      <p>Physics, chemistry and law. Meet at the library gate.</p>
      <p class="ad">Selling yours? Send a clear photo of the cover.</p>
    </div>
  checks:
    - say: Nothing slides sideways on a phone
      find: body
      fits: true
      width: 360
    - say: The page is 720px wide on a laptop
      find: .page
      box: width
      min: 719
      max: 721
      width: 1100
    - say: The page sits in the middle on a laptop
      find: .page
      centred: true
      width: 1100
    - say: The ad is never wider than 500px
      find: .ad
      box: width
      max: 500
      width: 1100
    - say: There is still space at the sides on a phone
      find: h1
      box: left
      min: 12
      width: 360
quiz:
  - q: 'Why is max-width: 600px often better than width: 600px?'
    options:
      - It loads faster
      - The box can shrink on a small phone
      - It is newer
    answer: 1
    why: A 360px phone cannot fit 600px, so a fixed width makes the page slide sideways.
  - q: 'What does width: 50% depend on?'
    options:
      - The screen
      - The box it sits in
      - The text
    answer: 1
    why: Percentages measure the parent, not the screen.
  - q: What usually makes a page slide sideways on a phone?
    options:
      - Something wider than the screen
      - Too much text
      - A slow network
    answer: 0
    why: Often it is one wide image, table or box with a fixed width.
  - q: What does min(100%, 400px) give on a 360px screen?
    options:
      - 400px
      - 100% of the space
      - 460px
    answer: 1
    why: min takes the smaller one. 100% of a small space is less than 400px.
---
"This your page is moving like a drunk man," said Alhaji.

He put his thumb on the screen and pushed. The page slid to the left. He pushed again, and it slid back. Half of every sentence was hiding outside the phone.

It looked fine on Bola's laptop. So what happened?

## Something is too wide

Imagine that you bought a six-foot bed for a five-foot room. Something has to stick out of the door.

Somebody had written `width: 600px`. Alhaji's phone is about 360 wide. The box didn't care. *"You said 600. I'm 600."* So it stuck out, and the whole page began to slide.

```live
<style>
  .fixed    { width: 600px; background: #ffc9c9; }
  .flexible { max-width: 600px; background: #c9f2d6; }
</style>

<p class="fixed">I'm 600 wide, whether there's room or not.</p>
<p class="flexible">I'll go up to 600. But if the room is small, I'll manage.</p>
```

Look at the difference between the two:

- **`width: 600px`** is a stubborn person. *I must be 600.*
- **`max-width: 600px`** is a reasonable person. *I can go up to 600, but I'll shrink if I have to.*

> **When you want to write `width`, stop and ask if you mean `max-width`. You usually do.**

<figure><img src="../img/lessons/too-wide.svg" alt="Two phones. On the first, a box sticks out of the side of the screen. On the second, the box shrinks to fit" width="720" height="350"></figure>

## Different kinds of measuring tape

| You write | It's measured against |
|---|---|
| `px` | Nothing. It never changes |
| `%` | The box it's sitting in. `50%` is half of that box |
| `rem` | The person's normal text size |
| `vw` and `vh` | The screen. `50vw` is half its width, `50vh` is half its height |
| `ch` | One letter. Good for how long a line should be |

`px` is a ruler. The others are more like rubber. When something has to live on both a small phone and a big laptop, use the rubber.

There's also a clever one: `min(100%, 400px)`. It means *"whichever is smaller"*. On a small phone, that's all of the space. On a laptop, it stops at 400.

## The wrapper you'll write a hundred times

On a phone, your words shouldn't touch the edges. On a laptop, they shouldn't run from wall to wall. These three lines do both:

```css
.page {
  max-width: 720px;
  margin: 0 auto;
  padding: 0 16px;
}
```

Read it like English. *Don't grow past 720. Stand in the middle. And keep 16 of space at the sides, so nobody touches the wall.*

Nearly every website you've ever read has these three lines somewhere. This one does.

## Don't lock the height

Bimpe gave a box a height of `100px`. It was perfect. Then Bola's father opened it, with his big letters, and the words poured out of the bottom like beans from a small pot.

If there are words inside something, let the *words* decide how tall it is. If you really need it to be tall, use `min-height`. *"At least this tall. Grow if you need to."*

<details class="think"><summary>Your page is sliding sideways and you don't know which box is guilty. How would you find it?</summary><p>Cut the page in half, like Bola did in HTML. Remove the bottom part. Still sliding? Then it's in the top. There's an even faster trick with a red line, and we'll show it to you in lesson 15.</p></details>

Bimpe changed one word, `width` to `max-width`, and went back across the road.

Alhaji pushed the page with his thumb. It didn't move. He pushed harder. It stood there like a soldier.

"*Good*," he said.

<p class="keep"><b>Keep this one</b> max-width, not width. Middle with margin auto, padding at the sides. And let the words choose the height.</p>
