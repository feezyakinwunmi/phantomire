---
title: One picture, one point
summary: Ngozi showed Sade her first chart. Sade looked at it and said, "It's very... colourful."
order: 12
level: 3
minutes: 6
hook: A cream advert says that 9 out of 10 people love it. Ngozi's mother has already brought out her purse.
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
Ngozi had stayed up late. It was a pie chart, in 3D, with eleven slices and eleven colours. It was even leaning a little to one side, like a plate falling off a table.

She turned the laptop round. Sade looked at it for a long time.

"It's very... colourful," said Sade.

"What does it say to you?"

"...That you worked hard?"

Ngozi closed the laptop.

## Remember the bread

Do you remember the picture of the bread? Seven bars. Six tall and one short. Nobody explained it. Mama Ngozi just *saw* it, in one second, and she never forgot it.

That's what a chart is for.

> **A chart is one point that you can see.** If they have to study it, it isn't working.

## Let the question choose

People choose charts because they're fine. That's how Ngozi got eleven colours. But each shape is good at one kind of question:

<figure><img src="../img/lessons/chart-kinds.svg" alt="Four small charts: a line for change over time, bars for which is bigger, a pie for parts of a whole, and dots for whether two things move together" width="720" height="350"></figure>

- **"How has it changed?"** Use a **line**. Your eyes follow it like a road going up a hill. Sales over twelve months, or your weight since January.
- **"Which is bigger?"** Use **bars**. Put the biggest first, and let them go down like stairs.
- **"How is it shared?"** Use a **pie**, but only for two or three pieces. Try sharing a real pie among eleven people. Everybody gets crumbs, and nobody can tell whose is bigger.
- **"Do these two things move together?"** Use **dots**, a **scatter** chart. Each person is a dot. Do the ones who sleep more also score higher? If the dots climb together, there's something there.
- **Only one number matters?** Then don't draw anything. Write it **big**.

When you're not sure, use bars. It's very hard to misunderstand a bar.

## Six small things

1. **Let the title say the point.** Not *"Sales by day"*. Say ***"Friday sells twice as much as Monday"***. Now they understand before they've even looked.
2. **Sort the bars.** Biggest to smallest. (Unless they're days or months. Those have their own order.)
3. **One strong colour**, for the thing that matters. Make the others grey. If everybody in the room is shouting, you can't hear anyone.
4. **Write the number on the bar.** Then you can remove those lines at the back.
5. **Say what you're counting.** Is it naira? People? Kilograms?
6. **No 3D. Ever.** The slices at the front look bigger than the ones at the back, only because they're nearer. It isn't decoration. It's a small lie.

## In the sheet

Select your table, go to *Insert*, and choose *Chart*. The sheet will suggest one, and it's often the wrong one. It doesn't know your question. *You* do. Change it.

## The five-second test

Show it to somebody for five seconds. Then cover it with your hand and ask, *"What did it say?"*

If they tell you the point, you've finished. If they say, *"It was purple,"* go back.

It's the same test that Bola and Bimpe do with their pages. It's honest, it's free, and it hurts a little.

<details class="think"><summary>Which chart? "What did I spend my money on last month?" There are nine things.</summary><p>Bars, sorted, with the biggest at the top. Many people choose a pie, because it feels like "sharing my money". But with nine slices, can you tell transport from data? With bars you'll see it immediately. And it'll be food. It's always food.</p></details>

Ngozi made it again. Six grey bars, and one purple one. The title was: ***"Lekki spends twice as much as anywhere else."***

She turned the laptop round. It was four seconds before Sade grabbed her phone and started looking for a dispatch rider in Lekki.

<p class="keep"><b>Keep this one</b> One picture, one point. The question chooses the shape. And the title says it aloud.</p>
