---
title: 'Checkpoint: Iya Bola''s three questions'
summary: She has 60 orders in an exercise book, and she wants to know only three things.
order: 13
level: 3
minutes: 12
hook: Everything's been happening inside the computer's head. It's time for it to touch the page.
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
Iya Bola put her exercise book on Segun's keyboard. It had pepper on it.

"This is everything they ordered this week," she said. "I only want to know three things. *How much came in? Who's owing me? And which food is selling?*"

Then she folded her arms and waited, as if he was a vending machine.

## She didn't ask for data

Notice what she said. She doesn't want a list of 60 orders. She already *has* that. She wants **answers**.

That's what most software is for, when you remove the fine clothes. You turn a long list into a short answer that somebody can use.

## Many into one

`filter` gives you a list, and so does `map`. But *"How much came in?"* is **one number**. You need something that squeezes a whole list into one thing. It's called **`reduce`**.

You've done it already, with the conductor's bag:

```live
const amounts = [500, 1200, 300];

const total = amounts.reduce((bag, amount) => bag + amount, 0);
console.log(total);
```

- **`0`**, at the end, is the empty bag you start with.
- **`bag`** is what's in it so far.
- **`amount`** is the next one.
- And **`bag + amount`** is what the bag becomes.

<figure><img src="../img/lessons/reduce.svg" alt="A bag that starts at 0. 500 goes in and it becomes 500, then 1200 makes it 1700, then 300 makes it 2000" width="720" height="330"></figure>

It does this for each one until the list is finished, and then it hands you the bag.

Does it feel strange? It does for everybody. If you prefer, use the loop from lesson eight. It's just as correct, and nobody will arrest you.

Don't forget that `0`, though. Without it, an *empty* list gives you a red message. And one day there'll be an empty list. On Monday morning, she hasn't sold anything yet.

## When each one is a card

```live
const cart = [
  { price: 500, quantity: 2 },
  { price: 300, quantity: 1 },
];

console.log(cart.reduce((bag, item) => bag + item.price * item.quantity, 0));
```

## Who's the biggest?

To find the best seller you have to **sort**. And here there's a trap that has caught everybody who ever lived:

```live
const numbers = [25, 100, 9, 30];

console.log([...numbers].sort());
console.log([...numbers].sort((a, b) => b - a));
```

Look at the first answer: **100, 25, 30, 9**. What kind of order is that? It's sorting them like **words** in a dictionary! It only looks at the first digit: *1*, then *2*, then *3*, then *9*. And sometimes, with the wrong luck, the answer *looks* right, and you relax.

So you have to tell it how to compare:

- `(a, b) => b - a` gives you the **biggest first**.
- `(a, b) => a - b` gives you the **smallest first**.

And those three dots, `[...numbers]`? They mean *"make a photocopy of the list first"*. `sort` isn't like the others. It **rearranges the original**. If you sort Iya Bola's own book, she won't find Tuesday again.

## Say it in words first

*"How much came in?"* Before you type, say it slowly:

> **Keep** the ones that are paid. For each one, **price times quantity**. **Add** them up.

Listen to that. *Keep* is `filter`. The others are `reduce`. The sentence wrote the code for you. If you can't say it in words, you're not ready to type it.

<details class="think"><summary>"Who's owing me?" Say it in words first. Which tools do you hear?</summary><p>"<b>Keep</b> the ones that haven't paid, and give me <b>the name of each one</b>." So it's filter, then map. If she asks "How much are they owing me?", that's filter, then reduce. You're not memorising code any more. You're listening.</p></details>

Segun turned the laptop round to face her.

*Came in: ₦184,500. Owing: Mr Bassey, Kunle, Segun.*

She read it twice. Then she looked at him over her glasses.

"*Segun?*"

"...It's working correctly, ma," said Segun.

<p class="keep"><b>Keep this one</b> reduce squeezes many into one, starting from an empty bag. Photocopy before you sort. And say it in words first.</p>

That's session three. Go and rest your head, you've earned it. In the next one, things begin to *move on the screen*.
