---
title: The first hour
summary: Something went wrong. Stay calm and follow the list.
order: 13
level: 3
minutes: 14
challenge:
  task: Your sister's Instagram shop has been taken over. The thief is selling fake phones to her 6,000 followers. Write the plan.
  fields:
  - label: The first 10 minutes, one step on each line
    rows: 5
  - label: The next hour
    rows: 5
  - label: What evidence will you save?
    rows: 2
  - label: The message to her customers, short and honest
    rows: 4
  - label: Two changes, so that it doesn't happen again
    rows: 3
  checks:
  - say: Three first steps or more
    field:
    - 1
    minLines: 3
  - say: You use the real recovery page or report it
    field:
    - 1
    text: \b(instagram|recover|report|hacked|help)
  - say: Within the hour, passwords, email or two-step are fixed
    field:
    - 2
    text: \b(e-?mail|password|two-?step|2-?step|verification)
  - say: You save proof
    field:
    - 3
    text: \b(screenshot|screen ?shot|photo|number|account|chat|message|date|record)
  - say: The customers are warned not to pay
    field:
    - 4
    text: \b(don'?t|don’t|do not|stop|never|not)\b[\s\S]*\b(pay|send|buy|transfer|order|reply)
  - say: The message has 15 to 70 words
    field:
    - 4
    minWords: 15
    maxWords: 70
  - say: Two changes
    field:
    - 5
    minLines: 2
quiz:
- q: Money has just left your account. What comes first?
  options:
  - Post about it
  - Call your bank and ask them to block it, and to try to stop the transfer
  answer: 1
  why: Banks have the best chance in the first minutes.
- q: A computer is behaving strangely. What do you do?
  options:
  - Keep working
  - Disconnect it from the internet, but don't wipe it yet
  answer: 1
  why: Cutting the connection stops the spread. What's left on it may be evidence.
- q: Why take screenshots before you block someone?
  options:
  - For memories
  - They're evidence, and chats can disappear
  answer: 1
  why: Include the number, the date and the time.
- q: After a break-in, from which device should you change your passwords?
  options:
  - The infected one
  - A clean one
  answer: 1
  why: Otherwise you're handing them the new ones too.
---
When it happens, your heart will race and you'll want to do everything at once. Follow the list.

## Contain, change, tell, report, learn

**1. Contain it.** Stop it getting worse.

- Money: **call your bank now.** Ask them to block the account and try to hold the transfer. Get a reference number.
- An account: use the app's own *"My account was hacked"* page. For Instagram and Facebook, begin from the login screen or their official help page.
- A computer: disconnect it from the internet.

**2. Change the keys,** from a clean device. Email first, then everything that shared the password. Sign out everywhere. Check the recovery details and the forwarding rules.

**3. Tell people.** Your contacts and customers are the next victims. Be quick and simple:

> Our page was taken over at 2pm today. Please ignore anything it posts. Our only number is the one on this WhatsApp. We'll write here when it's safe.

**4. Report it.**

- **Your bank,** in writing, with the reference number
- **The Nigeria Police National Cybercrime Centre,** at `nccc.npf.gov.ng`. Type the address yourself
- **The app,** using its report button. Ask friends to report it too
- **The Nigeria Data Protection Commission,** if customers' details leaked

**5. Learn.** How did they get in? Close that door, and check for others like it.

## Keep evidence

Screenshots with the number, account name, date and time. The bank account they used. The link. Don't edit the pictures.

## Be careful of "helpers"

Under posts about hacked accounts, you'll see "Contact this man, he recovered mine". It's usually another thief. Real recovery is free, and happens inside the app.

## Don't be ashamed

These people do this all day, every day. Bankers, professors and security experts have been caught. Shame keeps victims quiet, and silence helps the thief.
