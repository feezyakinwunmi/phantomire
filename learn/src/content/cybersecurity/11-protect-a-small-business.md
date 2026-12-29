---
title: Protect a small business
summary: Backups, access, and the day everything is locked.
order: 11
level: 3
minutes: 14
challenge:
  task: Kunbi runs a pharmacy with 4 staff. One laptop, one shared password, and the customer list on a flash drive that's always plugged in.
  fields:
  - label: The three biggest dangers, most serious first
    rows: 4
  - label: 'A backup plan for her: what, where, how often'
    rows: 4
  - label: Who should have access to what? The owner, the pharmacist, two sales staff
    rows: 4
  - label: How will she know that the backup really works?
    rows: 2
  - label: Which one thing should she do today?
    rows: 1
  checks:
  - say: Three dangers
    field:
    - 1
    minLines: 3
    minLine: 3
  - say: The shared password is one of them
    field:
    - 1
    text: \b(password|share|shared|login)
  - say: The plan uses the cloud or another place
    field:
    - 2
    text: \b(cloud|online|google|onedrive|dropbox|home|other|second|another|office)
  - say: And says how often
    field:
    - 2
    text: \b(daily|every|weekly|nightly|each|day|week|month)
  - say: Access is different for different people, in 12 words or more
    field:
    - 3
    minWords: 12
  - say: She tests by opening or restoring a file
    field:
    - 4
    text: \b(restor|open|recover|test|try|bring back|check)
  - say: One job for today
    field:
    - 5
    minWords: 3
quiz:
- q: What does the 3-2-1 rule say?
  options:
  - 3 copies, on 2 kinds of storage, with 1 somewhere else
  - 3 passwords
  - Back up 3 times a year
  answer: 0
  why: One fire, one thief or one virus can't take all of them.
- q: Why must one backup be disconnected?
  options:
  - To save power
  - Ransomware locks every drive it can reach
  answer: 1
  why: If the drive is always plugged in, it gets locked too.
- q: An employee leaves on Friday. What must happen on Friday?
  options:
  - A party only
  - Their access to every account is removed
  answer: 1
  why: Most people are honest. But old accounts are also what criminals look for.
- q: Who should be able to delete the customer list?
  options:
  - Everyone
  - Only the people whose job needs it
  answer: 1
  why: Give the least access that lets someone do their work.
---
Small businesses think they're too small to be attacked. Criminals think small businesses are easy.

## Backups: 3-2-1

- **3** copies of anything you can't lose
- on **2** different kinds of storage, such as a laptop and the cloud
- with **1** somewhere else

And **test it**. Once a month, open a file *from the backup*. A backup you've never opened is only a hope.

## Ransomware

A program that locks your files and asks for money. It usually arrives by email, a cracked program or a weak remote login. It locks everything connected, so a flash drive that's always plugged in isn't a backup.

Paying doesn't guarantee you'll get your files back, and it pays for the next attack. A clean backup takes away most of its power.

## Accounts

- **Every person has their own login.** With one shared password, you can never know who did what, or remove one person.
- **Least access.** The sales staff can record a sale. They don't need to export every customer.
- **When someone leaves,** remove them the same day. Keep a list of accounts so nothing is forgotten.
- **Two-step verification** for email, the bank, social pages and the website.

## Customers' details

If a business holds names, phone numbers or health details, the **Nigeria Data Protection Act** expects it to protect them and collect only what it needs. A serious leak may have to be reported to the Nigeria Data Protection Commission within 72 hours. A pharmacy holds some of the most private details there are, so it's worth asking a lawyer once.

## Start small

Nobody fixes everything in a day. Put the most dangerous thing first, do it today, then the next one.
