---
title: The customer who can't see
summary: Mrs Ade orders every Friday. She's blind. One Friday she couldn't order, and Bola found out why.
order: 25
level: 4
minutes: 7
hook: A page nobody can find is like a shop inside a bush. Next session, we bring it to the main road.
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
Mrs Ade taught Bola in primary school. She lost her sight some years ago. She has a phone that reads everything aloud to her, and she uses it faster than most people use their eyes.

Every Friday, she orders ofada. One Friday, she called instead.

"Bola. What did you do to the page? I can't find the button."

"It's there, ma. The big purple one."

"I don't know purple," she said. "It just says nothing."

## What went wrong?

Bola had seen a beautiful button on another site, so he copied it. It was a `<div>`, painted to *look* like a button.

To people who see, it was a button. To Mrs Ade's phone, it was a carton with no name.

If you have a laptop, try this. Put the mouse away, and press the **Tab** key again and again to move through these three:

```live
<button>I'm a real button</button>
<div style="background:#ddd; display:inline-block; padding:4px 10px">I'm only dressed like a button</div>
<a href="#">I'm a link</a>
```

The one in the middle is skipped. You can't reach it. For Mrs Ade, and for anybody who can't use a mouse, **it doesn't exist**.

> **If people press it, use `<button>`. A carton painted like a button is still a carton.**

## This is called accessibility

It's a long word for a kind thing: **making something that everybody can use**. It isn't only for people who are blind. It's for the woman holding a baby with one hand. The man in the hot sun who can't see his screen well. Your grandmother. You, in ten years.

<figure><img src="../img/lessons/everyone.svg" alt="Three people using the same page in different ways: by listening, with one hand, and in bright sun" width="720" height="360"></figure>

And here's the good news. **You've already done most of it.** Real headings. Labels on forms. Alt text. Header, main, footer. When we said "this helps people who are listening", we were talking about Mrs Ade.

There are just a few more things.

## Everything that can be pressed needs a name

A button with only a picture of a basket is clear to you. But what will the phone read? *"Button."* Button for *what*?

```html
<button aria-label="Open basket">
  <svg aria-hidden="true">...</svg>
</button>
```

- **`aria-label`** gives it a name that's only *heard*.
- **`aria-hidden="true"`** says, "Skip the drawing."

ARIA is a set of extra words like these. Use them lightly. They change what's *said*, not what something *does*. If you write "button" on a carton, it's still a carton. Use the real tag first, always.

## Don't let colour do all the talking

*"The ones in red are finished."* Mrs Ade can't see red. And many men can't tell red from green at all, though they may never have told you. So write the word too: **Finished**.

## Tell the phone which language you're speaking

Remember `<html lang="en">` from your first page? That's for Mrs Ade too. It tells her phone how to *pronounce* the words. If your page is in Yoruba and you say it's English, she'll hear Yoruba in the mouth of a man from London.

## Let them jump the queue

Every time Mrs Ade opened a page, she had to listen to the whole menu first. *Home. Menu. Prices. Contact.* On every page!

So put one link at the very top that lets people skip it:

```html
<body>
  <a href="#main">Skip to content</a>
  <header>...</header>
  <main id="main">...</main>
</body>
```

It must be the **first thing** in the body. It's like letting an elder go to the front of the queue.

## Five minutes that will change you

Do this today. On Android, turn on **TalkBack**. On iPhone, it's **VoiceOver**. It's in the settings, under *Accessibility*. (First check how to turn it off, because the taps work differently when it's on!)

Then close your eyes, and try to order something from a page you built.

Bola did it. It took him six minutes to find his own menu. When he opened his eyes, he didn't say anything for a while. Then he worked until 1am.

On Friday, there was a message:

<div class="chat">
<b>Mrs Ade</b>
<p>🎤 Voice note, 0:09</p>
<p>"Two ofada, please. And Bola? I found the button. Well done, my son."</p>
</div>

<details class="think"><summary>Think about it: who in your family would struggle with the last website you used?</summary><p>Maybe the letters were too small for your dad. Maybe your grandmother couldn't tell what to press. When you build, keep that one person in your mind. If it works for them, it'll work for everybody.</p></details>

<p class="keep"><b>Keep this one</b> Real buttons, real names, and never only colour. Close your eyes and try it. Build for Mrs Ade, and everybody wins.</p>
