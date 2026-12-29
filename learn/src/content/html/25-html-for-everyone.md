---
title: HTML for everyone
summary: Some people use your site with their ears, or without a mouse. Good HTML already does most of the work.
order: 25
level: 4
minutes: 12
challenge:
  task: A blind customer says this shop page is unusable. Fix it.
  start: |
    <div class="menu"><a href="#">Bags</a> <a href="#">Shoes</a></div>
    <div class="title">Ankara bags</div>
    <img src="img/plate.svg">
    <div onclick="buy()">Buy</div>
    <input placeholder="Email">
    <button><svg width="20" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4"/></svg></button>
    <p style="color:red">Red items are sold out</p>
  checks:
  - say: A skip link to the main content, first on the page
    find: body > a[href="#main"]:first-child
    text: \S+
  - say: The menu is a nav
    find: nav a
    count: 2
  - say: The content is in main with the id main
    find: main#main
    count: 1
    exact: true
  - say: The title is a real h1
    find: main h1
    text: Ankara bags
  - say: The picture is described
    find: main img[alt]
    alt: 8
  - say: Buy is a real button
    find: main button
    text: ^\s*Buy\s*$
  - say: Nothing pretends to be a button
    find: div[onclick], span[onclick]
    absent: true
  - say: The email box has a label
    find: label[for]
    text: \S+
  - say: The email box is an email box with an id
    find: input[type="email"][id]
  - say: The picture button has a name
    find: button[aria-label] svg
  - say: The picture inside it is skipped
    find: button svg[aria-hidden="true"]
quiz:
- q: Which is better for something people press?
  options:
  - <div onclick="...">
  - <button>
  answer: 1
  why: A button works with the keyboard and is announced as a button. A div does neither.
- q: A button shows only a basket picture. What is missing?
  options:
  - A name, such as aria-label="Open basket"
  - A bigger picture
  - A colour
  answer: 0
  why: Without a name, a screen reader just says button.
- q: What is the first rule of ARIA?
  options:
  - Use it everywhere
  - Use a real HTML tag first if one does the job
  - Never use it
  answer: 1
  why: ARIA only changes what is announced. It does not add behaviour. Bad ARIA is worse than none.
- q: What does <html lang="en"> change for a screen reader?
  options:
  - How words are pronounced
  - The speed
  - Nothing
  answer: 0
  why: With the wrong language set, English can be read with the wrong sounds.
---
Some people can't see your page. Some can't use a mouse. Some have a cracked screen, bright sunlight or one free hand. Building for all of them is called **accessibility**.

You've already done most of it: real headings, labels, alt text and landmarks.

## Test with the Tab key

On a laptop, put the mouse away and press **Tab**. You should reach every link, button and box, in a sensible order, and always see where you are.

Try it here:

```live
<button>I am a real button</button>
<div style="background:#ddd; display:inline-block; padding:4px 10px">I am a fake button</div>
<a href="#">I am a link</a>
```

The fake one is skipped. For someone who can't use a mouse, it doesn't exist.

## Give everything a name

A picture-only button needs words, even if nobody sees them:

```html
<button aria-label="Open basket">
  <svg aria-hidden="true">...</svg>
</button>
```

`aria-label` gives the name. `aria-hidden="true"` tells screen readers to skip the drawing.

## Go easy on ARIA

ARIA attributes change what's **announced**, not what something **does**. Adding `role="button"` to a div doesn't make it work with a keyboard. Use `<button>`.

## Don't rely on colour

"Items in red are sold out" fails for people who can't tell red from green, and for anyone listening. Write "Sold out" next to the item.

## Skip link

Keyboard users have to Tab through your whole menu on every page. Let them jump:

```html
<body>
  <a href="#main">Skip to content</a>
  <header>...</header>
  <main id="main">...</main>
</body>
```

It must be the very first thing in the body.

## Hear it yourself

Turn on TalkBack on Android or VoiceOver on iPhone for five minutes and visit a page you built. You'll never forget a label again.
