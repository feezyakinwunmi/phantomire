---
title: 'Side by side: flexbox'
summary: Three customers, one bench. Where they sit is your decision.
order: 11
level: 3
minutes: 7
hook: 'Now use it for the one thing that''s on every website in the world: the strip at the top.'
challenge:
  task: Line up these three services in a row on a laptop. On a phone they must drop onto new lines.
  start: |
    <style>
      * { box-sizing: border-box; }
      .service { background: #e8f3ee; padding: 16px; width: 200px; }
    </style>
    <div class="services">
      <div class="service">Haircut</div>
      <div class="service">Beard trim</div>
      <div class="service">Home service, anywhere on the island</div>
    </div>
  checks:
    - say: The box around them is a flex container
      find: .services
      prop: display
      is: ^flex$
    - say: All three sit side by side on a laptop
      find: .service
      row: 3
      width: 900
    - say: A gap of 12px or more, set on the parent
      find: .services
      prop: column-gap
      min: 12
    - say: The group is in the middle
      find: .services
      prop: justify-content
      is: center|space-(evenly|around)
    - say: Nothing spills off a phone
      find: body
      fits: true
      width: 360
    - say: On a phone they are not all in one row
      find: .service
      notRow: 3
      width: 360
quiz:
  - q: 'Where do you write display: flex?'
    options:
      - On each item
      - On the box around the items
      - On body only
    answer: 1
    why: The parent becomes the flex container. Its direct children line up.
  - q: What does justify-content control in a normal row?
    options:
      - Spacing from left to right
      - Spacing from top to bottom
      - Text alignment
    answer: 0
    why: It works along the row. align-items works across it.
  - q: 'What does flex-wrap: wrap do?'
    options:
      - Wraps text
      - Lets items move to a new line when there is no room
      - Puts a border around them
    answer: 1
    why: Without it, items squeeze or spill off a small screen.
  - q: What is the easiest way to put 16px between flex items?
    options:
      - 'gap: 16px on the parent'
      - Spaces in the HTML
      - margin on every item, then remove the last
    answer: 0
    why: gap puts space only between items, never at the ends.
---
There's a bench in Bimpe's salon where customers wait.

On Saturday morning three women came in, and each of them stood behind the other, in a queue, from the door to the back wall.

"Why are you standing like that?" said Bimpe. "There's a bench! Sit *beside* each other."

HTML does the same thing. You give it three boxes, and it stacks them from top to bottom, even when there's plenty of space at the side.

Here's the bench:

```live
<style>
  .bench {
    display: flex;
    gap: 12px;
  }

  .bench div {
    background: #3b1173;
    color: white;
    padding: 14px;
  }
</style>

<div class="bench">
  <div>Ada</div>
  <div>Bisi</div>
  <div>Chika</div>
</div>
```

Take out the line `display: flex` and look. They're back in the queue. Put it in again. They sit.

It's called **flexbox**. For many years, putting two boxes side by side made developers cry. Now it's two words.

## Talk to the bench, not to the people

This is where everybody gets it wrong at first, so let's say it slowly:

> **You write `display: flex` on the *bench*. The people on it will line up by themselves.**

If you write it on Ada, nothing happens. Ada can't be a bench. It has to go on **the box that's holding them**, and that's called the **parent**.

`gap: 12px` is the space between them, so that nobody's elbow is in anybody's side. It also goes on the bench.

## Where should they sit?

The bench is longer than three people. So where do they go?

<figure><img src="../img/lessons/flex.svg" alt="Four benches with three people. Start puts them on the left, center in the middle, end on the right, and space-between spreads them apart" width="720" height="400"></figure>

**`justify-content`** decides that, from left to right:

- `flex-start`: all together on the left
- `center`: all together in the middle
- `flex-end`: all together on the right
- `space-between`: one at each end, and share the space between them

**`align-items`** decides the other direction, up and down. If Ada is tall and Bisi is short, `align-items: center` lines up their middles.

Go back to the bench up there. Under `gap`, add `justify-content: space-between;` and watch them move.

## The famous question

There's a joke that's older than some developers: *"How do you put a box exactly in the middle?"* People used to suffer for it. Here's the answer:

```live
<style>
  .box {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 160px;
    background: #ffe08a;
  }
</style>

<div class="box">
  <p>Exactly in the middle</p>
</div>
```

Middle from left to right, and middle from top to bottom. You now know something that grown men used to search for at midnight.

## When the bench is full

Seven customers come in. What happens?

If you don't say anything, they'll *squeeze*. Everybody gets thinner and thinner until nobody can breathe.

But if you say `flex-wrap: wrap`, the ones who don't fit will start a **new row**. On a small phone, that's nearly always what you want.

## And if you want them to stand?

`flex-direction: column` puts them one on top of the other. But be careful, because the two directions **swap**. Now `justify-content` works from top to bottom. It follows the direction of the bench. If you turn the bench, it turns too.

<details class="think"><summary>Think about it: you want a picture on the left and some words on the right. Where does <code>display: flex</code> go?</summary><p>On the box that holds both of them. Not on the picture, and not on the words. If it isn't working, the first question is always the same: "Am I talking to the bench, or to the person sitting on it?"</p></details>

<p class="keep"><b>Keep this one</b> Flex goes on the bench. justify-content is along it, align-items is across it, and wrap starts a new row when it's full.</p>
