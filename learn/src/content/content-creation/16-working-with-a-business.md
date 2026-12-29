---
title: Working with a business
summary: Turn your skill into paid work, without begging or being cheated.
order: 16
level: 4
minutes: 14
challenge:
  task: Choose a real small business near you and prepare your offer.
  fields:
  - label: The business, and what their page is missing
    rows: 2
  - label: Your message to them
    rows: 5
    hint: Good afternoon. I pass your shop every day...
  - label: What exactly will they get?
    rows: 2
    hint: 4 videos of 30 seconds, filmed in one visit
  - label: Your price, when they pay, and how many changes are included
    rows: 2
  checks:
  - say: You named the business and the gap, in 8 words or more
    field:
    - 1
    minWords: 8
  - say: The message has 25 to 90 words
    field:
    - 2
    minWords: 25
    maxWords: 90
  - say: 'It speaks about them: you or your'
    field:
    - 2
    text: \byour?\b
  - say: It doesn't beg
    field:
    - 2
    absent: \b(please help me|i beg|abeg|i need money|just give me|desperate)\b
  - say: The offer has a number in it
    field:
    - 3
    text: (\d|\b(one|two|three|four|five|six|ten)\b)
  - say: Your price is written in naira
    field:
    - 4
    text: (₦|n|ngn|naira)\s?\d|\d[\d,]*\s?(naira|k\b)
  - say: So are the payment and the changes
    field:
    - 4
    text: (before|deposit|half|upfront|advance|%)[\s\S]*(change|edit|revision|round)|(change|edit|revision|round)[\s\S]*(before|deposit|half|upfront|advance|%)
quiz:
- q: What should your first message to a business show?
  options:
  - That you're desperate
  - That you've looked at their page and have one useful idea
  - Your full life story
  answer: 1
  why: It proves you can help before they pay anything.
- q: A client wants to "see it first" and pay later. What is safer?
  options:
  - Do everything free
  - Agree in writing and take part of the money first
  - Refuse all clients
  answer: 1
  why: Half before you start is common. It protects both of you.
- q: The client keeps asking for more changes. What would have prevented this?
  options:
  - Agreeing how many changes are included
  - Working faster
  - Not replying
  answer: 0
  why: 'Write it in the agreement: for example, two rounds of changes.'
- q: You have few followers. Can a business still pay you?
  options:
  - Yes, to make videos for their own page
  - 'No'
  answer: 0
  why: They're paying for your skill, not your audience.
---
A food seller with a dusty page and great food needs you more than a big brand does.

## Find one

Walk around. Look for good businesses with weak pages: old photos, no prices, no video of the food, nobody answering comments.

## The message

> Good afternoon, Mrs Bello. I bought your moi moi on Tuesday and it's the best on this street. Your page has photos, but people can't see how fresh it is. I'd like to film four short videos in one morning and post one each week. I've attached one I made for free so you can see. Can I pass by on Friday?

It's about **her**, it has **one idea**, it shows **proof**, and it ends with **an easy yes**.

## The agreement

Even with a friend, put it in a WhatsApp message and ask them to reply "I agree":

- **What:** 4 videos, up to 30 seconds each
- **When:** filmed on Friday, sent by Tuesday
- **Price:** the full amount, and half before you start
- **Changes:** two rounds included
- **Use:** whether they can run them as paid adverts, and whether you can show them in your portfolio

## Setting a price

Count the real hours: travel, filming, editing, changes. Add transport and data. Decide what an hour of your time is worth, and don't go under it. A price too low makes people doubt you, and makes you hate the work.

## Watch out for

- "Pay a registration fee and we'll give you jobs." Real clients pay you.
- "I'll pay you with exposure." That's your choice, but you can't buy data with it.
- Someone who sends "too much" by mistake and asks for a refund. The first payment was fake.
