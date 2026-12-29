---
title: Headings and paragraphs
summary: Bola put everything in one long line. His mother looked at it and said, "Who will read this?"
order: 2
level: 1
minutes: 6
hook: The page is neat now, but the price looks just like everything else. How do you make people SEE it?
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
Bola was on fire now. He typed out everything about the shop in one breath:

```live
<p>Iya Bola Foods. Rice. Jollof and fried rice. Swallow. Amala and eba. How to order. Send us a message before 12.</p>
```

He carried it to his mother, very proud.

She looked at it for a while. "Who will *read* this?"

It hurt, but she was right. Everything was there, and you couldn't find anything.

## Think of a school textbook

How do you find something in a textbook? You don't read from page one. You look for the chapter. Then the small title inside the chapter. *Then* you read.

HTML has titles in different sizes, just like that. They're called **headings**, from `<h1>` to `<h6>`.

<figure><img src="../img/lessons/headings.svg" alt="A book cover labelled h1, chapters labelled h2, and small parts inside a chapter labelled h3" width="720" height="350"></figure>

- `<h1>` is the name on the **cover**. There's only one cover, so use it once.
- `<h2>` is a **chapter**.
- `<h3>` is a **small part inside** a chapter.

You'll hardly ever need h4, h5 and h6.

So Bola tried again:

```live
<h1>Iya Bola Foods</h1>

<h2>Our food</h2>

<h3>Rice</h3>
<p>Jollof and fried rice.</p>

<h3>Swallow</h3>
<p>Amala and eba.</p>

<h2>How to order</h2>
<p>Send us a message before 12.</p>
```

"*Ehen!*" said his mother.

The words are the same. Only the labels changed. But now you can find the swallow in one second.

## Two mistakes everyone makes

**Jumping.** Don't go from `<h1>` straight to `<h4>`. It's like a book that goes from the cover to page 40. Go down one step at a time.

**Choosing by size.** Bola wanted small letters somewhere, so he used `<h5>`. Amaka stopped him. "A heading isn't for *size*. It's for *importance*. If you only want small letters, that's the painter's job." The painter is CSS, remember? We'll get there.

Why does it matter? Because you're not the only one reading. Google reads your headings to know what your page is about. And a person who's blind uses a program that reads the page aloud, and it can jump from heading to heading, like you jump from chapter to chapter.

## Say something with it

A heading can work for you, or it can just sit there.

| It just sits there | It works for you |
|---|---|
| Services | We cook for 20 to 500 guests |
| About us | Feeding this street since 2015 |

## The strange thing about spaces

Bola wanted a big gap between two words, so he pressed the space bar ten times. Nothing changed. He pressed it twenty times. Still nothing.

```live
<p>Jollof          rice
is


ready.</p>

<p>Come and eat.</p>
```

The browser doesn't care how many spaces you type, or how many times you press Enter. It turns them all into **one space**. If you want a new paragraph, you have to say so, with a new `<p>`.

It feels rude at first. But it's useful, because you can spread out your code and make it neat, and the page won't change.

<details class="think"><summary>Think about it: open any news website. Read only the headings, from top to bottom. Do you know what happened today?</summary><p>You probably do, more or less. That's how most people read websites: they scroll, and they stop at headings. So a good heading isn't decoration. For many visitors, it's the only thing they'll read.</p></details>

<p class="keep"><b>Keep this one</b> One h1 for the cover, h2 for chapters, h3 for parts inside. And the browser ignores your extra spaces.</p>
