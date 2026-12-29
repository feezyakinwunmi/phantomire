---
title: 'Final project: your own data'
summary: Collect it, clean it, and help somebody decide.
order: 16
level: 4
minutes: 120
challenge:
  task: Do a real analysis with at least 30 rows. A shop, a class, your own spending, a football team, your channel.
  fields:
  - label: The question, and who needs the answer
    rows: 2
  - label: How many rows, and where they came from
    rows: 2
  - label: What you cleaned, one on each line
    rows: 4
  - label: Two formulas you used, one on each line
    rows: 3
  - label: Your findings, with numbers
    rows: 5
  - label: What should they do, and what are you not sure about?
    rows: 4
  checks:
  - say: The question and the person, in 10 words or more
    field:
    - 1
    minWords: 10
  - say: 30 rows or more
    field:
    - 2
    atLeast: 30
  - say: You said where they came from, in 5 words or more
    field:
    - 2
    minWords: 5
  - say: Two cleaning steps or more
    field:
    - 3
    minLines: 2
  - say: Two formulas
    field:
    - 4
    linesWith: ^=\s*\S+
    min: 2
  - say: Your findings have 25 words or more
    field:
    - 5
    minWords: 25
  - say: With at least two numbers
    field:
    - 5
    text: \d[\d,.]*\D+\d
  - say: A suggestion and a doubt, in 20 words or more
    field:
    - 6
    minWords: 20
  - say: You admitted what you don't know
    field:
    - 6
    text: \b(not sure|unsure|don'?t know|don’t know|may|might|only|small|unclear|missing|check)
quiz:
- q: Which project is best for your first portfolio?
  options:
  - One that helped a real person decide something
  - The biggest dataset online
  - One copied from a tutorial
  answer: 0
  why: You can tell the story of what changed.
- q: The people in your data gave you their phone numbers. What do you do before showing it?
  options:
  - Nothing
  - Remove names, numbers and anything private
  answer: 1
  why: Nigerian data protection law expects care, and so do they.
- q: Your result says the owner's favourite idea failed. What do you do?
  options:
  - Change the numbers
  - Tell them kindly, with the proof
  answer: 1
  why: That is the job.
- q: What should you learn after this?
  options:
  - SQL, then a tool such as Power BI or Python, when a job needs them
  - Everything at once
  - Nothing
  answer: 0
  why: SQL asks big databases the same kinds of questions you asked here.
---
No more practice tables. Choose something real and small enough to finish this week.

## Ideas

- **A shop near you:** two weeks of sales. Which day needs more stock?
- **Your own spending:** 30 days. Where does it really go?
- **Your class:** hours studied and test scores, with permission and no names.
- **A football team:** the last 30 matches. Do they score more at home?
- **Your channel or page:** 30 posts. What do the best ones share?

## Do it in this order

1. Write the question. Show it to the person who needs the answer.
2. Collect. If it doesn't exist, write it down yourself every day. That counts.
3. Keep a `raw` sheet you never touch.
4. Clean, and note each change.
5. Count, compare, make it fair.
6. One chart. The title says the point.
7. Write the message: the answer, the proof, the action, the doubt.
8. **Send it to them.** Ask what they'll do.

## Look after people's details

Remove names, phone numbers and addresses before you show it to anyone else. "Customer 14" works just as well. The Nigeria Data Protection Act expects organisations that hold personal details to protect them.

## Then use it

Save it as a page with four parts: the question, what you did, the chart, what changed. That's a portfolio piece. Two or three of those, for real people, will open more doors than a certificate.

You can now do what many offices still can't: ask a clear question, get an honest answer, and explain it so that somebody acts.
