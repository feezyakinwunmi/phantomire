---
title: The right chart
summary: Choose it by the question, not by how it looks.
order: 12
level: 3
minutes: 13
challenge:
  task: Choose the best chart for each question.
  fields:
  - label: How did our followers change from January to June?
    options:
    - Line
    - Bar
    - Pie
    - Scatter
  - label: Which of our 8 dishes sells most?
    options:
    - Line
    - Bar
    - Pie
    - Scatter
  - label: Do students who sleep more score higher?
    options:
    - Line
    - Bar
    - Pie
    - Scatter
  - label: What share of customers pay by transfer, and what share by cash?
    options:
    - Line
    - Pie
    - Scatter
  - label: Write a title for the followers chart that says the point. They went from 2,000 to 9,000
    rows: 1
  - label: A friend made a 3D pie chart with 11 colours. What would you tell them?
    rows: 2
  checks:
  - say: Followers
    field:
    - 1
    pick: Line
  - say: Dishes
    field:
    - 2
    pick: Bar
  - say: Sleep and scores
    field:
    - 3
    pick: Scatter
  - say: Cash and transfer
    field:
    - 4
    pick: Pie
  - say: Your title has 4 to 14 words
    field:
    - 5
    minWords: 4
    maxWords: 14
  - say: It says what happened
    field:
    - 5
    text: \b(grew|grow|rose|rise|more|from|gained|times|up|added|jump|increas|quadrupl|passed|reach)
  - say: Your advice is kind and useful, in 10 words or more
    field:
    - 6
    minWords: 10
quiz:
- q: Which chart shows sales over 12 months?
  options:
  - A pie
  - A line
  - A scatter
  answer: 1
  why: Lines show how something moves through time.
- q: You have 9 product categories to compare. Which is clearest?
  options:
  - A pie with 9 slices
  - A bar chart, sorted
  - A 3D chart
  answer: 1
  why: People compare lengths easily, and angles badly.
- q: What should a chart's title say?
  options:
  - '"Chart 1"'
  - The main point, such as "Friday sells twice as much as Monday"
  - The file name
  answer: 1
  why: Then a busy reader gets it without studying.
- q: What does a scatter chart show?
  options:
  - Whether two numbers move together
  - Parts of a whole
  - Time
  answer: 0
  why: For example, adverts paid for against orders received.
---
A chart is an argument in a picture. Choose the shape that makes your point obvious.

| You want to show | Use |
|---|---|
| Change over time | **Line** |
| Which is bigger | **Bar**, sorted from biggest to smallest |
| Two or three parts of a whole | **Pie**, or one bar split in parts |
| Whether two numbers move together | **Scatter** |
| One important number | **Just the number**, large |

When you're not sure, use bars. They're hard to misread.

## Make it clear

1. **The title says the point:** "Friday sells twice as much as Monday", not "Sales by day".
2. **Sort the bars,** unless the order means something, like days.
3. **One strong colour** for what matters, grey for the rest.
4. **Write the values on the bars** and delete the lines behind them.
5. **Say the unit:** ₦, people, kg.
6. **No 3D.** It makes the near slices look bigger.

## In the sheet

Select the table, then *Insert, Chart*. The first suggestion is often wrong. Change the type yourself.

## The five-second test

Show it to somebody for five seconds, then hide it. Ask what it said. If they tell you about the colours, start again.
