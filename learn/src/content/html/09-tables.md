---
title: Tables
summary: For information with rows and columns, such as a price list or a timetable. Not for arranging your page.
order: 9
level: 2
minutes: 13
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
A table is built row by row.

```live
<table border="1">
  <tr>
    <th>Service</th>
    <th>Price</th>
  </tr>
  <tr>
    <td>Haircut</td>
    <td>₦2,000</td>
  </tr>
  <tr>
    <td>Haircut and dye</td>
    <td>₦3,500</td>
  </tr>
</table>
```

- `<table>` wraps everything.
- `<tr>` is one row.
- `<th>` is a heading cell.
- `<td>` is a normal cell.

`border="1"` is an old shortcut. We use it here so you can see the lines. In real pages, CSS draws them.

## The full version

For anything longer, name the parts of the table:

```live
<table border="1">
  <caption>Class timetable, week 1</caption>
  <thead>
    <tr>
      <th scope="col">Day</th>
      <th scope="col">Topic</th>
      <th scope="col">Time</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Saturday</th>
      <td>HTML</td>
      <td>10am</td>
    </tr>
    <tr>
      <th scope="row">Sunday</th>
      <td>CSS</td>
      <td>2pm</td>
    </tr>
  </tbody>
</table>
```

`<caption>` is the table's title. `scope` tells screen readers whether a heading describes its column or its row.

## Joining cells

`colspan` makes one cell cover several columns:

```live
<table border="1">
  <tr><th>Day</th><th>Morning</th><th>Afternoon</th></tr>
  <tr><td>Friday</td><td>Practice</td><td>Project</td></tr>
  <tr><td>Saturday</td><td colspan="2">Free day</td></tr>
</table>
```

## Keep tables small

A phone screen fits about three or four short columns. If yours needs eight, split it into two tables or use headings and lists.

## Your turn

Make a table for three data plans. Give each one a size, a price and how long it lasts.

```live
<table border="1">
  <tr>
    <th>Data</th>
  </tr>
</table>
```
