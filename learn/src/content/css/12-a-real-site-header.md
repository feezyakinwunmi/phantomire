---
title: The strip at the top
summary: Name on the left, button on the right. It sounds simple. Bimpe used forty-one space bars.
order: 12
level: 3
minutes: 6
hook: A bench is for one row. But what about a wall full of photos?
challenge:
  task: 'Build the header: logo left, links in the middle of the spare space, button on the far right.'
  start: |
    <style>
      * { box-sizing: border-box; }
      body { margin: 0; }
      ul { list-style: none; margin: 0; padding: 0; }

      /* Write your CSS here */
    </style>
    <header class="top">
      <a class="logo" href="#">Suya Spot</a>
      <nav>
        <ul class="links">
          <li><a href="#">Menu</a></li>
          <li><a href="#">Find us</a></li>
        </ul>
      </nav>
      <a class="btn" href="#">Order</a>
    </header>
  checks:
    - say: Logo, links and button share one row
      find: .top > *
      row: 3
      width: 900
    - say: They are lined up through the middle
      find: .top
      prop: align-items
      is: ^center$
    - say: The logo is near the left edge, but not touching it
      find: .logo
      box: left
      min: 12
      max: 60
      width: 900
    - say: The button is near the right edge
      find: .btn
      box: right
      min: 840
      max: 888
      width: 900
    - say: The menu links are side by side
      find: .links li
      row: 2
      width: 900
    - say: With space between them
      find: .links
      prop: column-gap
      min: 12
    - say: It still fits a phone
      find: body
      fits: true
      width: 340
quiz:
  - q: Which value pushes the first item left and the last item right?
    options:
      - space-between
      - center
      - stretch
    answer: 0
    why: The spare room goes between the items.
  - q: 'What does margin-left: auto do to a flex item?'
    options:
      - Centres it
      - Takes all the spare space, pushing it to the right
      - Nothing
    answer: 1
    why: Auto margins absorb the free space. It is a handy way to push one item away.
  - q: 'What does flex: 1 mean?'
    options:
      - Take a share of the free space
      - Be one pixel wide
      - Appear first
    answer: 0
    why: 'Items with flex: 1 grow equally to fill what is left.'
  - q: A logo and links have different heights and look uneven. What fixes it?
    options:
      - 'align-items: center'
      - 'justify-content: center'
      - 'gap: 0'
    answer: 0
    why: It lines up their middles.
---
Every website has it. The strip at the top with the name on one side, and the menu on the other.

Bimpe wanted the salon's name on the left, and *Book* on the far right. She pressed the space bar forty-one times. You know what the browser thinks about that.

"You already have a bench," said Amaka. "Use it."

## Step one: one at each end

```live
<style>
  .top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 20px;
    background: #14121c;
  }

  .top a { color: white; text-decoration: none; }
</style>

<header class="top">
  <a href="#">Bimpe's Braids</a>
  <a href="#">Book</a>
</header>
```

**`space-between`** sends the first one to the left wall, the last one to the right wall, and shares out what's in the middle.

And **`align-items: center`**? The name may have big letters, and the button may be small. Without that line they'd look uneven, like two people taking a photo when one of them is standing on a stone. With it, their middles agree.

That's a real website header. You've built it. It took two lines.

## Step two: a bench on the bench

Now she wants some links as well: *Styles, Prices, Find us.*

The links are a small list of their own. So the list sits on the big bench as **one person**. And inside, it has its **own little bench**:

```css
.links {
  display: flex;
  gap: 20px;
}
```

<figure><img src="../img/lessons/header-flex.svg" alt="A header strip. The name, the group of links and the button sit on one big bench, and the links have a small bench of their own inside" width="720" height="310"></figure>

Boxes inside boxes, and each one takes care of its own children. That's not only how headers are built. It's how *everything* is built. If a layout ever frightens you, look for the benches.

## Step three: push only one person away

Sometimes you don't want them spread out. You want the name and the links together on the left, and only the button far away on the right.

```live
<style>
  .top { display: flex; gap: 16px; align-items: center; padding: 12px; background: #eeeeee; }
  .last { margin-left: auto; }
</style>

<header class="top">
  <b>Bimpe's</b>
  <span>Styles</span>
  <span>Prices</span>
  <span class="last">Book</span>
</header>
```

**`margin-left: auto`** means, *"All the space that's left? Put it on **my** left."* So it pushes everybody away and ends up at the far wall. You know that person at a party.

One more that you'll see: **`flex: 1`** on an item means *"I'll take a share of the free space."* If only one person says it, that person stretches to fill the whole gap.

## And on Alhaji's phone?

Two short links will fit. Six won't. You have some honest choices:

- Let them wrap onto a second row.
- Let them slide sideways inside their own little box, but not the whole page.
- **Have fewer links.** This is usually the best one, and nobody likes to hear it.

Many sites hide everything behind three small lines ☰. It needs some JavaScript, and it has a problem: people don't press what they can't see. So don't hide your most important one there.

<details class="think"><summary>Think about it: if a visitor could press only ONE thing in your header, what should it be?</summary><p>For Bimpe, it's Book. For Iya Bola, it's Order. For a school, it may be Fees or Admission. When you know the answer, give that one the loud button, and let it stay visible on every screen, even the smallest one.</p></details>

<p class="keep"><b>Keep this one</b> space-between sends them to both walls. margin-left: auto pushes one away. And a bench can sit on a bench.</p>
