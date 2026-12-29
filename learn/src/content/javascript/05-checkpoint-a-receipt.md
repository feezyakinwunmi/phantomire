---
title: 'Checkpoint: a receipt maker'
summary: Names, text, numbers and functions in one small tool.
order: 5
level: 1
minutes: 20
challenge:
  task: Build receipt(name, price, quantity, discount). The discount is a percentage. Everything may arrive as text from a form.
  start: |
    // formatNaira(4500) should give ₦4,500
    function formatNaira(amount) {

    }

    // receipt("Ada", 2000, 3, 10) should give
    // Ada: 3 items, you pay ₦5,400
    function receipt(name, price, quantity, discount) {

    }

    console.log(receipt("Ada", 2000, 3, 10));
  checks:
  - say: formatNaira(4500) gives ₦4,500
    run: formatNaira(4500) === "₦4,500"
  - say: It works for millions
    run: formatNaira(1250000) === "₦1,250,000"
  - say: Ada's receipt is exact
    run: 'receipt("Ada", 2000, 3, 10) === "Ada: 3 items, you pay ₦5,400"'
  - say: No discount works too
    run: 'receipt("Bayo", 1500, 2, 0) === "Bayo: 2 items, you pay ₦3,000"'
  - say: It works when the numbers arrive as text
    run: 'receipt("Eno", "1000", "4", "25") === "Eno: 4 items, you pay ₦3,000"'
  - say: Extra spaces around the name are removed
    run: 'receipt("  Kunle ", 500, 2, 0) === "Kunle: 2 items, you pay ₦1,000"'
  - say: receipt uses formatNaira
    source: function receipt[\s\S]*formatNaira\(
quiz:
- q: Your total shows 25001500 instead of 4000. What went wrong?
  options:
  - Text was joined instead of added
  - The computer is broken
  - The numbers are too big
  answer: 0
  why: One of them was text. Turn it into a number first.
- q: Why write formatNaira() as its own function?
  options:
  - So every amount looks the same, and you change it in one place
  - It runs faster
  - JavaScript requires it
  answer: 0
  why: Write a rule once and reuse it.
- q: A function gives undefined. What is the usual reason?
  options:
  - It has no return
  - It has too many letters
  - It was called twice
  answer: 0
  why: Without return, a function gives back undefined.
- q: What is the best way to find where a sum goes wrong?
  options:
  - Delete everything
  - console.log each step and compare with what you expected
  - Guess
  answer: 1
  why: See what the computer sees, one step at a time.
---
This is a real job. Every shop, school and church needs something like it.

## Think first, on paper

For Ada: price 2000, quantity 3, discount 10%.

1. Before discount: 2000 × 3 = **6000**
2. The discount: 6000 × 10 ÷ 100 = **600**
3. To pay: 6000 − 600 = **5400**

Now write each step as a line, with its own name.

## Build it in small steps

Don't write it all and hope. Write one step, show it, check it, continue:

```live
const before = 2000 * 3;
console.log(before);

const off = before * 10 / 100;
console.log(off);
```

## Two traps

- **Text numbers.** `"1000" * 4` works by luck, because `*` forces numbers. `"1000" + 500` doesn't. Convert first, and you never have to remember which is which.
- **The symbol.** Copy ₦ from here if your keyboard doesn't have it.
