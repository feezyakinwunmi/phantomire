---
title: Networks, files and updates
summary: Public Wi-Fi, strange downloads, and the USB stick you found.
order: 9
level: 2
minutes: 12
challenge:
  task: What would you do? Give each a short answer with a reason.
  fields:
  - label: A classmate sends "Final_Results_2027.apk" to the group
    rows: 2
  - label: You find a USB stick outside the library, labelled "Salaries"
    rows: 2
  - label: You're at the airport, and need to check your bank balance
    rows: 2
  - label: Your laptop asks to update while you're busy
    rows: 2
  - label: A website says "Your phone has 5 viruses! Tap to clean"
    rows: 2
  checks:
  - say: You don't install the file
    field:
    - 1
    text: \b(not|don'?t|don’t|delete|virus|warn|never|ignore|avoid)\b
  - say: You don't plug in the stick
    field:
    - 2
    text: \b(not|don'?t|don’t|never|leave|hand|security|lost|give)\b
  - say: You use a safer way for the bank
    field:
    - 3
    text: \b(data|own|mobile|hotspot|app|wait|vpn|network)
  - say: You set a time for the update
    field:
    - 4
    text: \b(tonight|later|today|now|night|when|after|before|schedule|time)
  - say: You close the page and tap nothing
    field:
    - 5
    text: \b(close|leave|ignore|exit|back|don'?t|don’t|not)\b
  - say: Each answer has 4 words or more
    field:
    - 1
    - 2
    - 3
    - 4
    - 5
    minWords: 4
quiz:
- q: What is the biggest danger of a "cracked" program?
  options:
  - It's slow
  - It often hides software that steals your passwords
  - It has adverts
  answer: 1
  why: You turn off your protection to install it, exactly as they ask.
- q: Public Wi-Fi asks you to install an app to connect. What do you do?
  options:
  - Install it
  - Refuse, and use your own data
  answer: 1
  why: Joining Wi-Fi shouldn't need you to install anything.
- q: A document asks you to "Enable content" to see it. Why be careful?
  options:
  - It can run hidden instructions on your computer
  - It uses data
  - It changes the font
  answer: 0
  why: Don't enable it unless you're certain about who sent it and why.
- q: What does https protect?
  options:
  - What you send, from people on the same network
  - You, from fake sites
  answer: 0
  why: It keeps the journey private. You still have to check the destination.
---
## Public Wi-Fi

It's safer than it used to be, because most sites and apps now use `https`, which hides what you send. Still:

- Use your own data for banking.
- A network called `Free_Airport_WiFi` may belong to the man beside you.
- Never install anything, or accept a "certificate", to get online.
- Turn off automatic joining.

A **VPN** hides your traffic from the Wi-Fi owner. It doesn't make you anonymous, and it doesn't stop phishing. Some free ones earn by selling what you do.

## Files that bite

| File | The risk |
|---|---|
| `.apk` sent to you | A full app, outside the Play Store |
| `.exe`, `.msi`, `.scr` | A Windows program |
| `.zip` with a password in the message | Hidden from the antivirus on purpose |
| Office files that say "Enable content" | Can run hidden commands |
| "Cracked" software and game cheats | A favourite home of password stealers |

A results list is a PDF or a page. It's never an app.

## USB sticks

Someone who drops ten sticks near an office hopes that one curious person will plug one in. Hand it to the security desk.

## Updates

When a company releases a fix, criminals read it too, and attack those who haven't updated. Turn on automatic updates. Do them at night, while the phone is charging.

## Do you need antivirus?

Windows already has a good one, called Defender. Keep it on. Phones don't normally need an extra one if you stay with the official stores. Your habits protect you more than any program.
