---
title: Three tools for every list
summary: '"Who hasn''t paid?" The conductor asked it once, and only the guilty ones raised their hands.'
order: 11
level: 3
minutes: 6
hook: '"Tari" is only a name. Has she paid? Where''s she going? A person is more than a word.'
challenge:
  task: Use the tools, not loops.
  start: |+
    const prices = [1200, 450, 8000, 300, 2750, 15000];

    // under(limit): a list of prices below the limit
    // withFee(fee): every price with the fee added
    // labels(): a list such as ["₦1,200", "₦450", ...]
    // firstOver(limit): the first price above the limit, or "None"

  checks:
    - say: under(1000) gives 450 and 300
      run: JSON.stringify(under(1000)) === "[450,300]"
    - say: withFee(100) adds to each
      run: JSON.stringify(withFee(100)) === "[1300,550,8100,400,2850,15100]"
    - say: labels() are written as money
      run: labels().join("|") === "₦1,200|₦450|₦8,000|₦300|₦2,750|₦15,000"
    - say: firstOver(5000) is 8000
      run: firstOver(5000) === 8000
    - say: firstOver(99999) is None
      run: firstOver(99999) === "None"
    - say: The original list is untouched
      run: prices.length === 6 && prices[0] === 1200
    - say: filter, map and find are all used
      source: (?=[\s\S]*\.filter\()(?=[\s\S]*\.map\()(?=[\s\S]*\.find\()
    - say: No loops
      source: ^(?![\s\S]*\b(for|while)\s*\()
quiz:
  - q: What does filter give back?
    options:
      - One item
      - A new list with only the items that pass
      - The same list, changed
    answer: 1
    why: The original list isn't touched.
  - q: You have 5 prices and use map. How many come out?
    options:
      - It depends
      - Always 5
      - '1'
    answer: 1
    why: map changes each item but never the number of items.
  - q: find finds nothing. What do you get?
    options:
      - An empty list
      - undefined
      - An error
    answer: 1
    why: So check before you use it.
  - q: Which gives the names of people who paid?
    options:
      - map, then filter
      - filter for paid, then map to the name
      - find
    answer: 1
    why: First choose who, then choose what to show.
---
Eighteen people in the bus, and the conductor wants to know who's below 18, because children pay half.

Segun wrote a loop, an `if`, an empty list and a `push`. It took nine lines. It worked, and he was proud.

"That's good," said Amaka. "Now look at this one."

```live
const ages = [15, 22, 17, 30, 18];

const children = ages.filter((age) => age < 18);
console.log(children);
```

One line. Segun read it, and he looked at his nine.

There are three tools like this. Together, they'll do most of your work for the rest of your life.

## filter: who should stay?

You've seen a sieve in the kitchen. You pour everything in, and only some of it stays.

`filter` takes each one, asks it your question, and **keeps the ones that answer yes**. Read it like this: *"From the ages, keep each age that's below 18."*

The small thing in the brackets, `(age) => age < 18`, is the arrow function from lesson four. It's the question. The list asks it once for every person.

<figure><img src="../img/lessons/list-tools.svg" alt="Three tools. Filter is a sieve that keeps some, map changes every one, find brings back the first match" width="720" height="350"></figure>

## map: change every one

```live
const names = ["ada", "musa", "tari"];

const shouted = names.map((name) => name.toUpperCase());
console.log(shouted);
```

`map` is like when a whole class gets new uniforms. **Three go in, three come out**, but each one has been changed. It never loses anybody, and it never adds anybody.

## find: bring me the first one

```live
const seats = [40, 55, 71, 90];

console.log(seats.find((number) => number > 60));
console.log(seats.find((number) => number > 100));
```

`filter` gives you a *list*. `find` gives you **one person**: the first that matches. It stops looking after that.

And if there's nobody? `undefined`. The shrug.

## Join them together

This is where it becomes sweet:

```live
const scores = [40, 55, 71, 90];

const message = scores
  .filter((score) => score >= 50)
  .map((score) => `${score}%`)
  .join(", ");

console.log(message);
```

*Take the scores. Keep the ones that passed. Put a % on each one. Join them into a sentence.*

It reads like a cooking instruction. Each line does one clear thing. And the original list is still there, untouched. These tools always give you a **new** list. They never spoil the old one.

## So was Segun's loop wrong?

Not at all. It gave the right answer.

But when somebody sees `filter`, they know what you're doing **before they read the details**. "Ah, he's choosing some." With a loop, they have to read all nine lines to find out. You're not writing only for the computer. You're writing for Bola, who'll open it on Thursday.

(And if you go into React one day, `map` and `filter` are on nearly every page. You're learning it early.)

<details class="think"><summary>Which tool? The phone numbers of everybody who hasn't paid.</summary><p>Two of them, joined. First <code>filter</code>, to keep the ones who haven't paid. Then <code>map</code>, to take only the phone number from each. When a sentence has "everybody <i>who</i>", think filter. When it has "the <i>something of</i> each one", think map.</p></details>

<p class="keep"><b>Keep this one</b> filter keeps some, map changes all, find brings one. They never spoil the original.</p>
