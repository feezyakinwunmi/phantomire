---
title: What is JavaScript?
summary: You already know how to write a program. You do it every time you teach someone to cook noodles.
order: 0
level: 1
minutes: 5
hook: Next, you'll say your first words to the computer. It will answer.
quiz:
- q: What is a program?
  options:
  - A list of instructions that a computer follows in order
  - A special computer that only engineers can use at work
  - A video that teaches the computer how to behave well
  answer: 0
  why: Like a recipe. First this, then this, then this.
- q: What does JavaScript add to a web page?
  options:
  - The words and the pictures
  - The colours and the spacing
  - The things that happen when you press or type
  answer: 2
  why: HTML is the walls, CSS is the paint, JavaScript is the light switch.
- q: Your code gives a wrong result. What's the most likely reason?
  options:
  - The computer is tired and needs to rest a little
  - It did exactly what you wrote, which wasn't quite what you meant
  - Your phone is too old to understand this kind of code
  answer: 1
  why: Computers don't guess. That's annoying at first, and very useful later.
---
Your small cousin has never cooked before. He's hungry, and you're on the phone with him. How do you teach him to cook noodles?

*"Put water in the pot. Light the gas. When the water is boiling, put the noodles. Wait three minutes. Add the pepper. If it's too dry, add small water. Turn off the gas."*

Congratulations. You've just written a program.

## A program is only a list of instructions

That's the big secret. A **program** is a list of instructions, one after the other, for somebody who'll follow them exactly.

The "somebody" is a computer. And the computer is a funny kind of cousin. He's extremely fast. He never gets tired. He never forgets. But he has **no common sense at all**.

If you tell your cousin "put the noodles in the pot", he'll remove the wrapper first. You didn't say it, but he knows. The computer won't. It'll cook the noodles inside the nylon, serve them, and tell you it has finished.

So writing code is mostly this: **learning to say exactly what you mean.** You'll be surprised how much that helps you in normal life too.

## So what's JavaScript?

People talk to people in Yoruba, Igbo, Hausa, English. People talk to computers in languages as well. **JavaScript is one of those languages.** It's the one that works inside web pages, and it's one of the most used in the world.

(It has nothing to do with *Java*. That's a different language. They only share a name, like two people called Tunde.)

Remember the house with three workers?

<figure><img src="../img/lessons/switch.svg" alt="A hand presses a light switch and a bulb comes on. The switch is labelled: you press, and the bulb is labelled: something happens" width="720" height="320"></figure>

HTML builds the walls. CSS paints them. **JavaScript is the electrician.** You press, and something *happens*.

You meet it every day:

- You press ❤️ and the number changes from 41 to 42.
- You type a wrong password and the page says so.
- You add rice to your cart, and the total adds itself up.
- You play a game in your browser.

All of that is somebody's list of instructions. *When this button is pressed, add one to the number, then show it.*

## Touch it

Change the name inside the quotes to yours.

```live
let name = "Ada";
console.log("Welcome, " + name + "!");
```

You gave an instruction, and the computer obeyed. The next lesson starts again from the first word and goes slowly, so don't worry about the signs.

<details class="think"><summary>Think about it: write the instructions for making tea, for someone with no common sense. What did you nearly forget?</summary><p>Did you say to open the tin of milk? To put the cup down first? To stop pouring? Every programmer forgets steps like these, every day. Finding the missing step is a big part of the job. It even has a name: <b>debugging</b>.</p></details>

## Is it hard?

We'll be honest with you. It's harder than HTML and CSS, and there'll be days when nothing works and you want to throw the phone. That happens to people who've been doing it for fifteen years.

It isn't because you're not smart. It's because the cousin has no common sense. Go slowly, run the examples, change small things, and come back tomorrow. That's how everybody learnt it.

<p class="keep"><b>Keep this one</b> A program is a list of instructions. JavaScript is the language that makes a page do something.</p>
