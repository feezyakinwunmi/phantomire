---
title: Count and add with conditions
summary: '"How much from Yaba?" "How many are unpaid?"'
order: 7
level: 2
minutes: 14
challenge:
  task: Answer with formulas. Headings are in row 1.
  table:
  - - Customer
    - Area
    - Amount
    - Status
  - - Bola
    - Yaba
    - '12000'
    - Paid
  - - Chike
    - Ikeja
    - '8000'
    - Unpaid
  - - Dara
    - Yaba
    - '5000'
    - Unpaid
  - - Efe
    - Yaba
    - '20000'
    - Paid
  - - Fola
    - Ikeja
    - '15000'
    - Paid
  fields:
  - label: 'Formula: how many are Unpaid?'
    rows: 1
  - label: 'Formula: total amount from Yaba'
    rows: 1
  - label: 'Formula: how many amounts are above 10000?'
    rows: 1
  - label: 'Formula: total for Yaba that is Paid'
    rows: 1
  - label: The answer to the last one, as a number
    rows: 1
  checks:
  - say: Unpaid is counted
    field:
    - 1
    formula: ^=COUNTIF\(\$?D\$?2:\$?D\$?6,"UNPAID"\)$
  - say: Yaba is added
    field:
    - 2
    formula: ^=SUMIF\(\$?B\$?2:\$?B\$?6,"YABA",\$?C\$?2:\$?C\$?6\)$
  - say: Amounts above 10000 are counted
    field:
    - 3
    formula: ^=COUNTIF\(\$?C\$?2:\$?C\$?6,">10000"\)$
  - say: Two conditions work together
    field:
    - 4
    formula: ^=SUMIFS\(\$?C\$?2:\$?C\$?6,((\$?B\$?2:\$?B\$?6,"YABA",\$?D\$?2:\$?D\$?6,"PAID")|(\$?D\$?2:\$?D\$?6,"PAID",\$?B\$?2:\$?B\$?6,"YABA"))\)$
  - say: The number is right
    field:
    - 5
    equals: 32000
quiz:
- q: What does =COUNTIF(C2:C90, "Paid") do?
  options:
  - Adds the paid amounts
  - Counts the cells that say Paid
  - Changes cells to Paid
  answer: 1
  why: COUNTIF counts. SUMIF adds.
- q: In SUMIF, what comes third?
  options:
  - The condition
  - The column to add
  - The sheet name
  answer: 1
  why: Where to look, what to look for, what to add.
- q: How do you count amounts above 5000?
  options:
  - =COUNTIF(D2:D90, ">5000")
  - =COUNTIF(D2:D90, 5000+)
  - =COUNT(D2 > 5000)
  answer: 0
  why: The sign and the number go together inside quotes.
- q: You need two conditions. Which one do you use?
  options:
  - SUMIFS, with an S
  - Two SUMs
  - It's impossible
  answer: 0
  why: In SUMIFS, the column to add comes first.
---
Real questions nearly always have a condition: *only* unpaid, *only* January, *only* Yaba.

## Count if

```text
=COUNTIF(F2:F40, "Late")
```

*Look in F2 to F40. Count the ones that say Late.*

## Add if

```text
=SUMIF(B2:B40, "Ikeja", C2:C40)
```

*Look in column B. Where it says Ikeja, add the number from column C.*

## Conditions you can use

| Write | Means |
|---|---|
| `"Late"` | exactly that |
| `">5000"` | more than 5000 |
| `">=5000"` | 5000 or more |
| `"<>Late"` | anything except Late |
| `"*wig*"` | has "wig" somewhere in it |

Capitals don't matter. **Extra spaces do**, which is why you clean first.

## Two or more conditions

```text
=SUMIFS(C2:C40, B2:B40, "Ikeja", F2:F40, "Late")
```

Careful: in `SUMIFS` the column to add comes **first**. In `SUMIF` it comes last. Nearly everyone mixes them up. There's a `COUNTIFS` too.

## Make a small report

Put the area names in a column, `H2`, `H3`, and point at them:

```text
=SUMIF($B$2:$B$40, H2, $C$2:$C$40)
```

Copy it down and you have totals for every area. The dollar signs keep the ranges still.
