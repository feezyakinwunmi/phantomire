---
title: 'Checkpoint: Halima''s front page'
summary: A real message from a real editor. It doesn't mention a single tag.
order: 15
level: 2
minutes: 12
hook: Next session, the page learns to LISTEN. People will type things, and Bola will finally throw away the carton.
challenge:
  task: Build the front page of a campus newspaper that passes every check.
  start: |
    <!-- Start here -->
  checks:
    - say: A page header with the paper's name in h1
      find: body > header h1
      text: \S+
      count: 1
      exact: true
    - say: A nav with three links in a list
      find: header nav ul > li > a[href]
      text: \S+
      count: 3
    - say: One main
      find: main
      count: 1
      exact: true
    - say: Two articles, each with an h2
      find: main article h2
      text: \S+
      count: 2
    - say: Each story has a proper date
      find: article time[datetime]
      text: \S+
      count: 2
    - say: One quote with its source
      find: figure blockquote ~ figcaption
      text: \S+
    - say: An aside with its own heading
      find: aside h2, aside h3
      text: \S+
    - say: A table of events with a caption and headings
      find: table caption ~ thead th[scope="col"]
      text: \S+
      count: 2
    - say: A page footer with contact details
      find: body > footer a[href^="mailto:"], body > footer a[href^="tel:"], body > footer a[href^="https://wa.me/"]
      text: \S+
    - say: No heading level is skipped to h4
      find: h4
      absent: true
quiz:
  - q: Two news stories on one page. What wraps each story?
    options:
      - <article>
      - <main>
      - <header>
    answer: 0
    why: Each story could stand alone, so each is an article.
  - q: How many <main> elements may be visible on a page?
    options:
      - One
      - One for each section
      - No limit
    answer: 0
    why: Main marks the single most important area.
  - q: May an <article> have its own <header>?
    options:
      - No, only the page can
      - 'Yes'
    answer: 1
    why: A header introduces whatever it sits in, a page or an article.
  - q: A box beside the story lists upcoming events. Best tag?
    options:
      - <aside>
      - <footer>
      - <nav>
    answer: 0
    why: Aside is for related content that is not part of the main story.
---
At 9pm, Bola's phone made a sound.

<div class="chat">
<b>Halima (Editor)</b>
<p>Good evening. The story you did was good. Now I want the whole front page.</p>
<p>The name of the paper on top, with a small menu. Two stories, with who wrote them and when. One must have a quote. Put this week's events in a table, by the side. And people should be able to reach us from the bottom.</p>
<p>Tomorrow please 🙏</p>
<p class="me">Ok ma</p>
</div>

He read it three times. "She didn't say which tags to use," he told Amaka.

"They never do," said Amaka. "That's the job. She says what she wants, and *you* know what it's called."

Can you do it? Read her message again, slowly. For each thing she asks for, say the tag in your mind.

<details class="think"><summary>Check yourself: which tags did you hear in her message?</summary><p>"The name on top, with a small menu" is a header with an h1 and a nav. "Two stories" are two articles. "When" is a time tag. "A quote" is a blockquote. "By the side" is an aside. "A table" is a table. "Reach us from the bottom" is a footer. She told you everything. She just said it in English.</p></details>

## Draw it first

Bola took his pencil. (He's learning.)

<figure><img src="../img/lessons/newspaper.svg" alt="A pencil sketch of a front page: header with menu, two articles in main, an aside with an events table, and a footer" width="720" height="420"></figure>

When you build it, everything will come out in one long column, from top to bottom. That's fine! The side-by-side part is for the painter. Right now you're putting the right things in the right rooms.

## Write something believable

You need two short stories, two or three sentences each. Invent the school and the people if you like. Just remember Halima's rule. Don't take a real person's name and put words in their mouth.

## Before you send it

There are two quick checks, and they take one minute.

**Read only your headings, from top to bottom.** Do they tell you what's on the page? *The Campus Voice. New bus route. Library now open at night. This week's events.* Yes. Good.

**Is there one `<main>`, and one `<h1>`?** One belly, one name.

This is the practice for this session. It's a real job, the kind people get paid for, so take your time with it. If you can go from Halima's message to a page, then you're no longer somebody who "is learning tags". You're building.

## What she said

Bola sent it at 11pm. She answered in the morning.

<div class="chat">
<b>Halima (Editor)</b>
<p>It's good. The date is correct.</p>
<p>How much?</p>
<p class="me">😳</p>
</div>

He'd never thought about that part.

<p class="keep"><b>Keep this one</b> Clients speak English, not tags. Listen for the header, the articles, the side and the feet inside what they say. Then draw before you build.</p>
