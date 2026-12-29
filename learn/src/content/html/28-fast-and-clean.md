---
title: Fast and clean
summary: Find what slows a page down, in the right order, and hand over code another person can read.
order: 28
level: 5
minutes: 11
challenge:
  task: Clean up this page. It is slow, and it breaks rules you now know.
  start: |
    <title></title>
    <script src="chat.js"></script>
    <IMG SRC="img/plate.svg" loading="lazy">
    <h1>Mama Tee</h1>
    <h4>Menu</h4>
    <font color="red"><b>Order today</b></font>
    <center>Open daily</center>
    <iframe src="https://example.com/map"></iframe>
  checks:
  - say: A real title
    find: title
    text: \S{3,}
  - say: The script does not block the page
    find: script[src="chat.js"][defer]
  - say: The main photo loads at once, first in the queue
    find: img[fetchpriority="high"]:not([loading])
  - say: The photo is described and has its size
    find: img[alt][width][height]
    alt: 8
  - say: No heading level is skipped
    find: h2
    text: Menu
  - say: No retired tags
    find: font, center
    absent: true
  - say: Order today is important, not just bold
    find: strong
    text: Order today
  - say: Open daily is a paragraph
    find: p
    text: Open daily
  - say: The map has a title and waits until needed
    find: iframe[title][loading="lazy"]
quiz:
- q: A page takes 12 seconds on 3G. What do you check first?
  options:
  - The comments
  - The size of the pictures and videos
  - The number of headings
  answer: 1
  why: Media is almost always the heaviest part of a page.
- q: Which image should not have loading="lazy"?
  options:
  - The big photo at the top
  - A photo in the footer
  - The tenth product
  answer: 0
  why: People see it straight away, so making it wait only slows the page.
- q: What does defer do on a script?
  options:
  - Deletes it
  - Lets the page be built first, then runs the script
  - Runs it twice
  answer: 1
  why: Without it, the browser stops building the page to fetch the script.
- q: Why indent code that browsers do not need indented?
  options:
  - It is faster
  - So people can read and fix it
  - It is required
  answer: 1
  why: You will read your code many more times than you write it.
---
## Fix the heavy things first

Many of your visitors are on 3G, with data they paid for. Work in this order:

1. **Pictures.** Right size, WebP, under 200KB.
2. **Video and maps.** Load them only when needed.
3. **Scripts.** Remove the ones you don't use. Defer the rest.
4. **Fonts.** One or two, not five.

Shortening your HTML saves almost nothing. One uncompressed photo weighs more than a hundred pages of code.

## The first screen is special

Pictures far down the page should wait:

```html
<img src="team.webp" loading="lazy" alt="..." width="800" height="500">
```

The big photo at the top should hurry:

```html
<img src="hero.webp" fetchpriority="high" alt="..." width="1600" height="900">
```

## Scripts that wait their turn

```html
<script src="menu.js" defer></script>
```

Without `defer`, the browser stops everything to download the script, and people stare at a white screen.

## Tags to leave in the past

You'll see these in old tutorials, and sometimes in AI answers:

| Old | Now |
|---|---|
| `<center>`, `<font>` | CSS |
| `<b>` for important text | `<strong>` |
| `align`, `bgcolor` | CSS |
| Tables for layout | CSS grid |

## Code another person can read

```html
<ul>
  <li>
    <a href="menu.html">Menu</a>
  </li>
</ul>
```

- Two spaces in for each level
- Small letters for tags
- Quotes around every value
- A blank line between big sections
- Comments that say **why**, not what

## Measure, don't guess

- **PageSpeed Insights** (pagespeed.web.dev) tests your live page as a phone would load it.
- **validator.w3.org** lists HTML mistakes.
- **Your own phone**, on mobile data, away from Wi-Fi, is the most honest test.
