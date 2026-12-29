---
title: Buttons that answer you
summary: A customer pressed "Book now" four times. She got four appointments.
order: 9
level: 2
minutes: 7
hook: 'Time to build something real: the card that every shop in the world uses.'
challenge:
  task: Turn this plain link into a proper button.
  start: |
    <style>
      .btn {
        color: blue;
      }
    </style>
    <p>Seats are limited.</p>
    <a class="btn" href="#">Book my seat</a>
  checks:
    - say: No underline
      find: .btn
      prop: text-decoration-line
      is: ^none$
    - say: A background colour
      find: .btn
      prop: background-color
      not: ^rgba\(0, 0, 0, 0\)$
    - say: Text that can be read on it
      find: .btn
      contrast: 4.5
    - say: At least 44px tall, so thumbs can hit it
      find: .btn
      box: height
      min: 44
    - say: At least 16px of space on each side
      find: .btn
      prop: padding-left
      min: 16
    - say: It changes under a mouse
      source: \.btn:hover\s*\{[^}]*\w
    - say: It is clear when reached by keyboard
      source: \.btn:focus(-visible)?\s*\{[^}]*(outline|box-shadow)
    - say: The change is smooth
      find: .btn
      prop: transition-duration
      not: ^0s$
quiz:
  - q: When does :focus-visible show?
    options:
      - When someone reaches it with the keyboard
      - When the page loads
      - When the link is broken
    answer: 0
    why: People who cannot use a mouse need to see where they are.
  - q: 'Why is outline: none dangerous on its own?'
    options:
      - It deletes the link
      - Keyboard users can no longer see where they are
      - It slows the page
    answer: 1
    why: If you remove the outline, you must put another clear mark in its place.
  - q: Do phones have hover?
    options:
      - Yes, always
      - Not really, there is no mouse
      - Only on Android
    answer: 1
    why: So never hide something important behind hover.
  - q: About how tall should a button be for thumbs?
    options:
      - 20px
      - 44px
      - 100px
    answer: 1
    why: Smaller ones get missed or pressed by mistake.
---
On Saturday, one woman was booked in four times.

"I pressed it, and nothing happened," she said. "So I pressed it again."

But something *had* happened. The button just didn't say so. It stood there with a straight face, like a shop attendant who hears you and doesn't look up.

> **When people press something, it should answer.**

```live
<style>
  .btn {
    display: inline-block;
    padding: 14px 20px;
    background-color: #3b1173;
    color: white;
    text-decoration: none;
    border-radius: 8px;
    transition: background-color 0.2s;
  }

  .btn:hover {
    background-color: #5a27a3;
  }

  .btn:active {
    background-color: #1f0840;
  }

  .btn:focus-visible {
    outline: 3px solid orange;
    outline-offset: 3px;
  }
</style>

<a class="btn" href="#">Book a seat</a>
```

Press it. Hold it down. If you have a mouse, move it on top and take it away.

## The moods of a button

A button has different moods, and each one has a name. You write it after a **colon** `:`

<figure><img src="../img/lessons/button-states.svg" alt="The same button four times: resting, hover with a mouse on it, active while it is pressed, and focus with an outline around it" width="720" height="330"></figure>

- **`:hover`** is when a mouse is resting on it. *"Yes? You want me?"*
- **`:active`** is while it's being pressed. *"I felt that."*
- **`:focus-visible`** is when somebody reached it with the keyboard and not with a mouse. *"I'm here."*
- **`:disabled`** is when it can't be used now. *"Not yet."*

And that `transition: background-color 0.2s`? It means *"don't jump to the new colour, slide to it"*, in a fifth of a second. Remove it and try again. You'll feel the difference in your finger.

## Never take away somebody's torch

You may see this line in other people's work:

```css
outline: none;   /* please don't */
```

They remove the outline because they think it's ugly. But think about somebody who can't use a mouse, and moves through the page with the Tab key. **The outline is their torch.** It's the only thing that shows where they are.

If you don't like how it looks, change it. Make it orange, make it thick. But don't put out the light.

## Why "inline-block"?

A link behaves like a *word*. If you give a word 14px of space above and below, it doesn't push the other lines away. It just spreads over them.

`display: inline-block` tells it, *"Stay in the line like a word, but behave like a **box**."* If your button ever looks squashed, or it's sitting on top of its neighbours, this line is missing.

## Five rules from the salon

1. **Phones have no mouse.** So nobody will ever *hover* on a phone. Never hide something important there.
2. **Make it big enough for a thumb.** About **44px** tall, at least. Bimpe tested it with her nails on.
3. **Keep the torch.**
4. **One loud button on the screen.** If *Book*, *Call*, *Share* and *Read more* are all bright purple, which one should I press? Let one shout, and let the others speak quietly.
5. **Links inside a sentence keep their underline.** If the only difference is a colour, some people can't see it at all.

<details class="think"><summary>Think about it: what does a good shop attendant do when you walk in, when you point at something, and when you pay?</summary><p>She looks up. She says, "This one?" She says, "Received, thank you." A good button does those same three things. Rest, hover, press. If you're not sure how a button should behave, think of her.</p></details>

Bimpe fixed it. The next Saturday, the woman came back.

"I pressed it once," she said proudly. "It *blinked* at me."

<p class="keep"><b>Keep this one</b> hover, active, focus-visible. Big enough for a thumb, one loud button, and never remove the outline.</p>
