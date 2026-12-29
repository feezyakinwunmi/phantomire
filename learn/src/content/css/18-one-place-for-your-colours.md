---
title: Name your colours once
summary: '"Can the purple be small darker?" It was written in 43 places. Bimpe nearly cried.'
order: 18
level: 5
minutes: 6
hook: The page is finished. But it stands very still. Let's teach it to move, just a little.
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
<div class="chat">
<b>Sade (Sade's Closet)</b>
<p>I love it ❤️ just one small thing</p>
<p>Can the purple be small darker?</p>
</div>

*One small thing.*

Bimpe searched for the purple. `#7b24e3`. It was in the buttons, the headings, the lines, the links and the stickers. **Forty-three places.** She changed them one by one. She missed two. Sade found both of them.

"There has to be a better way," she said, with her head on the table. (It's the same table where Bola once put his.)

## Write the name on the tin

Think about a painter who's painting a school. He doesn't carry the mixing recipe to every classroom. He mixes one big tin, and he writes **SCHOOL BLUE** on it. In every room, he just uses *School Blue*.

If the principal wants it darker, he changes what's **in the tin**.

```live
<style>
  :root {
    --brand: #7b24e3;
    --space: 16px;
  }

  h2  { color: var(--brand); }
  .btn { background: var(--brand); color: white; padding: var(--space); border: 0; }
</style>

<h2>Sade's Closet</h2>
<button class="btn">See the dresses</button>
```

Change `#7b24e3` to `#3b1173`. **Once.** Both of them changed.

There are two parts:

1. **Fill the tin.** `--brand: #7b24e3;` You make up the name yourself. It starts with two small lines.
2. **Use the tin.** `var(--brand)` means *"whatever's in the tin called brand"*.

It's called a **variable**, because what's inside can *vary*.

And `:root`? It's the very top of the page, the great-grandparent of everybody. If you keep your tins there, everyone in the house can use them.

<figure><img src="../img/lessons/variables.svg" alt="One paint tin labelled brand, with arrows to a heading, a button, a link and a sticker" width="720" height="350"></figure>

## What should you keep in tins?

Anything that you repeat:

- **Colours:** `--brand`, `--ink` for the text, `--paper` for the background
- **Space:** `--space`
- **Corners:** `--radius`

But be careful with the names. Bimpe called her first tin `--purple`. What happens on the day that Sade wants *green*?

Then you'll have a tin that says PURPLE, with green paint inside.

> **Name it for its *job*, not for its colour.** `--brand` is true forever.

## What if the tin isn't there?

You can say what to use when it's empty: `var(--space, 16px)`. *"Use what's in the tin called space. If there's no such tin, use 16."* It's like telling your brother which rice to buy if they don't have the first one.

## One room, different paint

Here's something beautiful. Everybody inside a box uses the tins of that box. So **one section can have its own**:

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

<div class="panel">I'm a normal room</div>
<div class="panel dark">I'm the same room, at night</div>
```

`.panel` was written only **once**. It just says, *"Use the paper tin and the ink tin."* The dark one didn't write a new design. It only swapped what's in the tins.

## That's how dark mode works

You know when your phone is on dark mode, and some apps turn black too? They're listening:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --paper: #14121c;
    --ink: #f2f2f2;
  }
}
```

*"If this person likes it dark, fill the tins differently."* That's the whole thing.

If you add it, check **every** page in it. A dark mode that's half finished, with black words on a black wall, is worse than not having one.

<details class="think"><summary>Think about it: when you start a new site, when should you make the tins?</summary><p>Before anything else. Three colours, one space, one radius. It takes two minutes. If you do it later, you'll be searching through 43 places. Bimpe now does it before she even opens the pencil case.</p></details>

The next week, Sade wrote again. *"Can we try it in wine colour?"*

Bimpe changed one line. She waited ten minutes, so that it would look like hard work. Then she sent it.

<p class="keep"><b>Keep this one</b> Mix it once, name it for its job, and use the name everywhere. <code>--brand</code> to fill it, <code>var(--brand)</code> to use it.</p>
