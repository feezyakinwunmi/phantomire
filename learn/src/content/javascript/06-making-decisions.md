---
title: Making decisions
summary: If this, do that. Otherwise, do something else.
order: 6
level: 2
minutes: 13
challenge:
  task: 'Write grade(score) for this scale: 70 and above A, 60 B, 50 C, 45 D, below that F. Anything outside 0 to 100 gives "Check the score".'
  start: |
    function grade(score) {

    }

    console.log(grade(72));
  checks:
  - say: 70 is an A
    run: grade(70) === "A" && grade(100) === "A"
  - say: 69 is a B
    run: grade(69) === "B" && grade(60) === "B"
  - say: 50 is a C and 45 is a D
    run: grade(50) === "C" && grade(45) === "D"
  - say: 44 and 0 are F
    run: grade(44) === "F" && grade(0) === "F"
  - say: 101 is refused
    run: grade(101) === "Check the score"
  - say: So is -3
    run: grade(-3) === "Check the score"
quiz:
- q: What is the difference between = and ===?
  options:
  - None
  - = stores a value, === asks if two are the same
  - === is for text only
  answer: 1
  why: Mixing them up is one of the most common bugs there is.
- q: In if, else if, else, how many blocks run?
  options:
  - All of them
  - Only the first one that is true
  - The last one
  answer: 1
  why: After one matches, the rest are skipped.
- q: What does age >= 18 mean?
  options:
  - Over 18 only
  - 18 or more
  - Not 18
  answer: 1
  why: The = includes 18 itself.
- q: Why check the highest score first when giving grades?
  options:
  - A score of 85 is also above 50, so the first match would be wrong
  - It is faster to type
  - It isn't needed
  answer: 0
  why: Order matters. Go from the hardest condition to the easiest.
---
```live
const balance = 800;
const fare = 1000;

if (balance >= fare) {
  console.log("Have a safe trip.");
} else {
  console.log(`You need ₦${fare - balance} more.`);
}
```

Change the balance to `1000`. Then `999`.

## Asking questions

| Write | Means |
|---|---|
| `a === b` | are they exactly the same? |
| `a !== b` | are they different? |
| `a > b`, `a < b` | bigger, smaller |
| `a >= b`, `a <= b` | that, or equal |

The answer is always `true` or `false`.

Use **three** equals signs. Two (`==`) tries to be helpful and says `"5" == 5` is true, which hides mistakes.

## More than two choices

```live
const hour = 14;

if (hour < 12) {
  console.log("Good morning");
} else if (hour < 17) {
  console.log("Good afternoon");
} else {
  console.log("Good evening");
}
```

It stops at the first one that's true, so the order matters.

## Leave early

Inside a function, deal with the problem first and get out:

```js
function withdraw(balance, amount) {
  if (amount > balance) return "Not enough money";
  return balance - amount;
}
```

No `else` needed. The rest of the function is now the normal case, which makes it easier to read.
