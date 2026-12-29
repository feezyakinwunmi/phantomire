---
title: Images
summary: Show the food, the room or the dress. Then make sure the picture loads fast on a weak network.
order: 5
level: 1
minutes: 14
challenge:
  task: 'Prepare two pictures: the main plate at the top, and one far down the page.'
  start: |
    <img src="img/plate.svg">
    <h2>Our kitchen</h2>
    <img src="img/plate.svg">
  checks:
  - say: Both pictures have a useful description
    find: img[alt]
    count: 2
    alt: 10
  - say: Both have their real size, 600 by 400
    find: img[width="600"][height="400"]
    count: 2
  - say: Only the second waits to load
    find: h2 ~ img[loading="lazy"], h2 ~ figure img[loading="lazy"]
    count: 1
    exact: true
  - say: The first does not wait
    find: img[loading="lazy"]
    count: 1
    exact: true
  - say: One is in a figure with a caption
    find: figure img ~ figcaption
    text: \S+
quiz:
- q: What is alt text for?
  options:
  - The caption under the picture
  - Describing the picture for people who cannot see it
  - The name of the photographer
  answer: 1
  why: Screen readers say it aloud, and it appears when the picture fails to load.
- q: Your photo is 6MB. What should you do?
  options:
  - Make it smaller before uploading
  - Upload it as it is
  - Set width to 100
  answer: 0
  why: Setting width only makes it look small. The visitor still downloads the full 6MB.
- q: Why give width and height?
  options:
  - The picture will not show without them
  - The page keeps the space, so it does not jump while loading
  answer: 1
  why: The browser saves a space of the right shape before the picture arrives.
- q: A picture is only decoration. What should alt be?
  options:
  - Left out completely
  - alt=""
  - alt="decoration"
  answer: 1
  why: An empty alt tells screen readers to skip it. Leaving it out makes some read the file name.
---
The `<img>` tag shows a picture. It has no closing tag.

```live
<img src="img/plate.svg" alt="Jollof rice with fried plantain and an egg" width="600" height="400">
```

| Attribute | Its job |
|---|---|
| `src` | Where the picture is |
| `alt` | Describes it in words |
| `width` and `height` | The real size of the picture, so the page saves room for it |

## Write alt text like a phone call

Imagine describing the picture to a friend on a call. "Jollof rice with fried plantain and an egg" works. "Image1" doesn't.

If a picture is only decoration, write `alt=""`. Screen readers will skip it.

## Respect people's data

A photo straight from a phone can be 4MB or more. Ten of those cost your visitor 40MB, and many will leave before the page loads.

Before you upload:

1. **Resize it.** Around 1200 pixels wide is plenty for most pages.
2. **Compress it.** The free tool at squoosh.app does this in your browser.
3. **Choose the right type.** Use WebP or JPG for photos, PNG for screenshots, and SVG for logos.

Try to keep each photo under 200KB.

For pictures far down the page, tell the browser to wait until they're needed:

```html
<img src="hall.webp" alt="The main hall set for 200 guests"
     width="1200" height="800" loading="lazy">
```

## A picture with a caption

```live
<figure>
  <img src="img/plate.svg" alt="Jollof rice with fried plantain and an egg" width="600" height="400">
  <figcaption>Our student plate, ₦1,800</figcaption>
</figure>
```

## Whose picture is it?

Finding a photo on Google doesn't make it free to use. Take your own, ask the owner, or use a free library such as Unsplash or Pexels. For a real business, your own phone photo in good daylight beats a stock photo.

## Your turn

This picture has no description and its size is missing. The file is 600 by 400. Fix it, then add a caption.

```live
<img src="img/plate.svg">
```
