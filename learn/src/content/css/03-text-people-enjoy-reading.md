---
title: Text people enjoy reading
summary: Size, space and line length matter more than a fancy font.
order: 3
level: 1
minutes: 13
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
Most of a page is text. Get this right and even a plain page looks professional.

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

Set `line-height` to `1`, then `2.5`, to feel the difference.

## The five that matter

| Property | Good starting point |
|---|---|
| `font-size` | `16px` or more for reading |
| `line-height` | `1.5` to `1.7` for paragraphs, about `1.2` for headings |
| `max-width` | `60ch`, which means about 60 characters |
| `font-weight` | `400` is normal, `700` is bold |
| `font-family` | One or two fonts for the whole site |

## px or rem?

`16px` is always 16 pixels. `1rem` follows the size a person chose on their phone. Someone with weak eyes who set large text gets it with `rem`, but not with `px`. Use `rem` for text when you build something real.

## About fonts

A phone already has good fonts, and they load instantly. `system-ui` uses the phone's own. If you add one from Google Fonts, take only the weights you need, because each one is another download.
