---
title: Harder tables
summary: Cells that stretch, totals at the bottom, and tables that still make sense when read aloud.
order: 10
level: 2
minutes: 12
challenge:
  task: Build the sales table described below. Rice and drinks both belong to Saturday.
  start: |
    <!--
      Day       Item     Sold
      Saturday  Rice     40
                Drinks   65
      Sunday    Rice     30
      Total              135
    -->
    <table border="1">

    </table>
  checks:
  - say: A caption
    find: table > caption
    text: \S+
  - say: Three column headings in thead
    find: thead th[scope="col"]
    text: \S+
    count: 3
  - say: Saturday covers two rows
    find: tbody [rowspan="2"]
    text: Saturday
  - say: Saturday appears once
    find: tbody th, tbody td
    text: Saturday
    count: 1
    exact: true
  - say: Three rows in tbody
    find: tbody > tr
    count: 3
    exact: true
  - say: The total row is in tfoot
    find: tfoot tr
    text: Total[\s\S]*135
  - say: The word Total covers two columns
    find: tfoot [colspan="2"]
    text: Total
quiz:
- q: What does rowspan="3" do?
  options:
  - Makes the cell three columns wide
  - Makes the cell reach down three rows
  - Repeats the row three times
  answer: 1
  why: Rowspan goes down. Colspan goes across.
- q: A row has 4 columns. One cell has colspan="2". How many cells do you type in that row?
  options:
  - '2'
  - '3'
  - '4'
  answer: 1
  why: The wide cell takes the place of two, so three cells fill four columns.
- q: Where do totals belong?
  options:
  - <tfoot>
  - <thead>
  - <caption>
  answer: 0
  why: Tfoot holds the summary rows at the end of a table.
- q: A first cell in each row names a student. Which is best?
  options:
  - <td>
  - <th scope="row">
  - <h3>
  answer: 1
  why: It is a heading for its row, so say so with scope.
---
You can build a simple table. Real timetables and sales sheets are rarely simple.

## Reaching down: rowspan

`colspan` stretches a cell across columns. `rowspan` stretches it down rows.

```live
<table border="1">
  <tr>
    <th>Day</th>
    <th>Time</th>
    <th>Class</th>
  </tr>
  <tr>
    <th rowspan="2">Saturday</th>
    <td>10am</td>
    <td>HTML</td>
  </tr>
  <tr>
    <td>2pm</td>
    <td>CSS</td>
  </tr>
</table>
```

Look at the last row. It has only **two** cells, because Saturday already fills the first column. Forgetting this is the most common table mistake. Add a third cell there and see what happens.

## Count before you type

For any row, add up its cells, counting each `colspan` as its full width and each cell still reaching down from above. Every row must reach the same total.

## Totals

```html
<tfoot>
  <tr>
    <th scope="row">Total</th>
    <td>₦48,500</td>
  </tr>
</tfoot>
```

A long table prints its `<thead>` and `<tfoot>` on every page in some browsers, which is useful for invoices.

## Read it aloud

A screen reader says the heading before each cell: "Saturday, Time, 10am". That works only if your headings are `<th>` with the right `scope`. Close your eyes and read a cell with its headings. If it makes no sense, neither will the table.

## When not to merge

Merged cells look tidy, but they are harder to sort, read aloud and fit on a phone. If repeating the word "Saturday" in two rows is clear enough, just repeat it.
