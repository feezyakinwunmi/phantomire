---
title: Text that doesn't tire people
summary: Halima read the first line three times. She kept losing her place.
order: 3
level: 1
minutes: 6
hook: Bimpe tells the page to make the price purple. The page ignores her. Somebody else gave an order first.
challenge:
  task: This article is painful to read. Fix the text without changing the words.
  start: |
    <style>
      h1 { font-size: 16px; }
      p  { font-size: 11px; line-height: 1; }
    </style>
    <h1>How I passed with one textbook</h1>
    <p class="intro">I had no money for five books, so I bought one and read it five times.</p>
    <p>The first reading was only to know what was inside. The second was slow, with a pen. By the third I could explain each chapter to my roommate without looking.</p>
  checks:
    - say: The text uses a sans-serif font, with a fallback
      find: body
      prop: font-family
      is: ',\s*(sans-serif|system-ui)'
    - say: Paragraphs are 16px or bigger
      find: p
      prop: font-size
      min: 16
      count: 2
    - say: Paragraphs have room between lines
      find: p
      ratio: line-height/font-size
      min: 1.4
      max: 1.9
      count: 2
    - say: Lines stop before they get too long
      find: p
      prop: width
      max: 640
      count: 2
    - say: The heading is at least twice the paragraph size
      find: h1
      prop: font-size
      min: 32
    - say: The intro is heavier than the rest
      find: .intro
      prop: font-weight
      min: 500
quiz:
  - q: 'What does line-height: 1.6 do?'
    options:
      - Makes letters 1.6 times bigger
      - Gives each line space of 1.6 times the text size
      - Adds 1.6 lines
    answer: 1
    why: It opens space between lines, so eyes find the next line easily.
  - q: Why limit a paragraph to about 60 or 70 characters a line?
    options:
      - Long lines make you lose your place
      - Browsers cut longer lines
      - It saves data
    answer: 0
    why: Your eyes have to travel back to the start of the next line. Shorter lines make that easy.
  - q: What is a rem?
    options:
      - The size of the page's main text
      - One millimetre
      - A type of font
    answer: 0
    why: 1rem is normally 16px, and it grows when someone sets bigger text on their phone.
  - q: Why list several fonts in font-family?
    options:
      - They are mixed together
      - The browser uses the first one it has
      - It looks professional
    answer: 1
    why: If the first is missing, it tries the next. End with a general one, such as sans-serif.
---
Halima, the editor, came to do her hair. While Bimpe was working, she was reading the salon's page on a laptop.

"I keep reading the same line twice," said Halima. "Is it me?"

It wasn't her. The line ran from one end of the screen to the other. When her eyes got to the end, they had to travel all the way back, and they'd land on the wrong line.

Nobody notices good text. They only feel *"this is easy"* or *"I'm tired"*. Let's make it easy.

```live
<style>
  body {
    font-family: Verdana, Arial, sans-serif;
    font-size: 16px;
    line-height: 1.6;
  }

  p {
    max-width: 60ch;
  }
</style>

<h1>Market day</h1>
<p>We leave at five, before the sun and before the traffic. By seven the best tomatoes are gone, and by nine you are paying double for what is left.</p>
```

Now spoil it. Change `line-height` to `1`. The lines sit on each other's heads, like people in a full danfo. Then change it to `3`. Now they're so far apart that they aren't even friends.

Put it back to 1.6. *Ahh.* Can you feel that?

## Five things, and what each one does

<figure><img src="../img/lessons/text-space.svg" alt="On the left, crowded text with lines touching. On the right, the same text with room to breathe" width="720" height="340"></figure>

**`font-size`** is how big. Don't go below **16px** for anything people have to read.

**`line-height`** is the breathing space between lines. `1.6` means *1.6 times the size of the letters*. Use between 1.5 and 1.7 for paragraphs. For big headings, about 1.2 is enough.

**`max-width`** stops the line from running too far. This is what fixed Halima's problem. The `ch` means *one character*, so `60ch` is about sixty letters, and then it turns. Take any novel from a shelf and count the letters on one line. It'll be around sixty. Printers have known this for hundreds of years.

**`font-weight`** is how thick. `400` is normal, and `700` is bold.

**`font-family`** is which kind of letters.

## Why are there three names?

`font-family: Verdana, Arial, sans-serif;`

It's like sending your brother to the shop. *"Buy Verdana. If they don't have it, buy Arial. If they don't have that one either, bring anything that's similar."*

The browser takes **the first one that it has**. And the last one, `sans-serif`, just means "any clean, simple one". Always finish with it, so that nobody comes home empty-handed.

Your phone already has good letters inside it, and they open immediately. If you want a special one from Google Fonts, take one, or two at most. Each one is another thing people have to download.

## px or rem?

You'll see people write `1rem` instead of `16px`. What's the difference?

Think of Bola's father. His eyes aren't strong, so he went into his phone's settings and made all the letters bigger.

- **`16px`** says, *"I'm 16. I don't care what you set."*
- **`1rem`** says, *"I'm the same size as **your** normal text."* If he made his bigger, it becomes bigger too.

So when you're building something real, use `rem` for text. `1rem` is the normal size, `2rem` is double. It's a small kindness, and he'll never know you did it.

<details class="think"><summary>Try it: take the box up there and make it as uncomfortable as you can. Then fix it.</summary><p>Tiny size, line-height 1, and remove the max-width. Horrible, isn't it? Now repair it one line at a time, and notice which one gives you the biggest relief. For most people it's the line-height. Now you know what to check first when a page feels tiring.</p></details>

Bimpe fixed the salon's page that evening. Halima read it again, from top to bottom.

"What did you change?" she asked. "It's the same words."

"Nothing much," said Bimpe, and smiled. "Just air."

<p class="keep"><b>Keep this one</b> 16px or more, line-height 1.6, about 60 letters on a line. Good text is mostly air.</p>
