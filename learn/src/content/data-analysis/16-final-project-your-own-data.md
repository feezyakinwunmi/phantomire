---
title: 'Final project: your own exercise book'
summary: Somewhere near you, somebody is calling it "luck".
order: 16
level: 4
minutes: 15
hook: ''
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
<div class="chat">
<b>Unknown number</b>
<p>Good evening. My name is Mrs Coker. I have a bakery</p>
<p>Alhaji gave me your number. He said you're the girl that can read an exercise book</p>
<p>How much do you charge?</p>
</div>

Ngozi showed it to her mother. They looked at each other.

"Mummy... how much do I charge?"

A year ago, all she'd done was to copy out two weeks of bread. Nobody had taught her. She'd only been curious enough to open the book.

Now it's you.

## No more practice tables

You're going to do one real analysis, for one real person, from the beginning to the end. Choose something **small enough to finish this week**. (Ask Segun about big projects.)

- **A shop near you.** Two weeks of sales. Which day needs more stock?
- **Your own money.** Thirty days of bank alerts. Where's it going?
- **Your class.** Hours of sleep, and test scores. (Ask permission, and don't use names.)
- **Your football team.** The last thirty matches. Are they really better at home, or does it only *feel* like it?
- **Your page.** Thirty posts. What do the best ones have in common?

## The road, one last time

<figure><img src="../img/lessons/analysis-road.svg" alt="A road with five stops: ask, collect, clean, look, tell" width="720" height="340"></figure>

1. **Ask.** Write down the question, and show it to the person. *"If I find out, what will you do?"*
2. **Collect.** At least thirty rows. If the records don't exist, then *create* them. Write it down every evening for two weeks. That's what her mother did, and it's how all of this started.
3. **Clean.** Photocopy it first. Wash it. Never invent. Write down each thing that you changed.
4. **Look.** Count, compare, and be fair. Check it in two different ways. Look for the Friday.
5. **Tell.** One chart, with a title that says the point. Three sentences. And the weak part, aloud.

Then comes the step that everybody skips: **send it to them.** Put it in their hands. Ask, *"So what will you do now?"* If they do something, you're an analyst. The certificate can come later.

## Other people's details aren't yours

Those records have names in them. Phone numbers. Who's owing, who's ill, who bought what.

Before you show your work to *anybody* else, take those out. "Customer 14" works just as well. Nobody needs to know that it's Mr Bassey. In Nigeria there's a law about this too, the Data Protection Act, and it expects anyone who keeps people's details to look after them. But you shouldn't need a law. You just have to imagine that it's *your* mother's name in the table.

## When it isn't what they wanted to hear

It'll happen. The owner loves his new idea. Your numbers say that it isn't working.

Don't hide it, and don't hit him with it either. *"I could see why you liked the idea. I checked it three times. This is what happened, and this is what I'd try next."* Kind, clear, and with the proof in your hand. That's the day you become valuable. Anybody can bring good news.

## Then keep it

Make one page out of it. Four small parts: **the question, what you did, the chart, and what changed.** That's a portfolio piece. Two or three of those, for real people, will open more doors than a folder full of certificates.

And after that? If a job asks for it, learn **SQL**. It's the language for asking questions to very big exercise books, the ones with millions of rows. Then maybe **Power BI**, for charts that update themselves, or **Python**. You'll find them easier than you think. You already know how to ask the question, and that was always the difficult part.

<details class="think"><summary>How much should Ngozi charge for the bakery?</summary><p>There isn't one right answer. But she can use what she knows: if she helps Mrs Coker to stop throwing away ₦20,000 of bread every week, what's that worth in a year? About a million naira. So she shouldn't charge for "two days with a spreadsheet". She should think about what the answer is worth to the person who's asking.</p></details>

Mrs Coker's bakery had been throwing away bread on Sundays.

Ngozi laughed until her stomach hurt. Then she picked up her pen, and opened the book.

When you finish yours, show us. Tag **@phantomire01**, with the chart (and without the names!). We want to know what the exercise book said.

<p class="keep"><b>Keep this one</b> Somebody near you is calling it luck. Open the book, look carefully, and help them decide.</p>
