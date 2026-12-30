---
title: Four numbers
summary: YouTube shows you a hundred numbers. Uncle was looking at the wrong ninety-six.
order: 12
level: 4
minutes: 6
hook: Kelvin's channel is growing. And Kelvin hasn't slept since Thursday.
challenge:
  task: Three videos, one month. Decide what to do with each.
  table:
    - - Video
      - Shown to
      - Clicked
      - Average watched
      - New subscribers
    - - How to register a business
      - 40,000
      - 2%
      - 65%
      - '90'
    - - My day in the market
      - 9,000
      - 9%
      - 22%
      - '4'
    - - Best cheap microphones
      - 25,000
      - 7%
      - 58%
      - '210'
  fields:
    - label: How many people clicked on the business video? (40,000 at 2%)
      rows: 1
    - label: How many clicked on the microphones video? (25,000 at 7%)
      rows: 1
    - label: What is wrong with the business video, and what will you change?
      rows: 2
    - label: What is wrong with the market video?
      rows: 2
    - label: Which video should get a follow-up, and what would it be?
      rows: 2
  checks:
    - say: The business clicks are right
      field:
        - 1
      equals: 800
    - say: The microphone clicks are right
      field:
        - 2
      equals: 1750
    - say: You fix how the business video looks from outside
      field:
        - 3
      text: \b(title|thumbnail|click|cover|picture)
    - say: You see that people leave the market video early
      field:
        - 4
      text: \b(leave|left|start|opening|boring|retention|watch|title|promise|slow|hook|intro)
    - say: You chose one and said why, in 8 words or more
      field:
        - 5
      minWords: 8
    - say: The follow-up is about microphones or sound
      field:
        - 5
      text: \b(micro?phones?|mics?|sound|audio)
quiz:
  - q: Many people see the thumbnail, but few click. What do you fix?
    options:
      - The ending
      - The title and thumbnail
      - The sound
    answer: 1
    why: The video hasn't had its chance yet.
  - q: Many click, but leave after 20 seconds. What do you fix?
    options:
      - The opening, or a title that promises something else
      - The tags
      - The upload time
    answer: 0
    why: They came for something and didn't see it.
  - q: People watch to the end, but the video isn't shown to many. What helps?
    options:
      - Deleting it
      - More videos for the same viewer, and a stronger title and thumbnail
    answer: 1
    why: Good retention is a base. Give YouTube more to connect it to.
  - q: Your channel falls for one week. What do you do?
    options:
      - Change everything
      - Look at the last 28 or 90 days before you decide
    answer: 1
    why: One week is noise.
---
Uncle had discovered YouTube Studio, and now he was worse than before.

"It went down by 4%! What's 'unique viewers'? Who's 'End screen element click rate'? Is he owing me?"

There are about a hundred numbers in there. You need **four**. And you have to read them in the right order.

## Follow one passenger

<figure><img src="../img/lessons/four-links.svg" alt="A chain of four links: they saw it, they clicked, they stayed, they did something next. The second link is cracked" width="720" height="330"></figure>

1. **They saw it.** Your signboard was put in front of them. *(Impressions)*
2. **They clicked.** Out of everybody who saw it, how many tapped? *(Click-through rate)*
3. **They stayed.** How much of it did they watch? *(Average percentage viewed)*
4. **They did something.** They subscribed, watched another one, or sent you a message.

It's a chain. If the second link is broken, the third one can't save you! You can have the most beautiful video in the world, and it doesn't matter, because nobody came inside.

> **Find the FIRST broken link, and fix only that one.**

## The doctor's table

| What you see | What's wrong | The medicine |
|---|---|---|
| Many saw it, few clicked | The signboard | A new title and picture. You don't have to film anything. |
| Many clicked, but they left quickly | The start was slow, or the signboard promised something else | Be more honest in the title. Start faster next time. |
| They clicked and they stayed, but few people are *seeing* it | YouTube doesn't know who to give it to yet | More videos for the **same kind of person**. Keep the signboard strong. |
| Everything's good | *You've found it!* | Make its brother. This week. Now. |

It's like a sick bus. You don't change the tyres, the radio and the driver all at once. You ask, *"Does it start?"* If it doesn't start, leave the tyres alone.

## "What's a good number?"

Everybody asks this. *"Is 4% good? Somebody said it should be 10%."*

There isn't one. A video that's shown to your 200 loyal people will have a high number. If it's shown to 40,000 strangers, it'll be lower, and that's *normal*.

So don't compare yourself with the man on the internet. **Put your own videos in a line, and compare them with each other.** Why did this one get 7%, and that one 2%? *That* you can learn from.

## One bad week

One Monday, everything had gone down. Uncle had already started writing his farewell message.

"Uncle. Change it to **90 days**."

He tapped it. The line was going up, like a hill. That bad week was just one small stone on the road.

It was also the week of exams. And the rain. And there was no light from Tuesday until Friday. Before you panic, look at the last **28 days**, or the last **90**. Never look at one week. *Definitely* don't look at one day.

## Once a month, with tea

1. Which three brought me the most **subscribers**? (Not views. Subscribers. Views walk past the gate, as Zainab says.)
2. What do those three have in common?
3. What are people typing before they find me? You'll find it under *Traffic source: YouTube search*. It's the box again, and now it's talking about **you**.
4. What will I make more of? What will I *stop*?

<details class="think"><summary>9,000 people saw it. 9% of them clicked. But on average they only watched 22% of it. Which link is broken?</summary><p>Not the first, and not the second: 9% is a lot of clicks, so the signboard's strong. It's the third. They came in, looked around, and left. So either the start was slow, or the sign was TOO good, and what was inside wasn't what they'd been promised. Changing the thumbnail would be the wrong medicine.</p></details>

Uncle looked at his three best ones. *Buying an engine. Buying a gearbox. Buying a bus from a relative without fighting.*

"They're all about *buying*," he said slowly.

He opened his exercise book, and he crossed out the next five titles.

<p class="keep"><b>Keep this one</b> Saw it, clicked, stayed, did something. Fix the first broken link. And look at 90 days, never at one.</p>
