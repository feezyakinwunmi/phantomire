---
title: 'Checkpoint: your own safety check'
summary: Thirty minutes now, or thirty days of regret.
order: 5
level: 1
minutes: 30
challenge:
  task: Do the check for real, then report. No passwords, codes or numbers.
  fields:
  - label: My main email has its own password that I use nowhere else
    options:
    - Done
    - Not yet
  - label: Two-step verification is on for my email
    options:
    - Done
    - Not yet
  - label: Two-step verification is on for WhatsApp
    options:
    - Done
    - Not yet
  - label: My phone is updated, and has a PIN of six digits or more
    options:
    - Done
    - Not yet
  - label: I looked at which devices are signed in to my email
    options:
    - Done
    - Not yet
  - label: What did you find that surprised you?
    rows: 3
  - label: What isn't perfect yet, and on which day will you fix it?
    rows: 2
  checks:
  - say: A password of its own
    field:
    - 1
    pick: Done
  - say: Two-step for email
    field:
    - 2
    pick: Done
  - say: Two-step for WhatsApp
    field:
    - 3
    pick: Done
  - say: An updated phone with a good PIN
    field:
    - 4
    pick: Done
  - say: Devices checked
    field:
    - 5
    pick: Done
  - say: You wrote what you found, in 10 words or more
    field:
    - 6
    minWords: 10
  - say: You chose a day
    field:
    - 7
    text: (mon|tues|wednes|thurs|fri|satur|sun)day|tomorrow|today|tonight|\d
quiz:
- q: You find an old account you no longer use. What's best?
  options:
  - Ignore it
  - Delete it, because every account is a door
  - Give it to a friend
  answer: 1
  why: Old accounts often have old, reused passwords.
- q: Your email shows a sign-in from a city you've never visited. What do you do first?
  options:
  - Reply to it
  - Sign out of all devices and change the password
  - Wait
  answer: 1
  why: Then check the recovery email and phone. Attackers change those.
- q: What should you look for in your email settings after a break-in?
  options:
  - The font
  - Rules that forward your mail to a stranger
  answer: 1
  why: It's a quiet way to keep reading your mail after you change the password.
- q: Who else should do this check?
  options:
  - Only you
  - The people you live with, because their accounts can be used to reach you
  answer: 1
  why: Do it with your parents. It's a gift.
---
This lesson has no new facts. It asks you to do what you already know.

We can't see whether you really did it. If you choose "Done" when it isn't, you'll pass the lesson and still have the problem.

## Your list

**Email** (10 minutes)

- Change to a password you use nowhere else
- Turn on two-step verification
- Open *Your devices*, or *Where you're signed in*. Remove what you don't know
- Check the recovery phone and email. Are they still yours?
- Check for forwarding rules you didn't make

**WhatsApp** (3 minutes)

- Two-step PIN, with an email
- *Linked devices*: is there a browser you don't recognise? Log it out

**Phone** (5 minutes)

- Update it
- Six-digit PIN
- Hide message contents on the lock screen

**Old accounts** (10 minutes)

- Search your email for "welcome" and "verify". Close the accounts you've forgotten

**Has your email leaked?**

The free site *Have I Been Pwned* tells you if your address was in a known leak. If it was, change that password everywhere you used it.

## Then help one person

Sit beside your mother, your uncle or your roommate and do it with them. Be patient. The people we love are the ones they'll try next.
