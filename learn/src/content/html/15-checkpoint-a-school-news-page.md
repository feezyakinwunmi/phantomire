---
title: 'Checkpoint: a school news page'
summary: 'Level two, all together: structure, articles, tables and names, on one page.'
order: 15
level: 2
minutes: 35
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
## The brief

Your campus paper wants a front page. The editor sent this note:

> We need the name of the paper on top with a small menu. Two stories, with who wrote them and when. One must have a quote. Put this week's events in a table at the side. People should be able to reach us from the bottom of the page.

Professionals receive messages like this all the time. Nobody tells you which tags to use. Working that out is the job.

## Draw it first

```text
+--------------------------------------+
| header: name + menu                  |
+-------------------------+------------+
| main                    | aside      |
|   article               |   events   |
|   article (with quote)  |   table    |
+-------------------------+------------+
| footer: contact                      |
+--------------------------------------+
```

Without CSS, everything will stack from top to bottom. That's fine. You're being tested on meaning, not looks.

## Write believable stories

Two or three sentences each is enough. Invent the school if you like, but don't use a real person's name with words they never said.

## Before you submit

Read only your headings from top to bottom. Do they tell someone what's on the page? If they do, your structure is right.
