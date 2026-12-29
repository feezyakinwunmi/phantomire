---
title: Links and buttons that respond
summary: People should always know what they can press.
order: 9
level: 2
minutes: 14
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
A button should look like something you can press, and answer when you do.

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

  .btn:focus-visible {
    outline: 3px solid orange;
    outline-offset: 3px;
  }
</style>

<a class="btn" href="#">Reserve a table</a>
```

## The states

| State | When |
|---|---|
| `:hover` | A mouse is over it |
| `:focus-visible` | Someone reached it with the Tab key |
| `:active` | It's being pressed right now |
| `:disabled` | It can't be used yet |

## Why `inline-block`?

A link behaves like a word in a sentence, so top and bottom padding spill over the lines around it. `display: inline-block` makes it behave like a box while staying in the line.

## Rules worth keeping

1. **Don't rely on hover.** Phones don't have a mouse.
2. **Never remove the outline** unless you replace it.
3. **Make it about 44px tall** or more.
4. **One main button per screen.** If everything is loud, nothing is.
5. **Links inside a paragraph keep their underline.** Colour alone isn't enough for people who are colour-blind.
