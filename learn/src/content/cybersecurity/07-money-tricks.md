---
title: Money tricks
summary: Fake alerts, fake jobs, fake love, and how each one works.
order: 7
level: 2
minutes: 14
challenge:
  task: Real or trick? Decide, then write a warning people will share.
  fields:
  - label: '"You''ve been chosen for a remote job, ₦400,000 a month. Pay ₦8,000 for your ID card."'
    options:
    - Probably fine
    - Trick
  - label: Your bank app shows a payment you expected, and the balance went up
    options:
    - Probably fine
    - Trick
  - label: A new online friend abroad needs money for a customs fee on a gift for you
    options:
    - Probably fine
    - Trick
  - label: A buyer sends an alert by SMS, but your balance hasn't changed
    options:
    - Probably fine
    - Trick
  - label: '"Send 0.1 crypto to this address and we will send back double. Celebrity giveaway!"'
    options:
    - Probably fine
    - Trick
  - label: Choose one trick. Explain exactly how it takes the money
    rows: 3
  - label: A short warning for your family WhatsApp group
    rows: 3
  checks:
  - say: The job
    field:
    - 1
    pick: Trick
  - say: The payment
    field:
    - 2
    pick: Probably fine
  - say: The gift
    field:
    - 3
    pick: Trick
  - say: The alert
    field:
    - 4
    pick: Trick
  - say: The giveaway
    field:
    - 5
    pick: Trick
  - say: You explained how it works, in 15 words or more
    field:
    - 6
    minWords: 15
  - say: The warning has 12 to 60 words
    field:
    - 7
    minWords: 12
    maxWords: 60
  - say: It tells them what to do
    field:
    - 7
    text: \b(check|don'?t|don’t|never|call|stop|ask|confirm|delete|report)\b
quiz:
- q: A customer shows you a transfer receipt. What do you check before you hand over the goods?
  options:
  - The receipt
  - Your own bank app or balance
  answer: 1
  why: Receipts and SMS alerts are easy to fake. Your balance isn't.
- q: A job asks for ₦15,000 for "training materials". What is it?
  options:
  - A normal company
  - Very likely a scam, because jobs pay you
  answer: 1
  why: The fee is the whole business.
- q: An investment promises 30% every month, guaranteed. What's wrong?
  options:
  - It's a secret
  - No honest investment can guarantee that. Early people are usually paid with later people's money
  answer: 1
  why: When new people stop joining, it falls.
- q: Someone sends you money "by mistake" and asks you to send it to another account. What is the risk?
  options:
  - You may be moving stolen money, and be blamed for it
  - None
  answer: 0
  why: Tell your bank and let the bank return it.
---
The stories change every month. The machinery underneath doesn't.

| The trick | How it takes your money |
|---|---|
| **Fake alert** | You see an SMS or a receipt, and hand over the goods. No money ever came |
| **Fake job** | You pay for a form, training or an ID card |
| **Fake shop** | A page with stolen photos and low prices. You pay, and they block you |
| **Romance** | Weeks of sweet talk, then an emergency |
| **Ponzi** | "Guaranteed" profit. You're paid with newer victims' money, until it ends |
| **Loan app** | Small loan, huge charges, then shameful messages to your contacts |
| **Recovery** | "We can get back the money you lost. Pay a fee first." The same person is robbed twice |
| **Threat with photos** | "Pay or I send these to your family" |

## Four questions that break most of them

1. **Did I start this, or did they?**
2. **Why the hurry?**
3. **Am I paying to receive money?**
4. **Can I check it another way?** A call, a visit, my own bank app.

## For sellers

Hand over the goods only when your **own app** shows the money. Say it kindly: "Our network is slow, let's wait for it to enter." An honest buyer will wait.

## If someone threatens to share your photos

Don't pay. They often come back for more. Stop replying, keep the evidence, report and block them, and tell somebody you trust. You're the victim, and you're not alone. If you're under 18, tell an adult you trust today. The free *Take It Down* service can help stop pictures of minors from being shared.
