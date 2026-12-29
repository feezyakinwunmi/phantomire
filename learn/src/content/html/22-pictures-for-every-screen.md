---
title: The right picture for each phone
summary: You wouldn't send a trailer to deliver one loaf of bread.
order: 22
level: 4
minutes: 6
hook: Some pictures aren't photographs at all. You can write them, like a sentence.
challenge:
  task: A hall photo exists as hall-400.webp, hall-800.webp and hall-1600.webp. There is also a tall crop, hall-tall.webp, for phones up to 600px.
  start: |
    <img src="hall-1600.webp">
  checks:
    - say: Everything is inside a picture
      find: picture > img
      count: 1
      exact: true
    - say: The tall crop is for phones only
      find: 'picture > source[srcset="hall-tall.webp"][media="(max-width: 600px)"], picture > source[srcset="hall-tall.webp"][media="(max-width:600px)"]'
    - say: The source comes before the image
      find: picture > source + img, picture > source ~ img
    - say: All three widths are listed
      find: img[srcset*="hall-400.webp 400w"][srcset*="hall-800.webp 800w"][srcset*="hall-1600.webp 1600w"]
    - say: The browser is told how wide it will show
      find: img[sizes]
    - say: A sensible file for old browsers
      find: img[src="hall-800.webp"]
    - say: A description, and it waits until needed
      find: img[alt][loading="lazy"]
      alt: 8
    - say: Room is saved for it
      find: img[width][height]
quiz:
  - q: What does 800w mean in srcset?
    options:
      - The picture must show at 800 pixels
      - The file is 800 pixels wide
      - The file weighs 800KB
    answer: 1
    why: You tell the browser how wide each file is, and it chooses.
  - q: Who chooses which file to download?
    options:
      - You do
      - The browser, using the screen and your sizes
      - The visitor
    answer: 1
    why: It knows the screen size and sharpness, so it makes the choice.
  - q: You want a wide photo on laptops and a tall crop on phones. Which one?
    options:
      - srcset on img
      - <picture> with <source media>
      - Two img tags
    answer: 1
    why: Picture is for showing a different image. Srcset is for sizes of the same image.
  - q: What must every <picture> contain?
    options:
      - An <img>
      - A <figcaption>
      - Three sources
    answer: 0
    why: The img is what actually shows, and it holds the alt text.
---
Amaka has a big laptop. Alhaji has a small Itel phone with a crack in the corner.

They both opened the page. They both downloaded the same photo: 1600 pixels wide. On Amaka's screen it was lovely. On Alhaji's phone it was squeezed into a space the size of a matchbox.

He paid for a trailer, and it delivered one loaf of bread.

What if the page could send each person the right size?

## Let the browser pick

First you save the same photo three times: small, medium and large. Then you tell the browser about all of them:

```html
<img
  src="shop-800.webp"
  srcset="shop-400.webp 400w,
          shop-800.webp 800w,
          shop-1600.webp 1600w"
  sizes="(max-width: 700px) 100vw, 50vw"
  alt="Customers in front of Iya Bola's shop at noon"
  width="1600" height="1000">
```

This one is a bit new, so let's go slowly. There are two new words.

<figure><img src="../img/lessons/srcset.svg" alt="Three copies of a photo, small, medium and large, going to a phone, a tablet and a laptop" width="720" height="350"></figure>

**`srcset`** is the list of what's in the store. *"I have a small one, it's 400 wide. A medium one, 800. A large one, 1600."* The `w` just means "this wide". You're describing the **files**.

**`sizes`** says how much room the picture will have on the page. *"If the screen is small, up to 700, it'll fill the whole screen. If not, it'll take half."* The `vw` means *part of the screen's width*, so `100vw` is all of it, and `50vw` is half.

Then **the browser does the maths** and picks one by itself. You never choose. You just describe the store and the space, honestly.

And the plain `src`? It's for very old browsers that don't understand the rest.

## "But it picked the wrong one!"

Bola tested it on his phone. The screen is about 400 wide, but the browser took the *800* file.

"It's correct," said Amaka. "Good phones pack two or three tiny dots into every spot, so that things look sharp. It needs the extra ones."

So trust it. It knows the phone better than you do.

## Sometimes you need a *different* picture

There's one more problem. Imagine a wide photo of the whole team, twelve people in a line. On a phone, everybody's face becomes a grain of rice.

You don't want a *smaller* photo. You want a *different cut*, a tall one that's closer to the faces. For that, there's `<picture>`:

```html
<picture>
  <source media="(max-width: 600px)" srcset="team-tall.webp">
  <img src="team-wide.webp" alt="Our team of six in front of the new shop"
       width="1600" height="700">
</picture>
```

Read it like a sentence: *"If the screen is 600 or smaller, use the tall one. If not, use this."*

The browser starts from the top and takes the first one that fits. The `<img>` comes last, and **it must always be there**. It's the one that actually shows the picture, and it holds the alt text.

## Is it worth the stress?

For the big photo at the top, yes. For a page with twenty pictures of clothes, yes, your customers will thank you. For a tiny logo? Please, go and rest.

If today felt heavy, that's okay. Even developers look this one up every time. What you need to remember is that it *exists*. On the day somebody says "the page is slow on my phone", you'll know where to look.

<details class="think"><summary>Think about it: which is better for a small phone, one perfect photo that takes 40 seconds, or a smaller one that takes 2?</summary><p>The person with the 40-second photo never saw it. They'd gone. A picture that nobody waited for isn't beautiful. It's just missing.</p></details>

<p class="keep"><b>Keep this one</b> srcset lists the files, sizes describes the space, and the browser chooses. Use picture when you need a different cut, and always finish with an img.</p>
