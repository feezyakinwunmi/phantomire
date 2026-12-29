---
title: 'Rows and columns together: grid'
summary: Bimpe has 48 photos of her work. A bench can't hold a wall.
order: 13
level: 3
minutes: 7
hook: The photos are up. Now she wants a small "NEW" sticker on the corner of one of them. It flies away.
challenge:
  task: Make a gallery that chooses its own number of columns, with the first photo twice as wide on a laptop.
  start: |
    <style>
      * { box-sizing: border-box; }
      body { margin: 0; padding: 16px; }
      .photo { background: #cfd8e3; height: 120px; }
    </style>
    <div class="gallery">
      <div class="photo first"></div>
      <div class="photo"></div>
      <div class="photo"></div>
      <div class="photo"></div>
      <div class="photo"></div>
    </div>
  checks:
    - say: The gallery is a grid
      find: .gallery
      prop: display
      is: ^grid$
    - say: The number of columns is automatic
      source: repeat\(\s*auto-(fit|fill)\s*,\s*minmax\(
    - say: Three or more in a row on a laptop
      find: .photo
      row: 3
      width: 900
    - say: A gap between photos
      find: .gallery
      prop: column-gap
      min: 8
    - say: The first photo covers two columns
      find: .first
      wider: .photo:last-child
      min: 1.8
      width: 900
    - say: Nothing spills off a phone
      find: body
      fits: true
      width: 360
quiz:
  - q: 'What does grid-template-columns: 1fr 1fr 1fr make?'
    options:
      - Three equal columns
      - Three rows
      - One column
    answer: 0
    why: fr is a share of the free space. Three equal shares, three equal columns.
  - q: When is grid a better choice than flexbox?
    options:
      - For one line of buttons
      - When rows and columns must line up
      - Never
    answer: 1
    why: Flexbox handles one direction. Grid handles both.
  - q: What does repeat(auto-fit, minmax(200px, 1fr)) do?
    options:
      - Makes 200 columns
      - Fits as many columns of at least 200px as there is room for
      - Repeats the page
    answer: 1
    why: The number of columns changes with the screen, and you write no extra code.
  - q: How do you make one item cover two columns?
    options:
      - 'grid-column: span 2'
      - 'width: 2'
      - 'columns: 2'
    answer: 0
    why: span counts how many tracks the item covers.
---
Bimpe wanted a gallery. Forty-eight photos, in neat rows *and* neat columns, like a crate of eggs.

She tried it with flex. The first row was fine. But in the last row there were only two photos, so they stretched, and nothing lined up with what was above it.

"You're using a bench for something that needs a **crate**," said Amaka.

## The egg crate

```live
<style>
  .crate {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 10px;
  }

  .crate div { background: #0b6e4f; color: white; padding: 16px; }
</style>

<div class="crate">
  <div>1</div> <div>2</div> <div>3</div>
  <div>4</div> <div>5</div> <div>6</div>
</div>
```

It's just like flex: you write it on the **parent**. Then you say how many columns you want, and how wide each one is.

What's `1fr`? It means **one share**. *Fr* is short for *fraction*.

Imagine that there's ₦900 to be shared. `1fr 1fr 1fr` means that three people get one share each, so ₦300 each. Now try `2fr 1fr 1fr` in the box. The first person gets two shares, and the others get one each.

Try `100px 1fr` too. *"The first one gets exactly 100. The other takes everything that's left."*

## The line that thinks for you

Three columns are lovely on a laptop. On Alhaji's phone, each photo would be the size of a stamp.

So do you write one thing for phones and another for laptops? You can. But look at this one:

```live
<style>
  .crate {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 10px;
  }

  .crate div { background: #0b6e4f; color: white; padding: 16px; }
</style>

<div class="crate">
  <div>Knotless</div> <div>Cornrows</div> <div>Twists</div> <div>Locs</div>
</div>
```

It looks frightening, but it's only one sentence. Let's say it in English:

> *"Fit **as many columns as you can**. Each one should be **at least 120**. Then **share what's left** equally."*

- `repeat(auto-fit, …)` is *as many as you can fit*.
- `minmax(120px, 1fr)` is *at least 120, and at most one equal share*.

<figure><img src="../img/lessons/grid-fit.svg" alt="The same six photos on a phone in two columns, on a tablet in three, and on a laptop in six" width="720" height="350"></figure>

On a phone you may get two. On a tablet, four. On a laptop, six. You wrote it **once**, and it counts for itself, on screens that haven't even been invented yet.

If you copy only one line from this whole course into your notebook, let it be that one.

## Let one be bigger

The first photo is her best work ever, so she wants it to take two places:

```css
.first { grid-column: span 2; }
```

*Span two* means *"cover two columns"*. It's `colspan` from the tables in HTML, wearing better clothes.

Be careful with it on small phones. If there's only room for **one** column and you ask for two, it'll stick out of the door. So choose a minimum that's small enough for two to fit.

## Bench or crate?

- **Things in one line?** A header, some buttons, some tags. **Flex**, the bench.
- **Rows and columns that must line up?** Photos, products, prices. **Grid**, the crate.

And you'll nearly always use both. There's a crate of cards, and inside each card there's a small bench.

<details class="think"><summary>Bench or crate? A football league table of twelve club logos. The price and the "Buy" button at the bottom of a card. A calendar.</summary><p>The logos: crate. The price and the button: bench, they're just two things in a line. The calendar: definitely a crate, with seven columns. Once you've asked this question ten times, you'll stop needing to ask it.</p></details>

<p class="keep"><b>Keep this one</b> Bench for a line, crate for rows and columns. And <code>repeat(auto-fit, minmax(120px, 1fr))</code> counts the columns for you.</p>
