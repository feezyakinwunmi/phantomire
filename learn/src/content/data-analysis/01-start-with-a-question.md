---
title: A good question
summary: '"My business is slow. Do that your computer thing for me," said Uncle Kunle. But what exactly should she do?'
order: 1
level: 1
minutes: 6
hook: Now she knows what to count. Then he hands her his notebook, and she can't read it.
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
The story of the bread had travelled.

By Wednesday the woman who fries akara had heard it. By Friday, Uncle Kunle was standing in front of Mama Ngozi's shop. He sells provisions on the other side of the road: milk, sugar, rice, everything.

"Ngozi! I heard you have a computer that can see why business is bad."

"It's not really like that, sir."

"My own is slow. Do that thing for me."

Ngozi went home, opened a new Google Sheet, and looked at it. It was very white. She looked at it for twenty minutes. *What am I supposed to do now?*

## The problem wasn't the computer

With the bread it was easy, because her mother had a **question**. *How many loaves should I buy on Sunday?*

What was Uncle Kunle's question? "Business is slow" isn't one. It's a feeling. It's like entering a taxi and telling the driver, *"I'm tired of this place."* He understands you. But where should he drive?

> **Before the sheet, before the numbers, before anything: what do you want to know, and what will you do when you know it?**

<figure><img src="../img/lessons/feeling-question.svg" alt="On the left, a cloud that says business is slow. On the right, a clear question: which day sold least last month?" width="720" height="340"></figure>

## Turning a feeling into a question

She went back the next morning with a biro.

"Uncle, slow compared to *when*?"

"To before now."

"Before Christmas? Or before last year?"

He scratched his head. "...Since the new shop opened at the junction. In October."

Ah! *Now* there was something to look at. Did you see what she did? She only asked two small questions, *compared with what?* and *since when?*

A good question has three things in it. A thing you can **count**. A **time**. And usually, something to **compare** it with.

| It's a feeling | It's a question |
|---|---|
| Business is slow | Did I sell less in November than in September? |
| People like my food | How many customers came back within a month? |
| Instagram isn't helping | Of my last 50 orders, how many said they saw me there? |

You can sit down and *answer* the ones on the right. The ones on the left, you can only argue about them.

## Who's going to use the answer?

There's one more thing to ask, and nearly everybody forgets it. "Uncle, if you find out, what will you *do*?"

He thought about it. "If it's the morning people that have stopped coming, I'll open earlier. If it's the rice, I'll reduce the price."

So there's a **decision** waiting at the end. If nothing would change, no matter what the answer is, then don't waste your weekend on it. You're only decorating.

## The whole journey

This is the road from here to the end of the course:

1. **Ask.** What do we need to decide?
2. **Collect.** What do we already have? (It's usually more than you think. Remember the exercise book.)
3. **Clean.** It'll be dirty. It's always dirty.
4. **Look.** Count it, compare it, find the pattern.
5. **Tell.** One clear answer, and what to do about it.

You'll walk this road many times. It's the same road for a bread shop and for a bank.

And you need only one thing in your bag: **Google Sheets**. It's free, on a phone or a laptop. If you have Excel, use that. What we'll do works in both.

<details class="think"><summary>A friend says, "I'm wasting money." How would you turn it into a question?</summary><p>Maybe: "How much did I spend on food last month, compared to the month before?" Or "What did I buy more than ten times?" You can answer both with your bank alerts. And what would you do with the answer? If it's "nothing", then you only wanted to complain, and that's allowed too.</p></details>

<p class="keep"><b>Keep this one</b> Compared with what? Since when? And what will you do when you know?</p>
