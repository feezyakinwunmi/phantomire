---
title: Articles, quotes and dates
summary: The tags behind every news site and blog, and why a date should be written twice.
order: 12
level: 2
minutes: 9
challenge:
  task: Turn this rough text into a proper article.
  start: |
    <h1>Campus news</h1>

    Library to open all night
    By Zainab Bello, 18 January 2027
    The library will stay open until 6am during exams.
    Students told us they had nowhere safe to read. - Dr Ade, Librarian
    Contact the editor: news@example.com
  checks:
  - say: An article that has its own h2
    find: article h2
    text: Library to open all night
  - say: The date in a time tag, readable by computers
    find: article time[datetime="2027-01-18"]
    text: 18 January 2027
  - say: The librarian's words in a blockquote
    find: article blockquote
    text: nowhere safe to read
  - say: The speaker is named in a figcaption or footer
    find: figcaption, blockquote footer, blockquote + p
    text: Dr Ade
  - say: The contact is in an address tag
    find: address a[href="mailto:news@example.com"]
    text: \S+
  - say: The report is in a paragraph
    find: article p
    text: 6am during exams
quiz:
- q: Which tag marks the date in a way computers understand?
  options:
  - <date>
  - <time datetime="2027-01-18">
  - <span class="date">
  answer: 1
  why: The datetime attribute gives the exact date. The words inside can be friendlier.
- q: You are quoting a full paragraph from an interview. Which tag?
  options:
  - <q>
  - <em>
  - <blockquote>
  answer: 2
  why: Use blockquote for a long quote on its own, and q for a few words inside a sentence.
- q: What is <address> for?
  options:
  - Any postal address
  - Contact details for the author or owner of the page
  - The link in the browser bar
  answer: 1
  why: It is for how to reach whoever is responsible for the page or article.
- q: How should a year-first date be written in datetime?
  options:
  - 18/01/2027
  - '2027-01-18'
  - Jan 18 2027
  answer: 1
  why: Year, month, day, joined with hyphens. It means the same thing in every country.
---
## One story, one article

`<article>` wraps something that could stand alone: a news story, a blog post, a product review, a comment.

```live
<article>
  <h2>New bus route starts Monday</h2>
  <p>By Tunde Alabi, <time datetime="2027-01-18">18 January 2027</time></p>
  <p>The bus will stop at the main gate every 20 minutes.</p>
</article>
```

## Why write a date twice?

Is 04/05/2027 the 4th of May or the 5th of April? It depends on the country. So you write the exact date for computers and a friendly one for people:

```html
<time datetime="2027-05-04">next Tuesday</time>
<time datetime="2027-05-04T18:30">Tuesday, 6:30pm</time>
```

Calendars, search engines and translation tools use the first. People read the second.

## Quoting people

A few words inside your own sentence:

```live
<p>The coach said the team was <q>ready for anybody</q>.</p>
```

The browser adds the quotation marks. A longer quote stands on its own:

```live
<figure>
  <blockquote>
    <p>We didn't wait for permission. We built it in our hostel room.</p>
  </blockquote>
  <figcaption>Amaka Obi, final year student</figcaption>
</figure>
```

Never invent a quote, and never change someone's words to make them stronger. If you shorten a quote, the meaning must stay the same.

## Contact details

```html
<address>
  Written by <a href="mailto:tunde@example.com">Tunde Alabi</a>
</address>
```

`<address>` isn't for every street address. It's for reaching the person or business behind the page.

## Titles of works

Use `<cite>` for the name of a book, film or song: `<cite>Things Fall Apart</cite>`. Use it for the title, not for the person who wrote it.
