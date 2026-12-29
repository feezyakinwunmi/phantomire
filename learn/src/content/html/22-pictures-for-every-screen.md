---
title: Pictures for every screen
summary: Send a small photo to a small phone and a large one to a laptop, so nobody wastes data.
order: 22
level: 4
minutes: 11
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
A laptop may need a photo 1600 pixels wide. A small phone needs 400. Send the big one to everybody and phone users pay for pixels they'll never see.

## The same photo in several sizes

Save the photo three times, then list all of them:

```html
<img
  src="market-800.webp"
  srcset="market-400.webp 400w,
          market-800.webp 800w,
          market-1600.webp 1600w"
  sizes="(max-width: 700px) 100vw, 50vw"
  alt="Traders setting up stalls at sunrise"
  width="1600" height="1000">
```

- `srcset` lists the files and **how wide each file is**. `400w` means 400 pixels wide.
- `sizes` says **how much room the picture will get**. Here it's the full screen on phones (`100vw`) and half the screen on anything bigger (`50vw`).
- `src` is for old browsers that don't understand the rest.

The browser does the maths. You never choose a file yourself.

## A phone needs more than you think

Many phones pack two or three dots into each pixel of space. A phone 400 wide may choose the 800 file so the photo looks sharp. That's correct.

## A different picture

Sometimes a small screen needs another crop. A wide group photo becomes tiny faces on a phone. Use `<picture>`:

```html
<picture>
  <source media="(max-width: 600px)" srcset="team-tall.webp">
  <img src="team-wide.webp" alt="Our team of six at the new shop"
       width="1600" height="700">
</picture>
```

The browser reads from the top and takes the first `<source>` that fits. The `<img>` comes last and is always needed.

## Newer file types

```html
<picture>
  <source type="image/avif" srcset="bag.avif">
  <source type="image/webp" srcset="bag.webp">
  <img src="bag.jpg" alt="A blue Ankara bag" width="800" height="800">
</picture>
```

A browser that understands AVIF takes the smallest file. The rest move down the list.

## Is it worth the trouble?

For your main photo and any page with many pictures, yes. For a small logo, no.
