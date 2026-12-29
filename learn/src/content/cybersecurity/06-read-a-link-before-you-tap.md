---
title: Read a link before you tap
summary: The name that matters is just before the first single slash.
order: 6
level: 2
minutes: 15
challenge:
  task: Your bank is Naija Trust, and its real site is naijatrust.example. Which of these really belong to it?
  fields:
  - label: https://www.naijatrust.example/help
    options:
    - Real
    - Fake
  - label: https://naijatrust.example.secure-update.example/login
    options:
    - Real
    - Fake
  - label: https://naija-trust.example
    options:
    - Real
    - Fake
  - label: https://app.naijatrust.example/login
    options:
    - Real
    - Fake
  - label: https://naijatru5t.example/verify
    options:
    - Real
    - Fake
  - label: Explain to your grandmother how to check a link
    rows: 3
  - label: What else, apart from the link, tells you that a message is a trick?
    rows: 2
  checks:
  - say: The first
    field:
    - 1
    pick: Real
  - say: The second
    field:
    - 2
    pick: Fake
  - say: The third
    field:
    - 3
    pick: Fake
  - say: The fourth
    field:
    - 4
    pick: Real
  - say: The fifth
    field:
    - 5
    pick: Fake
  - say: Your explanation has 15 words or more
    field:
    - 6
    minWords: 15
  - say: 'No difficult words: "domain", "URL", "protocol"'
    field:
    - 6
    absent: \b(domain|url|protocol|https|phishing)\b
  - say: You found other signs, in 6 words or more
    field:
    - 7
    minWords: 6
quiz:
- q: In https://naijatrust.example.account-check.example/login, who owns the site?
  options:
  - naijatrust.example
  - account-check.example
  - login
  answer: 1
  why: Read backwards from the first single slash. The last two parts are the owner.
- q: What does the padlock in the browser prove?
  options:
  - The site is honest
  - The connection is private, but not who is at the other end
  answer: 1
  why: Fake sites have padlocks too.
- q: A message says "Your account will be closed in 2 hours". Why the hurry?
  options:
  - Banks are fast
  - So you act before you think
  answer: 1
  why: Fear and hurry are the attacker's tools.
- q: What is the safest way to check a warning from your bank?
  options:
  - Tap the link
  - Open the bank's app yourself, or call the number on your card
  - Reply to the message
  answer: 1
  why: Never use the road they give you. Use your own.
---
A fake message that wants you to tap is called **phishing**. The words may be perfect, and the logo too. The address is much harder to fake, if you know how to read it.

## How to read an address

```text
https://www.naijatrust.example/login
```

1. Skip `https://`.
2. Find the **first single slash** after that.
3. Read **backwards** from it. The last two parts are the owner: `naijatrust.example`.
4. Anything before that, such as `www.` or `app.`, belongs to the owner.

Now look at this one:

```text
https://naijatrust.example.win-prizes.example/login
```

Backwards from the slash: `win-prizes.example`. That's the owner. "naijatrust" at the front is only decoration.

(Nigerian addresses often end in three parts, such as `shop.com.ng`. There, read the last three.)

## Tricks with spelling

- a dash the real one doesn't have
- one letter changed: `v` for `u`, `1` for `l`
- an extra word: `naijatrust-support`

## Short links

`bit.ly/...` hides the real address. If you didn't expect it, don't open it.

## Beyond the link

- **Hurry:** "within 24 hours", "final warning"
- **Fear or joy:** "BVN blocked", "You've won"
- **A strange request:** a code, a PIN, a gift card
- **A greeting with no name:** "Dear customer"

A message can have none of these and still be fake. So use one rule: **if it wants you to sign in, pay or send something, don't use its link. Go there yourself.**
