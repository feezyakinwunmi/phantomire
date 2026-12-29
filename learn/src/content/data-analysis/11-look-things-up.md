---
title: Look things up
summary: Join two tables without copying by hand.
order: 11
level: 3
minutes: 14
challenge:
  task: Orders are in columns A to C. The price list is in F and G. Headings are in row 1.
  table:
  - - Order
    - Code
    - Quantity
    - ''
    - ''
    - Code
    - Price
  - - '1'
    - P2
    - '3'
    - ''
    - ''
    - P1
    - '1500'
  - - '2'
    - P1
    - '10'
    - ''
    - ''
    - P2
    - '4000'
  - - '3'
    - P3
    - '2'
    - ''
    - ''
    - P3
    - '12500'
  fields:
  - label: A formula in D2 that finds the price for order 1
    rows: 1
  - label: The total for order 1
    rows: 1
  - label: The total for all three orders
    rows: 1
  - label: 'Someone types "P2 " with a space at the end and gets #N/A. How do you fix it?'
    rows: 2
  - label: Why must F2:G4 be locked with dollar signs before you copy the formula down?
    rows: 2
  checks:
  - say: The lookup is right
    field:
    - 1
    formula: ^=(XLOOKUP\(B2,\$?F(\$?\d+)?:\$?F(\$?\d+)?,\$?G(\$?\d+)?:\$?G(\$?\d+)?(,.*)?\)|VLOOKUP\(B2,\$?F(\$?\d+)?:\$?G(\$?\d+)?,2,(FALSE|0)\)|INDEX\(\$?G.*MATCH\(B2,\$?F.*,0\)\))$
  - say: Order 1 is right
    field:
    - 2
    equals: 12000
  - say: All three are right
    field:
    - 3
    equals: 52000
  - say: You know how to remove the space
    field:
    - 4
    text: \b(trim|remove|delete|clean)
  - say: You explained the lock, in 8 words or more
    field:
    - 5
    minWords: 8
quiz:
- q: What does XLOOKUP(A2, F:F, G:G) do?
  options:
  - Finds A2 in column F and gives what is beside it in G
  - Adds F and G
  - Sorts them
  answer: 0
  why: What to find, where to look, what to bring back.
- q: 'A lookup gives #N/A. What does it mean?'
  options:
  - It wasn't found
  - The number is negative
  - The file is damaged
  answer: 0
  why: Check spelling, extra spaces, and numbers saved as text.
- q: Why join tables with a code and not a name?
  options:
  - Two people can share a name, and spellings change
  - Codes are shorter
  - Names aren't allowed
  answer: 0
  why: An ID belongs to one thing only.
- q: In VLOOKUP, what does FALSE at the end mean?
  options:
  - Only an exact match
  - The answer is wrong
  - Turn it off
  answer: 0
  why: Leave it out and you may get a close but wrong answer.
---
Orders in one table, prices in another. You could copy each price by hand, and make a mistake on row 43.

## XLOOKUP

```text
=XLOOKUP(A2, $J$2:$J$90, $K$2:$K$90)
```

1. **A2:** what am I looking for?
2. **J2:J90:** where do I look?
3. **K2:K90:** what do I bring back?

If it might not exist, add your own message at the end:

```text
=XLOOKUP(A2, $J$2:$J$90, $K$2:$K$90, "Not on the list")
```

## VLOOKUP, the old one

You'll see it in every office:

```text
=VLOOKUP(A2, $J$2:$K$90, 2, FALSE)
```

`2` means "the second column of that block". `FALSE` means **exact match only**. Forget it, and it may quietly give you the wrong price.

## When it says #N/A

It couldn't find it. The usual reasons:

- An extra space. Use `TRIM`.
- A number saved as text in one of the tables.
- It really isn't there. That's useful to know.

## Give things codes

Two students called Blessing Okafor will break any table that joins on names. Use a matric number, a product code or a phone number: something that belongs to **one** thing only.
