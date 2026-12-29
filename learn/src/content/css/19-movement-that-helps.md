---
title: Movement that helps
summary: Bimpe learnt animation on Monday. By Tuesday, the page was making Mrs Ade's nephew dizzy.
order: 19
level: 5
minutes: 6
hook: This is it. One page, one real business, and nobody to hold your hand.
challenge:
  task: Make the card lift on hover and the "Live" dot pulse, and respect people who don't want movement.
  start: |
    <style>
      .card { background: #eee7fb; padding: 20px; width: 240px; }
      .dot  { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: crimson; }
    </style>
    <div class="card">
      <p><span class="dot"></span> Live class now</p>
      <p>Editing on your phone</p>
    </div>
  checks:
    - say: The card has a transition under half a second
      find: .card
      prop: transition-duration
      is: ^0?\.[0-4]\d*s
    - say: It moves up on hover, using transform
      source: '\.card:hover\s*\{[^}]*(transform|translate)\s*:'
    - say: You wrote an animation
      source: '@keyframes\s+[\w-]+\s*\{'
    - say: The dot uses it
      find: .dot
      prop: animation-name
      not: ^none$
    - say: It keeps going
      find: .dot
      prop: animation-iteration-count
      is: ^infinite$
    - say: Only smooth properties inside the keyframes
      source: '@keyframes[^{]+\{(?:(?!width|height|margin|top\s*:|left\s*:)[^@])*\}'
    - say: Movement stops for people who ask
      source: prefers-reduced-motion\s*:\s*reduce
quiz:
  - q: What does transition do?
    options:
      - Moves to another page
      - Makes a change happen smoothly
      - Repeats for ever
    answer: 1
    why: It fills in the steps between the old value and the new one.
  - q: Which two properties are smoothest to animate on a cheap phone?
    options:
      - width and height
      - transform and opacity
      - margin and top
    answer: 1
    why: They do not force the browser to work out the whole layout again.
  - q: What is prefers-reduced-motion for?
    options:
      - Saving battery only
      - People who feel sick or lose focus when things move
      - Old browsers
    answer: 1
    why: It is a setting on their phone. Respect it.
  - q: About how long should a button's hover change last?
    options:
      - 0.2 seconds
      - 2 seconds
      - 10 seconds
    answer: 0
    why: Quick enough to feel instant, slow enough to be seen.
---
On Monday, Bimpe learnt how to make things move.

On Tuesday, everything moved. The name bounced. The photos came in from the left *and* from the right. The button was shaking, all day, like somebody with malaria.

"What do you think?" she asked.

Bola was holding on to the table. "I feel like I'm on the ferry."

## Movement should say something

Think about when a door closes slowly behind you. You don't even notice it. But if it disappeared and there was suddenly a wall there, you'd jump.

Good movement is like that door. It quietly answers a question:

- *Did it feel me press it?*
- *Where did that come from?*
- *Is it still working?*

If it's not answering anything, it's only noise.

## From here to there

```live
<style>
  .card {
    width: 200px;
    padding: 20px;
    background: #ffe08a;
    transition: transform 0.2s;
  }

  .card:hover { transform: translateY(-6px); }
</style>

<div class="card">Point at me, or tap me</div>
```

It lifts itself up a little, like somebody raising their hand: *"Yes, me."*

- **`transform: translateY(-6px)`** means *"move up by 6"*. (Up is minus. It's the graph paper again.)
- **`transition: transform 0.2s`** means *"don't jump there, walk there, in a fifth of a second"*.

Did you notice where the `transition` is? It's on the **normal** card, and not on the `:hover` one. If you put it on the hover, it'll go up smoothly, and then *fall* like a stone. Try it.

**0.2 seconds** is right for most small things. At one full second, people start to wait. Nobody should have to wait for a button.

## Something that keeps going

For things that move by themselves, you write the steps of the dance. They're called **keyframes**:

```live
<style>
  @keyframes pulse {
    50% { transform: scale(1.4); opacity: 0.5; }
  }

  .dot {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: crimson;
    animation: pulse 1.6s infinite;
  }
</style>

<div class="dot"></div>
```

You've seen that dot. It's the one that says **LIVE**.

First we wrote the dance and gave it a name, *pulse*. `50%` is the **middle** of the dance: *"At the halfway point, be bigger, and a bit see-through."* It starts and ends at its normal look. Then we told the dot: *"Do the pulse, take 1.6 seconds, and never stop."*

<figure><img src="../img/lessons/keyframes.svg" alt="A dot at three moments. At 0 percent it is normal, at 50 percent it is bigger and paler, and at 100 percent it is normal again" width="720" height="320"></figure>

## Be gentle with small phones

There are two things that move smoothly, even on Alhaji's phone: **`transform`** (move, grow, turn) and **`opacity`** (how see-through it is).

If you animate `width`, `height` or `margin`, then every tiny step forces the browser to **re-arrange the whole page**. That's like asking everybody in a full church to stand up and sit down again, sixty times a second. The phone gets hot, and it starts to stammer.

## Some people really do get sick

After the Tuesday page, Mrs Ade's nephew had to lie down. That's not a joke. For some people, things moving on a screen bring real dizziness and headaches.

They can say so in their phone's settings: *reduce motion*. Your page should listen to them:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
```

*"If this person asked for less movement, stop everything."* It's one of the very few times when firing the gun in the air, `!important`, is fair.

Put it in every project that moves. It costs you nothing.

<details class="think"><summary>Think about it: the last time an app's movement helped you, what did it do?</summary><p>Maybe your photo flew into the basket, so you knew it was added. Maybe the message moved up when it was sent. You didn't think "nice animation". You just <i>understood</i>. That's the test. If people notice the movement and not the message, it's too much.</p></details>

Bimpe took away everything except two: the card that lifts a little, and one small dot beside **Open now**.

"I like it," said Bola, letting go of the table. "What did you add?"

"I didn't add anything," said Bimpe. "I removed nine things."

<p class="keep"><b>Keep this one</b> Movement should answer a question. 0.2 seconds, transform and opacity, and stop for people who ask.</p>
