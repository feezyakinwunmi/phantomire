---
title: Boxes, and the names we give them
summary: Six dishes, one uniform. Bola discovers the word that opens the door to CSS.
order: 13
level: 2
minutes: 6
hook: You can put almost anything inside anything. Almost. There are a few things that refuse to share a room.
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
"I want all the food to look the same," said Bola. "Each one inside its own box, with a border. And the price should be purple."

"That's the painter's work," said Amaka. "But the painter will ask you, *'Which ones?'* So you have to give them names first."

## A box with no meaning

Sometimes you want to hold a few things together, and there's no special tag for it. It's not a section, it's not a list. It's just... these three things that belong together.

For that, there are two plain boxes:

- **`<div>`** is a **carton**. You put big things in it: a title, a picture, a paragraph.
- **`<span>`** is a **small nylon**. You wrap a few words with it, inside a sentence.

Neither of them does anything by itself. A carton isn't interesting. But you can write a name on it.

## Class: the school uniform

```live
<style>
  .food  { border: 2px solid #7b24e3; border-radius: 10px; padding: 12px; margin-bottom: 12px; }
  .price { color: #7b24e3; font-weight: bold; }
</style>

<div class="food">
  <h3>Jollof rice</h3>
  <p>Now <span class="price">₦1,500</span></p>
</div>

<div class="food">
  <h3>Ofada</h3>
  <p>Now <span class="price">₦2,000</span></p>
</div>
```

The part inside `<style>` is CSS. Don't worry about it. Just do one thing for me: change **`#7b24e3`** to **`green`** in the `.price` line.

Both prices changed. You touched one place, and *everyone wearing that uniform* obeyed.

That's what **`class`** is. It's a uniform. Many things can wear the same one, and when the painter says "everybody in *food* uniform, wear a border", they all do it.

One thing can also wear two uniforms. Just leave a space between them:

```html
<div class="food sold-out">
```

## Id: your own fingerprint

There's another way to name something: **`id`**.

```html
<h2 id="contact">Contact us</h2>
```

A uniform is shared. A fingerprint isn't. **Only one thing on the page can have that id.** You've used it already, when you made a link jump to `#prices`. If two rooms had *prices* on the door, where would the person go?

<figure><img src="../img/lessons/class-id.svg" alt="Three students in the same uniform, labelled class, shared by many. One fingerprint, labelled id, for only one" width="720" height="350"></figure>

## Names that stay true

Bola named his box `purple-box`. The next day his mother said, "I don't like purple. Make it green."

Now he had a green box called `purple-box`.

**Name things for what they *are*, not how they look today.**

| It will embarrass you | It will stay true |
|---|---|
| `purple-box` | `food` |
| `big-text` | `price` |
| `div1` | `opening-hours` |

Use small letters, and join the words with a hyphen.

## Don't fill the house with cartons

After he found `<div>`, Bola used it for everything. A carton inside a carton inside a carton.

Before you reach for one, ask: *is there a tag that already means this?* A menu is a `<nav>`. A list is a `<ul>`. A topic is a `<section>`. The carton is for when nothing else fits.

(AI tools love cartons. When you look at a page that AI wrote, count them. Now you'll know what to tidy.)

<details class="think"><summary>Think about it: ten products should look the same, but one of them is the star and needs a gold border. What do you write on it?</summary><p><code>class="product featured"</code>. It wears the normal uniform like everyone else, plus one extra badge. The other nine have only <code>class="product"</code>.</p></details>

<p class="keep"><b>Keep this one</b> div is a carton, span is a small nylon. A class is a uniform that many can wear. An id is a fingerprint, so only one can have it.</p>
