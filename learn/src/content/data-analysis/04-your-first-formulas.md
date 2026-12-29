---
title: Your first formulas
summary: Six words that answer most everyday questions.
order: 4
level: 1
minutes: 13
challenge:
  task: Write formulas for this table. The headings are in row 1.
  table:
  - - Item
    - Quantity
    - Price
  - - Exercise book
    - '40'
    - '350'
  - - Pen
    - '100'
    - '150'
  - - Maths set
    - '12'
    - '1800'
  - - Bag
    - '5'
    - '9500'
  fields:
  - label: A formula for the money from exercise books, in D2
    rows: 1
  - label: A formula for the total quantity of everything sold
    rows: 1
  - label: A formula for the highest price
    rows: 1
  - label: A formula for the average price
    rows: 1
  - label: How much money came in altogether? Work it out
    rows: 1
  checks:
  - say: The first one multiplies quantity by price
    field:
    - 1
    formula: ^=(B2\*C2|C2\*B2|PRODUCT\(B2[:,]C2\))$
  - say: The total quantity is right
    field:
    - 2
    formula: ^=SUM\(B2:B5\)$
  - say: The highest price is right
    field:
    - 3
    formula: ^=MAX\(C2:C5\)$
  - say: The average is right
    field:
    - 4
    formula: ^=AVERAGE\(C2:C5\)$
  - say: The total money is right
    field:
    - 5
    equals: 98100
quiz:
- q: What must every formula start with?
  options:
  - A letter
  - '='
  - A bracket
  answer: 1
  why: Without it, the sheet thinks you're typing words.
- q: What does =SUM(D2:D50) do?
  options:
  - Adds everything from D2 to D50
  - Adds only D2 and D50
  - Counts the cells
  answer: 0
  why: The colon means "from, to". A comma would mean only those two.
- q: What does COUNT do with a cell that holds text?
  options:
  - Counts it
  - Skips it
  - Breaks
  answer: 1
  why: COUNT counts numbers. COUNTA counts anything that isn't empty.
- q: You copy =B2*C2 down one row. What does it become?
  options:
  - =B2*C2
  - =B3*C3
  - =B2*C3
  answer: 1
  why: It moves with the row. That's why one formula can fill a thousand rows.
---
A formula is a question you ask the sheet. It starts with `=`.

| Formula | Question |
|---|---|
| `=SUM(E2:E9)` | What do they add up to? |
| `=AVERAGE(E2:E9)` | What is the average? |
| `=MAX(E2:E9)` | What is the biggest? |
| `=MIN(E2:E9)` | What is the smallest? |
| `=COUNT(E2:E9)` | How many numbers are there? |
| `=COUNTA(A2:A9)` | How many cells aren't empty? |

`E2:E9` means *from E2 to E9*.

## Do it once, copy it down

To multiply two cells in the same row, use `*`:

```text
=E2*F2
```

Then pull the small square at the corner of the cell down. Row 3 gets `=E3*F3`, row 4 gets `=E4*F4`. The sheet moves the addresses for you.

## When it must not move

Say the delivery fee is in `H1` and you want it in every row. Lock it with dollar signs:

```text
=E2*F2+$H$1
```

`$H$1` stays the same wherever you copy it. Forgetting this is one of the most common spreadsheet mistakes in offices.

## Reading errors

| You see | It means |
|---|---|
| `#DIV/0!` | You divided by zero or an empty cell |
| `#VALUE!` | There's text where a number should be |
| `#REF!` | You deleted a cell the formula needs |
| `#NAME?` | You misspelt the formula |
| `####` | The column is too narrow. Widen it |
