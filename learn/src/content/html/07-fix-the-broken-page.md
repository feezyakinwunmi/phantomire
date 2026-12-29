---
title: Fix the broken page
summary: Every developer spends half the day finding mistakes. Learn the five that catch beginners, and how to hunt them.
order: 7
level: 1
minutes: 12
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
Browsers don't show an error when your HTML is wrong. They guess, and the page looks strange. Finding out why is called **debugging**.

## The five usual suspects

**1. A tag that was never closed**

```html
<h2>Our prices
<p>Haircut: ₦2,000</p>
```

**2. Tags closed in the wrong order**

```html
<!-- Wrong -->
<p>This is <strong>important</p></strong>

<!-- Right -->
<p>This is <strong>important</strong></p>
```

Think of a box inside a bag. You must close the box before you close the bag.

**3. A missing quote**

```html
<a href="menu.html>Menu</a>
```

The browser keeps looking for the end of the address and swallows everything after it.

**4. A spelling mistake**

`scr` instead of `src`. `herf` instead of `href`. The browser ignores names it doesn't know, silently.

**5. The wrong file name**

`Logo.png` and `logo.png` can be the same file on your laptop and different files on the internet. Use small letters and no spaces, always.

## How to hunt

1. **Find where it starts going wrong.** The mistake is usually on that line or the one just before.
2. **Cut the page in half.** Remove the bottom half. Still broken? The problem is in the top half. Keep halving.
3. **Indent your code.** When every child sits two spaces inside its parent, a missing tag stands out.
4. **Look at what the browser built.** On a laptop, right-click the page and choose Inspect. You'll see how the browser understood your code.
5. **Use a checker.** Paste your page at validator.w3.org and it lists the mistakes.

## See the guess

Here a heading was never closed. Notice what happens to the paragraph, then fix it.

```live
<h2>Our prices
<p>Haircut: ₦2,000</p>
<p>Shave: ₦1,000</p>
```
