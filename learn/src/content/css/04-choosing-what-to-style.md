---
title: Calling the right person
summary: Bimpe shouted "Purple!" and nobody moved. Someone else had already given an order.
order: 4
level: 1
minutes: 7
hook: Halima needs a notice board by evening. Colours, text and selectors, all at once.
challenge:
  task: Style this menu using selectors only. You may not touch the HTML.
  start: |
    <style>
      /* Write your CSS here */
    </style>
    <h2>Today</h2>
    <ul class="menu">
      <li>Ofada rice <span class="price">₦2,500</span></li>
      <li class="sold-out">Asun <span class="price">₦3,000</span></li>
      <li>Moi moi <span class="price">₦700</span></li>
    </ul>
    <p>Prices last changed on <span>Monday</span>.</p>
  checks:
    - say: Every price is bold
      find: .price
      prop: font-weight
      min: 600
      count: 3
    - say: Monday is not bold
      find: p span
      prop: font-weight
      max: 500
    - say: The sold-out dish is crossed out
      find: .sold-out
      prop: text-decoration-line
      is: line-through
    - say: The other dishes are not
      find: .menu li:not(.sold-out)
      prop: text-decoration-line
      is: ^none$
      count: 2
    - say: The list has no bullets
      find: .menu
      prop: list-style-type
      is: ^none$
    - say: You used a class selector
      source: \.(price|menu|sold-out)[^{}]*\{
    - say: The HTML is untouched
      find: ul.menu > li:nth-child(2).sold-out:not([style])
quiz:
  - q: What does .price select?
    options:
      - Every element with class="price"
      - The element with id="price"
      - A tag called price
    answer: 0
    why: 'A dot means class. A hash, as in #price, means id.'
  - q: What does nav a select?
    options:
      - Every nav and every link
      - Links inside a nav
      - Only the first link
    answer: 1
    why: A space means "inside".
  - q: 'p { color: black } and .warning { color: red } both match. Which wins?'
    options:
      - p, because it came first
      - .warning, because a class is more exact
      - Neither
    answer: 1
    why: A class beats a tag name, whichever comes first.
  - q: Two rules are equally exact. Which one wins?
    options:
      - The first
      - The last
      - The longer one
    answer: 1
    why: When they tie, the later rule wins. This is the "cascade" in Cascading Style Sheets.
---
In a big compound, if you stand outside and shout, "Somebody should come!", everybody looks up, and nobody comes.

If you shout, "All the *girls* should come!", some people move.

If you shout, "**BIMPE!**", only one person comes, and she comes fast.

Styling is like that. It depends on **who you call**.

## Calling by the uniform

So far, we've been shouting at everybody: *all h1. All p.* But what if there are three paragraphs, and only one is a warning?

You remember `class` from HTML, the school uniform? This is what it was waiting for. In CSS, you call a class with a **dot** in front of it:

```live
<style>
  .warning {
    color: crimson;
    font-weight: 700;
  }
</style>

<p>Please come with your hair washed.</p>
<p class="warning">We don't open on Sunday.</p>
<p>Bring your own attachment if you like.</p>
```

*"Everybody wearing the **warning** uniform, turn red."* Only one person obeyed.

## The ways to call

| You write | Who comes |
|---|---|
| `p` | Every paragraph |
| `.price` | Everybody wearing `class="price"` |
| `#top` | The one person whose `id` is *top* |
| `nav a` | The links that are **inside** a nav |
| `h1, h2` | Both of them. The comma means *and* |
| `li:first-child` | The first one in the list |

Look at `nav a` again. There's only a **space** between them. It means *inside*. "The links who live in nav's house." The other links on the page won't even turn their heads.

You'll use the dot for nearly everything.

## "Why is it ignoring me?!"

Bimpe wrote this. She wanted the note to be blue:

```live
<style>
  .note { color: green; }
  p     { color: blue; }
</style>

<p class="note">I'm still green. I heard you. I'm just not listening.</p>
```

It stayed green. She changed the blue to red. Still green. She was ready to throw the laptop.

Two people had given an order to the same paragraph. One said, *"All paragraphs, be blue."* The other said, *"You, wearing the **note** uniform, be green."*

Who would you obey? The one who shouted at everybody, or the one who called you by your uniform?

<figure><img src="../img/lessons/specificity.svg" alt="Three people calling. The tag shouts to everyone, the class calls by uniform, and the id calls by name. The more exact one wins" width="720" height="370"></figure>

> **The more exact call wins.** Name (`#id`) beats uniform (`.class`), and uniform beats everybody (`p`).

And if two calls are equally exact? **The last one wins.** The browser reads from top to bottom, so it obeys whoever spoke last.

That's the answer to "why is my CSS not working?" about eight times out of ten. It *is* working. Somebody else is winning.

## The person who fires a gun in the air

You'll meet something called `!important`. It beats everybody. Nice!

Then one day you'll need to beat *that*. So you'll add another one. And another. Soon everybody in the compound is shooting in the air, and nobody can hear anything.

Leave it alone. If you feel like using it, it usually means that you should call the person more exactly.

## Stop guessing and look

On a laptop, right-click the stubborn thing and choose **Inspect**. You'll see every order that was given to it, and the ones that lost are **crossed out**.

The first time Bimpe saw that screen, she stood up. "So it's been here *all this time?*" It'll save you hours. Really.

<details class="think"><summary>Who wins? There's <code>.price { color: purple; }</code> near the top, and <code>.price { color: green; }</code> at the bottom.</summary><p>Green. They're equally exact, both of them are calling the same uniform, so the last one wins. This happens a lot in long files. You're changing the first one and wondering why nothing happens, while the second one is sitting quietly at the bottom.</p></details>

<p class="keep"><b>Keep this one</b> A dot calls a class. A space means "inside". The more exact call wins, and if it's a tie, the last one does.</p>
