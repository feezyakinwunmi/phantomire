---
title: 'Checkpoint: Uncle Kunle''s answer'
summary: He's sitting on a carton with his arms folded. "So. What did your computer say?"
order: 5
level: 1
minutes: 12
hook: 'A company is advertising a job: "average salary ₦200,000!" Cousin Obi is already ironing his shirt.'
challenge:
  task: 'The owner asks: "How much did we make last week, and what brought in the most?"'
  table:
    - - Item
      - Day
      - Quantity
      - Price
    - - Milk
      - Mon
      - '10'
      - '900'
    - - milk
      - Tue
      - '6'
      - '900'
    - - Sugar
      - Mon
      - '4'
      - '1500'
    - - Bread
      - Wed
      - '20'
      - '1200'
    - - Bread
      - Wed
      - '20'
      - '1200'
    - - Sugar
      - Fri
      - ''
      - '1500'
    - - Rice
      - Sat
      - '3'
      - '7000'
  fields:
    - label: The owner says the two Bread rows are one sale, typed twice. How many good rows can you use?
      rows: 1
    - label: Money from milk
      rows: 1
    - label: Money from everything you can trust
      rows: 1
    - label: Which item brought in the most?
      rows: 1
    - label: Your answer to the owner, in plain words, with what you left out
      rows: 4
  checks:
    - say: The number of good rows is right
      field:
        - 1
      equals: 5
    - say: Milk is right, both spellings
      field:
        - 2
      equals: 14400
    - say: The total is right
      field:
        - 3
      equals: 65400
    - say: The top item is right
      field:
        - 4
      text: \bbread\b
    - say: Your answer has 20 words or more
      field:
        - 5
      minWords: 20
    - say: It gives the total
      field:
        - 5
      text: 65[, ]?400
    - say: It mentions the sugar you couldn't count
      field:
        - 5
      text: \bsugar\b
quiz:
  - q: Your total is ten times what the owner expected. What do you check first?
    options:
      - The font
      - One value with an extra zero, or a repeated row
      - Your calculator's battery
    answer: 1
    why: Sort from biggest to smallest and the strange one shows itself.
  - q: What should you tell the owner along with the answer?
    options:
      - What you changed or left out
      - Nothing
      - How hard it was
    answer: 0
    why: They need to know how far to trust it.
  - q: A row has no quantity. What is right?
    options:
      - Assume 1
      - Leave it out of the total and say so, or find out
    answer: 1
    why: Never fill a gap with a guess.
  - q: Which is easier to trust?
    options:
      - A total with no explanation
      - A total with the steps shown
    answer: 1
    why: Anybody can check it.
---
It was Saturday. Uncle Kunle had cleaned a carton for her to sit on. He'd even brought a cold drink.

"Before the whole year," said Ngozi, "let me do only last week. So that you can check me."

That's a good trick, by the way. Always start with a small piece, one that you can check with your own eyes. If the small one is wrong, the big one is *very* wrong.

He asked her two things: *"How much did we make last week? And what brought in the most?"*

The practice below has that same week in it. Before you open it, let's walk through how to do it.

## 1. Just look

Don't touch anything. Read every row, slowly, like a letter.

Ngozi noticed three things immediately. `Milk` was there, and `milk` was there. There were two rows for bread that looked exactly the same. And there was a sugar with no quantity.

You can't fix what you haven't seen.

## 2. Wash

- `milk` and `Milk` are one thing. Easy.
- The two breads: a mistake, or two real sales? She **asked**. "Ah, no," said Uncle Kunle, "Junior wrote that one twice." So one of them goes.
- The sugar on Friday: how many? He closed his eyes and tried. "...It was Friday. I can't remember."

She didn't say, "Let me put two." She moved it to one side, and she wrote it down.

<figure><img src="../img/lessons/three-piles.svg" alt="Three piles: good rows to use, one repeated row removed, and one unknown row kept aside with a note" width="720" height="340"></figure>

## 3. Work out each row, then add

A new column: quantity times price. Then add up the column. Then add up each item by itself, to see who's the biggest.

## 4. Do it again, another way

This one separates careful people from the others.

She added it up **by item**. Then she started from the beginning and added it up **by day**. If two different roads take you to the same house, it's probably the right house.

And before you say any number aloud, ask yourself, ***does this make sense?*** A small provisions shop, for one week. If your answer is ₦654,000, stop. Check for one extra zero, or a row that's there twice. Your common sense is part of your equipment.

## 5. Say it like a human being

She could've said:

> *"The aggregated revenue across all validated records has been computed."*

Uncle Kunle would've taken back the drink.

What she said was more like this:

> *"Uncle, you made **at least** this much last week. This is what brought in the most. There's one sugar on Friday with no quantity, so the real figure is a little higher."*

Listen to the last sentence. She told him **what she doesn't know**. Did it make her look weak? No! He nodded slowly. *Now* he believed the rest.

> **An honest answer says how sure you are.**

<details class="think"><summary>Your total is ten times what the owner expected. Who's wrong?</summary><p>Check yourself first. It's usually one value with an extra zero, or something repeated. But don't assume that it's always you! Sometimes the owner's guess is wrong, and that's the most valuable thing you'll ever tell him. Just be very sure before you open your mouth.</p></details>

Uncle Kunle was quiet for a while. Then he said, "So all these years, it's *that one* that has been feeding my family?"

"Yes sir."

He got up, went inside, and moved it to the front of the shop.

<p class="keep"><b>Keep this one</b> Look, wash, add, then add it again another way. And say what you don't know.</p>

You've finished the first session. You can ask, arrange, wash and add. That's more than many people in offices with air conditioning.
