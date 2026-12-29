---
title: Your first page
summary: HTML is how you tell a browser what is on a page. You will write some in the next minute.
order: 1
level: 1
minutes: 12
challenge:
  task: 'Write a page with a title, two paragraphs and a second heading level you have not been taught yet: h2.'
  start: |
    <h1></h1>
  checks:
  - say: One h1 with at least five letters
    find: h1
    text: \S[\s\S]{4,}
    count: 1
    exact: true
  - say: An h2 below it
    find: h1 ~ h2
    text: \S+
  - say: Two paragraphs with words in them
    find: p
    text: \S+
    count: 2
quiz:
- q: What does HTML do?
  options:
  - Tells the browser what is on the page
  - Sends the page to your phone
  - Protects the page from hackers
  answer: 0
  why: HTML describes the content, such as this is a heading and this is a paragraph. Other tools handle looks, behaviour and safety.
- q: Which one is a correct closing tag?
  options:
  - <p>
  - </p>
  - <p/ >
  answer: 1
  why: A closing tag has a slash before the name.
- q: You forget to close a heading. What usually happens?
  options:
  - Your phone gets a virus
  - The page is deleted
  - The text after it may turn into a heading too
  answer: 2
  why: Browsers never crash over this. They guess, and their guess is often not what you wanted.
- q: Which part of a page do people actually see?
  options:
  - <head>
  - <body>
  - <!DOCTYPE html>
  answer: 1
  why: The body holds everything on show. The head holds information about the page.
---
Every website you have opened today, from your school portal to Instagram, reaches your browser as HTML. It is plain text with small labels around it. The labels are called **tags**.

Here is a tiny page. Change the words on the left and watch the result.

```live
<h1>My name is Tolu</h1>
<p>I am learning to build websites.</p>
```

## How a tag works

Look at this line:

```html
<h1>My name is Tolu</h1>
```

- `<h1>` opens the heading.
- `My name is Tolu` is the content.
- `</h1>` closes it. The slash means "end here".

The three parts together are called an **element**. Most of HTML is just this pattern, repeated with different tag names.

## What a full page looks like

The boxes in these lessons show only the part you see. A real file has a little more around it:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Tolu's page</title>
  </head>
  <body>
    <h1>My name is Tolu</h1>
    <p>I am learning to build websites.</p>
  </body>
</html>
```

| Part | Its job |
|---|---|
| `<!DOCTYPE html>` | Tells the browser this is modern HTML |
| `<html>` | Wraps everything |
| `<head>` | Information about the page, such as its title in the browser tab |
| `<body>` | Everything people see |

Don't memorise it. Professionals copy this part or let their editor write it.

## Do it on your own device

1. **On a laptop:** open Notepad or TextEdit in plain text mode, paste the full page above, and save it as `index.html`. Double-click the file and it opens in your browser.
2. **On a phone:** keep using the boxes here. They are enough for this whole course.

> **Why learn this when AI can write it?** AI will happily give you a page. When the button is in the wrong place or the price is wrong, you need to know which line to change. This course gives you that.

## Your turn

Add a second paragraph saying what you want to build one day.

```live
<h1>Hello, I am ...</h1>
<p>I am learning to build websites.</p>
```
