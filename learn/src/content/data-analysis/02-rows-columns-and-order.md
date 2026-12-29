---
title: Rows, columns and order
summary: Set the table out properly and half of the work disappears.
order: 2
level: 1
minutes: 12
challenge:
  task: This seller writes everything in one line. Design a proper table for it.
  table:
  - - What she wrote
  - - Mon - Bisi took 2 wigs 45k each, paid half
  - - 'Tues: 1 wig Ngozi 50,000 paid'
  - - tuesday Bisi balance paid
  fields:
  - label: Your column names, one on each line
    rows: 7
    hint: Date
  - label: What does one row mean in your table?
    rows: 1
  - label: Write Ngozi's sale as one row, with | between the values
    rows: 2
  - label: Which details are missing from her notes?
    rows: 2
  checks:
  - say: Five columns or more
    field:
    - 1
    minLines: 5
  - say: There is a date
    field:
    - 1
    text: \b(date|day)\b
  - say: There is a quantity
    field:
    - 1
    text: \b(quantity|qty|how many|number)
  - say: And a price of its own
    field:
    - 1
    text: \b(price|cost|amount)
  - say: There is a customer
    field:
    - 1
    text: \b(customer|name|buyer|client)
  - say: And what was paid
    field:
    - 1
    text: \b(paid|pay|payment|balance|owed|owing)
  - say: You know what a row is, in 3 words or more
    field:
    - 2
    minWords: 3
  - say: Ngozi's row has 50000 as a plain number
    field:
    - 3
    text: (^|[^\d,])50000([^\d]|$)
  - say: The values are separated
    field:
    - 3
    text: \|[^|]*\|
  - say: You noticed something missing
    field:
    - 4
    minWords: 3
quiz:
- q: What should one row hold?
  options:
  - One thing, such as one sale
  - A whole month
  - A colour
  answer: 0
  why: One row, one record. One column, one kind of detail.
- q: Why not write "3 bags, ₦4,500" in one cell?
  options:
  - It's too long
  - The computer can't add text
  - It looks bad
  answer: 1
  why: Put the quantity in one column and the price in another.
- q: Which cell is in column B, row 4?
  options:
  - 4B
  - B4
  - (2,4)
  answer: 1
  why: The letter first, then the number.
- q: Someone marks unpaid customers with red cells. What is the problem?
  options:
  - Nothing
  - A formula can't read a colour. Use a column that says Paid or Unpaid
  answer: 1
  why: If it matters, it should be a value.
---
A computer reads your table exactly as you wrote it. It won't guess.

## Three rules

1. **One row is one thing.** One sale, one student, one visit.
2. **One column is one kind of detail.** Date, name, quantity, price.
3. **One cell is one value.** `2`, not `2 bags`.

| Date | Customer | Item | Quantity | Price | Paid |
|---|---|---|---|---|---|
| 2027-01-11 | Sade | Shoe | 2 | 45000 | 45000 |
| 2027-01-12 | Uche | Shoe | 1 | 48000 | 48000 |

## Small habits that save hours

- **Headings in row 1**, one row only.
- **No empty rows** in the middle.
- **Numbers are only numbers.** Type `45000`, then use *Format* to show ₦45,000.
- **One way to write dates.** `2027-01-11` can't be misread.
- **One spelling.** "LASU", "Lasu" and "lasu " become different schools.
- **Don't use colour as information.** Add a column.
- **Don't merge cells.** It breaks sorting and formulas.

## Cell addresses

Columns have letters, rows have numbers. `B4` is column B, row 4. `B2:B10` means from B2 down to B10. You'll use these in every formula.
