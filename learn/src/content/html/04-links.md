---
title: Links
summary: Links are what make it a web. Learn to open pages, start a WhatsApp chat and call a number in one tap.
order: 4
level: 1
minutes: 14
challenge:
  task: Build the contact part of a shop page for the number 0803 111 2222.
  start: |
    <p><a href="#">Contact</a></p>

    <h2>Contact us</h2>
  checks:
  - say: The first link jumps to the contact heading
    find: a[href="#contact"]
    text: \S+
  - say: The heading has the matching id
    find: h2#contact
    text: \S+
  - say: A WhatsApp link in the right format
    find: a[href^="https://wa.me/2348031112222"]
    text: \S+
  - say: It opens with a message already typed
    find: a[href*="?text="]
    text: \S+
  - say: A link that calls the number
    find: a[href="tel:+2348031112222"]
    text: \S+
  - say: No link says Click here
    find: a
    text: click here
    absent: true
quiz:
- q: What does href hold?
  options:
  - The colour of the link
  - The address the link goes to
  - The words people tap
  answer: 1
  why: The address goes in href. The words people tap go between the opening and closing tags.
- q: Which link text is best?
  options:
  - Click here
  - https://wa.me/234...
  - Order on WhatsApp
  answer: 2
  why: It tells people exactly what will happen, even if they only read the link.
- q: Which number works in a wa.me link?
  options:
  - '2348030000000'
  - +234 803 000 0000
  - 08030000000
  answer: 0
  why: Use the country code with no plus, no spaces and no first zero.
- q: 'What does # at the start of an href mean?'
  options:
  - A phone number
  - A place on this same page
  - A broken link
  answer: 1
  why: It jumps to the element whose id matches.
---
A link uses the `<a>` tag.

```html
<a href="https://phantomiretechnologies.com">Visit Phantomire</a>
```

The part `href="..."` is an **attribute**. Attributes give a tag extra information. They always go inside the opening tag, as a name, an equals sign, and a value in quotes.

## Links that bring customers

For a small business in Nigeria, these three matter more than any other link:

```live
<p><a href="https://wa.me/2348030000000">Order on WhatsApp</a></p>
<p><a href="tel:+2348030000000">Call us</a></p>
<p><a href="mailto:hello@example.com">Send an email</a></p>
```

For WhatsApp, write the number with the country code and nothing else. `0803 000 0000` becomes `2348030000000`.

You can even type the customer's first message for them:

```html
<a href="https://wa.me/2348030000000?text=Hello%2C%20I%20want%20to%20order">
  Order on WhatsApp
</a>
```

`%20` is a space and `%2C` is a comma, written in a way addresses can carry.

## Links inside your own site

If `menu.html` sits in the same folder as your page, you don't need the full address:

```html
<a href="menu.html">See the menu</a>
```

To jump to a part of the same page, give that part an `id`, then link to it with a `#`:

```html
<a href="#prices">Jump to prices</a>

<h2 id="prices">Prices</h2>
```

## Opening in a new tab

```html
<a href="https://example.com" target="_blank" rel="noopener">Our partner</a>
```

Use this only when leaving would make people lose something, like a half-filled form. Otherwise let them choose.

## Write links people understand

"Click here" tells nobody anything. Say what happens next: **See the menu**, **Download the timetable**, **Pay for your ticket**.

## Your turn

Turn these into working links, and give the last one better words.

```live
<p>Chat with us on WhatsApp: 0803 111 2222</p>
<p>Call: 0803 111 2222</p>
<p><a href="https://example.com/timetable">Click here</a></p>
```
