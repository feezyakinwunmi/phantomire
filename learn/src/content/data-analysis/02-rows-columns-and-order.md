---
title: A place for everything
summary: '"2 milk and bread, Mama Tola, she''ll pay Friday (she didn''t)". This was Uncle Kunle''s record book.'
order: 2
level: 1
minutes: 6
hook: The table is beautiful. But three people have been writing in it, and they can't agree on how to spell noodles.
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
Uncle Kunle proudly gave her his notebook. She opened it to the middle.

*Mon – 2 milk + bread, Mama Tola. Will pay Fri*
*Same day, the tall man 1 rice (big)*
*MAMA TOLA PAID. remaining 500*

"It's all there," he said.

And it *was* all there. He could read it. But could a computer?

## The computer reads like a stranger

You know that "the tall man" is Mr Bassey. You know that "remaining 500" is naira. The computer doesn't. It wasn't there. It reads exactly what's written, and it doesn't guess.

So we have to put things in their places. Think of a kitchen where the salt, the spoons and the matches are all in one big bag. You own everything, but you'll never find anything. Now think of one with labelled shelves.

A **table** is shelves for facts.

<figure><img src="../img/lessons/table-shelves.svg" alt="A messy note on the left becomes a neat table on the right, with a column each for date, customer, item and quantity" width="720" height="350"></figure>

## Three rules, and that's all

**1. One row is one thing.** One sale. Not one day, not one customer. If Mama Tola buys milk *and* bread, that's two rows.

**2. One column is one kind of detail.** The dates live together. The names live together. The prices live together.

**3. One box holds one thing.** Not `2 milk`. Put `Milk` in one box, and `2` in another.

Here's Monday again, after Ngozi finished with it:

| Date | Customer | Item | Quantity | Price | Paid |
|---|---|---|---|---|---|
| 2027-01-11 | Mama Tola | Milk | 2 | 900 | 1800 |
| 2027-01-11 | Mama Tola | Bread | 1 | 1200 | 700 |
| 2027-01-11 | Mr Bassey | Rice | 1 | 7000 | 7000 |

Look at the second row. The bread is ₦1,200 and she's paid ₦700. *There's* the "remaining 500"! Nobody has to remember it any more. The table knows.

## Why can't I write "3 bags, ₦4,500"?

Because the computer can't **add words**. If you write `4500`, it's a number, and it can add a thousand of them in one second. If you write `₦4,500 only`, it's a sentence. It'll look at it politely and add nothing.

So type the plain number. If you want to *see* the naira sign and the comma, use the **Format** menu. It dresses the number up, but underneath, it's still a number.

## Small habits that'll save you later

- **The headings go in row 1.** Only one row of them.
- **Don't leave empty rows in the middle.** The computer thinks that the table has finished.
- **Write dates like this: `2027-01-11`.** Year, month, day. Nobody on earth can misread it.
- **Don't use colour to mean something.** Uncle Kunle painted the people who owed him red. It's nice for the eyes, but a formula can't see red. Add a column called *Status*, and write `Paid` or `Unpaid`.
- **Don't merge boxes** to make it look fine. It breaks nearly everything later.

## Every box has an address

Columns have letters, and rows have numbers. So a box has an address, like a seat in a stadium: **B4** is column B, row 4.

And `B2:B10` means *"everybody from B2 down to B10"*. You'll use these addresses in the next few lessons, so go and find B4 with your finger now.

<details class="think"><summary>How many rows? "Sade bought 3 shoes on Monday and came back for a bag on Tuesday."</summary><p>Two. The three shoes are one sale, so they're one row with a 3 in the Quantity column. The bag is another sale on another day. If you ever aren't sure, finish this sentence: "One row is one ____." If you can't finish it, the table isn't ready.</p></details>

<p class="keep"><b>Keep this one</b> One row is one thing. One column is one kind of detail. One box holds one value.</p>
