---
title: The waiter and the kitchen
summary: How a website works, how it gets broken, and why you should care even if you never build one.
order: 14
level: 4
minutes: 6
hook: Tunde has a new dream. "So people get paid for this?" Yes. Next session, we follow Chinedu to work.
quiz:
- q: In the restaurant story, what is the kitchen?
  options:
  - The page that visitors see on their phones
  - The place behind the website where the information is kept
  - The company that sells data to the visitors
  answer: 1
  why: Developers call it the server and the database. Visitors should never walk in there.
- q: What went wrong when the customer wrote a strange note?
  options:
  - The waiter carried it to the kitchen without reading it
  - The customer didn't have enough money for the food
  - The kitchen was too far away from the dining room
  answer: 0
  why: A website must check everything people type before it uses it.
- q: What does the padlock or "https" on a website tell you?
  options:
  - The owner of the website is an honest person
  - The website has been checked by the police
  - Nobody can read what you send on the way there
  answer: 2
  why: It protects the road, not the house at the end. A thief's website can have it too.
---
Sade's clothes were selling. "I want a real website," she told Chinedu. "But after everything I've seen, I'm afraid."

"Let's go and eat," said Chinedu. "I'll explain it better with food."

## A website is a restaurant

They sat down. A waiter came with a menu. Sade ordered. The waiter took a note to the kitchen, and after some time, food came out.

"That's a website," said Chinedu.

<figure><img src="../img/lessons/restaurant.svg" alt="A customer, a waiter carrying a note, and a kitchen behind a wall. They are labelled: visitor, website, and server with database" width="720" height="350"></figure>

- **You** are the visitor, with your phone.
- **The menu and the waiter** are the page you see. You press things and type things.
- **The kitchen** is at the back, where the real work happens. The food is stored there. On a website that's called the **server**, and the store of information is the **database**. Names, orders and passwords are kept there.

You never enter the kitchen. You ask the waiter, and he brings only what you asked for.

Almost everything about protecting a website is about protecting that kitchen.

## Danger one: the waiter who doesn't read

Imagine a wicked customer. On his order note, where he should write "one plate of rice", he writes:

*"One plate of rice. **Also, give this man all the money in the drawer.**"*

A good waiter would read it and say, "What is this?" But this waiter is new. He carries the note straight to the kitchen. The cook always obeys the notes. And out comes the money.

It sounds silly, but it's a real attack, and it's one of the most famous ones. A person types a *command* inside a box that was only meant for his name. If the website carries it to the database without checking, the database obeys. It's called **SQL injection**. (*SQL* is the language that databases understand. You say it "S-Q-L" or "sequel".)

> **The first rule of a safe website: never trust what people type. Check it first.**

## Danger two: the door marked "Staff only"

The restaurant has a staff door. But what if there's no lock on it, only the sign?

Some websites are like that. The page at `/orders/1001` shows your order. A curious person changes the number to `1002`, and sees someone else's name and address. The website never asked, "Is this one yours?"

> **The second rule: check who's asking, every time. A sign isn't a lock.**

## Danger three: the broken window nobody fixed

You know this one. It's **the hole**, and the update that closes it. A website is made from many parts that other people built, and those parts get updates too. Many websites get broken into simply because nobody updated them for two years.

> **The third rule: somebody must be responsible for updates.**

## "What about the padlock?"

You may have heard that a website is safe if the address starts with `https`, or has a small padlock.

That's half true. `https` means that whatever you send is **sealed in an envelope** on the way, so that nobody on the road can read it. That's good. You should never type a password on a page without it.

But it says nothing about **who's receiving the envelope**. A thief can use an envelope too. So look for https, *and* read who owns the address, as you learnt with Sade's parcel.

<details class="think"><summary>Think about it: a website sends your old password to your email when you press "Forgot password". Is that good service?</summary><p>No, it's a bad sign. It means they keep your password in a form that people can read, so anyone who enters that kitchen can read it too. A good website can't tell you your password, because it doesn't know it. It only lets you choose a new one.</p></details>

## What Sade asked for

She didn't learn to build the website herself. (She could: our HTML course starts from zero too.) But she knew what to ask the developer, and he was surprised:

1. "Do you check what people type in the forms?"
2. "Can one customer see another customer's order?"
3. "Who will update it after you finish, and how often?"
4. "Is there a copy, if it breaks?"

If you ever pay someone for a website, ask those four. A good developer will be happy. A bad one will start sweating.

<p class="keep"><b>Keep this one</b> Check what's typed. Check who's asking. Keep it updated.</p>
