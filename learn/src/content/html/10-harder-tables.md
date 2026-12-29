---
title: Boxes that stretch
summary: Saturday has two dishes. Bola typed "Saturday" twice. His mother asked if there are two Saturdays.
order: 10
level: 2
minutes: 6
hook: The page works, but every part of it is just floating. Time to give it a head, a body and feet.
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
"Why did you write Saturday two times?" said Iya Bola. "Is there another Saturday?"

She had a point. On Saturday they cook two things. In her exercise book, she writes *Saturday* once, tall, and puts both dishes beside it.

Can HTML do that? Yes. A box can **stretch**.

## Stretching down

```live
<table border="1">
  <tr>
    <th>Day</th>
    <th>Food</th>
    <th>Ready by</th>
  </tr>
  <tr>
    <th rowspan="2">Saturday</th>
    <td>Pounded yam</td>
    <td>1pm</td>
  </tr>
  <tr>
    <td>Fried rice</td>
    <td>2pm</td>
  </tr>
</table>
```

`rowspan="2"` tells the box, *"Stand tall. Cover two rows."*

Now look very carefully at the last row. How many boxes does it have?

**Two**, not three. Because Saturday is already standing in the first place. It came down from above.

This is where everybody makes a mistake. They add a third box, and it gets pushed outside like somebody who came late to a full danfo. Try it in the box up there. Add `<td>Hello</td>` to the last row and watch it hang.

## Stretching across

Its brother is `colspan`. It stretches **across** columns.

```live
<table border="1">
  <tr><th>Day</th><th>Morning</th><th>Afternoon</th></tr>
  <tr><td>Friday</td><td>Akara</td><td>Ofada</td></tr>
  <tr><td>Sunday</td><td colspan="2">We're in church. Come tomorrow.</td></tr>
</table>
```

Sunday's message is lying down across both morning and afternoon.

<figure><img src="../img/lessons/spans.svg" alt="On the left, a tall box covering two rows, labelled rowspan. On the right, a wide box covering two columns, labelled colspan" width="720" height="330"></figure>

How do you remember which is which? **Row**span covers more **rows**. **Col**span covers more **columns**.

## Count the seats

Here's how to never get it wrong. Think of each row as a bench with a fixed number of seats. If your table has three columns, there are three seats.

- A normal box takes one seat.
- `colspan="2"` is a big person. It takes two.
- A box still coming down from the row above is already sitting there.

Every bench must be exactly full. So before you type a row, count.

## The total at the bottom

When you're adding things up, put the total in the table's feet, `<tfoot>`:

```html
<tfoot>
  <tr>
    <th scope="row">Total</th>
    <td>₦48,500</td>
  </tr>
</tfoot>
```

Head, body, feet. *Thead, tbody, tfoot.* Now it's a complete person.

## But should you?

After he learnt this, Bola stretched everything. There was one table that looked like a map of Lagos.

"It's fine," said Amaka, "but who can read it?" Stretched boxes are harder to read on a phone, and harder to read aloud. If saying *Saturday* twice is clearer, then say Saturday twice.

<details class="think"><summary>Try this: close your eyes and have someone read one box to you, with its headings. "Saturday. Food. Fried rice." Did you understand?</summary><p>If you did, your table is good. If you had to ask "wait, which day?", then it needs better headings, or less stretching. It's the best table test there is, and it's free.</p></details>

(They left *Saturday* tall. His mother likes it that way.)

<p class="keep"><b>Keep this one</b> rowspan stands tall, colspan lies down. Count the seats on every bench, including the person who came from above.</p>
