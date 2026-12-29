---
title: Make it fast, and make it neat
summary: 'Alhaji counted: fourteen seconds. He''d already bought rice somewhere else.'
order: 28
level: 5
minutes: 6
hook: The last teacher is a machine. It's very fast, it's very confident, and it's about to lie to Bola.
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
Alhaji likes to tell the truth, even when nobody asked him.

"Your page took fourteen seconds," he told Bola. "I counted. By eleven I was hungry. By twelve I was at Iya Sikiru's place."

It hurt. But fourteen seconds *is* too long. So who was eating the time?

## Catch the big thief first

Bola started removing extra spaces from his code to make it smaller.

"Stop," said Amaka. "You're chasing ants when there's a goat in the kitchen."

One big photo weighs more than a *hundred pages* of code. So always work in this order:

<figure><img src="../img/lessons/weight.svg" alt="Four bars showing what makes a page heavy. Pictures are the biggest, then video and maps, then scripts, then the HTML itself, which is tiny" width="720" height="360"></figure>

1. **Pictures.** The goat. Right size, WebP, under 200KB each.
2. **Video and maps.** Only load them when somebody gets close.
3. **Scripts.** Remove the ones you're not using.
4. **Fonts.** One or two. Not five.
5. Your HTML? It's tiny. Leave it alone.

Bola checked. He'd added a photo of the new signboard last week, straight from his phone. *7MB.* There was the goat.

## First things first

When somebody opens your page, they see only the top part. So tell the browser what to hurry up with, and what can wait.

The pictures far down can take their time:

```html
<img src="team.webp" loading="lazy" alt="..." width="800" height="500">
```

But the big one at the top should *run*:

```html
<img src="jollof.webp" fetchpriority="high" alt="..." width="1600" height="900">
```

Don't put `lazy` on the top one! That's telling the most important person to wait at the back.

## The man who blocks the door

A script is the electrician's work. If you bring him in like this, he stands in the doorway, and nobody can enter until he's finished:

```html
<script src="menu.js"></script>
```

People see a white page and wait. Add one word:

```html
<script src="menu.js" defer></script>
```

**`defer`** means *"Come in, but sit down first. Start when everybody has entered."*

## Old things you should leave behind

You'll see these in old tutorials, and AI sometimes brings them too. They're like using a phone with an antenna:

| Old | Now |
|---|---|
| `<center>`, `<font>` | That's the painter's job: CSS |
| `<b>` for something important | `<strong>` |
| Tables for arranging the page | CSS |

## Write for the next person

One day someone else will open your code. It may be a stranger. It may be you, eight months from now, which is nearly the same thing.

```html
<ul>
  <li>
    <a href="menu.html">Menu</a>
  </li>
</ul>
```

- Step in two spaces each time you go inside something.
- Use small letters for tags.
- Put quotes around every value.
- Leave an empty line between big parts.
- In your comments, say **why**. *"Price is higher here because of delivery"* is useful. *"This is a paragraph"* isn't.

## Don't guess. Measure

- **PageSpeed Insights**, at pagespeed.web.dev, opens your page like a phone would, and tells you what's slow.
- **validator.w3.org** finds your mistakes.
- And the most honest test of all: **your own phone, on data, away from Wi-Fi.** Better still, use Alhaji's.

<details class="think"><summary>Think about it: a client says "Remove the comments and the spaces so that the site will be faster." What do you say?</summary><p>"That will save almost nothing. Let me first check the pictures." Then show them the 7MB goat. It's hard to argue with a goat.</p></details>

When they'd finished, Alhaji tested it again. He counted aloud, with his finger in the air.

"One. Two..." He stopped. "Ah. It's opened."

He ordered two plates. He didn't say well done. But he didn't go to Iya Sikiru's either.

<p class="keep"><b>Keep this one</b> Catch the goat before the ants. Lazy for the bottom, hurry for the top, defer for scripts. And write it so the next person can read it.</p>
