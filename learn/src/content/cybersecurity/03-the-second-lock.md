---
title: The second lock
summary: Someone has your password. This is what stops them.
order: 3
level: 1
minutes: 12
challenge:
  task: Turn it on for real. Then answer, without writing any codes.
  fields:
  - label: The accounts where you've turned it on, one on each line
    rows: 4
  - label: 'Which kind did you choose: app, SMS or passkey? Why?'
    rows: 2
  - label: Where are your backup codes? Describe the kind of place, not the exact spot
    rows: 1
  - label: 'A "friend" on WhatsApp says: "I sent my code to your number by mistake, please forward it." What do you reply, and what do you do?'
    rows: 3
  checks:
  - say: Two accounts or more
    field:
    - 1
    minLines: 2
  - say: Your email or WhatsApp is one of them
    field:
    - 1
    text: \b(e-?mail|gmail|google|yahoo|outlook|whatsapp)
  - say: You explained your choice, in 6 words or more
    field:
    - 2
    minWords: 6
  - say: Your backup codes have a home, in 2 words or more
    field:
    - 3
    minWords: 2
  - say: You refuse to send the code
    field:
    - 4
    text: \b(no|not|never|won'?t|won’t|can'?t|can’t|refuse|scam)\b
  - say: You check with the friend another way
    field:
    - 4
    text: \b(call|phone|voice|ask (him|her|them)|speak|in person|another)
  - say: No codes written here
    field:
    - 1
    - 2
    - 3
    - 4
    absent: \b\d{4,8}\b
quiz:
- q: What are the strongest second steps?
  options:
  - A passkey or an authenticator app
  - SMS codes
  - Your birthday
  answer: 0
  why: SMS is much better than nothing, but someone who takes over your SIM gets the codes.
- q: 'Someone calls: "I''m from the bank, read me the code we just sent." What is happening?'
  options:
  - A normal check
  - They're trying to get in, and need the code to do it
  answer: 1
  why: The code is the key. Nobody honest ever needs it.
- q: Why save backup codes?
  options:
  - In case you lose your phone
  - To share with friends
  - They expire
  answer: 0
  why: Keep them on paper, or in your password manager.
- q: You get a sign-in code you didn't ask for. What does it mean?
  options:
  - Nothing
  - Someone may have your password, so change it yourself, in the app
  answer: 1
  why: Don't use any link in the message.
---
Two-step verification means a password **and** something only you have. A stolen password alone becomes useless.

## Which second step?

| Type | Strength | Note |
|---|---|---|
| Passkey or security key | Best | Won't work on a fake site |
| Authenticator app | Very good | Works without network |
| SMS code | Fine | Weak if someone takes over your SIM |
| Nothing | Bad | One leak and it's over |

## Turn it on today

- **Google:** your account, *Security*, *2-Step Verification*
- **WhatsApp:** *Settings, Account, Two-step verification*. It's a PIN you choose. Add your email too.
- **Instagram, Facebook, TikTok, X:** look under *Security* or *Password and security*
- **Your bank app:** use its token or fingerprint

Then save the **backup codes**. One day your phone will fall into water.

## The code is the key

No bank, no Google, no WhatsApp, no police officer and no friend ever needs you to read them a code. When someone asks, they're standing at your door, and the code is the last lock.

**A trick you'll meet:** a friend's hacked account writes, "I sent my code to you by mistake, help me forward it." That's *your* WhatsApp code. Send it and you're logged out, and your contacts start getting requests for money.

Call the friend. With your voice.
