---
title: The legal side, and the jobs
summary: Permission is the difference between a career and a case.
order: 14
level: 4
minutes: 13
challenge:
  task: Think about the work, honestly.
  fields:
  - label: A friend asks you to "check" her boyfriend's phone while he sleeps
    options:
    - Legal
    - Not legal
  - label: A shop owner signs a letter asking you to test her website next week
    options:
    - Legal
    - Not legal
  - label: You guess the password of your school's portal to show them that it's weak
    options:
    - Legal
    - Not legal
  - label: You practise on a TryHackMe machine
    options:
    - Legal
    - Not legal
  - label: What must be in writing before you test someone's system? Three things or more
    rows: 4
  - label: Which kind of security work suits you, and why?
    rows: 3
  - label: One thing you'll learn or do in the next 30 days
    rows: 2
  checks:
  - say: The phone
    field:
    - 1
    pick: Not legal
  - say: The shop
    field:
    - 2
    pick: Legal
  - say: The portal
    field:
    - 3
    pick: Not legal
  - say: TryHackMe
    field:
    - 4
    pick: Legal
  - say: Three things in the agreement
    field:
    - 5
    minLines: 3
  - say: You chose a direction with a reason, in 12 words or more
    field:
    - 6
    minWords: 12
  - say: You have a next step, in 5 words or more
    field:
    - 7
    minWords: 5
quiz:
- q: What makes a security tester different from a criminal?
  options:
  - Better tools
  - Clear written permission
  - A certificate
  answer: 1
  why: The same action is a job with permission, and a crime without it.
- q: You find a hole in a company's site by accident. What do you do?
  options:
  - Post it
  - Stop, and report it privately to them
  - Ask for money to keep quiet
  answer: 1
  why: Asking for money to stay silent can be a crime in itself.
- q: Which is a good first job in security?
  options:
  - Head of security at a bank
  - IT support or a junior SOC analyst
  answer: 1
  why: You learn how normal systems behave, so you can recognise strange ones.
- q: Where can you practise attacks legally?
  options:
  - Your school's portal
  - Practice sites built for it, such as TryHackMe, or your own computer
  - A friend's account
  answer: 1
  why: They give you permission, and they want you to break in.
---
You now know things that could hurt people. What you do with them decides who you are.

## The law

Nigeria's **Cybercrimes Act** makes it an offence to get into a computer or network without permission. "I was only checking", "it was easy" and "I didn't take anything" won't protect you. Neither will love, or being angry.

**Permission must be:**

- **in writing,** from the person who really owns the system
- clear about **what** you may test, and what you mustn't touch
- clear about **when**
- clear about **what happens** to anything you find

If you see a hole by accident: stop, note what you saw, tell the owner privately, and don't look further. Some companies run **bug bounty** programmes that pay for this, with their own rules. Read them first.

## The jobs

| Work | A normal day | Good for you if |
|---|---|---|
| **SOC analyst** | Watches alerts, finds the strange one | You're patient and curious |
| **Penetration tester** | Breaks in, with permission, and writes a report | You like puzzles *and* writing |
| **Security engineer** | Builds the defences | You like building |
| **Compliance and risk** | Rules, checks, training people | You're organised and good with people |
| **Digital forensics** | Finds out what happened, afterwards | You love details |

Most need clear writing more than clever typing.

## How to begin

1. **Know the basics:** how networks work, Linux, a little Python, and the web. You can learn HTML, CSS and JavaScript on this site.
2. **Practise legally:** TryHackMe, Hack The Box, PortSwigger's free Web Security Academy, picoCTF.
3. **Write what you learn.** A simple blog is proof.
4. **Get in through a side door.** IT support is where many careers start.
5. **Certificates later.** Google's Cybersecurity Certificate and ISC2's *Certified in Cybersecurity* are common first ones. Learn first, pay second.

Anyone who sells "ethical hacking in 7 days" is practising a different trick from lesson 7.
