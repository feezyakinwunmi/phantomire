---
title: Show it only when they ask
summary: The same five questions, every day. The page can answer them while Bola sleeps.
order: 24
level: 4
minutes: 5
hook: There's a customer who has never seen Bola's page, though she visits it every week.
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
*"Do you deliver on Sunday?" "Can I pay when it comes?" "Is there pepper?"*

It was the same questions every day. Bola wrote all the answers on the page, and now the page was as long as Third Mainland Bridge.

"Hide the answers," said Amaka, "and let people open the one they want."

"Isn't that JavaScript?"

"Watch."

```live
<details>
  <summary>Do you deliver on Sundays?</summary>
  <p>Yes, from 12 noon to 6pm.</p>
</details>

<details>
  <summary>Can I pay when it comes?</summary>
  <p>Yes, if it's below ₦10,000.</p>
</details>
```

Tap the questions. They open and close by themselves. You didn't write one line of JavaScript.

- **`<summary>`** is what people can always see. The question.
- **`<details>`** is the whole thing, with the answer folded inside.

You've been using this since your first lesson. Those boxes with the dotted lines, where we ask you to think about something? It's this same tag.

There are two small tricks. Add the word `open`, as in `<details open>`, and it starts already open. And if you give several of them the same `name`, like `name="faq"`, then when one opens, the others close. It's the radio button idea again!

<figure><img src="../img/lessons/details.svg" alt="Two questions. The first is closed with an arrow to the right. The second is open, with its answer showing below" width="720" height="330"></figure>

## A small window that jumps out

Sometimes you want something to *pop up* on top of the page:

```live
<button popovertarget="hours">Opening hours</button>

<div id="hours" popover>
  <h3>Opening hours</h3>
  <p>Monday to Saturday, 9am to 7pm.</p>
  <button popovertarget="hours" popovertargetaction="hide">Close</button>
</div>
```

It's the luggage tag again. You're good at these now:

1. The box has the word `popover`, which hides it until somebody calls it. Its `id` is *hours*.
2. The button says `popovertarget="hours"`. *"When I'm pressed, call that one."*
3. To close it, tap anywhere outside it, or press Escape. Or use a button with `popovertargetaction="hide"`.

Some old phones don't understand popovers. So don't put anything there that people *must* see.

## What should never be hidden

Bola had an idea. "Let me put the delivery fee inside one of the questions. So it won't scare people."

Amaka said nothing. She just looked at him.

"...Ah," said Bola.

A customer who finds out about the fee at the end feels tricked. He won't argue with you. He'll just never come back, and he'll tell four people.

> **If you'd feel uncomfortable when they find it later, put it where they can see it now.**

Folding things is for making the page *easier*. It's not for making people *not notice*.

<details class="think"><summary>Think about it: "No refund after payment." Fold it, or show it?</summary><p>Show it, near the button where they pay. It could change someone's mind, so they have the right to see it before they decide. You can fold "What's the difference between ofada and white rice?" Nobody was ever hurt by that one.</p></details>

<p class="keep"><b>Keep this one</b> details and summary fold things, and popover makes them jump out. Fold what's long. Never fold what's painful.</p>
