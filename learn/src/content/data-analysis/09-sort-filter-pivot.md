---
title: A thousand rows, one small table
summary: 1,240 rows. "I can't read this," said Sade. Nobody can. That's why the pivot table exists.
order: 9
level: 2
minutes: 7
hook: Alhaji has two car washes and one big question. The answer that everybody can see is the wrong one.
challenge:
  task: Imagine a pivot table of these sales, with Area in the rows, Product in the columns, and the sum of Amount.
  table:
    - - Area
      - Product
      - Amount
    - - Yaba
      - Bag
      - '9000'
    - - Yaba
      - Shoe
      - '12000'
    - - Ikeja
      - Bag
      - '7000'
    - - Yaba
      - Bag
      - '9000'
    - - Ikeja
      - Shoe
      - '24000'
    - - Ikeja
      - Bag
      - '7000'
  fields:
    - label: Yaba, Bag
      rows: 1
    - label: Ikeja, Bag
      rows: 1
    - label: Total for Yaba
      rows: 1
    - label: Total for shoes
      rows: 1
    - label: The grand total
      rows: 1
    - label: One thing this small table shows that the long one hid
      rows: 2
  checks:
    - say: Yaba bags are right
      field:
        - 1
      equals: 18000
    - say: Ikeja bags are right
      field:
        - 2
      equals: 14000
    - say: Yaba's total is right
      field:
        - 3
      equals: 30000
    - say: The shoe total is right
      field:
        - 4
      equals: 36000
    - say: The grand total is right
      field:
        - 5
      equals: 68000
    - say: You found something, in 6 words or more
      field:
        - 6
      minWords: 6
quiz:
  - q: What is the danger when you sort only one column?
    options:
      - It gets separated from its rows
      - It's slow
      - Nothing
    answer: 0
    why: Bisi's name could end up beside Emeka's debt. Select the whole table.
  - q: What does a filter do to the rows it hides?
    options:
      - Deletes them
      - Hides them until you clear the filter
    answer: 1
    why: Clear it and everything is back.
  - q: What is a pivot table?
    options:
      - A table that groups and totals rows for you
      - A broken table
      - A chart
    answer: 0
    why: You choose what goes in the rows, the columns and the values.
  - q: Which question suits a pivot table?
    options:
      - What are the total sales for each area in each month?
      - What is Bola's phone number?
    answer: 0
    why: It has groups in two directions and something to add.
---
<div class="chat">
<b>Sade (Sade's Closet)</b>
<p>NGOZI</p>
<p>I arranged the names from A to Z and now Aunty Bukky's order has gone to a man in Badagry</p>
<p>He's asking me why I sent him a gown</p>
</div>

What happened? Sade had selected **only the column of names**, and sorted it. So the names moved, and everything else stayed where it was. Each person was now standing beside somebody else's order.

Press **Ctrl + Z** immediately. (On a phone, it's the arrow that bends backwards.) Then breathe.

You've got three tools for big tables. Let's take them one by one.

## Sort: put them in order

It's for when you want the biggest first, or the newest first.

The rule is simple: **click on one box inside the table, and let the sheet select everything.** The rows have to move *together*, like a family crossing the road holding hands. If it asks, "Do you want to expand the selection?", say **yes**.

## Filter: hide the others

*"Show me only Yaba, only unpaid."*

A filter is like asking a crowd, "Everybody from Yaba, please stay. The others, wait outside." They haven't gone home! They're only outside. When you clear the filter, everybody comes back in.

In Google Sheets, it's *Data*, then *Create a filter*. In Excel, it's *Data*, then *Filter*. You'll see a small button beside each heading.

If you ever think that half of your data has disappeared, don't scream. Check if there's a filter on.

## Pivot: the magic one

Sade's question was: *"What do people buy, in each area?"*

With 1,240 rows, you could write a lot of `SUMIFS`. Or you could press one button.

A **pivot table** takes your long list and squeezes it into a small table that you can read. You don't write any formula. You only tell it three things:

<figure><img src="../img/lessons/pivot.svg" alt="A long list of sales on the left. An arrow. On the right, a small table with areas down the side, products across the top, and totals inside" width="720" height="360"></figure>

- **Rows:** what do you want down the side? *Area.*
- **Columns:** what do you want across the top? *Product.*
- **Values:** what should go in the middle? *The money, added up.*

It's like sorting a big heap of laundry. You make a pile for each person, and inside each pile you separate shirts from trousers. Then you count. The pivot table does the piles for you, in one second.

Go to *Insert*, then *Pivot table*. Try it. Drag things into the wrong places and see what happens! It never touches your real data, so you can't spoil anything.

Try the small one in the practice by hand, with a pencil. Do it once with your own fingers, and for the rest of your life you'll understand what the machine is doing.

## Is it adding, or counting?

There's one small setting that has embarrassed many important people.

In *Values*, it can say **SUM** or **COUNT**. *Sum* is the money. *Count* is how many sales. Ikeja had 90 sales, and Lekki had 40. So Ikeja's the best? But Lekki was buying the *expensive* gowns. In money, Lekki was far ahead.

Neither one is wrong. They're answering different questions. Just look **twice**, so that you know which one you're reading.

<details class="think"><summary>Which tool? "Who are my ten biggest customers?"</summary><p>First a pivot table: customers in the rows, and the sum of the money in the values. One person may have bought fifteen times, and you need their total. Then sort it, biggest first, and look at the first ten. Two tools, holding hands.</p></details>

When Ngozi showed her the small table, Sade said only one word.

"*Lekki?*"

She'd never advertised there. She hadn't even been there.

<p class="keep"><b>Keep this one</b> Sort the whole table, never one column. Filters only hide. And a pivot turns a thousand rows into one small answer.</p>
