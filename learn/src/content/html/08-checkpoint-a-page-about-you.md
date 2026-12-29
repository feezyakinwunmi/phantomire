---
title: 'Checkpoint: a page about you'
summary: Amaka covers her notes and gives Bola a blank screen. "Now you."
order: 8
level: 1
minutes: 12
hook: Iya Bola wants a proper price list, with columns. "Like the one in the bank," she says.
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
Amaka closed her laptop. She gave Bola a blank page and folded her arms.

"No notes," she said. "Make a page about yourself."

"About *me*? I don't have anything."

"You fry plantain, you keep the accounts, you repaired my charger last week, and you're learning this. Don't tell me you don't have anything."

Now we're doing the same thing to you. There's nothing new in this lesson. It's you, a blank screen, and everything you've learnt. If you do only one practice in this whole session, let it be this one.

## What's on the page

- Your name, and one line about what you do or want to do
- A small story about you
- Three things you can do
- Three steps you're taking to get better, in order
- A picture
- A way to reach you

## Think before you type

Get a pencil. Two minutes. Answer these:

1. **Who's going to read it?** Someone who might hire you? A teacher?
2. **What's the one thing you want them to remember?**
3. **What should they do when they finish?** Send you a message? Then that's where your link goes.

Every page you'll ever build begins with these three questions. The tags come after. You'll notice that once you know what you want to say, you'll know which tag to use.

## Please don't write like a certificate

Bola's first line was:

> *I am a hardworking and dedicated individual who is passionate about excellence.*

Amaka read it aloud in a newsreader's voice, and they both laughed until Iya Bola asked what was happening.

"Who is this person?" said Amaka. "I don't know him. Tell me something only *you* can say."

So he wrote:

> *I help my mother run a food shop in Epe. I got tired of writing orders on cartons, so I'm learning to build something better.*

Do you feel the difference? The first one could be about anybody. The second one has a face.

<details class="think"><summary>Try it: write one true sentence about yourself that nobody else in your class could write.</summary><p>It doesn't have to be impressive. "I fixed phones for two years before I started learning this." "I'm the one my family calls when the gen doesn't start." Small and true is better than big and empty.</p></details>

## When you get stuck

You will, and that's fine. Go back to the lesson and look. But then **close it, and type from your head**. It's slower, and it's annoying. It's also exactly how it enters and stays.

For the picture, you can use `img/plate.svg` here for now, and put your own photo later.

## When you've finished

Read only your headings, from top to bottom. Do they tell your story? Then show it to one person. Not to be marked. Just watch their face when you say, "I made this."

Bola showed his mother. She read all of it, slowly, moving her lips. When she got to *"I help my mother"*, she went inside to check on something. She stayed there for a while.

<p class="keep"><b>Keep this one</b> Who's reading, what should they remember, what should they do next. Then write like a person with a face.</p>

That's session one! You can make a real page, with titles, links, pictures and lists. And you know how to calm down when it breaks. Take the test and let's go to session two.
