---
title: Give your page a head and feet
summary: Bola's page was a heap of good things. Amaka asked, "Where's the door? Where's the kitchen?"
order: 11
level: 2
minutes: 6
hook: The school paper has heard about Bola. They want a page too, and they've got a story to tell.
challenge:
  task: This page is built only from divs. Give every part its proper tag and keep all the words.
  start: |
    <div>
      <div>Bright Path Lessons</div>
      <div><a href="#">Home</a> <a href="#fees">Fees</a></div>
    </div>
    <div>
      <div>Fees</div>
      <div>₦15,000 a month for each subject.</div>
    </div>
    <div>Call 0803 000 0000</div>
  checks:
    - say: A header holding the name as h1
      find: body > header h1
      text: Bright Path Lessons
    - say: A nav with both links
      find: header nav a[href]
      count: 2
    - say: One main
      find: body > main
      count: 1
      exact: true
    - say: A section inside it with an h2
      find: main > section > h2
      text: Fees
    - say: The Fees link reaches that section
      find: section#fees, h2#fees
    - say: The price is a paragraph
      find: main section p
      text: ₦15,000
    - say: A footer with a working phone link
      find: body > footer a[href="tel:+2348030000000"]
      text: \S+
    - say: No divs left
      find: div
      absent: true
quiz:
  - q: Where does the main content of the page go?
    options:
      - <main>
      - <header>
      - <aside>
    answer: 0
    why: Use one main per page, for the content people came for.
  - q: What is <nav> for?
    options:
      - Any link
      - The main groups of links, like the menu
      - Pictures
    answer: 1
    why: Wrap your important menus in nav. A single link in a sentence does not need it.
  - q: Do these tags change how the page looks?
    options:
      - Yes, a lot
      - Hardly at all by themselves
    answer: 1
    why: They add meaning. CSS adds the look.
  - q: Where may a <header> be used?
    options:
      - Only at the top of the page
      - At the top of the page, or of an article or section
    answer: 1
    why: It introduces whatever it belongs to.
---
By now the page had everything. The name, the menu, the prices, the picture, the phone number.

"It's all here," said Bola.

"So is everything in a mechanic's workshop," said Amaka. "But you have to ask him where it is."

## Every page has the same body

Open any three websites. Go on, do it now, then come back.

Did you notice? They all have the same shape. There's something on top, with a name and a menu. There's the main thing in the middle. And at the bottom, contacts and small writing.

HTML has a tag for each part, and the names are so simple that you already know them:

<figure><img src="../img/lessons/page-shape.svg" alt="A web page divided into parts: header on top with nav, main in the middle with sections, footer at the bottom" width="720" height="420"></figure>

```live
<header>
  <h1>Iya Bola Foods</h1>
  <nav>
    <a href="#">Home</a>
    <a href="#">Menu</a>
    <a href="#">Contact</a>
  </nav>
</header>

<main>
  <section>
    <h2>Today's food</h2>
    <p>Jollof, ofada and amala.</p>
  </section>

  <section>
    <h2>Delivery</h2>
    <p>Free inside Epe.</p>
  </section>
</main>

<footer>
  <p>Call 0803 000 0000. Open Monday to Saturday.</p>
</footer>
```

- **`<header>`** is the head. The name, the logo, the menu.
- **`<nav>`** holds the menu links. It's short for *navigation*, which is a big word for finding your way.
- **`<main>`** is the belly. It's what people came for. There's only one.
- **`<section>`** is one topic inside it, usually with its own heading.
- **`<footer>`** is the feet. Contacts, address, copyright.

There are two more you'll meet soon. `<article>` is for something that can stand on its own, like a news story. `<aside>` is for extra things at the side.

(A small part can have its own head too. An article or a section may carry its own `<header>`, with its title and the writer's name.)

## "But nothing changed!"

Bola put them all in, pressed save, and looked. It was *exactly* the same as before. He looked at Amaka as if she'd sold him something.

"I know," she said. "They don't change how it looks. They change what it **means**."

So who cares about the meaning?

**A blind visitor does.** Without `<main>`, she has to listen to your whole menu again on every single page. *Home. Menu. Contact. Home. Menu. Contact.* With it, she can say "take me to the main thing" and go.

**Google does.** It can tell which part is your real content, and which part is just the menu.

**You do,** six months from now, when you open this code and can't remember anything. `<footer>` tells you where you are. So does the painter, who'll come and say, "Make the *header* purple."

Choosing a tag because of what it means has a name: **semantic HTML**. *Semantic* is just "about meaning". Say it at the right moment and people will nod at you.

<details class="think"><summary>Section or article? Here's the test.</summary><p>Ask: "Could I cut this out, post it somewhere else alone, and people would still understand it?" A news story, yes, so that's an <code>article</code>. The "Delivery" part of a food page? If you post "Free inside Epe" alone, people will ask, "WHAT is free?" So that's a <code>section</code>.</p></details>

<p class="keep"><b>Keep this one</b> Header, main, footer. Head, belly, feet. It looks the same to you, but it means everything to those who can't see it.</p>
