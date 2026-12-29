---
title: Tell the computer what to do
summary: HTML is the words, CSS is the look, JavaScript is the brain.
order: 1
level: 1
minutes: 9
challenge:
  task: 'Make the computer answer three things: your name as text, the cost of 3 loaves at 1200 each, and how many minutes are in a day. Let the computer do the maths.'
  start: |+
    // Write three console.log lines here

  checks:
  - say: Three lines or more are shown
    run: logs.length >= 3
  - say: Your first line is text, not a number
    run: logs[0].trim().length > 1 && isNaN(logs[0])
  - say: The bread costs 3600
    run: logs.some((line) => /\b3600\b/.test(line))
  - say: A day has 1440 minutes
    run: logs.some((line) => /\b1440\b/.test(line))
  - say: The computer did the maths, not you
    source: ^(?![\s\S]*(3600|1440))[\s\S]*\*[\s\S]*\*
quiz:
- q: What does console.log() do?
  options:
  - Saves a file
  - Shows a value so you can see it
  - Prints on paper
  answer: 1
  why: It writes to the console, a screen for developers. In these lessons it shows in the result box.
- q: Why does "5" + "5" give "55"?
  options:
  - It is a bug
  - Quotes make them text, so they are joined
  - 5 + 5 is 55
  answer: 1
  why: Without quotes they are numbers, and you get 10.
- q: What does // do?
  options:
  - Divides twice
  - Starts a note the computer ignores
  - Ends the program
  answer: 1
  why: Everything after // on that line is a comment for people.
- q: In which order does JavaScript run your lines?
  options:
  - Top to bottom
  - Shortest first
  - All at once
  answer: 0
  why: One line after another, unless you tell it otherwise.
---
Change the message below and look at the result.

```live
console.log("Good morning, Lagos");
console.log(25 + 17);
```

`console.log()` shows whatever you put inside the brackets. You'll use it every day to see what your code is thinking.

## Text and numbers

```live
console.log("5" + "5");
console.log(5 + 5);
```

- Words in quotes are **text**. Developers call it a *string*.
- Numbers have no quotes, and no commas: `1200`, not `1,200`.

## The maths signs

| Sign | Means | Example |
|---|---|---|
| `+` | add | `500 + 250` |
| `-` | take away | `1000 - 350` |
| `*` | times | `3 * 1200` |
| `/` | divide | `6000 / 4` |
| `%` | what is left over | `17 % 5` gives `2` |

## When something breaks

Remove a quote from the first example. You'll see a red message. Read it calmly: it usually names the problem. Everyone who writes code sees these every single day.

## Notes to yourself

```js
// This line does nothing. It's for the next person who reads the code.
```
