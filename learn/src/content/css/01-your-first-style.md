---
title: Your first style
summary: Bimpe looks at the page Bola made for her salon. "It's correct," she says. "But I'm not proud of it."
order: 1
level: 1
minutes: 6
hook: She picked a purple she loves. On Alhaji's phone, in the sun, nobody could read a word.
challenge:
  task: 'Style this poster: a dark blue background, white text, and an orange heading in the middle.'
  start: |
    <style>
      /* Write your CSS here */
    </style>
    <body>
      <h1>Freshers' Night</h1>
      <p>Friday, 7pm. Main bowl.</p>
    </body>
  checks:
    - say: The page has a navy background
      find: body
      prop: background-color
      is: ^rgb\(0, 0, 128\)$
    - say: The paragraph text is white
      find: p
      prop: color
      is: ^rgb\(255, 255, 255\)$
    - say: The heading is orange
      find: h1
      prop: color
      is: ^rgb\(255, 165, 0\)$
    - say: The heading is in the centre
      find: h1
      prop: text-align
      is: ^center$
quiz:
  - q: What does CSS control?
    options:
      - What is on the page
      - How the page looks
      - Where the page is stored
    answer: 1
    why: HTML holds the content. CSS holds the look, so you can change one without touching the other.
  - q: 'In p { color: green; }, which part is the property?'
    options:
      - p
      - color
      - green
    answer: 1
    why: p is the selector, color is the property and green is the value.
  - q: What happens if you forget the semicolon between two lines of CSS?
    options:
      - Both lines may be ignored
      - The browser fixes it
      - The page goes blank
    answer: 0
    why: The browser reads both lines as one strange value and drops it. The rest of the page still works.
  - q: Where does a <style> block usually go?
    options:
      - Inside <head>
      - After </html>
      - Inside every paragraph
    answer: 0
    why: The head is read first, so the page appears already styled.
---
Bola made a page for Bimpe's salon. It was good HTML. The headings were in order, the links worked, and even Mrs Ade could use it.

Bimpe looked at it for a long time. She tilted her head to the left, then to the right.

"It's correct," she said at last. "But if this page was a dress, I wouldn't wear it to go and buy bread."

Bola was a bit hurt. But he knew that she was right. It was black letters on a white page, like a school test.

"You're the one with the eyes," said Amaka. "Come and sit down. It's your turn."

## Her first line

```live
<style>
  h1 {
    color: purple;
  }
</style>

<h1>Bimpe's Braids</h1>
<p>Open every day except Sunday.</p>
```

Change `purple` to `crimson`. Then try `teal`. Then `hotpink`, just to annoy Bola.

You've met this already, in the opening lesson. Now let's open it up and see what's inside.

## How to give an instruction

Think about how you talk to the woman who's making your cloth. You say three things: *which part*, *what about it*, and *how you want it*.

*"The sleeve. The length. Short."*

CSS is exactly that:

<figure><img src="../img/lessons/css-rule.svg" alt="The rule h1 { color: purple; } split into three parts. h1 is which one, color is what about it, purple is how you want it" width="720" height="320"></figure>

- **`h1`** is *which one*. It's called the **selector**, because it selects.
- **`color`** is *what about it*. It's called the **property**.
- **`purple`** is *how you want it*. It's called the **value**.

The curly brackets `{ }` hold all the instructions for that one thing. You can give as many as you like.

(Yes, it's `color`, without a *u*. The people who made it were American. If you write *colour*, it'll just ignore you.)

## The small thing at the end

Look at the end of the line. There's a `;`. It's called a **semicolon**, and it means *"I've finished this one. Next."*

Bimpe forgot it, the very first time:

```css
h1 {
  color: purple
  text-align: center;
}
```

Nothing happened. Not the purple *and* not the centre! Without that small mark, the browser joined the two lines together, got confused, and threw both of them away.

It's the most common mistake in all of CSS. When something isn't working, look for the missing `;` before you blame yourself.

## Three to play with

| You write | It changes |
|---|---|
| `color` | The letters |
| `background-color` | What's behind them |
| `text-align` | Left, `center` or `right` |

Now watch this. Instead of `h1`, she talked to `body`, which is the whole page:

```live
<style>
  body {
    background-color: black;
    color: white;
  }
</style>

<h1>Bimpe's Braids</h1>
<p>One instruction, and everybody obeyed.</p>
```

She never mentioned the h1 or the p. But they live *inside* the body, so they took the colour from it. It's like when the landlord paints the whole house. He doesn't need to call each room by name.

## Where do you keep it?

In our boxes, the CSS sits inside a `<style>` tag, so that you can see everything together. On a page, that tag goes in the **`<head>`**. (The mind, remember?)

On a real website, it has its own file, and every page points to it:

```html
<link rel="stylesheet" href="style.css">
```

Ten pages, one file. Change the purple once, and all ten change. Bola, who once had to edit a menu ten times, needed a moment when he heard that.

<details class="think"><summary>Think about it: you want every paragraph to be grey. What are the three parts of that instruction?</summary><p>Which one: <code>p</code>. What about it: <code>color</code>. How you want it: <code>gray</code>. So it's <code>p { color: gray; }</code>. You've just written CSS in your head, without looking.</p></details>

<p class="keep"><b>Keep this one</b> Which one, what about it, how you want it. And never forget the semicolon.</p>
