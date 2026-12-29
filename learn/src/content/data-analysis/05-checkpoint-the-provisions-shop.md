---
title: 'Checkpoint: the provisions shop'
summary: Clean it, then answer the owner.
order: 5
level: 1
minutes: 20
challenge:
  task: 'The owner asks: "How much did we make last week, and what brought in the most?"'
  table:
  - - Item
    - Day
    - Quantity
    - Price
  - - Milk
    - Mon
    - '10'
    - '900'
  - - milk
    - Tue
    - '6'
    - '900'
  - - Sugar
    - Mon
    - '4'
    - '1500'
  - - Bread
    - Wed
    - '20'
    - '1200'
  - - Bread
    - Wed
    - '20'
    - '1200'
  - - Sugar
    - Fri
    - ''
    - '1500'
  - - Rice
    - Sat
    - '3'
    - '7000'
  fields:
  - label: The owner says the two Bread rows are one sale, typed twice. How many good rows can you use?
    rows: 1
  - label: Money from milk
    rows: 1
  - label: Money from everything you can trust
    rows: 1
  - label: Which item brought in the most?
    rows: 1
  - label: Your answer to the owner, in plain words, with what you left out
    rows: 4
  checks:
  - say: The number of good rows is right
    field:
    - 1
    equals: 5
  - say: Milk is right, both spellings
    field:
    - 2
    equals: 14400
  - say: The total is right
    field:
    - 3
    equals: 65400
  - say: The top item is right
    field:
    - 4
    text: \bbread\b
  - say: Your answer has 20 words or more
    field:
    - 5
    minWords: 20
  - say: It gives the total
    field:
    - 5
    text: 65[, ]?400
  - say: It mentions the sugar you couldn't count
    field:
    - 5
    text: \bsugar\b
quiz:
- q: Your total is ten times what the owner expected. What do you check first?
  options:
  - The font
  - One value with an extra zero, or a repeated row
  - Your calculator's battery
  answer: 1
  why: Sort from biggest to smallest and the strange one shows itself.
- q: What should you tell the owner along with the answer?
  options:
  - What you changed or left out
  - Nothing
  - How hard it was
  answer: 0
  why: They need to know how far to trust it.
- q: A row has no quantity. What is right?
  options:
  - Assume 1
  - Leave it out of the total and say so, or find out
  answer: 1
  why: Never fill a gap with a guess.
- q: Which is easier to trust?
  options:
  - A total with no explanation
  - A total with the steps shown
  answer: 1
  why: Anybody can check it.
---
Copy the table into a sheet and do it properly. It'll take ten minutes, and it's exactly what you'd do for a paying client.

## Steps

1. **Look** at every row before touching anything.
2. **Fix the spelling** so `milk` and `Milk` are one item.
3. **Remove the true copy.** The owner confirmed it.
4. **Set aside the row with no quantity.** Don't delete it. Move it to a note.
5. **Add a column** for quantity times price.
6. **Sum it,** then compare items.

## Check yourself in another way

Add it up a second time with a different method: by item, then by day. If both give the same total, you can relax.

## Answer like a human

Not this:

> The aggregated revenue across the validated records is as computed.

This:

> You made at least ₦_____ last week. _____ brought in the most. One sugar sale on Friday has no quantity, so the real figure is a bit higher.

An honest answer says **how sure** you are.
