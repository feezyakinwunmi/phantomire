---
title: Stories, quotes and dates
summary: The school paper calls Bola. The editor is Segun's sister, and she's very serious about dates.
order: 12
level: 2
minutes: 6
hook: Bola has six dishes that must all look the same. Typing the same thing six times? There's a better way.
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
Segun has a sister called Halima. She's the editor of the campus paper, and she'd heard that somebody on the street could make websites.

"I have a story," she told Bola. "I want it online today. And please, get the date right. Last year somebody wrote it wrongly, and people came for an event that had finished."

## A story that can stand alone

You met `<article>` in the last lesson. This is what it was born for:

```live
<article>
  <h2>New bus route starts on Monday</h2>
  <p>By Halima Yusuf, <time datetime="2027-01-18">18 January 2027</time></p>
  <p>The bus will stop at the main gate every 20 minutes.</p>
</article>
```

If you cut that out and pasted it on a wall somewhere, it would still make sense. So it's an article. Blog posts, reviews and even comments can be articles too.

## Why is the date written twice?

Look at that `<time>` tag again. The date is there two times.

Let me ask you something. What day is **04/05/2027**?

You probably said the 4th of May. An American just said the 5th of April. You're both sure. One of you will miss the event.

So we write it once for **computers**, in a way nobody can argue with, and once for **people**, in a way that's nice to read:

```html
<time datetime="2027-05-04">next Tuesday</time>
```

The one for computers always goes from big to small: **year, month, day**. `2027-05-04`. If there's a time, it follows with a `T`: `2027-05-04T18:30` is half past six in the evening.

The visitor only sees "next Tuesday". But a calendar app or Google sees the exact day.

## When somebody said something

Halima had an interview. There are two ways to put someone's words on a page.

**A few words inside your own sentence.** Use `<q>`, and the browser adds the quote marks for you:

```live
<p>The coach said the team was <q>ready for anybody</q>.</p>
```

**A longer one, standing by itself.** Use `<blockquote>`, and say who said it:

```live
<figure>
  <blockquote>
    <p>We didn't wait for permission. We built it in our hostel room.</p>
  </blockquote>
  <figcaption>Amina Bello, final year student</figcaption>
</figure>
```

You remember `<figure>` from the pictures. It holds a thing and its label together. It works for words too.

## Halima's rule

"Can I make the quote a bit stronger?" Bola asked. "So people will feel it?"

Halima looked at him for a long time.

"If you change what a person said," she told him, "it's no longer what they said. It's what *you* said, with their name on it."

Never invent a quote. You can shorten a long one, but the meaning must stay the same. It's true for a newspaper, and it's true for "customer reviews" on a business page.

## How to reach the writer

```html
<address>
  Written by <a href="mailto:halima@example.com">Halima Yusuf</a>
</address>
```

`<address>` sounds like it's for streets. But it really means **how to contact the person or business behind this page**. An email counts. A phone number counts.

And if you mention the name of a book, a film or a song, there's `<cite>` for it: `<cite>Things Fall Apart</cite>`.

<details class="think"><summary>Think about it: your event page says "This Saturday, 4pm". Somebody opens it three weeks later. What happens?</summary><p>They think it's THIS Saturday, and they dress up. Friendly words like "this Saturday" get old. So always put the real date there too, for people and in <code>datetime</code>. Halima would be proud of you.</p></details>

<p class="keep"><b>Keep this one</b> An article can stand alone. Write the date for computers from big to small: 2027-05-04. And never touch another person's words.</p>
