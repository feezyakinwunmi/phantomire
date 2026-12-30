---
title: One wrong letter
summary: The bank said Okeke. The ID said Okeke. On YouTube, he'd typed Okoke.
order: 10
level: 3
minutes: 7
hook: It's $104, and it took a year. Meanwhile, a boy paid Uncle ₦10,000 for one hour. In cash.
challenge:
  task: Get ready before you need it.
  fields:
    - label: Your name exactly as it is on your bank account and ID. Do they match? Write yes or no, not the name
      rows: 1
    - label: Which address will you use for the letter with your PIN, and who can receive it? Describe it, don't write the full address
      rows: 2
    - label: Which question will you ask your bank before the first payment?
      rows: 2
    - label: A message says "Your AdSense is suspended. Send your password to restore it." What do you do?
      rows: 2
  checks:
    - say: You checked whether the names match
      field:
        - 1
      text: \b(yes|no)\b
    - say: You have a plan for the letter, in 6 words or more
      field:
        - 2
      minWords: 6
    - say: Your question has 6 words or more
      field:
        - 3
      minWords: 6
    - say: It is about money coming in from abroad
      field:
        - 3
      text: \b(dollars?|usd|foreign|domiciliary|abroad|wire|swift|naira|convert|charge|fee)
    - say: Your answer to the message has 6 words or more
      field:
        - 4
      minWords: 6
    - say: You'd delete, ignore, report or check the real site
      field:
        - 4
      text: \b(delete|ignore|report|block|check|not send|never|scam|don'?t|don’t)
quiz:
  - q: The name on your AdSense account must match what?
    options:
      - Your channel's name
      - Your bank account and ID
      - Your nickname
    answer: 1
    why: A difference can block your payment, and it's painful to fix.
  - q: You've earned $64 in total. When are you paid?
    options:
      - This month
      - When your balance reaches the payment threshold, which is $100 for dollar accounts
    answer: 1
    why: The money isn't lost. It waits and adds up.
  - q: Why does YouTube ask for US tax information?
    options:
      - Some of your viewers are in the US, and tax applies to that part
      - You must move to the US
      - It is a scam
    answer: 0
    why: Do it inside AdSense for YouTube only. Never through a link someone sends you.
  - q: Someone offers to let you use their AdSense account for a share. What is the danger?
    options:
      - There's none
      - They control your money, and it can break the rules
    answer: 1
    why: Your earnings would legally be theirs.
---
It took Uncle fourteen months.

There was no party. There was only a small message in YouTube Studio, on a Tuesday, while he was queueing for fuel. *Congratulations.* He read it to the man in the next car.

A few months later, there was **$104** in his account. He called everybody.

And then it stopped. It just sat there, like a bus in traffic.

"What did you write as your name?" asked Ikenna.

## The road that the money takes

<figure><img src="../img/lessons/money-path.svg" alt="Four stops: YouTube counts it, AdSense receives it, it waits until 100 dollars, then your bank" width="720" height="330"></figure>

1. **YouTube** counts what you earned in the month.
2. Early in the next month, it moves to **AdSense for YouTube**. That's Google's cashier.
3. It **waits there until you have enough**. For dollar accounts, that's **$100**. If you've got $64, nothing's wrong. It's waiting for its friends.
4. When you pass it, Google sends the money, usually **between the 21st and the 26th**. A bank transfer from abroad can take a couple more weeks to land.
5. **Your bank.**

Most people's money gets stuck at number three, and it isn't because of YouTube. It's because of something that they typed very quickly, one year ago.

## Do these before you need them

**Your real name.** It must be the same in AdSense, on your **ID**, and at your **bank**. Not your stage name. Not "Prince". Uncle's bank had *Okeke*, and his ID had *Okeke*. But one night, a year ago, with one finger, he'd typed *Okoke*. It took five weeks to repair. One letter!

**An address that a letter can reach.** Yes, a *letter*, made of paper! When you've earned about $10, and they've checked your ID, Google posts a **PIN** to your house. It can take weeks. If your street has no number, use an office, a school, or a relative's place, where somebody will *keep it for you* and not use it to wrap groundnuts. If it doesn't come, don't give up. You can ask again, and AdSense will show you what else you can do.

**One AdSense account. Only one.** If you opened one years ago and forgot it, look for it. Opening a second one can get both of them closed.

**Two-step verification.** Tonight.

## At the bank

The money's coming from outside Nigeria, in dollars. So you'll usually want a **domiciliary account**, which is an account that can hold dollars. Go in, sit down, and ask:

- *"Can I receive a wire transfer from Google in this account?"*
- *"What will you charge me?"*
- *"Which SWIFT code and which correspondent bank should I use?"*

Then copy those details **exactly**, one letter at a time, with somebody checking you.

## Tax

I know. Stay with me for one minute.

**America** will ask you to fill in a form, even though you've never been there. Why? Some of the people watching you *are* there, and the tax is only on that part. For creators in Nigeria, as things stand, it's up to 30% of the American part. It isn't 30% of everything. But if you **ignore the form**, they can take a cut from *all* of it. So fill it in. It takes ten minutes.

**Nigeria:** money from the internet is still money. It can be taxed, and the rules were changed in 2026. Ask your state's tax office, or an accountant. And from the very first dollar, keep a small list: the date, what it was, and how much.

## "Use my own account!"

When Uncle was stuck, a boy in the comments said, *"Oga, use my AdSense. I'll take 20% and send you the rest."*

Think about it. The money goes into **his** hand first. If he doesn't answer your call, what will you do? You can't even complain, because it's against the rules. Wait for your own letter.

## They'll come for you

When people know that you're earning, the messages start. *"Your AdSense is suspended. Send your password to restore it."* *"Copyright warning! Open this file."*

**YouTube and Google will never ask for your password in a message.** Those emails steal more channels than anything else. Don't tap. Close it, open YouTube Studio *yourself*, and look. If there's really a problem, it'll be written there.

<details class="think"><summary>Why does Google send a letter by post? It's 2027!</summary><p>Because it's difficult to fake a house. Anybody can make a hundred email addresses in one afternoon. But a letter has to arrive at a real place, with a real person who opens it. It's slow and old-fashioned, and it's actually quite clever. It's two-step verification, with a postman.</p></details>

The letter came to Ikenna's shop, on a Friday, with a stamp. Uncle opened it with a clean knife, as if it was a wedding invitation.

He's framed it. It's in the bus.

<p class="keep"><b>Keep this one</b> The same name everywhere. An address where somebody will keep the letter. One account. And nobody gets your password.</p>

That's session three. The gate's behind you, and you know the road that the money takes. The last session is about not needing to wait for it.
