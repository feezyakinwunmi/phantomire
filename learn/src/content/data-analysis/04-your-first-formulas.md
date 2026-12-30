---
title: The exercise book that can count
summary: She added 214 numbers on her phone calculator. She did it three times, and got three answers.
order: 4
level: 1
minutes: 7
hook: Uncle Kunle wants his answer tomorrow. And one of the sales in the book looks very strange.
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
Ngozi added up the sales on her phone. 214 of them. She pressed each one carefully.

₦486,300.

She did it again, to be sure. **₦481,800.**

She did it a third time. At number 190, her phone died.

"Mummy," she said, very quietly, "I want to cry."

## Ask the sheet

There's a reason you're not using paper. Click on any empty box, and type an equals sign:

```text
=SUM(E2:E215)
```

Press Enter. *It's finished.* It took less than a second, it's correct, and if you change one of the numbers, the answer changes by itself.

A **formula** is just a question that you ask the sheet. It always begins with **`=`**. That's how the sheet knows you're asking, and not just writing.

<figure><img src="../img/lessons/sum-formula.svg" alt="The formula equals SUM, open bracket, E2 to E215. Labels point at each part: I'm asking, add them up, from here to here" width="720" height="320"></figure>

## Six words

Nearly everything that people ask you in this life can be answered with six words:

| You write | You're asking |
|---|---|
| `=SUM(E2:E9)` | What do they add up to? |
| `=AVERAGE(E2:E9)` | If we shared it equally, what would each one be? |
| `=MAX(E2:E9)` | What's the biggest? |
| `=MIN(E2:E9)` | What's the smallest? |
| `=COUNT(E2:E9)` | How many **numbers** are there? |
| `=COUNTA(A2:A9)` | How many boxes have **anything** in them? |

Be careful with the last two. `COUNT` only counts numbers. If a box has words in it, it walks past. So if you use it on a column of names, it'll look at two hundred people and tell you **0**. It isn't rude. It's just not looking for people.

## Do it once, then pull

Each sale has a quantity and a price. How much money is that? You multiply. In a sheet, the sign for *times* is a star:

```text
=C2*D2
```

That's for row 2. Do you have to type it 213 more times?

No! Click on that box. There's a tiny square at its bottom corner. **Hold it, and pull it down.** Row 3 becomes `=C3*D3`. Row 4 becomes `=C4*D4`. The sheet understands: *"Oh, you want the same thing, but for each row."*

When Ngozi pulled it down and all 214 numbers appeared at once, she shouted so loudly that her mother came in with a slipper.

## When one of them must not move

Now imagine that there's a ₦200 delivery fee, and it's written in **one** box, `H1`. You want to add it on every row.

If you write `=C2*D2+H1` and pull it down, row 3 will look for the fee in `H2`. There's nothing there! Row 4 will look in `H3`. Everybody has shifted down by one, even the one that should've stayed at home.

So you nail it to the floor, with dollar signs:

```text
=C2*D2+$H$1
```

`$H$1` means *"this one, always, no matter where I pull it."* It has nothing to do with dollars. Think of them as two nails. (Forgetting the nails is one of the most common mistakes in every office in the world. Now you can go and catch them.)

## When it answers rudely

| It says | It means |
|---|---|
| `#DIV/0!` | You're sharing between nobody. There's a zero or an empty box. |
| `#VALUE!` | There's a word where I expected a number. |
| `#REF!` | You deleted a box that I was using! |
| `#NAME?` | You've misspelt the formula. |
| `####` | I'm fine. This column is too narrow for me. Widen it. |

The last one frightens people the most, and it's the one where nothing is wrong at all.

<details class="think"><summary>What will <code>=AVERAGE(B2:B4)</code> give you, if the boxes have 10, 20 and 60?</summary><p>30. Add them: 90. Share it between three: 30. But look, nobody in that list is actually near 30! Keep that thought. In lesson six, it's going to become a big problem.</p></details>

The real total was ₦484,100. All three of her answers had been wrong.

<p class="keep"><b>Keep this one</b> Start with =. Write it once and pull it down. Use $ to nail what mustn't move.</p>
