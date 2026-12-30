---
title: Wash it before you cook it
summary: Indomie, indomie, INDOMIE, noodles, indomee. They're all the same thing. The computer sees five.
order: 3
level: 1
minutes: 7
hook: It's clean at last. Now 214 sales are waiting to be added up, and her calculator has gone off.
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
"How many different things do you sell, Uncle?"

"About forty."

Ngozi looked at the screen. It said **93**.

She scrolled down. *Indomie. indomie. INDOMIE. Noodles. Indomee.* Uncle Kunle writes in the morning, his wife writes in the afternoon, and Junior writes after school. Junior can't spell.

You wouldn't cook vegetables without washing them. Data is the same. It comes from the farm with sand on it, *every time*. The people who do this for a living often spend more of their day washing than cooking.

## First, make a photocopy

Before you touch one letter, copy the whole sheet. Call the first one **raw**, and *never touch it again*. Do your work on the second one, called **clean**.

If you make a mistake at midnight (you will), the original is still there, untouched. It's only one click. Do it now, do it always.

## The five kinds of sand

<figure><img src="../img/lessons/dirty-data.svg" alt="Five kinds of dirt: different spellings, numbers written as words, confusing dates, the same thing twice, and empty boxes" width="720" height="330"></figure>

**1. The same thing, spelt differently.** `Yaba`, `yaba`, and `Yaba ` with a space hiding at the end. You can't even *see* that last one! But to the computer, it's three different places.

**2. Numbers wearing clothes.** `N3,000`. `3k`. `three thousand`. You know what you know: that's text, and text can't be added.

**3. Dates that can be two things.** `04/02/27`. Is that the 4th of February, or the 2nd of April? In Nigeria you'd say one. In America they'd say the other. If your sheet picks the wrong one, a sale will move by two months and nobody will notice.

**4. The same thing twice.** Did somebody type it twice by mistake? Or did two people really buy the same thing? **Find out before you delete it.** One is a mistake. The other is money.

**5. Empty boxes, and impossible ones.** A customer whose age is 230. Rice for ₦0. An area with nothing in it.

## Soap

You don't have to wash them one by one with your hand. There are formulas for it. You write them in a new column, beside the dirty one:

| You write | It does this |
|---|---|
| `=TRIM(C2)` | Removes the extra spaces, even the hidden one |
| `=PROPER(C2)` | `yaba` becomes `Yaba` |
| `=UPPER(C2)` | `yaba` becomes `YABA` |
| `=SUBSTITUTE(C2, ",", "")` | Takes out the commas |
| `=VALUE(C2)` | Turns text into a real number |

You can put one inside another, like `=PROPER(TRIM(C2))`. It means *"trim it, and then make it proper"*. One wash, two soaps.

(`Noodles` and `Indomee`, though? No soap can do that. You have to use your eyes, or *Find and replace*. Somebody has to *know* that they're the same.)

## Never, ever invent

This is the most important part of the lesson, so put down your drink.

There was one sale with no quantity. Ngozi knew that people usually buy two. *Should I just put 2?*

**No.**

It feels small. It feels helpful. But it's the beginning of a lie. From that moment, there's a number in the table that never happened, and nobody can tell it apart from the real ones. Not even you, next month.

You've got three honest choices:

1. **Ask.** Go to the person, or find the receipt.
2. **Leave it out**, and say how many you left out.
3. **Label it** `Unknown`. It's a perfectly good answer.

## Write down what you washed

*"Fixed 5 spellings of Indomie. Removed 1 sale typed twice (Uncle confirmed). Left out 1 sugar with no quantity."*

It takes two minutes. Then if anybody says, *"This total can't be correct!"*, you don't have to shout. You just show them.

<details class="think"><summary>Order 104 is ₦52,000,000, in a shop that sells bread. What do you do?</summary><p>You're nearly sure that it's 5,200 with some extra zeros. But "nearly sure" isn't "sure". It could be 52,000. Go and ask, or check the receipt. If you can't find out, leave it out and say so. And notice how one box like that would've destroyed the whole total.</p></details>

<p class="keep"><b>Keep this one</b> Photocopy first. Wash everything. Never invent. And write down what you did.</p>
