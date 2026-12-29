---
title: Read your channel
summary: Which numbers to trust, and what to do about them.
order: 12
level: 4
minutes: 13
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
YouTube Studio shows you a hundred numbers. Most channels need four, read in this order.

## The chain

1. **Impressions:** how many people were shown your thumbnail.
2. **Click-through rate:** how many of them clicked.
3. **Average percentage viewed:** how much they watched.
4. **What they did next:** subscribed, watched another, bought, messaged.

A weak link early in the chain hides everything after it. Always fix the **first** weak link.

| What you see | Meaning | Do this |
|---|---|---|
| Shown a lot, few clicks | The packaging is weak | New title and thumbnail |
| Many clicks, short watch | The opening is slow, or you oversold it | A better start next time, a more honest title now |
| Good on both, few impressions | YouTube doesn't know who to show it to yet | More videos for the same viewer |
| Good everywhere | A winner | Make part two this week |

There's no perfect click rate. Compare your videos with **each other**, not with a stranger's.

## A monthly habit

Once a month, look at the last 90 days:

- Which three videos brought the most **subscribers**, not views?
- What do they share?
- What are people typing to find you? It's under *Traffic source: YouTube search*.
- What will you make more of, and what will you stop?
