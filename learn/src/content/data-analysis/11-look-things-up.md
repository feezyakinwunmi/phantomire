---
title: Who has the price?
summary: The new prices are on one paper, and the orders are on another. Mama Ngozi is copying them by hand, at 11pm.
order: 11
level: 3
minutes: 6
hook: Ngozi makes her first chart for Sade. It's 3D. It has eleven colours. It's terrible.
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
Mama Ngozi's shop had grown. She was now supplying exercise books, pens and bags to the school. The school sent her a list of orders, and on it there were only **codes**:

*P2, 3 pieces. P1, 10 pieces.*

The prices were on a different paper: *P1 is ₦1,500. P2 is ₦4,000.*

So every night she looked at the code, ran her finger down the price paper, found it, and copied it. A hundred and twenty orders. On number 43 her eyes slipped one line, and she wrote the wrong price. She lost ₦2,500 on every one of them.

"Mummy," said Ngozi, "stop. The sheet can do this."

## It's a phone book

You know how it works when you want to call somebody. You look for the **name**, and beside it is the **number**. You don't care about the other names.

A **lookup** is that. *"Find this code in that list, and tell me what's beside it."*

```text
=XLOOKUP(B2, $F$2:$F$90, $G$2:$G$90)
```

<figure><img src="../img/lessons/lookup.svg" alt="The code P2 in an order. An arrow goes to the price list, finds P2, and brings back 4000" width="720" height="350"></figure>

There are three things inside, and they're always in this order:

1. **`B2`**: what am I looking for? *P2.*
2. **`$F$2:$F$90`**: where should I look? *The column of codes.*
3. **`$G$2:$G$90`**: what should I bring back? *What's beside it, in the column of prices.*

Pull it down, and 120 orders have their prices before you can blink. Do you see the nails? The price list has to stay still while everybody comes to look at it.

And when the prices change on Monday, you change them in **one place**. Every order that uses that list follows. (Bimpe and Segun have been telling you this in their own courses. It's the same wisdom, in another house.)

If you want, you can add what it should say when it doesn't find anything:

```text
=XLOOKUP(B2, $F$2:$F$90, $G$2:$G$90, "Not on the list")
```

## The grandfather

In most offices, you'll meet an older one:

```text
=VLOOKUP(B2, $F$2:$G$90, 2, FALSE)
```

It does nearly the same thing. You give it the whole block, and say *"bring me what's in column **2** of it"*. If your Excel is an old one, it may not have `XLOOKUP` at all, so it's good to know the grandfather.

But look at that last word, **`FALSE`**. It means *"only an exact match, please."* If you forget it, he won't complain. When he can't find P2, he may just give you something *near* it. A wrong price, with a straight face. **Never leave it out.**

## "#N/A"

One day it'll answer you with `#N/A`. It means *"not available"*. *"I looked. It isn't there."*

Don't curse it! It's usually one of these:

- **A hidden space.** You typed `"P2 "`. To the sheet, that's a different thing. `TRIM` it.
- **One is a number and the other one is text.** `101` and `"101"` look like twins. They aren't. (Ask Segun.)
- **It really isn't there.** Somebody ordered something that you don't sell. And isn't that good to know?

`#N/A` isn't a failure. It's an honest answer. It's better than a wrong price with a straight face.

## Why codes, and not names?

"Why don't they just write *Exercise book*?" asked Mama Ngozi.

Because there are two *Blessing Okafors* in the school. Because one person writes *Ex. book* and another writes *Exercise Book (60 leaves)*. Names change, and names get repeated. They're for human beings.

A **code** belongs to one thing only. Your matric number is a code. So are your phone number and your account number. When you want to join two tables together, join them with a code.

<details class="think"><summary>Your bank knows two thousand people called Mohammed Ibrahim. How does it send the money to the right one?</summary><p>The account number. The name that comes up is only there so that YOU can check. The computer joined the tables with the number, and then showed you the name to make you comfortable. It's a lookup! You've been using them for years.</p></details>

Mama Ngozi went to bed at nine that night. It was the first time in a month.

<p class="keep"><b>Keep this one</b> What am I looking for, where do I look, what do I bring back. Join with codes, not names.</p>
