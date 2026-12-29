---
title: Sort, filter, pivot
summary: Turn a thousand rows into a small table that answers the question.
order: 9
level: 2
minutes: 14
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
Six rows you can read. Six thousand you can't. These three tools are why spreadsheets rule offices.

## Sort

Puts rows in order: biggest debt first, newest order first. **Click inside the table and let it select everything.** If you sort one column alone, the names stop matching the numbers.

## Filter

Shows only what you ask for: *Area is Yaba, Status is Unpaid.* The rest is hidden, not deleted. In Google Sheets it's *Data, Create a filter*. In Excel it's *Data, Filter*.

## Pivot table

The most powerful button in the whole program. *Insert, Pivot table.* Then you drag:

- **Rows:** what you want one line for, such as Area
- **Columns:** what you want to compare, such as Product
- **Values:** what to add or count, such as Amount

| | Bag | Shoe | Total |
|---|---|---|---|
| Ikeja | ? | ? | ? |
| Yaba | ? | ? | ? |
| **Total** | ? | ? | ? |

You can practise that below. Do it by hand once, and you'll always understand what the machine is doing.

## Sum or count?

Check the value setting. *Sum of Amount* is money. *Count of Amount* is how many sales. It's easy to praise the wrong branch because of that one setting. Look twice.
