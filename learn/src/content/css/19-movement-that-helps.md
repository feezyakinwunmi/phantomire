---
title: Movement that helps
summary: Animate to explain something, not to show off.
order: 19
level: 5
minutes: 14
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
Good movement answers a question: *Did my tap work? Where did that come from?* The rest is decoration.

## Transitions: from A to B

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

<div class="card">Hover or tap me</div>
```

Put `transition` on the normal state, not on `:hover`. Then it's smooth going back too.

## Keyframes: more than two steps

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

`50%` is the middle of the journey. It starts and ends at the normal look.

## Keep it smooth

Animate `transform` (move, scale, rotate) and `opacity`. Animating `width`, `height` or `margin` makes the browser rebuild the page many times a second, and a cheap phone will stutter.

## Respect people

Movement makes some people dizzy. They can switch it off on their phone, and your page should listen:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
```

This is one of the few fair uses of `!important`.
