---
title: What would they want from you?
summary: '"I have nothing to steal" is what many victims said.'
order: 1
level: 1
minutes: 10
challenge:
  task: Make your own list. Don't write any passwords or numbers here.
  fields:
  - label: Five things you'd hate to lose or have exposed, one on each line
    rows: 5
    hint: My WhatsApp
  - label: Who might want each one, and what would they do with it? Choose two
    rows: 4
  - label: If someone took your phone right now, unlocked, what could they reach in five minutes?
    rows: 3
  - label: What will you protect first?
    rows: 1
  checks:
  - say: Five things
    field:
    - 1
    minLines: 5
  - say: Your email is on the list
    field:
    - 1
    text: \b(e-?mail|gmail|yahoo|outlook)
  - say: You thought like an attacker, in 15 words or more
    field:
    - 2
    minWords: 15
  - say: You looked at your phone honestly, in 10 words or more
    field:
    - 3
    minWords: 10
  - say: You chose a first job, in 2 words or more
    field:
    - 4
    minWords: 2
  - say: No passwords or long numbers here
    field:
    - 1
    - 2
    - 3
    - 4
    absent: \d{6,}|password\s*(is|:)
quiz:
- q: Why would a criminal want an ordinary person's WhatsApp?
  options:
  - To read jokes
  - To ask your contacts for money in your name
  - They wouldn't
  answer: 1
  why: Your friends trust you. That trust is worth money.
- q: What does security mean in one sentence?
  options:
  - Buying antivirus
  - Making it cost more to attack you than it's worth
  - Never going online
  answer: 1
  why: Nothing is perfect. You want to be a hard target.
- q: Which account should you protect first?
  options:
  - Your games
  - Your main email
  - Your music app
  answer: 1
  why: Whoever has your email can reset the password on nearly everything else.
- q: What is a threat model?
  options:
  - A list of what you have, who might want it, and what you'll do
  - A virus
  - A type of phone
  answer: 0
  why: It stops you worrying about everything and doing nothing.
---
Criminals don't hate you. Most have never heard of you. They send the same trick to thousands of people and wait to see who answers.

## What you have that's worth money

| You have | They can |
|---|---|
| WhatsApp | Ask your friends to "send ₦20,000, I'll pay tomorrow" |
| Your email | Reset the password on everything else |
| Your phone number | Take over accounts that send codes by SMS |
| Your bank app | Empty it, or take a loan in your name |
| Photos and chats | Threaten to share them |
| Your page with 3,000 followers | Sell fake goods to them |

## Three questions

1. **What do I have?**
2. **Who might want it, and how would they try?**
3. **What's the simplest thing that would stop most of them?**

Security people call this a **threat model**. A journalist, a student and a POS agent need different answers.

## The good news

Most attacks aren't clever. They work because someone reused a password, was in a hurry, or was frightened. This course fixes those three things. You don't need to be technical, and you don't need to be afraid.

## A rule for this whole course

We learn how attacks work so we can **stop** them. Trying them on anybody without their clear permission is a crime, and the last level explains the legal way to do this work.
