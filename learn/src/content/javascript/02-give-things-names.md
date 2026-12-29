---
title: Give things names
summary: Store a value once, then use it everywhere.
order: 2
level: 1
minutes: 11
challenge:
  task: Finish this order. The delivery fee was forgotten, and then the customer added one more plate.
  start: |+
    const platePrice = 2500;
    let plates = 3;

    // 1. Make a const called deliveryFee, worth 1500
    // 2. Add one more plate to plates
    // 3. Make a const called total: plates times price, plus delivery
    // 4. Show the total

  checks:
  - say: deliveryFee is 1500
    run: deliveryFee === 1500
  - say: There are 4 plates now
    run: plates === 4
  - say: You changed plates after making it
    source: let plates = 3;[\s\S]*plates\s*(=|\+=|\+\+)
  - say: total is right
    run: total === 11500
  - say: The total was worked out from the names
    source: total\s*=[^;\n]*plates[^;\n]*
  - say: It is shown
    run: logs.some((line) => line.includes("11500"))
quiz:
- q: When should you use const?
  options:
  - When the value will not be replaced
  - Only for numbers
  - Never
  answer: 0
  why: Start with const. Change it to let only when you need to replace the value.
- q: What does total = total + 500 do?
  options:
  - It is an error in maths, so it fails
  - Works out total + 500, then stores it back in total
  - Checks if they are equal
  answer: 1
  why: One = means "store this", not "is equal to".
- q: Which name is best?
  options:
  - x
  - deliveryFee
  - delivery fee
  answer: 1
  why: Names cannot have spaces, and x tells nobody anything.
- q: You write const price = 500; then price = 600;. What happens?
  options:
  - It changes to 600
  - You get an error
  - Both are kept
  answer: 1
  why: A const cannot be replaced. That protects you from accidents.
---
```live
const price = 1800;
const people = 4;

console.log(price * people);
```

`const` makes a name and puts a value in it. Now change the price once and the answer follows.

## const and let

```live
let balance = 5000;
console.log(balance);

balance = balance - 1200;
console.log(balance);
```

- **`const`**: this name keeps its value. Use it most of the time.
- **`let`**: this one will change.

You may see `var` in old code. It did the same job with strange rules. Leave it in the past.

## Read = as "becomes"

`balance = balance - 1200` looks wrong in maths. In code it says: *balance becomes the old balance minus 1200*. The right side is worked out first.

A shorter way: `balance -= 1200`. To add one: `plates++`.

## Good names

- Say what it holds: `studentName`, `totalPaid`, `isOpen`.
- Start with a small letter, and give each new word a capital: `deliveryFee`. This is called camelCase.
- Capitals count. `Total` and `total` are two different things.
