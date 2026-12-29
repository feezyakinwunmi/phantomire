---
title: Three list tools
summary: filter, map and find do most of the work in modern code.
order: 11
level: 3
minutes: 15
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
```live
const ages = [15, 22, 17, 30, 18];

const adults = ages.filter((age) => age >= 18);
console.log(adults);
```

Read it aloud: *from ages, keep each age that is 18 or more.*

The part in the brackets is a small function. The list calls it once for every item.

## map: change every item

```live
const names = ["ada", "musa"];

const shouted = names.map((name) => name.toUpperCase());
console.log(shouted);
```

Five in, five out. Always.

## find: the first match

```live
const scores = [40, 55, 71, 90];

console.log(scores.find((score) => score > 60));
console.log(scores.find((score) => score > 100));
```

If nothing matches you get `undefined`.

## Join them up

```live
const scores = [40, 55, 71, 90];

const message = scores
  .filter((score) => score >= 50)
  .map((score) => `${score}%`)
  .join(", ");

console.log(message);
```

Each line does one clear thing. This style is everywhere in React, so learn it well now.

## Why not a loop?

A loop can do all of these. But `filter` tells the reader your plan in one word, before they read the details.
