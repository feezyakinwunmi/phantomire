---
title: 'Final project: check a real business'
summary: Help one owner become a harder target, with permission.
order: 15
level: 4
minutes: 120
challenge:
  task: Ask a small business owner, a church, a school or a family member for permission. Do the check with them. Don't write anyone's name, password or number here.
  fields:
  - label: What kind of organisation is it, and how did they give permission?
    rows: 2
  - label: What do they have that's worth protecting?
    rows: 3
  - label: What is already good? At least two things, one on each line
    rows: 3
  - label: The problems, most serious first, one on each line
    rows: 6
  - label: 'For the first problem: what to do, who does it, and by when'
    rows: 3
  - label: Your one-minute explanation to the owner
    rows: 5
  - label: What did they change?
    rows: 2
  checks:
  - say: You had permission, in 8 words or more
    field:
    - 1
    minWords: 8
  - say: It says so
    field:
    - 1
    text: \b(permission|agreed|allowed|asked|said yes|signed|invited|approved|consent)
  - say: You know what matters to them, in 6 words or more
    field:
    - 2
    minWords: 6
  - say: Two good things
    field:
    - 3
    minLines: 2
  - say: Three problems or more
    field:
    - 4
    minLines: 3
    minLine: 3
  - say: A day or date for the first one
    field:
    - 5
    text: (mon|tues|wednes|thurs|fri|satur|sun)day|tomorrow|today|tonight|week|\d
  - say: The explanation has 30 to 120 words
    field:
    - 6
    minWords: 30
    maxWords: 120
  - say: Without heavy words
    field:
    - 6
    absent: \b(vulnerabilit|exploit|threat actor|attack vector|mitigat|remediat)
  - say: Something changed, in 5 words or more
    field:
    - 7
    minWords: 5
  - say: No private numbers here
    field:
    - 1
    - 2
    - 3
    - 4
    - 5
    - 6
    - 7
    absent: \d{7,}
quiz:
- q: The owner refuses to let you see something. What do you do?
  options:
  - Look anyway
  - Respect it, and write that it wasn't checked
  answer: 1
  why: Permission is what makes this work honest.
- q: How should the report begin?
  options:
  - With every technical detail
  - With what's good, then the one thing to fix today
  answer: 1
  why: An owner with ten problems and no order will fix none.
- q: You see a customer's private details during the check. What do you do?
  options:
  - Take a photo for the report
  - Don't copy them. Describe the problem without the details
  answer: 1
  why: Your report could be lost or stolen too.
- q: What shows that you did a good job?
  options:
  - A long report
  - The owner changed something
  answer: 1
  why: Safety is what people do, not what you wrote.
---
You've protected yourself. Now protect somebody else.

## Before you start

Ask, explain and get a yes **in writing**. A WhatsApp message is fine:

> I'm finishing a cybersecurity course. Can I spend one hour with you, checking how safe your phone, pages and customer records are? I won't ask for your passwords, and I won't copy anything. You'll get a one-page list of what to fix. Is that okay?

You're **looking and asking**, together with them. You aren't testing or breaking into anything.

## The hour

**Accounts**

- Who can sign in to the bank app, the email and the pages?
- Is two-step verification on?
- Is anyone who left still there?

**Devices**

- Updated? Locked? What happens if one is stolen tonight?

**Data**

- Where's the customer list? Who can see it? Is there a backup, and has anyone opened it?

**Money**

- How do they confirm a payment before giving out goods?
- What happens when a supplier sends a "new account number"?

**People**

- Who would they call in the first ten minutes of trouble?

## The one page

1. **What's good.** Start here. They're doing more right than they think.
2. **Fix today.** One thing.
3. **Fix this month.** Three things at most.
4. **If something goes wrong.** Five phone numbers.

## Sit down and do the first one with them

Don't send a PDF and disappear. Turn on the two-step verification together, before you leave. That single action is worth more than the report.

Go back in a month and see what stayed changed. If they're happy, ask whether they know another owner who'd like the same.

Thank you for finishing. The internet around you is a little safer, because of you.
