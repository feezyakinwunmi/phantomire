---
title: Again, and again, and again
summary: 'Eighteen people at the bus stop. Segun started typing: "Enter!" "Enter!" "Enter!"'
order: 8
level: 2
minutes: 6
hook: He can talk, he can think, and he never gets tired. It's time to build the brain of a real game.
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
Eighteen people were waiting. Segun wrote `console.log("Enter!")`. Then he copied it. And again. And again.

"Segun," said Amaka. "What's the computer's best quality?"

He thought about it. "It doesn't get tired?"

"So why are *you* the one getting tired?"

## A loop

```live
for (let i = 1; i <= 5; i++) {
  console.log(`Passenger ${i}, enter!`);
}
```

Now change the `5` to `50`. You didn't write anything extra. It just kept working.

That line looks busy, but there are only three parts in it, with semicolons between them:

<figure><img src="../img/lessons/for-loop.svg" alt="A circle with three points: start at 1, keep going while it is 5 or less, and add 1 after each round" width="720" height="380"></figure>

1. **`let i = 1`**: where do I start?
2. **`i <= 5`**: should I keep going? He asks this *before every round*.
3. **`i++`**: what do I do after each round? Add one.

It's like the conductor counting with his fingers. *Start from one. Have I reached five? No. Next.* (`i` is just the name of the finger. Everybody uses *i*. Nobody remembers why.)

## The most useful pattern there is

At the end of the day, he counts his money. There's an empty bag, and he adds each trip to it:

```live
let total = 0;

for (let trip = 1; trip <= 7; trip++) {
  total = total + 6000;
}

console.log(total);
```

**Start with an empty bag. Add to it in each round. Look inside when it's over.** You'll use that for totals, averages, scores, everything.

Look at *where* the bag is. It's **outside** the loop. If Segun puts `let total = 0` inside, then the conductor gets a new, empty bag on every trip, and throws away the old one. At night he'll have only the last trip, and a lot of explaining to do.

## When you don't know how many

Sometimes you don't know the number of rounds. *"Keep driving **until** the fuel finishes."* For that, there's `while`:

```live
let fuel = 20;
let trips = 0;

while (fuel >= 3) {
  fuel = fuel - 3;
  trips++;
}

console.log(`${trips} trips. ${fuel} litres left.`);
```

*"While there's enough fuel for a trip, go."*

But what if nothing inside ever changes the fuel? Then the answer is *yes* forever. He'll drive until the end of the world. It's called an **endless loop**, and the page freezes. Our boxes here will catch it for you. Your own page won't, so always ask: *what's going to stop this?*

## Every third one

Do you remember `%`, the one that gives you what's left over?

Segun wants the conductor to shout at every *third* bus stop. When you divide 3, 6 or 9 by 3, nothing is left. So:

`stop % 3 === 0`

*"Is nothing left over when I divide it by three?"* It's also how you check for even numbers: `n % 2 === 0`. We told you to keep it in your pocket.

<details class="think"><summary>How many times will this run? <code>for (let i = 0; i < 5; i++)</code></summary><p>Five times: 0, 1, 2, 3, 4. It starts from zero, and stops <i>before</i> five. Count it on your fingers if you're not sure. Being wrong by one is so common that it has its own name, an "off-by-one error". Conductors know it as "one person has not paid".</p></details>

<p class="keep"><b>Keep this one</b> Where do I start, should I keep going, what do I do after each round. Keep the bag outside the loop, and always know what will stop it.</p>
