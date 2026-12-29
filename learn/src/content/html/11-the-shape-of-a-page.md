---
title: The shape of a page
summary: Header, main, footer. Name the big parts of your page so people, phones and Google can find their way.
order: 11
level: 2
minutes: 13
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
Open almost any website and you'll see the same shape: a strip on top, the content in the middle, and contact details at the bottom. HTML has a tag for each part.

```live
<header>
  <h1>Bright Path Lessons</h1>
  <nav>
    <a href="#">Home</a>
    <a href="#">Subjects</a>
    <a href="#">Contact</a>
  </nav>
</header>

<main>
  <section>
    <h2>Subjects</h2>
    <p>Maths, English and Physics for SS1 to SS3.</p>
  </section>

  <section>
    <h2>Fees</h2>
    <p>₦15,000 a month for each subject.</p>
  </section>
</main>

<footer>
  <p>Call 0803 000 0000. Open Monday to Friday.</p>
</footer>
```

## What each one is for

| Tag | Use it for |
|---|---|
| `<header>` | The top: name, logo, menu |
| `<nav>` | The main menu links |
| `<main>` | What people came for. One per page |
| `<section>` | One topic, usually with its own heading |
| `<article>` | Something that makes sense alone, like a blog post |
| `<aside>` | Extra information beside the main content |
| `<footer>` | The bottom: contacts, address, copyright |

## "But it looks the same"

Yes. These tags add **meaning**, not looks. They still earn their place:

- A blind visitor can jump straight to `<main>` and skip the menu.
- Google understands which part is the real content.
- When you or an AI tool comes back to edit the page, everything is easy to find.

This is called **semantic HTML**: choosing a tag for what it means.

## Section or article?

Ask: could I lift this out and post it somewhere else on its own? A news story, yes, so use `<article>`. The "Fees" part of a school page, no, so use `<section>`.

## Your turn

Wrap this page in the right parts: a header with a menu, a main with two sections, and a footer.

```live
<h1>Ade Phone Repairs</h1>
<a href="#">Home</a> <a href="#">Prices</a>
<h2>Prices</h2>
<p>Screen change from ₦15,000.</p>
<h2>Where we are</h2>
<p>Shop 4, Computer Village, Ikeja.</p>
<p>Call 0803 000 0000</p>
```
