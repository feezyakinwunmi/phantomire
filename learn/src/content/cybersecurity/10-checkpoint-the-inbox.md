---
title: 'Checkpoint: the inbox'
summary: Six messages, one real afternoon. Trust the right ones.
order: 10
level: 2
minutes: 20
challenge:
  task: You work at Kola Foods. Its real address is kolafoods.example. Decide about each message.
  fields:
  - label: 'From it@kolafoods.example: "The office Wi-Fi will be off on Saturday from 9 to 12."'
    options:
    - Fine
    - Suspicious
  - label: 'From md.kolafoods@webmail.example: "Are you at your desk? I need you to buy gift cards. Keep it between us."'
    options:
    - Fine
    - Suspicious
  - label: 'From a supplier you know: "We''ve changed banks. Please pay the attached invoice into this new account today."'
    options:
    - Fine
    - Suspicious
  - label: '"Your parcel is held. Pay ₦350: parcel-kolafoods.example/pay"'
    options:
    - Fine
    - Suspicious
  - label: A calendar invite from your manager, for the weekly meeting you have every Monday
    options:
    - Fine
    - Suspicious
  - label: '"HR: see the new salary list", with a file called Salaries.zip and the password 1234'
    options:
    - Fine
    - Suspicious
  - label: What exactly would you do about the supplier's message?
    rows: 3
  - label: One rule you'd put on the office wall
    rows: 2
  checks:
  - say: The Wi-Fi notice
    field:
    - 1
    pick: Fine
  - say: The gift cards
    field:
    - 2
    pick: Suspicious
  - say: The new bank account
    field:
    - 3
    pick: Suspicious
  - say: The parcel
    field:
    - 4
    pick: Suspicious
  - say: The meeting
    field:
    - 5
    pick: Fine
  - say: The salary list
    field:
    - 6
    pick: Suspicious
  - say: You'd call or visit the supplier
    field:
    - 7
    text: \b(call|phone|ring|visit|speak)
  - say: On a number you already have, not one from the email
    field:
    - 7
    text: \b(already|old|known|saved|previous|existing|records?|contract|before|usual|my own|have)\b
  - say: Your rule has 5 to 20 words
    field:
    - 8
    minWords: 5
    maxWords: 20
quiz:
- q: 'What is worse: trusting a fake message, or checking a real one?'
  options:
  - Checking a real one
  - Trusting a fake one, because checking costs a minute
  answer: 1
  why: Make checking a habit, not an insult.
- q: A colleague tapped a bad link. How should the team react?
  options:
  - Shout at them
  - Thank them for saying it quickly, then act
  answer: 1
  why: If people are punished for telling, they'll hide the next one.
- q: A message has perfect grammar and your full name. Is it safe?
  options:
  - 'Yes'
  - Not necessarily, because AI writes perfect messages
  answer: 1
  why: Bad spelling used to be a clue. It isn't any more.
- q: What is the best single habit?
  options:
  - Never use the internet
  - Go there yourself, and don't use the link you were given
  answer: 1
  why: It defeats most tricks, including ones you've never seen.
---
Everything from this level, at once. Take your time. In a real office you'd have thirty seconds, which is why you practise here.

## How to look at a message

1. **Who really sent it?** Read the address, not the display name. Anyone can call themselves "MD".
2. **What does it want?** Money, a code, a sign-in, a download? Or nothing?
3. **What button is it pressing?** Hurry, fear, greed, secrecy, helpfulness.
4. **Is it normal here?** Does your MD ever ask for gift cards?
5. **Can I check another way?**

A message that wants nothing from you is usually harmless. One that wants something deserves a minute.

## The hard one

The supplier is real. You know them. The email address may even be right, because their account was broken into. Nothing *looks* wrong. This trick, called **business email compromise**, costs companies around the world enormous sums every year.

One thing catches it: a phone call to a number you **already had**.

## When you're wrong

You'll sometimes doubt a real message. Say, "I was just checking." Good people understand. And one day you may tap the wrong thing. Say so **immediately**. Five minutes of embarrassment is cheaper than five days of silence.
