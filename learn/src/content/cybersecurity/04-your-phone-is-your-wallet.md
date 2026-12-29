---
title: Your phone is your wallet
summary: Lock it, update it, and prepare for the day it's stolen.
order: 4
level: 1
minutes: 13
challenge:
  task: Prepare for the worst day, today. Don't write real numbers here.
  fields:
  - label: Is your screen lock a PIN, pattern, fingerprint, face or nothing? If it's a PIN, how many digits?
    rows: 1
  - label: Three apps you removed, or permissions you took away
    rows: 3
  - label: Your steps if it's stolen, in order, one on each line
    rows: 6
  - label: Where have you written those phone numbers, apart from the phone?
    rows: 1
  checks:
  - say: You checked your lock
    field:
    - 1
    minWords: 1
  - say: Three changes
    field:
    - 2
    minLines: 3
  - say: Four steps or more
    field:
    - 3
    minLines: 4
  - say: The bank is there
    field:
    - 3
    text: \bbank
  - say: So is your network or SIM
    field:
    - 3
    text: \b(sim|network|mtn|airtel|glo|9mobile|t2|line)
  - say: You'd lock or erase it from another device
    field:
    - 3
    text: \b(find my|find hub|lock|erase|wipe|locate|log ?out|remote)
  - say: The numbers are somewhere else
    field:
    - 4
    minWords: 2
  - say: No long numbers here
    field:
    - 1
    - 2
    - 3
    - 4
    absent: \d{7,}
quiz:
- q: Your phone is stolen. What is the first call?
  options:
  - Your best friend
  - Your bank, then your network, to block the accounts and the SIM
  - The phone maker
  answer: 1
  why: Every minute counts. Save those numbers somewhere other than the phone.
- q: Why do updates matter?
  options:
  - They only change icons
  - They close holes that criminals already know about
  - They make the phone older
  answer: 1
  why: When a fix is announced, attackers learn about the hole too.
- q: A torch app asks to read your messages. What do you do?
  options:
  - Allow it
  - Refuse, and remove it
  answer: 1
  why: A torch needs a light. Nothing else.
- q: What does a SIM PIN protect against?
  options:
  - Someone putting your SIM in another phone
  - Slow internet
  - Viruses
  answer: 0
  why: Without it, a thief can receive your codes in their own phone.
---
Your bank, your chats, your photos, your work and your identity are in one small object that people snatch in traffic.

## Do these now

1. **A six-digit PIN or longer.** Not your birth year. Patterns leave marks on the glass.
2. **Lock after 30 seconds.**
3. **Hide message contents on the lock screen,** so a thief can't read codes without unlocking.
4. **Set a SIM PIN** in your phone's security settings. Your network can tell you the default one. Three wrong tries lock it, so be careful.
5. **Turn on Find Hub (Android) or Find My (iPhone).** Test it once.
6. **Update** the phone and the apps.

## Apps

- Install from the **Play Store or App Store**. An "APK" someone sends on WhatsApp can read your screen while you type your bank PIN.
- Look at **permissions** once a month. Why does a calculator want your contacts?
- Some loan apps ask for your contacts and photos, then use them to shame people. Walk away.

## The day it's stolen

Write this on paper, with the real numbers, and give a copy to someone you live with:

1. **Call your bank.** Block the app and the cards. Many banks also have a short code that works from any phone. Find yours today.
2. **Call your network.** Block the SIM.
3. **Lock or erase it** from another device.
4. **Change your email password,** and sign out everywhere.
5. **Tell your contacts** your number isn't you for now.
6. **Report it to the police.** Your bank and network may ask for the report.

Dial `*#06#` and write down your phone's **IMEI**. It's the phone's own serial number, and the police will ask for it.
