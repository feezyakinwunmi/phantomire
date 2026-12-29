---
title: 'Checkpoint: a monthly report'
summary: Conditions, percentages and fair comparison.
order: 10
level: 2
minutes: 25
challenge:
  task: Two branches, one month. Who did better?
  table:
  - - Branch
    - Staff
    - Customers
    - Sales
    - Last month
  - - Ajah
    - '3'
    - '240'
    - '960000'
    - '800000'
  - - Oshodi
    - '6'
    - '600'
    - '1500000'
    - '1500000'
  fields:
  - label: Sales for each worker in Ajah
    rows: 1
  - label: Sales for each worker in Oshodi
    rows: 1
  - label: Average spent by each customer in Ajah
    rows: 1
  - label: Average spent by each customer in Oshodi
    rows: 1
  - label: Ajah's growth from last month, in %
    rows: 1
  - label: 'Your report to the owner: who did better, how you know, and one thing to try'
    rows: 5
  checks:
  - say: Ajah, for each worker
    field:
    - 1
    equals: 320000
  - say: Oshodi, for each worker
    field:
    - 2
    equals: 250000
  - say: Ajah, for each customer
    field:
    - 3
    equals: 4000
  - say: Oshodi, for each customer
    field:
    - 4
    equals: 2500
  - say: The growth is right
    field:
    - 5
    equals: 20
  - say: The report has 30 words or more
    field:
    - 6
    minWords: 30
  - say: It names both branches
    field:
    - 6
    text: (ajah[\s\S]*oshodi|oshodi[\s\S]*ajah)
  - say: It uses at least two numbers
    field:
    - 6
    text: \d[\d,.]*\D+\d
  - say: It suggests something to do
    field:
    - 6
    text: \b(try|should|could|suggest|recommend|test|train|ask|offer|learn|send)
quiz:
- q: Branch A sold more, but has three times the staff. What is a fairer comparison?
  options:
  - Sales for each worker
  - The bigger total
  - The nicer branch
  answer: 0
  why: Divide by something that makes them equal.
- q: Your numbers don't match the accountant's. What do you do first?
  options:
  - Argue
  - Compare the dates, the filters and what each of you counted
  answer: 1
  why: You're often both right about different questions.
- q: How many numbers should lead a report?
  options:
  - One to three
  - Every one you found
  - None
  answer: 0
  why: If everything is important, nothing is.
- q: Which sentence is best in a report?
  options:
  - Ikeja's sales fell 12% because the shop closed for 4 days
  - Ikeja's sales are not good
  answer: 0
  why: It has a number, a comparison and a reason you can check.
---
Look at the table for five seconds. Oshodi sold more, so Oshodi did better. Right?

Now do the work, and see if you still think so.

## Make it fair

Raw totals reward size. Before you compare, divide by something:

- sales ÷ staff
- sales ÷ customers
- sales ÷ days open
- complaints ÷ orders

## A report people read

1. **The answer first.** One sentence.
2. **The proof.** Two or three numbers, each with a comparison.
3. **What you're not sure about.**
4. **What to do next.**

> Kano did better in March, although Jos sold more in total. Each Kano worker brought in ₦410,000, against ₦300,000 in Jos, and Kano's customers spent more per visit. We don't know yet if that's the new menu or the salary week. I'd try the new menu in Jos for two weeks and compare.

A busy person can act on it.

## Don't blame people

Numbers show *what*, and rarely *why*. Oshodi may have a harder location, or two people on leave. Ask before you point a finger.
