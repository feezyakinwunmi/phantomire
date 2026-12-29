---
title: Headings and paragraphs
summary: Headings tell people where they are. Paragraphs tell them the rest. Good pages lean on both.
order: 2
level: 1
minutes: 13
challenge:
  task: A restaurant sent you its text in one lump. Give it a proper outline.
  start: |
    Mama Tee Catering
    Rice: Jollof, Fried rice
    Swallow: Amala, Eba
    How to book: Call three days before your event.
  checks:
  - say: The restaurant's name is the only h1
    find: h1
    text: ^\s*Mama Tee Catering\s*$
    count: 1
    exact: true
  - say: Two h2 sections, such as Menu and How to book
    find: h2
    text: \S+
    count: 2
  - say: Rice and Swallow are h3 headings
    find: h3
    text: ^\s*(Rice|Swallow):?\s*$
    count: 2
  - say: The booking advice is a paragraph
    find: p
    text: three days before
  - say: No level is skipped
    find: h4, h5, h6
    absent: true
quiz:
- q: How many h1 headings should a normal page have?
  options:
  - One
  - Six
  - As many as you like
  answer: 0
  why: The h1 is the title of the page. One page, one title.
- q: You want smaller text. Should you use h5?
  options:
  - Yes, h5 is small
  - No, choose headings by importance and change size with CSS
  answer: 1
  why: Headings carry meaning. Screen readers and Google use them to understand the page. CSS handles size.
- q: You type ten spaces between two words. What does the browser show?
  options:
  - Ten spaces
  - One space
  - An error
  answer: 1
  why: Browsers squeeze any run of spaces and new lines into a single space.
- q: After an h2, which heading may come next for a smaller part inside it?
  options:
  - h3
  - h4
  - h1
  answer: 0
  why: Go down one level at a time so the outline makes sense.
---
HTML has six levels of heading, from `<h1>`, the most important, to `<h6>`.

```live
<h1>Mama Tee Catering</h1>
<h2>Our food</h2>
<h3>Rice dishes</h3>
<p>Jollof, fried rice and ofada.</p>
<h3>Swallow</h3>
<p>Amala, eba and pounded yam.</p>
<h2>Book us</h2>
<p>Call at least three days before your event.</p>
```

## Think of a school textbook

- `<h1>` is the title on the cover. Use it once.
- `<h2>` is a chapter.
- `<h3>` is a part inside a chapter.

Don't jump from `<h1>` straight to `<h4>`. It's like a book going from the cover to page 40.

## Why headings matter

People don't read websites from top to bottom. They scroll and stop at headings. Someone who is blind may use a screen reader that jumps from heading to heading. Google reads them too.

So write headings that say something:

| Weak | Better |
|---|---|
| Services | We cater for 20 to 500 guests |
| About | Cooking in Lagos since 2015 |

## Paragraphs

Put each idea in its own `<p>`. The browser adds space between paragraphs for you.

One thing surprises everybody: the browser ignores extra spaces and new lines in your code.

```live
<p>These     words
are   all

on one line.</p>

<p>This is a new paragraph.</p>
```

## Your turn

This page is one lump of text. Give it a title, two section headings and separate paragraphs.

```live
<p>Kunle Barbing Salon. Prices. Haircut is 2,000 naira. Kids pay 1,500 naira. Find us. We are beside the main gate, open 9am to 8pm.</p>
```
