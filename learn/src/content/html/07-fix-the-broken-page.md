---
title: The day everything broke
summary: Half of the page turned into one giant blue link. Bola nearly cried. Amaka was smiling.
order: 7
level: 1
minutes: 7
hook: You've got enough tools now. Next, you build something about the most interesting person you know.
challenge:
  task: This page has six mistakes. Repair it without removing anything.
  start: |
    <h1>Femi's Shoes<h1>
    <p>We repair <strong>all kinds of shoes</p></strong>
    <img scr="img/plate.svg" alt="Our work">
    <ul>
      <li>Sneakers
      <p>Sandals</p>
    </ul>
    <a href="https://wa.me/2348030000000>Chat with us</a>
  checks:
    - say: Exactly one h1
      find: h1
      count: 1
      exact: true
    - say: The h1 holds only the shop's name
      find: h1
      text: ^\s*Femi's Shoes\s*$
    - say: The strong text sits inside its paragraph
      find: p > strong
      text: all kinds of shoes
    - say: The image has a src
      find: img[src="img/plate.svg"][alt]
    - say: The list has two li items
      find: ul > li
      count: 2
    - say: Nothing but li sits directly in the list
      find: ul > :not(li)
      absent: true
    - say: The WhatsApp link works and says Chat with us
      find: a[href="https://wa.me/2348030000000"]
      text: ^Chat with us$
quiz:
  - q: Which one is nested correctly?
    options:
      - <p><strong>Hello</p></strong>
      - <strong><p>Hello</strong></p>
      - <p><strong>Hello</strong></p>
    answer: 2
    why: The tag you open last must be closed first.
  - q: Everything after a link has turned blue and underlined. What is the likely cause?
    options:
      - The link was never closed
      - The browser is old
      - The page has too many links
    answer: 0
    why: Without the closing tag, the browser thinks the link is still going on.
  - q: An image does not show, and the file is there. What do you check first?
    options:
      - The colour of the page
      - The spelling of the src, including capital letters
      - The width
    answer: 1
    why: On most servers, Photo.jpg and photo.jpg are two different files.
  - q: What is wrong with <a href="menu.html>Menu</a>?
    options:
      - Nothing
      - href should be src
      - The quote after menu.html is missing
    answer: 2
    why: The value never ends, so the browser swallows the text after it.
---
It was going so well.

Bola had added the links, the picture and the menu. He made one small change, pressed save, and looked up.

Everything below the first link was blue and underlined. The whole menu. The address. *Everything* was a link.

"It's spoilt," he said. "I've spoilt it."

Amaka looked at the screen, and she smiled. "Congratulations. You're now a real developer."

## Broken is normal

Here's something people don't tell beginners. Those of us who do this work every day break things every day. Finding out what went wrong has its own name, **debugging**, and it's a big part of the job.

HTML makes it a bit funny, because the browser never complains. It doesn't say "Error on line 9!" It just guesses what you meant, quietly, and shows you something strange. You have to play detective.

Luckily, it's nearly always one of the same five criminals.

<figure><img src="../img/lessons/suspects.svg" alt="Five suspect cards: not closed, wrong order, missing quote, spelling, wrong file name" width="720" height="330"></figure>

## The five suspects

**1. The pot that was never closed**

```html
<h2>Our prices
<p>Jollof: ₦1,500</p>
```

The title never ended, so everything after it thinks it's part of the title. This is what caught Bola. He forgot one small `</a>`, and the link just kept going.

**2. Closed in the wrong order**

```html
<!-- Wrong -->
<p>This is <strong>important</p></strong>

<!-- Right -->
<p>This is <strong>important</strong></p>
```

Think of a nylon inside a bag. You tie the nylon first, then you zip the bag. **What you opened last, you close first.**

**3. The missing quote**

```html
<a href="menu.html>Menu</a>
```

Can you see it? After `menu.html` there should be a `"`. The browser is still reading the address. It'll swallow the next words too, looking for the end.

**4. Spelling**

`scr` instead of `src`. `herf` instead of `href`. The browser doesn't correct you. It just ignores the word, as if you never said anything.

**5. The wrong file name**

You wrote `logo.png`, but the file is called `Logo.png`. On your laptop it may work. Online it won't, because there a capital letter makes it a different file. So use small letters and no spaces, always.

## How to catch them

When Bola panicked, he started changing things everywhere. Now there were two problems.

Don't do that. Do this:

1. **Find where the strange thing *begins*.** Don't look at the whole mess. The mistake is usually on that line, or the one just before it.
2. **Cut it in half.** Take out the bottom half of your page and look. Still broken? Then the problem is in the top half. Cut that in half too. In four or five cuts you've found it.
3. **Straighten your code.** If everything steps in neatly, the missing cover shows itself.
4. **Ask a checker.** Go to **validator.w3.org**, paste your page, and it'll list the mistakes for you.

And if you're on a laptop, right-click the page and choose **Inspect**. You'll see how the browser *understood* what you wrote. Sometimes that's very funny.

## Your turn to be the detective

Something is wrong here. Look at the paragraph. Which of the five is it?

```live
<h2>Our prices
<p>Jollof: ₦1,500</p>
<p>Ofada: ₦2,000</p>
```

<details class="think"><summary>Found it?</summary><p>The h2 was never closed. Add <code>&lt;/h2&gt;</code> after "Our prices", and watch the rest become normal. Suspect number one again. It's nearly always him.</p></details>

Bola found his own missing `</a>` after nine minutes. He wrote it in, and the blue disappeared like magic. He sat back.

"That was *sweet*," he said.

It is. It really is. Wait till you feel it.

<p class="keep"><b>Keep this one</b> Not closed, wrong order, missing quote, spelling, file name. Go to where it starts going wrong, and breathe.</p>
