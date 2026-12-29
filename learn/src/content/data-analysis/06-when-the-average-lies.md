---
title: When the average lies
summary: One big number can fool a whole room.
order: 6
level: 2
minutes: 12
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
The school isn't lying. The average really is ₦9,000. But six of the seven students spend less than that. One person changed the story.

## Three kinds of "typical"

- **Average (mean):** add them all, divide by how many. `=AVERAGE(...)`
- **Median:** put them in order and take the middle one. `=MEDIAN(...)`
- **Mode:** the most common. `=MODE(...)`

## Which one should you use?

| Situation | Use |
|---|---|
| Values are close together | Average |
| A few are huge or tiny: salaries, rent, house prices, views | **Median** |
| Sizes, choices, categories | Mode |

**A quick test:** work out both. If the average and median are far apart, something is pulling. Go and find it.

## Outliers

A value far away from the rest is an **outlier**. It could be:

1. **A mistake:** an extra zero. Fix it at the source.
2. **Real, and the most interesting thing in your table:** the customer who buys ten times more than anyone else.

Never delete one just because it's inconvenient. Find out what it is, then decide, and say what you did.

## Show the spread

"Between ₦3,500 and ₦6,000 for most students, with one at ₦35,000" tells more truth than any single number.
