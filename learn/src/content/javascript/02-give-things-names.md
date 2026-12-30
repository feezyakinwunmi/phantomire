---
title: Give it a name
summary: Ojota is ₦500 today. When it rains, it's ₦800. Segun doesn't want to change it in twenty places.
order: 2
level: 1
minutes: 6
hook: The game asks how many people are entering. Someone types 2, and pays for 2,500 of them.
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
In Segun's game, the fare is ₦500. He used it everywhere. In the conductor's shout, in the bill, on the poster at the back.

Then Bola said, "But when it rains, isn't it ₦800?"

Segun looked at all the places where he'd typed `500`, and put his head in his hands.

(If you've done CSS, you know this pain. Bimpe had it with purple, 43 times.)

## A box with a label

```live
const fare = 500;
const people = 4;

console.log(fare * people);
```

You took a value, and you **gave it a name**. From then on you use the name.

Change `500` to `800`. You touched it once, and the bill followed.

<figure><img src="../img/lessons/variable-box.svg" alt="A box labelled fare, with the number 500 going inside" width="720" height="320"></figure>

It's like the containers in Iya Bola's kitchen. The label says **SALT**. You don't carry salt around in your hand all day. You say, "Bring the salt," and whatever is in that container comes.

These named containers are called **variables**.

## Two kinds of container

**`const`** is sealed. Once you've put something in it, you can't put something else there. The computer will refuse, with a red message. That's good! It protects you from yourself.

**`let`** has an open lid. What's inside can change.

```live
let money = 2000;
console.log(money);

money = money - 500;
console.log(money);
```

A passenger's money goes down when he pays. So that one has to be `let`.

> **Use `const` for nearly everything. Use `let` only when you *know* it's going to change.**

You may see `var` in old code. It's the grandfather of these two, and he had some confusing habits. Greet him, and keep walking.

## The line that looks like bad maths

`money = money - 500`

Your maths teacher would beat you for that. How can something be equal to itself minus 500?

Because in code, `=` doesn't mean *is equal to*. It means **becomes**.

*"Money **becomes** the old money, minus 500."* The computer works out the right side first, and then it puts the answer in the box.

There's a shorter way to say it, `money -= 500`. And when you only want to add one, like when somebody enters the bus: `passengers++`.

## Name it like you'll meet it again

Segun called his first box `x`. The second was `x2`. An hour later he opened the file and said, "Who's x?"

- Say what's inside: `fare`, `totalPaid`, `isRaining`.
- Start with a small letter. When there's a second word, give it a capital: `busFare`, `conductorMood`. It looks like the back of a camel, so it's called **camelCase**.
- Capitals matter. `Fare` and `fare` are two different boxes.

<details class="think"><summary>const or let? The driver's name. The number of people inside the bus. The number of seats.</summary><p>The driver's name: <code>const</code>. The people inside: <code>let</code>, they enter and leave. The seats: <code>const</code>, although some conductors behave as if it's <code>let</code>.</p></details>

<p class="keep"><b>Keep this one</b> const is sealed, let has an open lid, and = means "becomes".</p>
