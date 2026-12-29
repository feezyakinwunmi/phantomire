---
title: Talk to one person
summary: '"Hello everybody" speaks to nobody.'
order: 2
level: 1
minutes: 10
challenge:
  task: Describe one real person you'd like to help. Change their name.
  fields:
  - label: Name and what they do all day
    rows: 2
    hint: Chisom, final-year student, sells wigs from her room
  - label: What problem do they have this week?
    rows: 2
  - label: How would they say that problem in a chat? Use their words
    rows: 2
    hint: '"I post every day and nobody is asking for price"'
  - label: Write one video title made for them
    rows: 1
  checks:
  - say: You described a real day, in 6 words or more
    field:
    - 1
    minWords: 6
  - say: The problem is written in 6 words or more
    field:
    - 2
    minWords: 6
  - say: 'It sounds like a chat: it uses I, me or my'
    field:
    - 3
    text: \b(i|i'm|i’m|me|my|abeg|wetin|dey)\b
  - say: The title has 4 to 14 words
    field:
    - 4
    minWords: 4
    maxWords: 14
  - say: The title doesn't greet everybody
    field:
    - 4
    absent: \b(everyone|everybody|hey guys|hi guys|hello)\b
quiz:
- q: Why imagine one real person when you make a video?
  options:
  - It makes your words exact
  - It is a rule on every app
  - It makes the video longer
  answer: 0
  why: You choose better examples when you can see who is listening.
- q: Which tells you more about your viewer?
  options:
  - Female, 18 to 24
  - She sells hair in the hostel and nobody replies to her adverts
  answer: 1
  why: An age tells you almost nothing. A problem tells you what to make.
- q: Where can you find what people really struggle with?
  options:
  - In comments, group chats and questions people ask you
  - In your imagination
  - In a dictionary
  answer: 0
  why: Use their exact words. They'll feel you read their mind.
- q: A comment says "this isn't for me". What does that mean?
  options:
  - You failed
  - You may be speaking clearly to someone else
  - Delete the video
  answer: 1
  why: A video for someone is always not for someone else. That's normal.
---
When you talk to a crowd, you say general things. When you talk to a friend, you say useful things.

## Compare

- *"Everyone should learn to save money."*
- *"If your allowance finishes by the 15th, try this on the day it lands."*

The second one has a person in it. Even people who aren't students will stay, because it's real.

## Listen before you talk

Spend twenty minutes collecting **exact sentences** people say about your topic:

- comments under other creators' videos
- questions in WhatsApp groups
- what friends complain about

Keep them in a note. Those sentences become titles, hooks and jokes, because they're already in your viewer's head.

## Ask, don't guess

Post a simple question: *"What's the most annoying thing about cooking in a hostel?"* Every answer is a video. Reply to the person when you make it.

## A warning

Don't use a real person's private story without asking them. Changing the name isn't enough if their friends would still know.
