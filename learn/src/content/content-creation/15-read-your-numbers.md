---
title: Read your numbers
summary: Four numbers that tell you what to make next.
order: 15
level: 4
minutes: 13
challenge:
  task: 'Read these numbers and decide what to do next. Video A: 5,000 views, most leave after 2 seconds. Video B: 900 views, most watch to the end, 70 saves. Video C: 1,200 views, 45 comments asking "where is this place?"'
  fields:
  - label: What is wrong with video A, and what would you change?
    rows: 2
  - label: What does video B tell you?
    rows: 2
  - label: What would you make next because of video C?
    rows: 2
  - label: If you could only repeat one of them, which one, and why?
    rows: 2
  checks:
  - say: You looked at the start of A
    field:
    - 1
    text: \b(hook|start|first|opening|beginning|intro|seconds?)\b
  - say: You noticed the saves or how long people watched B
    field:
    - 2
    text: \b(sav(e|es|ed|ing)|end|useful|watch(ed|ing)?|finish(ed)?|value|helpful)\b
  - say: Your idea from C is 6 words or more
    field:
    - 3
    minWords: 6
  - say: It uses the place people asked about
    field:
    - 3
    text: \b(place|where|location|address|spot|tour|direction|map|visit)
  - say: You chose one and gave a reason, in 10 words or more
    field:
    - 4
    minWords: 10
quiz:
- q: Many people leave in the first three seconds. What do you change?
  options:
  - The ending
  - The hook
  - The hashtags
  answer: 1
  why: They never reached the rest, so the rest can't be the problem.
- q: What does a high number of saves suggest?
  options:
  - People found it useful
  - People disliked it
  - The video was long
  answer: 0
  why: They plan to come back. Make more on that subject.
- q: One video did very badly. What does it prove?
  options:
  - You should stop
  - Very little. Look for a pattern over ten or more
  - Your page is banned
  answer: 1
  why: One video can fail for no clear reason. Ten can teach you something.
- q: Which matters most to a small business page?
  options:
  - Followers
  - People asking for the price
  - Likes from friends
  answer: 1
  why: Count what you actually want. Followers don't pay rent, customers do.
---
Views feel good. They're also the number that tells you the least.

## Four numbers worth reading

| Number | What it tells you | If it's low |
|---|---|---|
| **How many stay past 3 seconds** | Is the hook working? | Change the first line and first picture |
| **How long people watch** | Is the middle boring? | Cut more |
| **Saves and shares** | Is it useful or worth passing on? | Be more exact, or more honest |
| **Messages, orders, sign-ups** | Is it doing its job? | Make your request clearer |

You'll find them under *Insights* or *Analytics*. On some apps you need a professional account, which is free.

## Compare with yourself

Another page has different people, another country, perhaps paid adverts. Compare this month with your last month.

## A simple Sunday habit

Ten minutes, once a week:

1. Which post did best, on the number I care about?
2. What was different about it: topic, hook, length, face?
3. What will I repeat this week?
4. What will I stop doing?

Write it down. After two months, you'll have a guide to your own audience that nobody can sell you.

## Look after your head

Don't check every ten minutes. A slow post isn't a verdict on you. If posting starts to make you feel bad about yourself, take a week off. The page will still be there.
