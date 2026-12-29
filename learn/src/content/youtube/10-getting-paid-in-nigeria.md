---
title: Getting paid in Nigeria
summary: From AdSense to your account, with no surprises.
order: 10
level: 3
minutes: 12
challenge:
  task: Get ready before you need it.
  fields:
  - label: Your name exactly as it is on your bank account and ID. Do they match? Write yes or no, not the name
    rows: 1
  - label: Which address will you use for the letter with your PIN, and who can receive it? Describe it, don't write the full address
    rows: 2
  - label: Which question will you ask your bank before the first payment?
    rows: 2
  - label: A message says "Your AdSense is suspended. Send your password to restore it." What do you do?
    rows: 2
  checks:
  - say: You checked whether the names match
    field:
    - 1
    text: \b(yes|no)\b
  - say: You have a plan for the letter, in 6 words or more
    field:
    - 2
    minWords: 6
  - say: Your question has 6 words or more
    field:
    - 3
    minWords: 6
  - say: It is about money coming in from abroad
    field:
    - 3
    text: \b(dollars?|usd|foreign|domiciliary|abroad|wire|swift|naira|convert|charge|fee)
  - say: Your answer to the message has 6 words or more
    field:
    - 4
    minWords: 6
  - say: You'd delete, ignore, report or check the real site
    field:
    - 4
    text: \b(delete|ignore|report|block|check|not send|never|scam|don'?t|don’t)
quiz:
- q: The name on your AdSense account must match what?
  options:
  - Your channel's name
  - Your bank account and ID
  - Your nickname
  answer: 1
  why: A difference can block your payment, and it's painful to fix.
- q: You've earned $64 in total. When are you paid?
  options:
  - This month
  - When your balance reaches the payment threshold, which is $100 for dollar accounts
  answer: 1
  why: The money isn't lost. It waits and adds up.
- q: Why does YouTube ask for US tax information?
  options:
  - Some of your viewers are in the US, and tax applies to that part
  - You must move to the US
  - It is a scam
  answer: 0
  why: Do it inside AdSense for YouTube only. Never through a link someone sends you.
- q: Someone offers to let you use their AdSense account for a share. What is the danger?
  options:
  - There's none
  - They control your money, and it can break the rules
  answer: 1
  why: Your earnings would legally be theirs.
---
Your channel can qualify, and the money can still get stuck because of a spelling mistake.

## The path of the money

1. **YouTube** counts what you earned in the month.
2. **AdSense for YouTube** receives it early the next month.
3. **When your balance passes the threshold** ($100 for accounts paid in dollars), it's paid out, normally between the 21st and 26th.
4. **Your bank** receives it.

## Before you apply

- **One AdSense account per person.** If you opened one years ago, use it. A second can get both closed.
- **Your real name,** exactly as your bank and ID have it.
- **An address where a letter can reach you.** Google posts a PIN to it. If your street has no number, use a school, office or relative's address where someone will keep it for you. If letters don't arrive after a few tries, AdSense has another way to verify you.
- **Two-step verification** switched on.

## Your bank

Payments from abroad usually go into a **domiciliary account**, a bank account that holds dollars. Ask your bank:

- Can I receive a wire transfer from Google here?
- What are your charges?
- Which SWIFT code and correspondent bank should I use?

Copy those details **exactly**.

## Tax

- **US tax form:** YouTube asks everyone for it. It affects the part you earn from viewers in the US. If you never fill it in, more may be taken.
- **Nigeria:** money you earn online is income, and tax can apply. The rules were changed in 2026, so ask your state's tax office or an accountant. Keep a simple record of what comes in, starting from your first payment.

## Guard it

YouTube and Google never ask for your password in a message. Fake "monetisation" and "copyright" emails steal more channels than anything else. When in doubt, close the email and open YouTube Studio yourself.
