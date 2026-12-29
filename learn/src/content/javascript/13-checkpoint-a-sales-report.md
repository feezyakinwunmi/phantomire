---
title: 'Checkpoint: a sales report'
summary: Turn a list of orders into answers a shop owner can use.
order: 13
level: 3
minutes: 25
challenge:
  task: Answer the owner's questions. Your functions must work for any list of orders.
  start: |+
    const orders = [
      { item: "Jollof", price: 2500, quantity: 2, paid: true },
      { item: "Amala",  price: 1800, quantity: 1, paid: false },
      { item: "Jollof", price: 2500, quantity: 1, paid: true },
      { item: "Fish",   price: 3000, quantity: 3, paid: false },
    ];

    // revenue(list): money already paid
    // owed(list): money not yet paid
    // biggest(list): the item name of the single most expensive order
    // countOf(list, item): how many of that item were ordered in all

  checks:
  - say: Paid money is 7500
    run: revenue(orders) === 7500
  - say: Money owed is 10800
    run: owed(orders) === 10800
  - say: The biggest order is Fish
    run: biggest(orders) === "Fish"
  - say: 3 plates of Jollof
    run: countOf(orders, "Jollof") === 3
  - say: Something nobody ordered is 0
    run: countOf(orders, "Eba") === 0
  - say: An empty list gives 0, not an error
    run: revenue([]) === 0 && owed([]) === 0
  - say: It works on another list
    run: 'revenue([{ item: "A", price: 10, quantity: 5, paid: true }]) === 50 && biggest([{ item: "A", price: 10, quantity: 5, paid: true }, { item: "B", price: 40, quantity: 1, paid: true }]) === "A"'
  - say: The orders are still in their first order
    run: orders.map((order) => order.item).join() === "Jollof,Amala,Jollof,Fish"
quiz:
- q: What does reduce do?
  options:
  - Makes a list shorter
  - Turns a list into one value, such as a total
  - Removes items
  answer: 1
  why: It carries a running answer from item to item.
- q: What is the 0 at the end of reduce((sum, n) => sum + n, 0)?
  options:
  - The position
  - The starting value
  - The number of items
  answer: 1
  why: Without it, an empty list causes an error.
- q: Sorting numbers with plain .sort() gives 100, 25, 9. Why?
  options:
  - It sorts them as text
  - It sorts backwards
  - It is random
  answer: 0
  why: 'Pass a rule: .sort((a, b) => a - b).'
- q: Why use [...orders].sort() and not orders.sort()?
  options:
  - sort changes the original list, so copy it first
  - It is faster
  - There is no difference
  answer: 0
  why: The three dots make a copy, and the original stays as it was.
---
A shop owner doesn't want data. She wants to know: *How much came in? Who's owing me? What sells?*

## reduce: many into one

```live
const amounts = [500, 1200, 300];

const total = amounts.reduce((sum, amount) => sum + amount, 0);
console.log(total);
```

- `sum` is the running answer. It starts at `0`.
- For each amount, you return the new running answer.

It's the "adding up" loop from lesson 8, in one line. If it feels strange, use a loop. Both are correct.

## With objects

```live
const cart = [
  { price: 500, quantity: 2 },
  { price: 300, quantity: 1 },
];

console.log(cart.reduce((sum, item) => sum + item.price * item.quantity, 0));
```

## Sorting

```live
const numbers = [25, 100, 9];

console.log([...numbers].sort());
console.log([...numbers].sort((a, b) => b - a));
```

The first sorts them like words. The second is right: biggest first. For smallest first, use `a - b`.

`[...numbers]` makes a copy, because `sort` changes the list you give it.

## Plan each question

Say it in words first: *keep the paid ones, work out each one's cost, add them up.* Each part of the sentence is a line of code.
