---
title: One place for your colours
summary: Variables let you change a whole site in one line.
order: 18
level: 5
minutes: 12
challenge:
  task: Clean up this file with variables. Then make the dark section change colours by changing variables only.
  start: |
    <style>
      body  { background: #ffffff; color: #1d1d1d; }
      h2    { color: #b3261e; }
      .btn  { background: #b3261e; color: #ffffff; padding: 12px 18px; }
      .dark { padding: 20px; }
    </style>
    <h2>Spice Route</h2>
    <button class="btn">Order</button>
    <section class="dark">
      <h2>After dark menu</h2>
      <p class="line">From 9pm on Fridays.</p>
    </section>
  checks:
  - say: Variables are defined on :root
    source: ':root\s*\{[^}]*--[\w-]+\s*:'
  - say: At least three of them
    source: (--[\w-]+\s*:[^;}]+;[\s\S]*){3}
  - say: 'The colour #b3261e is written only once'
    source: ^(?![\s\S]*b3261e[\s\S]*b3261e)[\s\S]*b3261e
  - say: The heading and button still use it
    find: .btn
    prop: background-color
    is: ^rgb\(179, 38, 30\)$
  - say: The first heading too
    find: body > h2
    prop: color
    is: ^rgb\(179, 38, 30\)$
  - say: The dark section changes a variable
    source: '\.dark\s*\{[^}]*--[\w-]+\s*:'
  - say: The dark section has a dark background with readable text
    find: .dark .line
    contrast: 7
  - say: Its heading can be read as well
    find: .dark h2
    contrast: 4.5
quiz:
- q: How do you use a variable called --brand?
  options:
  - 'color: --brand'
  - 'color: var(--brand)'
  - 'color: $brand'
  answer: 1
  why: You define it with two dashes and read it with var().
- q: Why define variables on :root?
  options:
  - It is faster
  - Every element can then use them
  - Browsers require it
  answer: 1
  why: :root is the top of the page, and variables pass down to everything inside.
- q: What does var(--space, 16px) do if --space does not exist?
  options:
  - Shows an error
  - Uses 16px
  - Uses 0
  answer: 1
  why: The second value is a fallback.
- q: Which name is best for the main button colour?
  options:
  - --purple
  - --brand
  - --color1
  answer: 1
  why: If the brand turns green, --purple becomes a lie. --brand stays true.
---
A client says, "Can the green be a bit darker?" It's written in 43 places. With variables, it's written in one.

```live
<style>
  :root {
    --brand: #0b6e4f;
    --space: 16px;
  }

  h2  { color: var(--brand); }
  .btn { background: var(--brand); color: white; padding: var(--space); border: 0; }
</style>

<h2>Ola's Laundry</h2>
<button class="btn">Book a pickup</button>
```

Change `--brand` once. Both follow.

## What to put in variables

- Colours: `--brand`, `--ink`, `--paper`
- Spacing: `--space`
- Corners: `--radius`

Name them after their **job**, not their look. `--brand` survives a redesign. `--green` doesn't.

## Changing them for one part

Variables pass down to everything inside. So a section can have its own set:

```live
<style>
  :root { --paper: white; --ink: #1d1d1d; }

  .dark { --paper: #1d1d1d; --ink: white; }

  .panel {
    background: var(--paper);
    color: var(--ink);
    padding: 16px;
  }
</style>

<div class="panel">Light panel</div>
<div class="panel dark">Dark panel, from the same rule</div>
```

`.panel` was written once. The dark one only changed the values.

## Dark mode

The same idea follows the person's phone setting:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --paper: #14121c;
    --ink: #f2f2f2;
  }
}
```

If you add it, test every page in it. A half-finished dark mode is worse than none.
