---
title: Lists
summary: Menus, steps and price lists. If you can count the items, it probably belongs in a list.
order: 6
level: 1
minutes: 11
challenge:
  task: Write a recipe with a shopping list grouped into two parts, then the steps.
  start: |
    <h1>Indomie and egg</h1>
  checks:
  - say: An unordered list with two groups
    find: body > ul > li > ul
    count: 2
  - say: At least two things in each group
    find: ul ul > li:nth-child(2)
    text: \S+
    count: 2
  - say: Four or more steps in order
    find: ol > li
    text: \S+
    count: 4
  - say: Only li sits directly inside a list
    find: ul > :not(li), ol > :not(li)
    absent: true
  - say: No typed numbers in the steps
    find: ol > li
    text: ^\s*\d+[.)]
    absent: true
quiz:
- q: You are writing the steps to cook indomie. Which list?
  options:
  - <ul>
  - <ol>
  answer: 1
  why: The order matters, so use an ordered list.
- q: What goes directly inside a ul?
  options:
  - <li> items
  - <p> paragraphs
  - Plain text
  answer: 0
  why: Only li elements go directly inside. Put your text, links or pictures inside each li.
- q: Where does a list inside a list go?
  options:
  - Inside the li it belongs to
  - Between two li items
  - After the closing ul
  answer: 0
  why: The smaller list is part of that item, so it lives inside it.
- q: You add a step in the middle of an ol. What must you renumber?
  options:
  - Every step after it
  - Nothing
  - The first step
  answer: 1
  why: The browser counts for you. That is why you never type the numbers.
---
There are two main kinds.

**Unordered**, when the order doesn't matter:

```live
<h2>What to bring</h2>
<ul>
  <li>Your laptop</li>
  <li>A charger</li>
  <li>A notebook</li>
</ul>
```

**Ordered**, when it does:

```live
<h2>How to order</h2>
<ol>
  <li>Choose your food</li>
  <li>Send us a WhatsApp message</li>
  <li>Pay by transfer</li>
  <li>We deliver within 40 minutes</li>
</ol>
```

`<ul>` and `<ol>` wrap the list. Each item goes in an `<li>`, short for list item.

Move one of the steps above to a different place. The numbers fix themselves, which is why you should never type `1.` and `2.` by hand.

## A list inside a list

Put the second list **inside** the `<li>` it belongs to:

```live
<ul>
  <li>Rice
    <ul>
      <li>Jollof</li>
      <li>Ofada</li>
    </ul>
  </li>
  <li>Swallow
    <ul>
      <li>Amala</li>
      <li>Eba</li>
    </ul>
  </li>
</ul>
```

Notice the spaces at the start of the lines. The browser ignores them, but they show you what sits inside what. Neat code saves you when something breaks.

## Lists you don't notice

The menu at the top of most websites is really a list of links:

```live
<ul>
  <li><a href="#">Home</a></li>
  <li><a href="#">Menu</a></li>
  <li><a href="#">Contact</a></li>
</ul>
```

CSS removes the dots and lays them side by side.

## Your turn

Write the steps to get to your campus gate from the nearest bus stop. Then add a second list of three things to buy nearby.

```live
<h2>How to get here</h2>

<h2>What to buy nearby</h2>
```
