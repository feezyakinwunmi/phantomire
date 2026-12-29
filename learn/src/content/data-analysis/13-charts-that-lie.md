---
title: Charts that lie
summary: Learn the tricks, so nobody can use them on you.
order: 13
level: 3
minutes: 12
challenge:
  task: 'A post says: "Our school is the best! 98% against 96%." Its bar chart starts at 95.'
  fields:
  - label: With bars starting at 95, how many times taller does 98 look than 96?
    rows: 1
  - label: What is the real difference, in percentage points?
    rows: 1
  - label: Rewrite the claim so that it's honest
    rows: 2
  - label: Three questions you'd ask before believing it, one on each line
    rows: 4
  - label: Where have you seen a misleading number this month?
    rows: 2
  checks:
  - say: How it looks
    field:
    - 1
    equals: 3
  - say: How it is
    field:
    - 2
    equals: 2
  - say: The honest version has both numbers
    field:
    - 3
    text: (98[\s\S]*96|96[\s\S]*98)
  - say: It doesn't say "best"
    field:
    - 3
    absent: \bbest\b
  - say: Three questions
    field:
    - 4
    minLines: 3
    minLine: 3
  - say: You found an example, in 8 words or more
    field:
    - 5
    minWords: 8
quiz:
- q: A bar chart starts at 95 instead of 0. What does that do?
  options:
  - Makes small differences look huge
  - Saves space
  - Nothing
  answer: 0
  why: A bar's length is its meaning, so bars must start at zero.
- q: Someone shows only the best three months. What is this called?
  options:
  - Cherry-picking
  - Rounding
  - A trend
  answer: 0
  why: Ask to see the whole year.
- q: '"9 out of 10 people love our cream." What do you ask?'
  options:
  - How many people, and how were they chosen?
  - Where can I buy it?
  answer: 0
  why: Ten friends of the owner prove nothing.
- q: Is it wrong for a line chart to start above zero?
  options:
  - Always
  - Not always, if the axis is clearly labelled and the change is real
  answer: 1
  why: Lines show movement, not length. But small wiggles can still be made to look dramatic.
---
You can lie with true numbers. Adverts, politicians, companies and your own friends do it, sometimes without knowing.

## The tricks

**1. The cut axis.** Bars that start at 95 make tiny differences look enormous. Start bars at zero.

**2. Cherry-picking.** "Sales are rising!" Since last Tuesday. Ask for a longer period.

**3. The missing base.** "Doubled!" From 1 to 2. Ask for the real numbers.

**4. The chosen crowd.** "80% of Nigerians want this." They asked 50 people outside one office in Lekki. Who was asked matters more than how many.

**5. Two axes.** Two lines with different scales can be made to cross anywhere you like.

**6. The missing comparison.** "We solved 1,200 complaints." Out of how many?

## Check yourself too

You'll be tempted. Your boss wants good news. Your chart looks flat. *Just start the axis at 90...*

Ask: **if the reader knew everything I know, would they feel tricked?** If so, change it.

People forgive bad news. They don't forgive finding out later. An analyst who can't be trusted has nothing left to sell.

## What to ask when someone shows you a number

- Compared with what?
- Out of how many?
- Over what time?
- Who counted, and what do they want me to do?
