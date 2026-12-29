---
title: Make it last
summary: Time, money, health and backups.
order: 13
level: 4
minutes: 11
challenge:
  task: Set up your channel like a small business.
  fields:
  - label: Your weekly timetable, one line for each job
    rows: 5
    hint: 'Sat 8am: film two videos'
  - label: What did you spend and earn this month? Write 0 if nothing yet
    rows: 1
    hint: Spent ₦3,500, earned ₦0
  - label: Where are your backups?
    rows: 1
  - label: What will you do in exam month or a busy season?
    rows: 2
  - label: Which helper would you get first, and which access would you give them?
    rows: 2
  checks:
  - say: Four jobs or more in your week
    field:
    - 1
    minLines: 4
  - say: Your money is written down
    field:
    - 2
    text: \d
  - say: You have a place for backups
    field:
    - 3
    minWords: 2
  - say: You planned for a busy month, in 8 words or more
    field:
    - 4
    minWords: 8
  - say: You thought about helpers, in 6 words or more
    field:
    - 5
    minWords: 6
quiz:
- q: What is the best upload schedule?
  options:
  - Every day, whatever happens
  - One you can keep during your worst month
  answer: 1
  why: A steady channel beats a tired one.
- q: Why keep your original video files?
  options:
  - To edit again, reuse them, or recover if something happens
  - To fill your storage
  - YouTube demands them
  answer: 0
  why: Your channel is on someone else's computer.
- q: Who should have the password to your channel?
  options:
  - Your editor
  - Only you. Give helpers their own limited access in YouTube Studio
  answer: 1
  why: You can remove a helper without changing everything.
- q: You feel sick at the thought of posting. What should you do?
  options:
  - Push harder
  - Rest, tell your viewers if you like, and return with a lighter plan
  answer: 1
  why: Old evergreen videos keep working while you rest.
---
Most channels don't fail. They stop.

## Work in batches

| Day | Job |
|---|---|
| One evening | Titles, thumbnails and scripts for two videos |
| One morning | Film both |
| Two evenings | Edit |
| Ten minutes a day | Reply to comments |

Keep two finished videos in reserve. The day you're ill, or there's no light, nobody will notice.

## Money

A simple sheet with three columns: **date, what, amount**. Put money in and money out. After three months you'll know whether the channel feeds you or eats you. It's also the first thing you'll need for tax, or for a loan or a grant.

Don't buy equipment because a video did well. Wait until the lack of it has cost you something three times.

## Protect it

- Two-step verification, with an app and not only SMS
- Your own email just for the channel, one nobody knows
- Helpers get their own access under **Settings, Permissions**, never your password
- Original files on a drive *and* in the cloud

## Protect yourself

- Turn on the setting that holds rude comments for review.
- Choose one day with no channel at all.
- Have friends who don't care how many subscribers you have.

If it stops being good for you, a break is a business decision, not a failure.
