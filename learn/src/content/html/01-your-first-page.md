---
title: Your first page
summary: Bola types his first line of code. It works, and he shouts so loudly that his mother drops a spoon.
order: 1
level: 1
minutes: 7
hook: One title isn't enough for a whole menu. Next, Bola meets the headings.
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
Remember when Bola dropped his laptop, and lost two weeks of practice? This is what happened in those two weeks.

It was a Sunday evening. Amaka had written two lines on a paper and told him, "Type this. Don't copy and paste. *Type* it."

```live
<h1>Iya Bola Foods</h1>
<p>Hot jollof every day, from 11am.</p>
```

He typed it slowly, with one finger. He pressed the button. And there it was, on the screen. Big letters. His mother's name.

"MUMMY!"

She ran out, thinking something was burning.

Go on, change the words in the box. Put your own name there. You can't spoil it.

## What are those funny brackets?

Look at the first line again:

```html
<h1>Iya Bola Foods</h1>
```

Remember, HTML is about putting **labels** on things so the browser knows what they are. Those things in the pointed brackets are the labels. They're called **tags**.

<figure><img src="../img/lessons/tag.svg" alt="Three parts of a tag pair. h1 opens, the words are in the middle, and slash h1 closes" width="720" height="290"></figure>

- `<h1>` says: *"A big title starts here."*
- `Iya Bola Foods` is the title itself.
- `</h1>` says: *"The title ends here."* Do you see the small slash `/`? That's the only difference.

It's like opening and closing a pot. You open, you put something inside, you close.

The whole thing together, pot, food and cover, is called an **element**.

And `<p>`? That's a **paragraph**. Normal writing. So the second line says, *"A paragraph starts here, and it ends here."*

That's two tags already. And here's a happy secret: most of HTML is just this same thing again and again, with different letters inside the brackets.

## What if I forget to close it?

Bola asked that too. Then he did it by mistake five minutes later.

Nothing explodes. The browser doesn't shout at you. It just *guesses* where you wanted to stop. And often it guesses wrongly, so the next line becomes a title too. If your page suddenly looks strange, the first thing to look for is a pot that somebody forgot to cover.

<details class="think"><summary>Try it: go up to the box, delete the closing &lt;/h1&gt;, and look at the second line. What happened?</summary><p>The second line became big too! The browser thinks the title is still going on. Put it back, and everything calms down. You've just caused a bug and fixed it. Some people wait months for that.</p></details>

## The envelope around the letter

In our boxes, you only type the part that people see. A real page has a small envelope around it. Look at it once. Don't try to memorise it.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Iya Bola Foods</title>
  </head>
  <body>
    <h1>Iya Bola Foods</h1>
    <p>Hot jollof every day, from 11am.</p>
  </body>
</html>
```

There are only two parts to notice:

- **`<head>`** is like a person's mind. There's information in it, but you can't see it from outside.
- **`<body>`** is what everybody sees.

That first line, `<!DOCTYPE html>`, only tells the browser, *"This is modern HTML."* Even people who've done this for ten years copy that part. Nobody types it from memory to look clever.

## "Should I do it on my laptop?"

If you have one, you can. Open Notepad, paste the full page above, and save it as `index.html`. Then double-click it, and it opens in your browser like a real website.

If you only have a phone, stay here. The boxes on this site are enough for the whole course.

<p class="keep"><b>Keep this one</b> Open the pot, put something inside, close the pot. <code>&lt;h1&gt;</code> for the title, <code>&lt;p&gt;</code> for normal writing.</p>
