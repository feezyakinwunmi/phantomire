---
title: Percentages without fear
summary: Share, growth, and the trick people use to make small things look big.
order: 8
level: 2
minutes: 13
challenge:
  task: Work these out for a phone repair shop.
  table:
  - - Month
    - Repairs
    - Returned
  - - December
    - '160'
    - '8'
  - - January
    - '200'
    - '18'
  fields:
  - label: Growth in repairs from December to January, in %
    rows: 1
  - label: Share of December repairs that were returned, in %
    rows: 1
  - label: Share of January repairs that were returned, in %
    rows: 1
  - label: Formula for growth, with December in B2 and January in B3
    rows: 1
  - label: The owner is celebrating January. What would you tell him?
    rows: 3
  checks:
  - say: The growth is right
    field:
    - 1
    equals: 25
  - say: December's share is right
    field:
    - 2
    equals: 5
  - say: January's share is right
    field:
    - 3
    equals: 9
  - say: The formula is right
    field:
    - 4
    formula: ^=(\(B3-B2\)/B2|B3/B2-1)(\*100)?$
  - say: You noticed the returns
    field:
    - 5
    text: \b(return|returned|returns|quality|came back|coming back)
  - say: Your message has 12 words or more
    field:
    - 5
    minWords: 12
quiz:
- q: Sales go from 80 to 100. What is the growth?
  options:
  - 20%
  - 25%
  - 80%
  answer: 1
  why: The change is 20. Compared with where you began, 80, that's 25%.
- q: A price rises 50%, then falls 50%. Where does it end?
  options:
  - Back where it began
  - Lower than it began
  - Higher
  answer: 1
  why: 100 becomes 150, and half of 150 is 75.
- q: Support went from 40% to 50%. How do you say it correctly?
  options:
  - It rose 10 percentage points
  - It rose 10%
  - It doubled
  answer: 0
  why: It rose 10 points, which is a 25% increase. They're different claims.
- q: '"Complaints doubled!" What do you ask?'
  options:
  - From what number?
  - Who said it?
  - Nothing
  answer: 0
  why: From 1 to 2 is also double.
---
Two formulas cover nearly everything.

## Share: part of a whole

> **part ÷ whole × 100**

12 late out of 48: `12 ÷ 48 × 100` = **25%**. In a sheet, divide one cell by the other, then click the % button.

## Change: how much it grew

> **(new − old) ÷ old × 100**

Always divide by the **old** number, the one you began with.

## Traps

**1. Small numbers.** "Our followers grew 100%!" From 5 to 10. Always give the real numbers too.

**2. Up and down aren't equal.** Lose 50%, and you need to gain 100% to get back.

**3. Points or percent?** From 4% to 6% is a rise of **2 percentage points**, and also a **50% increase**. People choose the one that sounds better. Say which one you mean.

**4. Averages of percentages.** One class passed 90% of 10 students, another 50% of 100. The overall pass rate isn't 70%. It's 59 out of 110, about 54%. Go back to the real counts.

## Compare fairly

A month with more repairs will usually have more returns. That's why you compare the **share**, not the count. This one idea separates people who read numbers from people who are fooled by them.
