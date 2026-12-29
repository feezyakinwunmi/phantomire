---
title: 'Checkpoint: the brain of a game'
summary: Decisions, loops and functions, working together.
order: 9
level: 2
minutes: 22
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
Every game has a brain that knows the rules, and a face you see. Today you write the brain. You'll be able to give it a face after lesson 15.

## Order is everything

Look at the list in your project below. Which question must come first? If you check "too low" before "is this even a number", then `"abc"` gets a silly answer.

A good order: **refuse nonsense, check for the win, check for close, then low or high.**

## Distance

How far apart are two numbers? It shouldn't matter which one is bigger:

```live
console.log(Math.abs(5 - 7));
console.log(Math.abs(7 - 5));
```

`Math.abs` removes the minus sign.

## Is it a number?

```live
console.log(Number("abc"));
console.log(Number.isNaN(Number("abc")));
console.log(Number(""));
```

Surprise: `Number("")` is `0`, not `NaN`. So an empty box looks like a zero. In this game zero is refused anyway, but remember it.

## Picking a secret number

You'll need this when you build the real game:

```live
const secret = Math.floor(Math.random() * 20) + 1;
console.log(secret);
```

`Math.random()` gives something from 0 up to, but not including, 1. Times 20, rounded down, plus 1, gives 1 to 20.
