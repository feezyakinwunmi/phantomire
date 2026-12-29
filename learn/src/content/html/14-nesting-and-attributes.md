---
title: Who can sit inside whom
summary: Some tags refuse to stay in the same room. The browser separates them quietly, and you'll wonder why.
order: 14
level: 2
minutes: 6
hook: Halima has sent a message, and she wants the whole front page. No instructions. Just what she wants.
challenge:
  task: This card breaks four nesting rules. Rebuild it so it is valid and keeps all its words.
  start: |
    <a href="shoes.html">
      <p>
        <h3>Brown sandals</h3>
        <div>Handmade in Aba</div>
      </p>
      <a href="order.html"><button>Order now</button></a>
    </a>
  checks:
    - say: The name is still an h3
      find: h3
      text: Brown sandals
    - say: Handmade in Aba is in its own paragraph
      find: p
      text: ^\s*Handmade in Aba\s*$
    - say: A link to shoes.html
      find: a[href="shoes.html"]
      text: \S+
    - say: A link to order.html that says Order now
      find: a[href="order.html"]
      text: Order now
    - say: No button inside a link
      find: a button
      absent: true
    - say: The whole card is in one box with the class product
      find: div.product a[href="order.html"], article.product a[href="order.html"], li.product a[href="order.html"]
    - say: The box carries data-price
      find: .product[data-price]
quiz:
  - q: Which of these is not allowed?
    options:
      - A <span> inside a <p>
      - A <div> inside a <p>
      - An <a> inside an <li>
    answer: 1
    why: The browser closes the paragraph as soon as it meets the div, which breaks your layout.
  - q: Can a link contain another link?
    options:
      - 'Yes'
      - 'No'
    answer: 1
    why: The browser would not know where a tap should go. Buttons inside links have the same problem.
  - q: Which attribute turns a box off so nobody can use it?
    options:
      - disabled
      - hidden
      - title
    answer: 0
    why: Disabled leaves it on the page but unusable. Hidden removes it from view.
  - q: Which attribute name is right for your own private data?
    options:
      - price="2000"
      - data-price="2000"
      - my_price="2000"
    answer: 1
    why: Custom attributes start with data- so they never clash with real ones.
---
Bola put a carton inside a paragraph. It looked innocent. But something strange happened, and he couldn't see why.

Look at the yellow colour here. It should cover everything in the paragraph:

```live
<style>p { background: #ffe9a8; padding: 8px; }</style>

<p>
  Before the box
  <div>A box inside a paragraph</div>
  After the box
</p>
```

Only the first line is yellow. What happened to the rest?

## The browser separated them

There's a rule: **a paragraph can hold only words, and small things that go inside words.** It can't hold a carton.

So when the browser saw `<div>`, it said, "Ah, the paragraph must have finished," and it closed the paragraph *for you*. It didn't ask. It didn't tell you either.

Change `<div>` to `<span>` in the box above, both the opening and the closing. Now everything is yellow. A small nylon is allowed.

## Two families

Most tags belong to one of two families:

<figure><img src="../img/lessons/families.svg" alt="On the left, block tags stacked on top of each other like cartons. On the right, inline tags sitting inside one line of text" width="720" height="330"></figure>

- **Block** tags want the whole row to themselves. The next thing goes underneath. `<div>`, `<p>`, `<h2>`, `<ul>`, `<section>`.
- **Inline** tags sit quietly inside a line, like words. `<a>`, `<strong>`, `<span>`, `<img>`.

Cartons and words. If you can feel the difference, you're fine.

## The four house rules

1. **A paragraph holds only words and inline tags.** No carton, no list, no heading, and no other paragraph.
2. **A link can't have another link inside it.** Nor a button. Think about it: if you tap the inside one, which door should open?
3. **Only `<li>` goes directly inside `<ul>` or `<ol>`.** You can put other things *inside* the li.
4. **Only table things go directly inside a table.**

## Link or button?

This one confuses people for years. It doesn't have to.

- Does it **take you somewhere**? It's a **link**, `<a>`.
- Does it **do something right here**? It's a **button**, `<button>`.

*See the menu* takes you to the menu. Link. *Add to basket* does something here. Button. That's all.

## Things you can say to any tag

Some attributes work on nearly everything:

| You write | It means |
|---|---|
| `id="contact"` | My fingerprint |
| `class="food"` | My uniform |
| `lang="yo"` | These words are in Yoruba |
| `hidden` | Don't show me |
| `title="..."` | A small tip when you point at it with a mouse. Phones don't show it, so don't put anything important there |

Look at `hidden`. It has no equals sign. Some attributes are like that. **Just being there is enough.** `disabled` turns a button off. `required` means a box can't be empty. You'll use those in the next session.

## Your own private notes

What if you want to keep a small fact on something, for later? Start the name with **`data-`**:

```html
<li data-price="1500" data-pepper="hot">Jollof rice</li>
```

Customers don't see it. But when the electrician comes (JavaScript), he can read it, and use it to add up the bill.

<details class="think"><summary>Think about it: a designer sends you a card where the whole card is a link, and inside it there's an "Order now" button. What do you do?</summary><p>You can't put a button inside a link. So decide what people really need. Make the food's name a link to its page, and make "Order now" its own link or button beside it. One door, one job.</p></details>

<p class="keep"><b>Keep this one</b> Paragraphs hold words, not cartons. A link takes you somewhere, a button does something here. And never put a door inside a door.</p>
