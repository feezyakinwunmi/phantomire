---
title: Show and hide without JavaScript
summary: Answers that open on a tap, and small windows that pop up, using HTML alone.
order: 24
level: 4
minutes: 10
challenge:
  task: Build a small FAQ and a pop-up for opening hours.
  start: |
    <h1>Help</h1>
  checks:
  - say: Three questions that open
    find: details > summary
    text: \?\s*$
    count: 3
  - say: Each has an answer in a paragraph
    find: details > p
    text: \S+
    count: 3
  - say: Only one can be open at a time
    find: details[name]
    count: 3
    sameName: true
  - say: The first starts open
    find: details[open]
    count: 1
    exact: true
  - say: A popover with an id
    find: '[popover][id]'
    text: \S+
  - say: The popover has a heading
    find: '[popover] h2, [popover] h3'
    text: \S+
  - say: A button that opens it
    find: button[popovertarget]
    text: \S+
  - say: A button inside it that closes it
    find: '[popover] button[popovertarget][popovertargetaction="hide"]'
    text: \S+
quiz:
- q: What does <summary> do?
  options:
  - Shortens your text
  - Is the part people tap to open the details
  - Adds a caption
  answer: 1
  why: Everything else inside details stays hidden until the summary is tapped.
- q: How does a button open a popover?
  options:
  - popovertarget matches the popover's id
  - They sit side by side
  - They share a class
  answer: 0
  why: It is the same idea as a label's for and an input's id.
- q: What should you never hide inside details?
  options:
  - Extra information
  - Something people must know, like a fee
  - A long list
  answer: 1
  why: Many people never open it. Anything that affects their decision must be visible.
- q: Two details share the same name. What happens?
  options:
  - Opening one closes the other
  - Both break
  - Nothing
  answer: 0
  why: It makes a group where only one stays open, in modern browsers.
---
## Questions and answers

```live
<details>
  <summary>Do you deliver on Sundays?</summary>
  <p>Yes, from 12 noon to 6pm.</p>
</details>

<details>
  <summary>Can I pay on delivery?</summary>
  <p>Only for orders below ₦10,000.</p>
</details>
```

This works with a keyboard and a screen reader, and you wrote no JavaScript.

- Add `open` to `<details>` and it starts open.
- Give several the same `name`, like `name="faq"`, and opening one closes the others.

## A pop-up

```live
<button popovertarget="hours">Opening hours</button>

<div id="hours" popover>
  <h3>Opening hours</h3>
  <p>Monday to Saturday, 9am to 7pm.</p>
  <button popovertarget="hours" popovertargetaction="hide">Close</button>
</div>
```

1. `popover` hides the box until it's asked for.
2. `popovertarget` on the button points to the box's `id`.
3. Tapping outside or pressing Escape closes it.

Older phones may not support popovers. Never put something essential in one.

## What about dialog?

`<dialog>` is a stronger pop-up that blocks the page until people answer, like "Delete this order?". It normally needs a line of JavaScript to open, so you'll meet it again later.

## Use hiding with care

Hiding helps when something is long and only some people need it. It hurts when people don't know it's there.

Never tuck away delivery fees, conditions or anything that might change someone's mind. If you'd be uncomfortable when a customer finds it later, it belongs in plain view.
