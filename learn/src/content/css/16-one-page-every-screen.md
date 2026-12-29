---
title: One page, every screen
summary: Start with the phone, then add for bigger screens.
order: 16
level: 4
minutes: 16
challenge:
  task: One column on a phone. From 700px, put the text and the order box side by side.
  start: |
    <style>
      * { box-sizing: border-box; }
      body { margin: 0; padding: 16px; }
      .order { background: #fff1cc; padding: 16px; }
      h1 { font-size: 26px; }
    </style>
    <div class="layout">
      <div class="text">
        <h1>Small chops for 50 guests</h1>
        <p>Puff puff, samosa, spring rolls and peppered chicken, delivered hot.</p>
      </div>
      <div class="order">
        <p>₦85,000</p>
        <p>Needs two days' notice.</p>
      </div>
    </div>
  checks:
  - say: You used a min-width media query
    source: '@media[^{]*(min-width|width\s*>=)'
  - say: On a phone, the order box is under the text
    find: .layout > *
    notRow: 2
    width: 360
  - say: At 800px they are side by side
    find: .layout > *
    row: 2
    width: 800
  - say: The text gets more room than the order box
    find: .text
    wider: .order
    min: 1.3
    width: 800
  - say: The heading is bigger on a laptop
    find: h1
    prop: font-size
    min: 34
    width: 800
  - say: But not on a phone
    find: h1
    prop: font-size
    max: 30
    width: 360
  - say: Nothing slides sideways
    find: body
    fits: true
    width: 340
quiz:
- q: What does "mobile first" mean?
  options:
  - Only phones matter
  - Write the phone design first, then add rules for bigger screens
  - Build an app first
  answer: 1
  why: The phone version is the simplest, so it is the best base to build on.
- q: 'When does @media (min-width: 700px) apply?'
  options:
  - On screens 700px or wider
  - On screens under 700px
  - Only at exactly 700px
  answer: 0
  why: min-width means "at least this wide".
- q: What must be in the HTML for media queries to work on phones?
  options:
  - The viewport meta tag
  - A script
  - Two CSS files
  answer: 0
  why: Without it, a phone pretends to be a wide screen and shrinks everything.
- q: How do you choose where to change the layout?
  options:
  - Copy the iPhone's exact width
  - Change it where your design starts to look bad
  - Always 1000px
  answer: 1
  why: New phone sizes appear every year. Your content is the better guide.
---
You don't build two websites. You build one, and teach it when to change.

```live
<style>
  .box { background: #ffe08a; padding: 16px; }

  @media (min-width: 400px) {
    .box { background: #9fe3c0; }
  }
</style>

<div class="box">
  Yellow in a narrow space, green from 400px.
</div>
```

On a laptop, the result box may already be wide enough to be green. On your phone it should be yellow, so turn it sideways.

## Phone first

Write the phone design with no media query at all. It's usually one column. Then add what bigger screens need:

```css
.layout {
  display: grid;
  gap: 16px;
}

@media (min-width: 700px) {
  .layout {
    grid-template-columns: 2fr 1fr;
  }
}
```

Doing it the other way means writing a complicated layout and then cancelling it.

## Do you need one at all?

Often not. These adapt by themselves:

- `max-width` in place of `width`
- `flex-wrap: wrap`
- `repeat(auto-fit, minmax(...))`
- `font-size: clamp(26px, 5vw, 44px)`, which means at least 26px, at most 44px, and in between it follows the screen

Use a media query when the **layout** must change, not for every small size.

## The line you must not forget

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

Without it in the `<head>`, a phone pretends to be a laptop and shows a tiny version of your page.
