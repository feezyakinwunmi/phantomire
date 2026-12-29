---
title: Choosing what to style
summary: Classes, nesting, and why your rule is sometimes ignored.
order: 4
level: 1
minutes: 15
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
Styling every `p` is easy. Styling one kind of `p` is what you'll do all day.

```live
<style>
  .warning {
    color: crimson;
    font-weight: 700;
  }
</style>

<p>Bring your ID card.</p>
<p class="warning">No entry after 8am.</p>
<p>Phones stay outside.</p>
```

## The ones you'll use most

| Selector | Meaning |
|---|---|
| `p` | Every paragraph |
| `.card` | Everything with `class="card"` |
| `#top` | The one thing with `id="top"` |
| `nav a` | Links inside a nav |
| `h1, h2` | Both |
| `li:first-child` | The first item |
| `a:hover` | A link under the mouse |

Use classes for almost everything. An id is so strong that it's hard to change later.

## "Why is my CSS not working?"

Usually another rule is winning. The browser decides like this:

1. **The more exact rule wins:** an id beats a class, and a class beats a tag.
2. **If they tie, the later one wins.**

```live
<style>
  .note { color: green; }
  p     { color: blue; }
</style>

<p class="note">I stay green, even though blue came later.</p>
```

You may meet `!important`, which beats everything. Leave it alone. It fixes today's problem and creates five for next month.

## Look it up instead of guessing

On a laptop, right-click anything and choose **Inspect**. You'll see every rule that matches, with the losing ones crossed out. That screen will save you hours.
