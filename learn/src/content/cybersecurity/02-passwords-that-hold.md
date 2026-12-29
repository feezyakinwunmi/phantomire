---
title: Passwords that hold
summary: Long, different, and not in your head.
order: 2
level: 1
minutes: 13
challenge:
  task: Judge these, then make your plan. Never type a real password here.
  fields:
  - label: Blessing2004
    options:
    - Weak
    - Strong
  - label: qwerty123!
    options:
    - Weak
    - Strong
  - label: copper-Mondays-swim-under-41-mango
    options:
    - Weak
    - Strong
  - label: Ch3ls3aFC
    options:
    - Weak
    - Strong
  - label: Why is Blessing2004 easy to guess?
    rows: 2
  - label: How many of your accounts share a password? Write a number
    rows: 1
  - label: Which three will you change first, and in what order?
    rows: 3
  checks:
  - say: Blessing2004
    field:
    - 1
    pick: Weak
  - say: qwerty123!
    field:
    - 2
    pick: Weak
  - say: The long one
    field:
    - 3
    pick: Strong
  - say: Ch3ls3aFC
    field:
    - 4
    pick: Weak
  - say: You explained it, in 6 words or more
    field:
    - 5
    minWords: 6
  - say: You counted honestly
    field:
    - 6
    text: \d|none|all|zero
  - say: Three accounts, one on each line
    field:
    - 7
    minLines: 3
  - say: Your email comes first
    field:
    - 7
    text: ^\W*(1\W*)?(my )?(main )?(e-?mail|gmail|yahoo|outlook)
quiz:
- q: Which is strongest?
  options:
  - P@ssw0rd1
  - yam-ladder-seven-blue-drum
  - Tolu1999
  answer: 1
  why: Length beats strange symbols. Programs already know that @ replaces a.
- q: Why is using one password everywhere so dangerous?
  options:
  - You'll forget it
  - When one site leaks, every account opens
  - It's slow
  answer: 1
  why: Criminals try leaked passwords on other sites automatically.
- q: What does a password manager do?
  options:
  - Remembers a long, different password for every account
  - Guesses passwords
  - Shares them
  answer: 0
  why: You remember one strong one, and it keeps the rest.
- q: Do you need to change your passwords every month?
  options:
  - 'Yes'
  - No. Change one when it may have leaked, or if it's weak or reused
  answer: 1
  why: Forced changes make people choose Password1, Password2...
---
A computer can try enormous numbers of guesses. It starts with names, birthdays, football clubs, "123" and every password that ever leaked. Changing `a` to `@` fools nobody.

## What makes one strong

**Length.** Five random words are strong, and possible to type:

> `yam-ladder-seven-blue-drum`

Don't use a song, a Bible verse or a proverb. Those are in the lists too. The words must have nothing to do with each other. (And don't use this one. It's on the internet now.)

## Different everywhere

This matters more than strength. When a small shopping site leaks, criminals try every email and password in it on Gmail, Facebook and bank apps. If yours are all different, one leak is one problem.

## Nobody can remember eighty

So don't. Use a **password manager**. Your phone probably has one already: Google Password Manager on Android, Apple Passwords on iPhone. Bitwarden is a good free one that works everywhere. It makes long passwords, remembers them and fills them in.

There's a bonus: it only fills in on the **real** site. If it stays quiet on your "bank's" page, look again at the address.

You then remember only three: your phone's lock, your email, and the manager itself. Write those on paper and keep it where you keep your certificates. A paper in a locked drawer can't be hacked from another country.

## Passkeys

Some sites now offer a **passkey**: you sign in with your fingerprint or face, and there's no password to steal. Say yes when you see it.
