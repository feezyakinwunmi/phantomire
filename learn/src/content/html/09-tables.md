---
title: 'Tables: rows and columns'
summary: '"Like the one in the bank," said Iya Bola. She meant the paper with lines.'
order: 9
level: 2
minutes: 7
hook: Real price lists are stubborn. Some boxes need to stretch, and there's a trick to it.
challenge:
  task: Turn these prices into a table that makes sense when read aloud.
  start: |
    <!--
      Repairs, prices in naira
      Phone    Screen   Battery
      Samsung  25,000   12,000
      Tecno    15,000   8,000
    -->
  checks:
    - say: A caption
      find: table > caption
      text: \S+
    - say: Three column headings in thead
      find: thead th[scope="col"]
      text: \S+
      count: 3
    - say: Each phone is a row heading
      find: tbody th[scope="row"]
      text: Samsung
    - say: Tecno too
      find: tbody th[scope="row"]
      text: Tecno
    - say: Four prices in normal cells
      find: tbody td
      text: \d
      count: 4
      exact: true
quiz:
  - q: What does <tr> make?
    options:
      - A row
      - A column
      - A title
    answer: 0
    why: TR means table row. You build a table one row at a time.
  - q: Which tag is for a heading cell?
    options:
      - <td>
      - <th>
      - <h2>
    answer: 1
    why: TH means table heading. TD, table data, is for normal cells.
  - q: Should you use a table to put a photo beside some text?
    options:
      - 'Yes'
      - No, use CSS for layout
    answer: 1
    why: Tables are for data. Layout tables are hard to use on phones and confuse screen readers.
  - q: Your table has 2 headings but 3 cells in each row. What is wrong?
    options:
      - A heading is missing
      - Nothing
      - Tables need 4 columns
    answer: 0
    why: Each column needs its own heading, or people cannot tell what the third one means.
---
"I want people to see the food on this side," said Iya Bola, moving her hand down, "and the price on this side. With lines. Like the one in the bank."

Bola tried it with spaces. You remember what the browser thinks about spaces.

What she was describing is a **table**. Rows go across, and columns go down.

## You build it one row at a time

```live
<table border="1">
  <tr>
    <th>Food</th>
    <th>Price</th>
  </tr>
  <tr>
    <td>Jollof rice</td>
    <td>₦1,500</td>
  </tr>
  <tr>
    <td>Amala and ewedu</td>
    <td>₦1,800</td>
  </tr>
</table>
```

It looks like a lot of letters, but there are only four:

<figure><img src="../img/lessons/table.svg" alt="A small price table with one row marked tr, a heading box marked th, and a normal box marked td" width="720" height="330"></figure>

- `<table>` is the whole thing.
- `<tr>` is one **row**. *Table row.*
- `<th>` is a **heading** box. *Table heading.* It comes out bold.
- `<td>` is a normal box. *Table data.*

Think about how you'd draw it on paper if you could only move from left to right. You finish the first row. You go down. You finish the second row. That's exactly how you write it.

(`border="1"` is an old trick, just so we can see the lines. On a real page, the painter draws them.)

## Every column needs a name

Add a third box to one of the rows up there. `<td>Available</td>`. Now look at it. It's just standing there with nothing on top. People will ask, "What's this one for?"

If your rows have three boxes, you need three headings. Count them.

## The well-dressed version

When a table gets longer, dress it properly:

```live
<table border="1">
  <caption>What we cook this week</caption>
  <thead>
    <tr>
      <th scope="col">Day</th>
      <th scope="col">Special</th>
      <th scope="col">Ready by</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Friday</th>
      <td>Ofada</td>
      <td>12pm</td>
    </tr>
    <tr>
      <th scope="row">Saturday</th>
      <td>Pounded yam</td>
      <td>1pm</td>
    </tr>
  </tbody>
</table>
```

- `<caption>` is the table's title.
- `<thead>` is its head, and `<tbody>` is its body. Like a person.
- `scope` says which way a heading is looking. *Day* looks **down** its column. *Friday* looks **across** its row.

Why bother with `scope`? Imagine someone reading this table to you over the phone. "Pounded yam." Pounded yam *when*? With scope, the program that reads pages aloud can say, "Saturday, Special, Pounded yam." Now it makes sense.

## What a table is not for

Bola got excited, and used a table to put the picture on the left and some words on the right.

"That's not a table," said Amaka. "You're not showing rows and columns of facts. You're arranging furniture. That's for the painter."

On a phone it goes wrong very quickly, and it confuses the reading program. **Tables are for facts. CSS is for arranging.**

Also keep them small. A phone fits three or four thin columns. If yours needs eight, split it.

<details class="think"><summary>Think about it: which of these is a real table? A class timetable. A list of your hobbies. The league positions. A photo beside a paragraph.</summary><p>The timetable and the league. They have rows and columns, and every box means something because of the heading above it and the name beside it. The hobbies are a list. The photo beside a paragraph is furniture.</p></details>

<p class="keep"><b>Keep this one</b> tr is a row, th is a heading, td is a box. Every column needs a name, and tables are for facts, not for furniture.</p>
