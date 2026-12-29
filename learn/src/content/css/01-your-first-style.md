---
title: Your first style
summary: HTML says what is on the page. CSS says how it looks.
order: 1
level: 1
minutes: 10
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
You know how to put words on a page. Now you decide how they look.

```live
<style>
  h1 {
    color: purple;
  }

  p {
    color: gray;
  }
</style>

<h1>Bimpe's Braids</h1>
<p>Open every day except Sunday.</p>
```

Change `purple` to `crimson` or `teal` and watch.

## How to read a rule

```css
h1 {
  color: purple;
}
```

- `h1` is the **selector**: what you want to change.
- `color` is the **property**: which part of its look.
- `purple` is the **value**: what you want it to be.

End each line with a semicolon. Forgetting it is the most common mistake in CSS, and even professionals do it.

## Three useful properties

| Property | What it changes | Try |
|---|---|---|
| `color` | The text | `white`, `navy` |
| `background-color` | What is behind it | `gold`, `black` |
| `text-align` | Left, middle or right | `center` |

Style `body` and everything inside it follows, unless a more exact rule says otherwise.

```live
<style>
  body {
    background-color: black;
    color: white;
  }
</style>

<h1>Bimpe's Braids</h1>
<p>Both lines turned white from one rule.</p>
```

## Where CSS lives

On a real site, CSS sits in its own file so every page can share it:

```html
<link rel="stylesheet" href="style.css">
```

Here we use a `<style>` block, so you can see both together. The CSS itself is the same.
