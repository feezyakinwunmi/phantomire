---
title: 'Checkpoint: a page about you'
summary: No new tags here. Prove you can use the first seven lessons together, from a blank screen.
order: 8
level: 1
minutes: 25
challenge:
  task: Build your page from nothing. It must pass every check below, but the words are yours.
  start: |
    <!-- Start here -->
  checks:
  - say: One h1 with your name
    find: h1
    text: \S+
    count: 1
    exact: true
  - say: At least three h2 sections
    find: h2
    text: \S+
    count: 3
  - say: Two paragraphs of 60 letters or more
    find: p
    text: '[\s\S]{60,}'
    count: 2
  - say: An image with a useful description
    find: img[src][alt]
    alt: 8
  - say: An unordered list with three items
    find: ul > li
    text: \S+
    count: 3
  - say: An ordered list with three items
    find: ol > li
    text: \S+
    count: 3
  - say: A WhatsApp or phone link
    find: a[href^="https://wa.me/"], a[href^="tel:"]
    text: \S+
  - say: Something marked as important
    find: strong
    text: \S+
  - say: No row of br tags used for spacing
    find: br + br
    absent: true
quiz:
- q: You are about to write a page. What comes first?
  options:
  - The colours
  - What the reader needs to know, in order
  - The footer
  answer: 1
  why: Decide the content and its order first. The tags follow from that.
- q: Your page has three h1 headings. What do you do?
  options:
  - Keep one and turn the others into h2
  - Leave them
  - Turn them all into p
  answer: 0
  why: One title for the page, then h2 for each part.
- q: You cannot get a photo to show. Which list has only real causes?
  options:
  - Wrong path, wrong spelling, wrong capital letters
  - Too much text, wrong font
  - Slow typing
  answer: 0
  why: Nearly every missing image is one of those three.
- q: Which line is best for a skills section?
  options:
  - <p>HTML<br>Cooking<br>Football</p>
  - <ul><li>HTML</li><li>Cooking</li></ul>
  - <h3>HTML Cooking Football</h3>
  answer: 1
  why: They are separate items with no order, so an unordered list fits.
---
You've finished level one. Before the next level opens, build something without a guide.

## The brief

Make a page that introduces you to somebody who might hire you, teach you or work with you. It needs:

- Your name, and one line saying what you do or want to do
- A short story about you
- Three things you can do
- Three steps you're taking to improve, in order
- A picture
- A way to reach you

## Plan before you type

Take two minutes and answer these on paper:

1. Who will read this?
2. What is the one thing they should remember?
3. What should they do after reading?

## Write like a person

Weak: *I am a hardworking and dedicated individual.*

Better: *I fixed phones for two years before I started learning to code. I like finding out why something doesn't work.*

The second one could only be about you. That's the test.

## If you get stuck

Go back to the lesson, but don't copy and paste. Read it, close it, then type from memory. It feels slower, and that's exactly why it stays in your head.

For the picture, you can use `img/plate.svg` here, then swap in your own photo later.
