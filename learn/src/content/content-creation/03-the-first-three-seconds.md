---
title: The first three seconds
summary: Nobody owes you their attention. Earn it quickly.
order: 3
level: 1
minutes: 14
challenge:
  task: Write three different hooks for the same video, then choose one.
  fields:
  - label: What is the video about?
    rows: 1
    hint: Removing oil stains from clothes
  - label: 'Hook 1: start with the problem'
    rows: 1
    hint: That palm oil stain is not permanent.
  - label: 'Hook 2: start with the result'
    rows: 1
    hint: This shirt was ruined yesterday.
  - label: 'Hook 3: start with a question or a surprise'
    rows: 1
  - label: Which one would stop you, and why?
    rows: 2
  checks:
  - say: The topic is clear, in 3 words or more
    field:
    - 1
    minWords: 3
  - say: Hook 1 has 4 to 14 words
    field:
    - 2
    minWords: 4
    maxWords: 14
  - say: Hook 2 has 4 to 14 words
    field:
    - 3
    minWords: 4
    maxWords: 14
  - say: Hook 3 has 4 to 14 words
    field:
    - 4
    minWords: 4
    maxWords: 14
  - say: No hook starts with a greeting
    field:
    - 2
    - 3
    - 4
    absent: ^\s*(hi|hey|hello|welcome|good (morning|evening|afternoon)|so today|in this video|my name)\b
  - say: All three are different
    field:
    - 2
    - 3
    - 4
    different: true
  - say: You explained your choice in 8 words or more
    field:
    - 5
    minWords: 8
quiz:
- q: Which opening is strongest?
  options:
  - Hey guys, welcome back to my channel
  - This ₦500 trick saved my white shoes
  - So today I want to talk about something
  answer: 1
  why: It starts inside the story, with something exact. The others make people wait.
- q: What is wrong with a hook that lies?
  options:
  - Nothing, views are views
  - People leave, and stop trusting you
  - It is too short
  answer: 1
  why: If the video doesn't keep the promise, they learn to skip you.
- q: Many people watch with the sound off at first. What should you do?
  options:
  - Shout
  - Show something and put the main words on screen
  - Nothing
  answer: 1
  why: The first picture and the first words on screen do half of the work.
- q: What is the best time to say your name?
  options:
  - First
  - After you've given them a reason to care
  answer: 1
  why: Your name means something once you've helped them.
---
Watch yourself scroll for one minute. Notice how quickly your thumb decides. Your video gets the same treatment.

## What makes a thumb stop

| Type | Example |
|---|---|
| **The problem** | "Your phone isn't slow. It's full." |
| **The result first** | "I made this chair from two pallets." |
| **A clear surprise** | "I stopped posting every day and got more orders." |
| **A question they already have** | "Why does your jollof always burn?" |
| **In the middle of action** | *You're already pouring, cutting or running* |

## Three rules

1. **Be exact.** "I made ₦38,000 in one weekend" beats "I made money". Only say it if it's true.
2. **Remove the warm-up.** Delete "Hey guys", your name and "In this video". Most videos improve when you cut the first sentence.
3. **Keep the promise.** If you open with a ruined shirt, show the clean shirt.

## The first picture

People see before they hear. Start with the thing itself: the stain, the empty pot, your shocked face. Not a logo. Not a black screen.

## Practise like this

Write ten hooks for one video. The first three will be what everybody writes. The good ones usually come after number six.
