---
title: Percentages without fear
summary: The shoes were ₦10,000. The sign says "30% OFF". Obi paid ₦10,500 and thanked them.
order: 8
level: 2
minutes: 7
hook: Sade's sheet has reached 1,240 rows. She sorted one column, and now everybody has the wrong phone number.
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
Obi came back from the mall with new shoes, and very happy.

"Thirty percent off! They were ₦15,000. I paid only ₦10,500!"

"Obi," said Ngozi. "Last week, those shoes were ₦10,000. I *saw* them."

He stopped smiling.

They'd added 50%. Then they took off 30%. And he'd paid *more* than last week, and said thank you.

A lot of people are afraid of percentages. We'll begin from nothing, and it'll take you five minutes. After that, nobody will do this to you again.

## It only means "out of a hundred"

*Per cent.* *Cent* is a hundred, like *century*. That's the whole secret.

Suppose you cut something into a hundred equal pieces. **25%** is 25 of those pieces. That's a quarter. **50%** is half. **100%** is everything.

Why a hundred? So that we can compare things of different sizes. You got 18 out of 20. I got 40 out of 50. Who did better? It's hard to say. But turn them both into "out of a hundred": you got **90%**, and I got **80%**. Now a child can answer.

## Question one: how big is the piece?

*"Out of 48 deliveries, 12 were late. What share is that?"*

> **the piece ÷ the whole × 100**

12 ÷ 48 × 100 = **25%**. One in four was late.

In a sheet, just divide one box by the other, `=B2/B3`, and press the **%** button. It does the "× 100" for you.

## Question two: how much did it change?

*"I sold 80 last month and 100 this month. How much did I grow?"*

> **(new − old) ÷ old × 100**

It grew by 20. Compared with where it **started**, 80, that's 20 ÷ 80 × 100 = **25%**.

<figure><img src="../img/lessons/percent-change.svg" alt="A bar of 80 grows to 100. The extra 20 is compared with the old 80, which makes 25 percent" width="720" height="340"></figure>

Always divide by the **old** one, the place you came from. If your child was 80cm and now he's 100cm, you measure his growth from how he *was*.

## Now, the tricks

**The first trick: up and down aren't twins.** Something that costs ₦10,000 goes up by 50%. It's ₦15,000. Then it comes down by 50%. Is it back to ₦10,000? No! Half of 15,000 is **₦7,500**. The second 50% was cut from a *bigger* loaf. So if you ever lose half of your money, you have to *double* what's left to get back.

**The second trick: small numbers shouting.** *"Our followers grew by 100%!"* Wow! ...From 5 to 10. Whenever somebody gives you a percentage, ask quietly, ***"from what number?"***

**The third trick: percent, or points?** Support for something goes from 40% to 50%. Did it rise by 10? Or by 25%? *Both* are true! It rose by **10 percentage points**, and that's a 25% increase compared with where it was. People choose the one that sounds better for them. If you're comparing two percentages, say **points**, and you'll be honest.

**The fourth trick: you can't average percentages.** In one class, 90% of 10 students passed. In the other, 50% of 100 students passed. So is it 70% overall? No. Go back to the *people*. 9 passed, and 50 passed. That's 59 out of 110, which is about **54%**. The second class is much bigger, so it pulls harder.

## Fair is fair

A mechanic had 10 complaints in November, and 15 in December. Is he getting worse?

But what if he repaired 100 cars in November, and 300 in December? That's 10%, and then **5%**. He's getting *better*!

> **Don't compare counts. Compare shares.**

That one sentence separates people who read numbers from people who get fooled by them.

<details class="think"><summary>"Buy one, get one 50% off." What percentage are you really saving?</summary><p>Say that each one is ₦1,000. You pay 1,000 + 500 = ₦1,500 for things worth ₦2,000. You've saved 500 out of 2,000, so it's 25%. And only if you wanted two in the first place. If you wanted one, you've spent ₦500 extra.</p></details>

Obi still wears the shoes. They're good shoes. He just doesn't call them a bargain any more.

<p class="keep"><b>Keep this one</b> Piece ÷ whole. Change ÷ old. And when they shout a percentage, ask, "From what number?"</p>
