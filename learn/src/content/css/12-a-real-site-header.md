---
title: A real site header
summary: Logo on one side, links on the other. You will build this on every site.
order: 12
level: 3
minutes: 16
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
Almost every site has one. Let's build it in three steps.

## Step 1: one row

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
  <a href="#">Suya Spot</a>
  <a href="#">Order</a>
</header>
```

`space-between` sends the first left and the last right. With three items, the third floats between them.

## Step 2: a flex box inside a flex box

The links are a list. The list sits inside the header, and it can be a flex container too:

```css
.links {
  display: flex;
  gap: 20px;
}
```

Boxes inside boxes, each with its own job. That's how every layout is built.

## Step 3: push one thing away

Sometimes you want the logo and links together, and only the button on the right:

```live
<style>
  .top { display: flex; gap: 16px; align-items: center; padding: 12px; background: #eeeeee; }
  .last { margin-left: auto; }
</style>

<header class="top">
  <b>Logo</b>
  <span>Menu</span>
  <span>Find us</span>
  <span class="last">Order</span>
</header>
```

## On a phone

Two short links fit. Five don't. Options that work: let the links wrap, let them scroll sideways inside their own box, or show fewer. A hidden "hamburger" menu needs a little JavaScript, and people use it less than visible links.
