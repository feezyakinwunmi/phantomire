---
title: Only the ones that owe me
summary: '"I don''t want ALL the orders," said Sade. "I want the ones that haven''t paid. In Yaba. This month."'
order: 7
level: 2
minutes: 6
hook: 'Shoes: "50% MORE! Then 30% OFF!" Ngozi takes out a biro. Something smells.'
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
You've met Sade, of Sade's Closet. She sells clothes from her phone. Somebody told her about the girl who does the thing with the exercise book.

<div class="chat">
<b>Sade (Sade's Closet)</b>
<p>Ngozi please help me 🙏</p>
<p>I have so many orders and I don't know who's owing me again</p>
<p>And they're asking me to do delivery to Yaba every Saturday. Is it worth it?</p>
<p class="me">How are you checking now?</p>
<p>With my eyes 😭</p>
</div>

Listen to her questions. They all have a small word hiding inside them: ***only***. *Only* the ones who owe. *Only* Yaba.

`SUM` can't do "only". It adds everybody. You need its two clever cousins.

## Count only these

Imagine a class. You say, "Everybody wearing glasses, stand up," and you count the ones standing. That's **`COUNTIF`**:

```text
=COUNTIF(D2:D41, "Unpaid")
```

*"Look in the boxes from D2 to D41. How many say Unpaid?"*

There are two things in the brackets: **where to look**, and **what to look for**.

## Add only these

Now you don't want to count people. You want their *money*. **`SUMIF`**:

```text
=SUMIF(B2:B41, "Yaba", C2:C41)
```

<figure><img src="../img/lessons/sumif.svg" alt="Four orders with area and amount. The two that say Yaba are lit up, and only their amounts are added" width="720" height="360"></figure>

*"Look down column B. Each time you see Yaba, go across to column C and pick up the money."*

There are three things now: **where to look**, **what to look for**, and **what to add**.

Ngozi typed it. ₦312,000 from Yaba. Sade looked at the phone for a long time, and then she started asking people about the price of a delivery bike.

## More ways to say "only"

You don't always want an exact word:

| You write | It means |
|---|---|
| `"Unpaid"` | Exactly this |
| `">5000"` | More than 5,000 |
| `">=5000"` | 5,000 or more |
| `"<>Paid"` | Anything **except** Paid |
| `"*gown*"` | Has *gown* somewhere inside it |

Did you notice that they're all in quotes, even the ones with numbers? That one catches everybody.

It doesn't care about capital letters. `yaba` and `Yaba` are the same to it. But a hidden **space** at the end? It'll miss that one, and it won't tell you. *That's* why we washed first.

## Two "onlys"

*"How much are people in Yaba still owing me?"* It has to be Yaba, **and** it has to be unpaid. Add an **S** to the name:

```text
=SUMIFS(C2:C41, B2:B41, "Yaba", D2:D41, "Unpaid")
```

But careful! They've changed the order of the seats.

- In `SUMIF`, the money comes **last**.
- In `SUMIFS`, the money comes **first**, and then the conditions follow in pairs.

Why did they do that? Nobody knows. People who've used it for ten years still get it wrong. If the answer looks strange, check there first. (There's a `COUNTIFS` too.)

## A small report that writes itself

Write the names of the areas in a column: Yaba in `H2`, Ikeja in `H3`, Lekki in `H4`. Then don't type the name in the formula. *Point* at it:

```text
=SUMIF($B$2:$B$41, H2, $C$2:$C$41)
```

Pull it down. Every area has its total. And do you see the nails? The big lists must stay where they are. Only `H2` should walk down.

Tomorrow, when she adds a new order inside that range, the report changes by itself. Sade had been doing that with her eyes for two years.

<details class="think"><summary>How would you ask: "How many orders were ₦20,000 or more"?</summary><p><code>=COUNTIF(C2:C41, ">=20000")</code>. It's "how many", so you're counting. It's "or more", so you need the = sign too. If you write only <code>></code>, the person who paid exactly 20,000 gets left outside in the rain.</p></details>

<p class="keep"><b>Keep this one</b> COUNTIF counts only some. SUMIF adds only some. When there's an S, the money comes first.</p>
