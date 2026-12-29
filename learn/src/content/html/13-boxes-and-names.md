---
title: Boxes and names
summary: Group things with div and span, then name them with class and id. This is the bridge to CSS.
order: 13
level: 2
minutes: 12
challenge:
  task: Build three product cards, one of them sold out, using names that stay true.
  start: |
    <h1>Shop</h1>
  checks:
  - say: Three products sharing one class
    find: .product
    count: 3
    exact: true
  - say: Each has an h2 or h3 name
    find: .product h2, .product h3
    text: \S+
    count: 3
  - say: Each price is wrapped in a span
    find: .product span.price
    text: ₦\s?\d
    count: 3
  - say: One also has the class sold-out
    find: .product.sold-out
    count: 1
    exact: true
  - say: It says so in words too
    find: .sold-out
    text: sold out
  - say: The first product has a unique id
    find: .product[id]
    count: 1
  - say: No class named after a colour
    find: '[class*="red"], [class*="blue"], [class*="green"], [class*="purple"]'
    absent: true
quiz:
- q: Ten product boxes should look the same. What do you use?
  options:
  - The same id on all ten
  - The same class on all ten
  answer: 1
  why: A class can be shared by many elements. An id must be unique on the page.
- q: What is the difference between div and span?
  options:
  - div groups blocks, span wraps words inside a line
  - div is newer
  - There is none
  answer: 0
  why: A div starts on its own line. A span stays inside the sentence.
- q: Which is a good class name?
  options:
  - red-text-20px
  - price
  - My Price
  answer: 1
  why: Name things for what they are. If the colour changes tomorrow, price is still true. A space would make it two classes.
- q: class="card featured" gives an element how many classes?
  options:
  - One
  - Two
  - None
  answer: 1
  why: A space separates class names.
---
Sometimes you need to group things, and no tag has the right meaning. That's when you use a plain box.

- `<div>` groups blocks: headings, pictures, paragraphs.
- `<span>` wraps a few words inside a line.

Neither one changes anything by itself. They give CSS something to hold.

## Class: a name many can share

```live
<style>
  .product { border: 2px solid #7b24e3; border-radius: 10px; padding: 12px; margin-bottom: 12px; }
  .price   { color: #7b24e3; font-weight: bold; }
</style>

<div class="product">
  <h3>Ankara bag</h3>
  <p>Now <span class="price">₦7,000</span></p>
</div>

<div class="product">
  <h3>Beaded slippers</h3>
  <p>Now <span class="price">₦9,500</span></p>
</div>
```

The part inside `<style>` is CSS. You don't need to understand it yet. Change `#7b24e3` to `green` and see both products change at once. That's the power of a class.

An element can have more than one class. Separate them with a space:

```html
<div class="product sold-out">
```

## Id: a name for one thing only

```html
<h2 id="contact">Contact us</h2>
```

An `id` must appear once on a page. Use it for links that jump to a spot, like `href="#contact"`, and to connect form labels, which you'll do in level three.

## Choose names that stay true

Name things for **what they are**, not how they look:

| Avoid | Prefer |
|---|---|
| `blue-box` | `product` |
| `big-text` | `price` |
| `div1` | `opening-hours` |

Use small letters, and join words with a hyphen.

## Don't drown in divs

Before you type `<div>`, check whether a tag with meaning fits: `<section>`, `<nav>`, `<ul>`, `<button>`. Use `<div>` when nothing else does. AI tools often produce a div inside a div inside a div. Now you can tidy that up.

## Your turn

Wrap each hostel room in a `div` with the class `room`, and each price in a `span` with the class `price`. The styles are waiting.

```live
<style>
  .room  { background: #f3eefc; padding: 12px; margin-bottom: 10px; border-radius: 10px; }
  .price { color: #7b24e3; font-weight: bold; }
</style>

<h3>Room for two</h3>
<p>₦120,000 a year</p>

<h3>Room for four</h3>
<p>₦70,000 a year</p>
```
