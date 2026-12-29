---
title: What is CSS?
summary: Two salons on the same street, with the same prices. Why is one always full?
order: 0
level: 1
minutes: 4
hook: Next, you'll paint your first word.
quiz:
- q: What does CSS do?
  options:
  - It decides what the words on a page will say
  - It decides how the things on a page look
  - It decides who's allowed to open a page
  answer: 1
  why: The words and pictures come from HTML. CSS is their colour, size, space and place.
- q: Can a page work without CSS?
  options:
  - Yes, but it looks plain, like a house that was never painted
  - No, because the browser refuses to open a page that has no CSS
  - Yes, but only on a laptop, because phones always need the CSS
  answer: 0
  why: HTML alone still shows everything. It just isn't something you'd enjoy looking at.
---
There are two salons on Bimpe's street.

They charge the same price. Both of them can braid very well. But one has old brown walls and a bulb that keeps blinking. The other has clean white walls, a big mirror, and soft yellow light.

Which one would you enter?

You haven't touched their work yet. You don't know who has the better hands. But your eyes already chose.

(The one with the blinking bulb is Bimpe's. She has the best hands on that street, and for a long time she couldn't understand why people walked past her door.)

**Websites are like that too.** People decide in a few seconds whether to stay or leave, before they've read one sentence.

## The painter

In the HTML course we talked about three workers who build a website. HTML is the bricklayer. **CSS is the painter.**

HTML says: *"This is a title."*
CSS says: *"Then make it purple, make it big, and give it some space to breathe."*

The letters stand for *Cascading Style Sheets*. You won't need to say that to anybody. The only word that matters there is **style**.

<figure><img src="../img/lessons/before-after.svg" alt="The same salon page twice. On the left it is plain black text. On the right it has colour, space and a button" width="720" height="380"><figcaption>The same words, in the same order. Only the CSS is different.</figcaption></figure>

Look at the two pages well. Nobody changed the words, and nobody changed the prices. But one looks like somebody's homework, and the other looks like a business.

## You already know how to do this

When you dress for a wedding, you make many small choices. This colour goes with that one. This is too tight. This needs a belt.

CSS is the same kind of thinking. You look, you change one small thing, you look again. *Is it better? No? Put it back.* That's truly how professionals work. They're not calculating. They're looking.

## Touch it

Here's Bimpe's page. Find the word `purple`, remove it, and write `green`. Then try `orange`.

```live
<style>
  h1 {
    color: purple;
  }
</style>

<h1>Bimpe's Braids</h1>
<p>Open every day except Sunday.</p>
```

Don't worry about the brackets and the dots yet. The next lesson takes them one at a time. Just enjoy being the painter for a minute.

<details class="think"><summary>Think about it: what's one website or app that you enjoy looking at? What do you like about it?</summary><p>Is it the colour? The space? The way the letters look? Keep that picture in your mind. When you're not sure what to do in this course, look at it again.</p></details>

## Do I need to know HTML first?

A little, yes. You can't paint a wall that isn't there. If you've finished the first session of our HTML course, you know enough. If you haven't, go and do it, then come back. The paint will wait for you.

<p class="keep"><b>Keep this one</b> HTML is what's on the page. CSS is how it looks.</p>
