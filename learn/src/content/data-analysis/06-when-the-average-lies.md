---
title: When the average lies
summary: '"Average salary: ₦200,000!" said the advert. Obi took the job. He was paid ₦60,000.'
order: 6
level: 2
minutes: 6
hook: 'Sade has 40 orders, and one question that keeps her awake: "Who''s owing me?"'
challenge:
  task: A school says "our students spend an average of ₦9,000 a week on food". Here are seven of them.
  table:
    - - Student
      - Weekly spend
    - - A
      - '4000'
    - - B
      - '5000'
    - - C
      - '3500'
    - - D
      - '4500'
    - - E
      - '5000'
    - - F
      - '6000'
    - - G
      - '35000'
  fields:
    - label: The average
      rows: 1
    - label: The median
      rows: 1
    - label: The mode
      rows: 1
    - label: The formula for the median, if the numbers are in B2 to B8
      rows: 1
    - label: Which number would you print in the school report, and what would you say about student G?
      rows: 3
  checks:
    - say: The average is right
      field:
        - 1
      equals: 9000
    - say: The median is right
      field:
        - 2
      equals: 5000
    - say: The mode is right
      field:
        - 3
      equals: 5000
    - say: The formula is right
      field:
        - 4
      formula: ^=MEDIAN\(B2:B8\)$
    - say: You chose the median
      field:
        - 5
      text: \bmedian|5[, ]?000\b
    - say: You mentioned G, in 12 words or more
      field:
        - 5
      minWords: 12
quiz:
  - q: Ten workers earn ₦60,000 and the boss earns ₦3 million. Which number describes a normal worker?
    options:
      - The average
      - The median
      - The maximum
    answer: 1
    why: The boss pulls the average up to a figure nobody earns.
  - q: How do you find the median?
    options:
      - Add and divide
      - Put them in order and take the middle one
      - Take the most common
    answer: 1
    why: With an even number of values, take the average of the two in the middle.
  - q: Two shops both average ₦50,000 a day. One is always near it. The other swings from 0 to ₦150,000. What did the average hide?
    options:
      - The spread
      - The name
      - Nothing
    answer: 0
    why: Look at the smallest and biggest as well.
  - q: What does the mode tell you?
    options:
      - The most common value
      - The newest value
      - The middle
    answer: 0
    why: It's useful for shoe sizes, and useless for exact amounts of money.
---
Cousin Obi ran in with his phone in the air.

"Ngozi, look! It's a small company, only six people. *Average salary, two hundred thousand naira!*"

He got the job. He bought a tie. At the end of the month, his alert came in.

**₦60,000.**

"They lied to me!" said Obi.

Ngozi asked him what the others were earning. In a six-person office, everybody knows. She wrote it down:

*₦50,000. ₦60,000. ₦60,000. ₦60,000. ₦70,000. And the boss: ₦900,000.*

She added them. ₦1,200,000. She divided by six.

**₦200,000.**

"Obi," she said slowly, "they didn't lie."

## How can the truth be a lie?

When you find an average, you put everybody's money in one pot, and then you share it equally. It's a nice idea. But nobody in that office *actually* earns ₦200,000. Five people are far below it. One man is far above it, and he's pulled the whole thing up by himself.

If a very rich man enters a danfo, then **on average**, everybody in that danfo is a millionaire. Can they all buy land now?

<figure><img src="../img/lessons/average-pulled.svg" alt="Five short bars and one very tall one. A line for the average is far above the five short bars. A line for the median sits right among them" width="720" height="380"></figure>

## Stand in a line

There's a better number for this. Ask everybody to stand in a line, from the smallest to the biggest. Then look at **the person in the middle**.

That's called the **median**.

In Obi's office, there are six people, so the middle falls between two of them. They both earn ₦60,000. So the median is **₦60,000**. And that's exactly what happened to Obi!

The boss could earn nine *billion*, and the person in the middle wouldn't move at all. That's why the median is hard to fool.

There's one more, the **mode**. It's just the one that appears most often. If you sell shoes, you don't want to know the *average* size. Nobody wears size 41.37. You want to know the size that most people *ask for*.

| Use this | When | Formula |
|---|---|---|
| **Average** | Everybody is close to everybody | `=AVERAGE(B2:B7)` |
| **Median** | A few are very big or very small: salaries, rent, views | `=MEDIAN(B2:B7)` |
| **Mode** | Sizes, colours, choices | `=MODE(B2:B7)` |

## The five-second trick

You don't have to know in advance which one to use. **Work out both, the average and the median.** If they're close, relax. If they're far apart, somebody is pulling the rope. Go and find out who.

## The strange one

The boss is what's called an **outlier**. He's somebody who's standing far from everybody else. When you see one, don't be in a hurry to delete it. It's one of two things:

1. **It's a mistake.** Somebody typed an extra zero. Go back to the source and fix it.
2. **It's real, and it's the most interesting thing in your table.** It's the customer who buys ten times more than anybody else. You don't delete that person. You learn his birthday.

So find out first. *Then* decide, and tell people what you did.

## Better than any single number

*"Five of us earn between ₦50,000 and ₦70,000, and the boss earns ₦900,000."*

You can see the whole office now, can't you? That's called showing the **spread**. When one number can't tell the story, use two or three.

<details class="think"><summary>"Our students' average score is 65%." What would you like to ask?</summary><p>"What's the median?" and "How spread out are they?" Maybe everybody got about 65. Or maybe half of them got 95 and the other half got 35, and nobody's anywhere near 65. Those two classes need completely different teachers.</p></details>

Obi kept the tie. But the next time somebody said "average" to him, he asked, "Is your oga inside that number?"

<p class="keep"><b>Keep this one</b> The average shares the pot. The median stands in the middle of the line. If they disagree, somebody's pulling.</p>
