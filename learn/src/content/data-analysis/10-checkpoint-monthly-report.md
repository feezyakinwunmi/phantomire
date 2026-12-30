---
title: 'Checkpoint: Alhaji''s two car washes'
summary: '"Oshodi made more money," said Alhaji. "So I''m closing Ajah." Wait. Wait!'
order: 10
level: 2
minutes: 12
hook: The prices changed on Monday. Row 43 still has the old one, and nobody has noticed.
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
Alhaji's car wash was doing well, so he'd opened a second one. Now he had Oshodi, the old one, and Ajah, the new one.

He showed Ngozi the figures on his phone. He had to hold it away from the sun.

"Oshodi: one point five million. Ajah: nine hundred and sixty thousand. I'm closing Ajah. That boy that's managing it isn't serious."

The boy that was managing it was standing right behind him.

"Alhaji," said Ngozi quickly, "please give me one hour."

## The big one always looks better

Take two families. The first one ate ten cups of rice, and the second ate six. So the first family are the greedy ones?

But how many **people** are in each house?

That's the question that Alhaji hadn't asked. A bigger branch *will* bring more money. It has more hands. It would be strange if it didn't! You're not measuring how good it is. You're only measuring how **big** it is.

> **To be fair, divide.** By the number of workers. By the number of customers. By the days they were open.

<figure><img src="../img/lessons/fair-compare.svg" alt="On the left, two pots of rice of different sizes. On the right, the same rice shared on plates for each person, and the smaller pot gives more to each" width="720" height="350"></figure>

You'll do the division yourself in the practice. Do it before you read on, if you want to feel what Ngozi felt.

...

Are you back? Did your eyebrows go up?

## A report that somebody will actually read

Alhaji doesn't read long things. (Nobody does.) So this is the shape of a report that works:

1. **The answer first.** One sentence.
2. **The proof.** Two or three numbers, not twelve. Each one compared with something.
3. **What you're not sure about.**
4. **What to do next.**

Here's one about two restaurants, so that you can see the shape:

> **Kano did better in March**, although Jos sold more in total. Each worker in Kano brought in ₦410,000, against ₦300,000 in Jos, and Kano's customers spent more on each visit. We don't know yet if it was the new menu, or only the salary week. **I'd try the new menu in Jos for two weeks**, and then compare again.

It takes twenty seconds to read. And when he's finished, he knows what to do.

Look at how the numbers are used. She didn't write "₦410,000" by itself. *₦410,000, **against** ₦300,000.* A number standing alone means nothing. Is ₦410,000 good? Compared with what?

## "What" isn't "who"

The numbers can tell you **what** happened. They're very bad at telling you **why**.

Maybe two people in Oshodi were ill. Maybe they were repairing the road in front of it. If you walk in and say, "Oshodi people are lazy," you could be wrong, *and* you'll have six new enemies.

So before you point at anybody, **ask**. "I noticed this. What was happening that month?" You'll nearly always learn something that isn't in the sheet.

## When your number doesn't match theirs

One day the accountant will say, "That isn't what I have." Don't fight. Sit down together and compare three small things: the **dates**, the **filters**, and **what each of you counted**. One of you started from the 1st, and the other one started from the 3rd. It's nearly always something like that.

<details class="think"><summary>Which is the better sentence? "Sales fell 12%." or "Sales fell 12%, because the shop was closed for four days."</summary><p>The second, by far. The first one makes the owner panic. The second one tells him that there's nothing to panic about. A number with its reason beside it is worth ten numbers.</p></details>

Alhaji listened to the end. He was silent for some time, and then he turned round to look at the boy.

"What's your name again?"

"Musa, sir."

"Musa. Come and sit down. Tell me what you're doing in that place."

<p class="keep"><b>Keep this one</b> Big isn't the same as good. Divide first, then compare. Answer first, proof second, and always what to do next.</p>

That's session two. You've just saved somebody's job with a division.
