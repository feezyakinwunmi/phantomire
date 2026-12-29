---
title: Clean the mess
summary: Real data arrives dirty. Here's how to wash it.
order: 3
level: 1
minutes: 14
challenge:
  task: Find what is wrong in this table.
  table:
  - - Order
    - Date
    - Area
    - Amount
  - - '101'
    - '2027-01-04'
    - Yaba
    - '4500'
  - - '102'
    - '2027-01-04'
    - yaba
    - '6000'
  - - '103'
    - 04/02/27
    - Surulere
    - N3,000
  - - '104'
    - '2027-01-05'
    - Surulere
    - '52000000'
  - - '104'
    - '2027-01-05'
    - Surulere
    - '52000000'
  - - '105'
    - '2027-01-06'
    - ''
    - '2500'
  fields:
  - label: How many different orders are there really?
    rows: 1
  - label: How many different areas are named, once the spelling is fixed?
    rows: 1
  - label: Which order number has an amount written as text?
    rows: 1
  - label: Why is the date of order 103 dangerous?
    rows: 2
  - label: The amount for 104 looks wrong. What would you do about it?
    rows: 2
  - label: What would you do about the empty area?
    rows: 2
  checks:
  - say: The number of orders is right
    field:
    - 1
    equals: 5
  - say: The number of areas is right
    field:
    - 2
    equals: 2
  - say: You found the text amount
    field:
    - 3
    equals: 103
  - say: You explained the date, in 6 words or more
    field:
    - 4
    minWords: 6
  - say: You'd check order 104, not guess
    field:
    - 5
    text: \b(ask|check|confirm|source|receipt|call|verify|owner)
  - say: You have a plan for the gap, in 5 words or more
    field:
    - 6
    minWords: 5
  - say: You didn't invent an area
    field:
    - 6
    absent: \b(put|write|make it|change it to) (yaba|surulere)\b
quiz:
- q: What should you do before you clean anything?
  options:
  - Make a copy and keep the original
  - Delete the bad rows
  - Sort it
  answer: 0
  why: You will make a mistake one day. The original saves you.
- q: A customer's age is 230. What do you do?
  options:
  - Keep it
  - Check with the source, or leave it out and write that you did
  - Change it to 23
  answer: 1
  why: Guessing 23 is inventing data.
- q: What does TRIM() do?
  options:
  - Removes extra spaces
  - Cuts numbers
  - Deletes rows
  answer: 0
  why: '" Yaba " and "Yaba" look the same to you, but not to the computer.'
- q: The same order appears twice. What must you find out first?
  options:
  - Whether it's a true copy or two real orders
  - Which one is prettier
  - Nothing, delete one
  answer: 0
  why: Two people can really buy the same thing on the same day.
---
Analysts often spend more time cleaning than analysing. It isn't glamorous, but a wrong total from dirty data can cost someone their job.

## First, make a copy

Name one sheet `raw` and never touch it. Work on another called `clean`.

## The usual dirt

| Problem | Example | Fix |
|---|---|---|
| Different spellings | `Yaba`, `yaba`, `Yaba ` | `=PROPER(TRIM(C2))` |
| Numbers as text | `N3,000`, `3k` | Remove letters and commas |
| Mixed dates | `04/02/27`: April or February? | One format: `2027-02-04` |
| Copies | The same order twice | *Remove duplicates*, after checking |
| Gaps | No area | Find out, or write `Unknown` |
| Impossible values | Age 230, price 0 | Check the source |

## Useful formulas

- `=TRIM(A2)` removes extra spaces.
- `=PROPER(A2)` makes `yaba` into `Yaba`.
- `=UPPER(A2)` makes `YABA`.
- `=SUBSTITUTE(A2, ",", "")` removes commas.
- `=VALUE(A2)` turns text into a number.

## Never invent

When something's missing or strange, you have three honest choices:

1. **Find out** from the person or the receipt.
2. **Leave it out**, and say how many you left out.
3. **Label it** `Unknown`.

Filling a gap with what *seems* right is the beginning of a lie, even when you mean well.

## Keep notes

Write down every change: "Removed 1 repeated order. Fixed 3 spellings of Yaba." If someone doubts your total, you can show how you got it.
