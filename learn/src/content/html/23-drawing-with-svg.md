---
title: Drawing with code
summary: SVG pictures are written, not photographed. They stay sharp at any size and weigh almost nothing.
order: 23
level: 4
minutes: 11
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
## A sheet of graph paper

```live
<svg viewBox="0 0 200 100" width="300" role="img" aria-label="A purple box and a yellow circle">
  <rect x="10" y="10" width="80" height="80" fill="#3a1163"/>
  <circle cx="150" cy="50" r="40" fill="#f5b52e"/>
</svg>
```

`viewBox="0 0 200 100"` is your graph paper: 200 squares across and 100 down. The first two zeros are the top left corner. **Down is positive**, which feels strange at first.

`width="300"` is the size on the page. Change it to `600`. The drawing grows and stays perfectly sharp, because the browser draws it again.

## The shapes

| Shape | What it needs |
|---|---|
| `<rect>` | `x`, `y`, `width`, `height`. Add `rx` for round corners |
| `<circle>` | `cx`, `cy` for the centre, `r` for the size |
| `<line>` | `x1`, `y1`, `x2`, `y2` and a `stroke` |
| `<polygon>` | A list of `points` |
| `<text>` | `x`, `y` and the words |

`fill` is the inside colour. `stroke` is the outline, and `stroke-width` is how thick it is.

## Later means on top

```live
<svg viewBox="0 0 120 120" width="200" role="img" aria-label="A house">
  <rect x="25" y="55" width="70" height="55" fill="#f5b52e"/>
  <polygon points="15,58 60,18 105,58" fill="#3a1163"/>
  <rect x="50" y="78" width="20" height="32" fill="#3a1163"/>
</svg>
```

Move the door to the first line inside the `<svg>`. It vanishes, because the wall is now painted over it.

Then add a window and a sun.

## Curves

Real logos use `<path>`, which looks like this: `d="M10 80 C40 10 65 10 95 80"`. Nobody types those by hand. You draw in Figma or Inkscape and export an SVG.

## Two ways to use one

- **In your HTML**, as above. You can change its colours with CSS.
- **As a file**, `<img src="logo.svg" alt="Bright Path Lessons">`. Tidier when you use it on many pages.
