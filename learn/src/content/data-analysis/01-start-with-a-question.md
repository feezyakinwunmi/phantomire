---
title: Start with a question
summary: Data is boring until somebody needs an answer.
order: 1
level: 1
minutes: 10
challenge:
  task: 'Turn a vague worry into questions that data can answer. A salon owner says: "Business is slow these days."'
  fields:
  - label: Who has to decide something, and what might they decide?
    rows: 2
  - label: Three exact questions that could help, one on each line
    rows: 4
  - label: What information would you need to answer the first one?
    rows: 2
  - label: If the answer surprised you, what would the owner do differently?
    rows: 2
  checks:
  - say: You named the decision, in 8 words or more
    field:
    - 1
    minWords: 8
  - say: Three questions
    field:
    - 2
    minLines: 3
    minLine: 5
  - say: At least two ask how many, how much, which, when or what share
    field:
    - 2
    linesWith: \b(how many|how much|which|when|what (day|time|share|percent|percentage|service)|how often)\b
    min: 2
  - say: You know what you need, in 6 words or more
    field:
    - 3
    minWords: 6
  - say: The answer would change something, in 8 words or more
    field:
    - 4
    minWords: 8
quiz:
- q: What comes first in good analysis?
  options:
  - A chart
  - A clear question
  - A big spreadsheet
  answer: 1
  why: Without a question you'll make pretty charts that nobody uses.
- q: Which question can data answer best?
  options:
  - Is our food good?
  - Which three dishes sold most last month?
  - Why is life hard?
  answer: 1
  why: It names a thing to count and a time.
- q: Someone says "sales are bad". What do you ask?
  options:
  - Bad compared with what, and since when?
  - Nothing
  - Who is to blame?
  answer: 0
  why: Numbers only mean something next to other numbers.
- q: Who is analysis for?
  options:
  - The person who must decide something
  - The computer
  - The analyst
  answer: 0
  why: If nobody will act differently, you didn't need the analysis.
---
Data analysis means using facts to help someone decide. That's all. The spreadsheets and charts are tools.

## Vague and exact

| Vague | Exact |
|---|---|
| Are we doing well? | Did we earn more this month than last month? |
| Do people like us? | How many customers came back within 30 days? |
| Is Instagram useful? | How many orders last month said "I saw you on Instagram"? |

An exact question has a **thing to count**, a **time**, and often a **comparison**.

## The loop

1. **Ask:** what must be decided?
2. **Collect:** what do we already have?
3. **Clean:** fix the mess. This takes the longest.
4. **Look:** count, compare, find patterns.
5. **Tell:** one clear answer, and what to do.

This course goes round that loop with everyday numbers.

## What you need

A free spreadsheet: **Google Sheets** on any phone or laptop, or Excel. The formulas here work in both. You can do every challenge on this page, but copy the tables into a sheet when you see the button. Your fingers have to learn it too.
