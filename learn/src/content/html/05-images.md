---
title: Pictures that don't finish people's data
summary: Bola's photo was beautiful. It was also 6MB. Alhaji's data was not happy.
order: 5
level: 1
minutes: 7
hook: The menu is getting long, and it's all in one paragraph. There's a better way to write things you can count.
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
"Put the picture of the rice," said Iya Bola. "People eat with their eyes first."

She was right, as usual.

```live
<img src="img/plate.svg" alt="Jollof rice with fried plantain and an egg" width="600" height="400">
```

The tag is `<img>`, short for *image*. Like `<br>`, it has no closing tag, because you don't put anything inside it. You only tell it things, using attributes.

**`src`** is short for *source*. *Where's the picture?* If you spell it `scr`, nothing will show. Everybody spells it `scr` at least once.

**`alt`** says in words what the picture shows. This one deserves its own story.

## Describe it to someone on the phone

Imagine you're on a call with your aunty, and you're looking at that plate. "What's there?" she asks.

You won't say *"Image 1"*. You won't say *"IMG_20270118"*. You'll say, *"Jollof rice with fried plantain and an egg."*

**That's your alt text.** It's used in two moments:

- Someone who can't see is using a program that reads the page aloud. It reads your alt.
- The network is bad and the picture refuses to load. The words show in its place.

<figure><img src="../img/lessons/alt-call.svg" alt="Bola on the phone describing a plate of food, with the words in a speech bubble" width="720" height="350"></figure>

And if a picture is only decoration, like a small flower in the corner? Write `alt=""`, with nothing inside. It means "skip this one". Don't leave alt out completely, because then some programs will read the *file name* aloud, and nobody wants to hear "I M G underscore two zero two seven".

## The day Alhaji's data finished

Bola took a photo with his phone. It was lovely. He put it on the page, and it took a full minute to open on Alhaji's phone.

"This your page has chopped my data," said Alhaji.

Bola checked. The photo was **6MB**. For one plate of rice! Your phone's camera takes very large pictures, big enough to print on a wall. A small screen doesn't need that.

"I'll just make the width smaller," said Bola, and he wrote `width="300"`.

Amaka shook her head. "You only *folded* it. It's still 6MB, and he still has to download everything before it's folded."

**You have to make the file itself smaller, before you upload it.**

1. **Resize it.** About 1200 pixels wide is plenty.
2. **Squeeze it.** Go to **squoosh.app**. It's free, and you'll see it shrink in front of you.
3. **Pick the right kind.** WebP or JPG for photos. PNG for screenshots. SVG for logos.

Try to stay under **200KB**. Bola's went from 6MB to 140KB, and nobody could see any difference.

## Then what are width and height for?

Have you ever been about to tap something on a page, and suddenly everything jumped down, and you tapped the wrong thing?

That's a picture that arrived late and pushed everything. When you write the real `width` and `height`, the browser **keeps an empty space** of the right shape while it waits. Nothing jumps.

And for pictures far down the page, you can say *"don't load this until the person gets close"*:

```html
<img src="hall.webp" alt="The hall set for 200 guests"
     width="1200" height="800" loading="lazy">
```

`lazy` is a compliment here.

## Give it a caption

```live
<figure>
  <img src="img/plate.svg" alt="Jollof rice with fried plantain and an egg" width="600" height="400">
  <figcaption>Student plate, ₦1,800</figcaption>
</figure>
```

`<figure>` holds the picture and its caption together, like a photo frame with a label.

<details class="think"><summary>Think about it: Bola finds a very fine photo of jollof on Google. Can he use it?</summary><p>No. Being on Google doesn't make it free. Somebody took it, and it belongs to them. He can take his own, ask the owner, or use a free library like Unsplash or Pexels. And honestly? His mother's real rice, near the window in the morning, sells better than a stranger's.</p></details>

<p class="keep"><b>Keep this one</b> src says where, alt says what, width and height stop the jumping. And shrink the photo before you upload it.</p>
