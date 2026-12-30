---
title: 'Checkpoint: the brain of a game'
summary: '"Forget the danfo for one day," said Amaka. "Let''s build a game that you can FINISH."'
order: 9
level: 2
minutes: 12
hook: The bus has passengers now. Many of them. Segun made eighteen boxes and lost three people.
challenge:
  task: Write check(guess, secret) and stars(tries) for a number game from 1 to 20.
  start: |
    // check(guess, secret) returns one of:
    //   "Pick a number from 1 to 20"   if the guess is not one
    //   "Correct!"
    //   "So close"                     if it is 1 or 2 away
    //   "Too low"  or  "Too high"
    // The guess may arrive as text.
    function check(guess, secret) {

    }

    // stars(tries): one ★ for each star earned.
    // 3 tries or fewer: ★★★   4 to 6: ★★   more: ★
    function stars(tries) {

    }
  checks:
    - say: The right number wins
      run: check(7, 7) === "Correct!"
    - say: It works when the guess is text
      run: check("7", 7) === "Correct!" && check("20", 3) === "Too high"
    - say: 1 or 2 away is close, on both sides
      run: '[5, 6, 8, 9].every((n) => check(n, 7) === "So close")'
    - say: 3 away is not
      run: check(4, 7) === "Too low" && check(10, 7) === "Too high"
    - say: 0 and 21 are refused
      run: '[0, 21, -4].every((n) => check(n, 7) === "Pick a number from 1 to 20")'
    - say: So is anything that isn't a number
      run: '["abc", ""].every((n) => check(n, 7) === "Pick a number from 1 to 20")'
    - say: The stars are right
      run: stars(1) === "★★★" && stars(3) === "★★★" && stars(4) === "★★" && stars(6) === "★★" && stars(7) === "★"
quiz:
  - q: The game says "too low" for the right answer. Where do you look first?
    options:
      - The order of your ifs, and whether you used < or <=
      - The CSS
      - The internet
    answer: 0
    why: Off-by-one mistakes with < and <= are everywhere. Test the exact number.
  - q: What should you test a function with?
    options:
      - One easy value
      - Normal values, the edges, and nonsense
      - Nothing, just trust it
    answer: 1
    why: 'Bugs live at the edges: zero, one, the maximum, empty.'
  - q: Why keep the game's rules separate from the page?
    options:
      - You can test the rules alone
      - It looks shorter
      - Pages can't have rules
    answer: 0
    why: Later you can put the same brain behind any design.
  - q: What does Math.floor(7.9) give?
    options:
      - '8'
      - '7'
      - '7.9'
    answer: 1
    why: floor always goes down.
---
Segun had been building the danfo game for three weeks. It had seven drivers, eleven bus stops, and rain. It didn't have a way to *start*.

"When will it be finished?" asked Bola.

Segun didn't answer.

"Today," said Amaka gently, "we'll build a very small game. I think of a number from 1 to 20, and you guess it. That's the whole game. And you'll **finish** it, tonight."

He wanted to argue. But he hadn't finished anything in three weeks. It's a heavy feeling.

"Okay," he said.

## A brain and a face

Every game has two parts. There's the **brain**, which knows the rules. And there's the **face**, which is what you see.

Today we're building only the brain. No colours, no buttons. A function that takes a guess, and answers.

Why separate them? Because you can test a brain in one second, by asking it questions. *What do you say to 7? What do you say to "abc"?* You don't need to open a page and press things. And later, you can give the same brain a different face.

## The order of the questions

This is the whole secret of the game. What should it ask first?

Segun started with *"Is it too low?"*

Then Bola typed **"banana"**. *"Too low!"* said the game.

> **Refuse nonsense first. Then check for the win. Then check for *close*. Then high or low.**

It's the good conductor again. Deal with trouble at the door.

## How far apart?

*"You're close!"* should come when you're 1 or 2 away. But the guess could be above, or below. 5 and 7 are two apart. So are 7 and 5.

```live
console.log(5 - 7);
console.log(Math.abs(5 - 7));
console.log(Math.abs(7 - 5));
```

`Math.abs` removes the minus sign. It answers, *"How far?"* and doesn't care which direction. If your friend is two streets away, he's two streets away.

## Is it even a number?

```live
console.log(Number("banana"));
console.log(Number.isNaN(Number("banana")));
console.log(Number(""));
```

`Number.isNaN()` asks, *"Did that turn into nonsense?"*

Look at the last one, though. An **empty** box turns into **0**, not nonsense. So if somebody presses the button without typing anything, the computer thinks they said zero. In this game, zero isn't allowed anyway, so you'll catch it. But remember it, because one day it'll bite you somewhere else.

## Picking a secret

```live
const secret = Math.floor(Math.random() * 20) + 1;
console.log(secret);
```

Run it a few times. (Change anything in the box, even a space, and it runs again.)

Read it from the inside out:

1. **`Math.random()`** gives a number between 0 and 1, like 0.4182.
2. **`* 20`** makes it between 0 and 20.
3. **`Math.floor()`** cuts off everything after the point. 7.9 becomes 7. It always goes down.
4. **`+ 1`**, because you want 1 to 20, and not 0 to 19.

<figure><img src="../img/lessons/random.svg" alt="A number travels through four steps: 0.418, then 8.36, then 8, then 9" width="720" height="300"></figure>

## Try to break it

When it's done, don't only test the nice things. Ask it:

- **Something normal:** 12
- **The edges:** 1 and 20. Then 0 and 21
- **Nonsense:** "banana", and nothing at all

Most bugs live at the edges. If yours says *"Too low"* for the *right* answer, look at the order of your questions, and check if you wrote `<` where you meant `<=`.

<details class="think"><summary>Why did finishing something this small matter so much?</summary><p>Because "nearly finished" teaches you how to start things. Only finishing teaches you how to finish. You learn about the annoying last ten percent, and you find out that you can survive it. After that, bigger things stop looking like mountains.</p></details>

At 11:40 that night, Segun sent it to the group. Bola guessed 10. *Too high.* 5. *Too low.* 7. *You're close!* 8.

*🎉 YOU WIN.*

*"Again,"* wrote Bola. Then Bimpe wanted a turn. They were still playing at one in the morning.

It had no danfo, no rain, no picture at all. Segun lay on his bed and looked at the ceiling, smiling. It was *finished*.

<p class="keep"><b>Keep this one</b> Build the brain first. Refuse nonsense, then check. Test the edges. And finish something small.</p>
