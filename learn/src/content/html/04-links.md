---
title: 'Links: doors to other places'
summary: The most important button on a Nigerian business page is one line of code.
order: 4
level: 1
minutes: 7
hook: The doors work. But who buys food they can't see? Pictures are next.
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
Alhaji from the car wash looked at the page on his phone. "Fine," he said. "How do I order?"

"You send us a message on WhatsApp, sir."

"So I'll copy the number, go to WhatsApp, save it, then write to you?"

Bola saw his face. By the time he finished all that, he'd have eaten somewhere else.

"What if you just *tap* it?" said Bola.

## A door

A **link** is a door. You tap it, and you're in another place. It's the whole reason the internet is called a *web*: pages tied together by doors.

```html
<a href="https://example.com">Visit our partner</a>
```

The tag is `<a>`. But look, there's something new *inside* the opening tag:

`href="https://example.com"`

That's called an **attribute**. It's extra information for the tag. A door is a door, but where does it lead? `href` answers that.

<figure><img src="../img/lessons/link-door.svg" alt="A door. The words on it are what people read, and href is where it leads" width="720" height="330"></figure>

- What's **between** the tags is what's written on the door. People see it.
- What's in **`href`** is where the door leads. People don't see it.

Attributes always look the same way: a name, an equals sign, and a value inside quotes. `name="value"`. You'll meet many of them, and they all behave like that.

## The three doors every business needs

```live
<p><a href="https://wa.me/2348030000000">Order on WhatsApp</a></p>
<p><a href="tel:+2348030000000">Call us</a></p>
<p><a href="mailto:hello@example.com">Send us an email</a></p>
```

**The first one is gold.** `wa.me` is WhatsApp's own address for this. When Alhaji taps it, the chat opens, ready to type.

But the number has to be written in one special way:

- Remove the first `0`, and put `234` for Nigeria.
- No plus sign. No spaces.

So `0803 000 0000` becomes `2348030000000`.

**`tel:`** opens the phone's dialler with the number already there. **`mailto:`** opens the email app.

## Even type the message for them

Some people open the chat and then don't know what to say. So Bola put the first words in their mouth:

```html
<a href="https://wa.me/2348030000000?text=Hello%2C%20I%20want%20to%20order">
  Order on WhatsApp
</a>
```

It looks ugly, I know. An address can't carry real spaces, so a space is written as `%20`, and a comma as `%2C`. If you read it slowly, it says: *Hello, I want to order.*

The first time Alhaji tapped it and saw the message already written, he looked at Bola as if he were a magician.

## Doors inside your own house

Not every door leads outside. If you have another page called `menu.html` in the same folder, just write its name:

```html
<a href="menu.html">See the menu</a>
```

And if your page is long, you can jump to one part of it. Give that part a name with `id`, then point to it with `#`:

```html
<a href="#prices">Jump to prices</a>

<h2 id="prices">Prices</h2>
```

It's like saying, "Go to the room with *prices* written on the door."

## What to write on the door

Bola's first link said **Click here**.

"Click here for *what*?" asked Bimpe from the salon. She's always the one who notices.

Say what happens. **See the menu. Order on WhatsApp. Download the timetable.** If somebody reads only the link and nothing around it, they should still know where they're going.

<details class="think"><summary>What about opening in a new tab?</summary><p>You can add <code>target="_blank" rel="noopener"</code> inside the tag. But do it only when leaving would make the person lose something, like a form they've half filled. Otherwise let them choose. People don't like it when doors keep opening by themselves.</p></details>

<p class="keep"><b>Keep this one</b> href is where the door leads. For WhatsApp, it's wa.me and the number with 234, no plus, no spaces, no first zero.</p>
