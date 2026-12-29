---
title: Tricks on people, not computers
summary: The easiest thing to hack is someone who wants to help.
order: 8
level: 2
minutes: 12
challenge:
  task: Read this call, then take it apart. "Good afternoon Mr Ade, I'm calling from your bank's fraud team. Someone is withdrawing ₦180,000 from your account right now. To stop it I need the 6-digit code I've just sent. Stay on the line, sir."
  fields:
  - label: How does the caller make him trust them?
    rows: 2
  - label: How do they make him afraid and quick?
    rows: 2
  - label: What do they really want, and what will they do with it?
    rows: 2
  - label: Why do they say "stay on the line"?
    rows: 2
  - label: Mr Ade's best reply, in one or two sentences
    rows: 2
  - label: A question your family could use to check it's really you. Describe the kind of question, not the answer
    rows: 2
  checks:
  - say: Trust, in 5 words or more
    field:
    - 1
    minWords: 5
  - say: Fear and hurry, in 5 words or more
    field:
    - 2
    minWords: 5
  - say: They want the code
    field:
    - 3
    text: \b(code|otp|token|6-digit|six-digit)
  - say: Staying on the line, in 6 words or more
    field:
    - 4
    minWords: 6
  - say: He ends the call or calls the bank himself
    field:
    - 5
    text: \b(hang|end|drop|call|bye|cut|myself|branch)
  - say: He gives nothing away
    field:
    - 5
    absent: \b(the code is|here is the code|it is \d)
  - say: Your family has an idea, in 5 words or more
    field:
    - 6
    minWords: 5
quiz:
- q: What is social engineering?
  options:
  - Fixing social media
  - Tricking a person into giving access
  - Building roads
  answer: 1
  why: Why break a lock, if someone will open the door?
- q: 'The "MD" messages a new accountant: "In a meeting. Pay this vendor now. Tell nobody." What should she do?'
  options:
  - Pay quickly
  - Call the MD on the number she already has
  answer: 1
  why: Secrecy and hurry together are the signature of this trick.
- q: A caller knows your name, your bank and your last transaction. Does that prove they're from the bank?
  options:
  - 'Yes'
  - No, that information leaks and can be bought
  answer: 1
  why: Hang up, and call the number on your card.
- q: Your sister's voice on the phone begs for urgent money. What now?
  options:
  - Send it
  - Hang up and call her own number, or ask something only she knows
  answer: 1
  why: AI can copy a voice from a short clip.
---
In films, hackers type fast in dark rooms. In real life, they make a phone call.

## The four buttons

Every trick presses at least one:

1. **Authority:** "I'm from the bank, the police, the MD's office."
2. **Hurry:** "Right now. Before 4pm."
3. **Fear or greed:** "You'll be arrested." "You've won."
4. **Helpfulness:** "I'm new here and I'll lose my job."

When you feel one being pressed, **slow down**. That feeling is the alarm.

## At work

- **The false boss:** a message from "the MD" on a new number, asking for a secret payment.
- **The changed account:** "Our bank details have changed, please use this one." It can come from a real supplier's hacked email. Call them on the number you **already had**.
- **The visitor:** a man with a ladder and a confident face. Ask who invited him.

A good company makes one rule: **any new or changed payment is checked by a phone call.** Then nobody has to be brave.

## Voices and faces can be copied

A short clip of someone's voice can be enough for a computer to imitate it, and video can be faked too. "But I heard her voice" isn't proof any more.

So agree on a **family question** today. Something no post or friend could reveal. If a call sounds strange, ask it.

## The reply that always works

> "Thank you. I'll call the bank myself."

Then hang up. If they're real, they won't mind. If they get angry, you have your answer.
