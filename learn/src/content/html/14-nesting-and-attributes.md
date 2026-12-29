---
title: What goes inside what
summary: Some tags may not sit inside others. Learn the rules that stop strange, hard-to-find bugs.
order: 14
level: 2
minutes: 10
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
## Blocks and words

Most tags belong to one of two families:

| Family | Behaviour | Examples |
|---|---|---|
| Block | Starts on a new line, fills the width | `<div>`, `<p>`, `<h2>`, `<ul>`, `<section>` |
| Inline | Sits inside a line of text | `<a>`, `<strong>`, `<span>`, `<img>` |

## The rules that matter

1. **A paragraph holds only words and inline tags.** No `<div>`, no list, no heading, no other paragraph.
2. **A link can't contain another link or a button.** A button can't contain a link.
3. **Only `<li>` goes directly in `<ul>` or `<ol>`.**
4. **Only table parts go directly in a table.**

Break the first rule and watch. The browser quietly closes the paragraph early, so the words at the end lose their paragraph:

```live
<style>p { background: #ffe9a8; padding: 8px; }</style>

<p>
  Before the box
  <div>A box inside a paragraph</div>
  After the box
</p>
```

Only the first part is yellow. Now change `<div>` to `<span>` and see the difference.

## Link or button?

This confuses even experienced developers:

- It **takes you somewhere**: use `<a>`.
- It **does something here**, like adding to a cart or opening a menu: use `<button>`.

## Attributes that work on almost any tag

| Attribute | What it does |
|---|---|
| `id` | A unique name |
| `class` | A shared name |
| `lang` | The language of the text, such as `lang="yo"` for Yoruba |
| `hidden` | Hides the element completely |
| `title` | A small tip on a computer. Phones don't show it, so never put anything important there |

Some attributes need no value. Being there is enough: `required`, `disabled`, `checked`, `hidden`.

## Your own data

Start the name with `data-` and you can attach any information you like:

```html
<li data-price="7000" data-size="42">Brown sandals</li>
```

People don't see it, but JavaScript can read it. You'll use this in the JavaScript course.
