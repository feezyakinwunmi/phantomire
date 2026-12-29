---
title: Drawing with words
summary: Segun discovers he can draw a danfo without a pencil. Nobody gets any work done that day.
order: 23
level: 4
minutes: 7
hook: What if people want answers, but you don't want a very long page? Hide them, politely.
challenge:
  task: 'Draw a simple Nigerian flag with a label: three equal bars, green, white, green.'
  start: |
    <svg width="300">

    </svg>
  checks:
    - say: A viewBox of 300 by 150
      find: svg[viewBox="0 0 300 150"]
    - say: Three bars, each 100 wide and 150 high
      find: svg rect[width="100"][height="150"]
      count: 3
      exact: true
    - say: The middle bar starts at 100
      find: svg rect[x="100"]
      count: 1
      exact: true
    - say: The last bar starts at 200
      find: svg rect[x="200"][fill]
      count: 1
      exact: true
    - say: The middle bar is white
      find: svg rect[x="100"][fill="white" i], svg rect[x="100"][fill="#fff" i], svg rect[x="100"][fill="#ffffff" i]
    - say: People who cannot see it hear what it is
      find: svg[role="img"][aria-label], svg[role="img"] > title
    - say: A text label inside the drawing
      find: svg > text[x][y]
      text: \S+
quiz:
  - q: In viewBox="0 0 100 50", what is 50?
    options:
      - The height of the drawing area
      - The width
      - The size on the screen
    answer: 0
    why: The four numbers are left, top, width and height.
  - q: What is a circle's r?
    options:
      - Its colour
      - The distance from its centre to its edge
      - Its position
    answer: 1
    why: R is the radius. Cx and cy place the centre.
  - q: Which picture should be an SVG?
    options:
      - A photo of a wedding
      - A logo
      - A screenshot of a video
    answer: 1
    why: SVG suits shapes and flat colours. Photos need WebP or JPG.
  - q: Two shapes overlap. Which one is on top?
    options:
      - The first in the code
      - The last in the code
      - The bigger one
    answer: 1
    why: Shapes are painted in order, like layers of paint.
---
"You can *type* a drawing?" said Segun.

This was a mistake. Amaka had only wanted to show Bola how logos are made. Segun pulled up a chair and didn't stand up for three hours.

```live
<svg viewBox="0 0 200 100" width="300" role="img" aria-label="A purple box and a yellow circle">
  <rect x="10" y="10" width="80" height="80" fill="#3a1163"/>
  <circle cx="150" cy="50" r="40" fill="#f5b52e"/>
</svg>
```

You're looking at a picture that nobody photographed. Somebody *wrote* it. It's called **SVG**.

Change `fill="#f5b52e"` to `fill="red"`. Change `r="40"` to `r="20"`. Go on, disturb it.

## It's graph paper

Do you remember graph paper from maths class? With the small squares?

`viewBox="0 0 200 100"` gives you a sheet that's **200 squares wide and 100 squares tall**. (The first two zeros just mean "start from the corner".)

<figure><img src="../img/lessons/graph.svg" alt="A sheet of graph paper. Zero is at the top left. x goes to the right and y goes down. A box and a circle are drawn on it" width="720" height="400"></figure>

To put something on it, you say how far **across** (`x`) and how far **down** (`y`).

*Down?* Yes. In maths class, up was positive. Here you start from the top left corner, like when you're reading a page, and you go down. It'll annoy you for ten minutes, then never again.

## Three shapes, and you can draw nearly anything

- **`<rect>`** is a box. Where does it start (`x`, `y`), and how big is it (`width`, `height`)? Add `rx` to make the corners round.
- **`<circle>`** Where's the middle (`cx`, `cy`), and how far is it from the middle to the edge (`r`)?
- **`<polygon>`** joins dots. You give it the points, and it connects them.

`fill` is the colour inside. `stroke` is the line around it.

Now, a house:

```live
<svg viewBox="0 0 120 120" width="200" role="img" aria-label="A house">
  <rect x="25" y="55" width="70" height="55" fill="#f5b52e"/>
  <polygon points="15,58 60,18 105,58" fill="#3a1163"/>
  <rect x="50" y="78" width="20" height="32" fill="#3a1163"/>
</svg>
```

A wall, a roof and a door. Three lines!

## The one you write last is on top

Try this. Take the **door**, which is the last line, and move it to be the *first* line inside the svg.

It disappeared! It's still there, but the wall was painted *after* it, so it's covered.

It works like stickers. The last one you stick is the one on top. If something is missing from your drawing, it's probably hiding behind something else.

## Why not just use a photo?

Change the first drawing's `width="300"` to `width="900"`. Now look at the edges. **Perfectly sharp.**

Do that with a photo, and it becomes blurry. A photo is made of dots, and you're stretching the dots. An SVG is made of *instructions*, so the browser just draws it again, bigger.

That's why **logos and icons** are SVGs. They're sharp on a phone and on a billboard, and they weigh almost nothing. (Every drawing in these lessons is one.)

But for Iya Bola's rice? You need a photo. Nobody can type jollof.

## You won't type the difficult ones

If you open a real logo, you'll see something like `d="M10 80 C40 10 65 10 95 80"`. Don't be afraid. No human being typed that. People draw it in **Figma** or **Inkscape**, and press *export*.

<details class="think"><summary>Try it: can you turn the yellow box into a danfo?</summary><p>One long yellow <code>rect</code> with <code>rx="6"</code>. Two black circles at the bottom. Two light blue boxes for the windows. A thin black line across. Segun did it in eleven minutes, then spent two hours on the sticker at the back.</p></details>

<p class="keep"><b>Keep this one</b> Graph paper, starting from the top left, going down. The last thing you write is on top. SVG for logos, photos for rice.</p>
