---
title: Repeat with loops
summary: Let the computer do the boring part.
order: 8
level: 2
minutes: 14
challenge:
  task: Write two functions with loops.
  start: |
    // savings(perWeek, weeks): the total after saving every week,
    // but every 4th week you save double
    function savings(perWeek, weeks) {

    }

    // countdown(3) returns the text  "3 2 1 Go"
    function countdown(from) {

    }
  checks:
  - say: Three weeks of 1000 is 3000
    run: savings(1000, 3) === 3000
  - say: Four weeks is 5000, because week 4 is double
    run: savings(1000, 4) === 5000
  - say: A year of 500 is right
    run: savings(500, 52) === 32500
  - say: No weeks, no money
    run: savings(1000, 0) === 0
  - say: countdown(3) is exact
    run: countdown(3) === "3 2 1 Go"
  - say: countdown(1) too
    run: countdown(1) === "1 Go"
  - say: You used loops
    source: (for|while)\s*\([\s\S]*(for|while)\s*\(
quiz:
- q: In for (let i = 1; i <= 5; i++), how many times does it run?
  options:
  - '4'
  - '5'
  - '6'
  answer: 1
  why: i is 1, 2, 3, 4, 5. At 6 the question is false, so it stops.
- q: What does i++ do?
  options:
  - Adds 1 to i
  - Doubles i
  - Checks i
  answer: 0
  why: It is short for i = i + 1.
- q: What is an endless loop?
  options:
  - A loop whose question never becomes false
  - A very long page
  - A loop inside a function
  answer: 0
  why: It freezes the page. Always check that something moves it towards the end.
- q: What does 10 % 2 === 0 check?
  options:
  - Whether 10 is even
  - Whether 10 is 2
  - Half of 10
  answer: 0
  why: The remainder after dividing by 2 is 0, so it's even.
---
```live
for (let i = 1; i <= 5; i++) {
  console.log(`Row ${i}`);
}
```

Read it in three parts:

1. `let i = 1`: start here.
2. `i <= 5`: keep going while this is true.
3. `i++`: do this after each round.

Change the 5 to 50. You wrote nothing extra.

## Adding up

The most useful pattern in programming: start with an empty box, and add to it each time.

```live
let total = 0;

for (let day = 1; day <= 7; day++) {
  total = total + 200;
}

console.log(total);
```

Notice where `total` is made: **outside** the loop. Inside, it would go back to 0 every time.

## While

Use `while` when you don't know how many rounds you need:

```live
let money = 10000;
let months = 0;

while (money < 20000) {
  money = money * 1.1;
  months++;
}

console.log(`It takes ${months} months to double.`);
```

If the question never becomes false, the loop never ends and the page freezes. These boxes stop runaway loops for you. Your own page won't.

## Every third, every fourth

`%` gives what's left after dividing. `week % 4 === 0` is true on weeks 4, 8, 12 and so on.
