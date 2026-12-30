---
title: One name, many people
summary: passenger1, passenger2, passenger3... At passenger14, Segun forgot who was who.
order: 10
level: 3
minutes: 6
hook: Eighteen people. Who hasn't paid? The slow way is to ask each one. There's a faster way.
challenge:
  task: Manage this queue with three functions.
  start: |+
    const queue = ["Sade", "Obinna", "Hauwa"];

    // join(name): adds the name to the end, unless it is already there.
    //             Returns how many people are in the queue.

    // next(): removes the first person and returns their name.
    //         If nobody is left, returns "Queue is empty"

    // position(name): 1 for the first person. 0 if they are not there.

  checks:
    - say: Joining adds to the end
      run: join("Dami") === 4 && queue[3] === "Dami"
    - say: Nobody can join twice
      run: join("Sade") === 4 && queue.length === 4
    - say: position starts from 1
      run: position("Sade") === 1 && position("Hauwa") === 3
    - say: A stranger is at 0
      run: position("Zlatan") === 0
    - say: next() serves the first person
      run: next() === "Sade" && queue[0] === "Obinna"
    - say: Everybody moves up
      run: position("Hauwa") === 2
    - say: An empty queue says so
      run: (next(), next(), next(), next() === "Queue is empty")
quiz:
  - q: What is the position of the first item in a list?
    options:
      - '1'
      - '0'
      - First
    answer: 1
    why: Counting starts at 0, so the last one is at length minus 1.
  - q: What does names.push("Ife") do?
    options:
      - Adds Ife to the end
      - Removes Ife
      - Finds Ife
    answer: 0
    why: push adds at the end. pop takes the last one off.
  - q: What is colours[9] in a list of three?
    options:
      - An error
      - undefined
      - The last colour
    answer: 1
    why: There is nothing there, so you get undefined.
  - q: What does for (const name of names) do?
    options:
      - Runs once for each name
      - Sorts the names
      - Counts the letters
    answer: 0
    why: It is the simplest way to go through a list.
---
Segun went back to his danfo, and it needed passengers.

```js
const passenger1 = "Ngozi";
const passenger2 = "Ibrahim";
const passenger3 = "Tari";
```

He got to `passenger14` and somebody came down at Maryland. Now what? Is there no passenger 6? Does everybody move?

"You're giving each passenger their own bus," said Amaka. "Put them in **one**."

```live
const bus = ["Ngozi", "Ibrahim", "Tari"];

console.log(bus);
console.log(bus.length);
```

Square brackets, with commas between them. **One name, many people, in order.** It's called an **array**, but everybody says *list*.

`length` tells you how many there are. You never have to count.

## The first seat is number zero

```live
const bus = ["Ngozi", "Ibrahim", "Tari"];

console.log(bus[0]);
console.log(bus[1]);
console.log(bus[9]);
```

<figure><img src="../img/lessons/array-seats.svg" alt="A bus with three seats numbered 0, 1 and 2, with Ngozi, Ibrahim and Tari sitting in them" width="720" height="350"></figure>

You'd expect `bus[1]` to be Ngozi. It isn't. **Counting starts from 0.**

It'll annoy you for a week. One way to think about it: the number isn't "which one", it's **"how many people are in front of you?"** Nobody's in front of Ngozi. So she's 0.

And seat 9? There's nobody there. So you get `undefined`. The computer won't shout. It just shrugs.

## Entering and coming down

```live
const bus = ["Ngozi", "Ibrahim"];

bus.push("Tari");
console.log(bus);

bus.shift();
console.log(bus);
```

| You write | What happens |
|---|---|
| `bus.push("Tari")` | Tari joins at the **end** |
| `bus.pop()` | The **last** person leaves |
| `bus.shift()` | The **first** person leaves |
| `bus.includes("Tari")` | Is Tari here? `true` or `false` |
| `bus.indexOf("Tari")` | Which seat? If she isn't here, `-1` |
| `bus.join(", ")` | Turns them into one sentence |

A queue at the bank uses `push` and `shift`. Join at the back, get served from the front. (In Nigeria there's also a third method, but it isn't in the language.)

## Greeting everybody

You could use the counting loop. But when you've got a list, there's a sweeter one:

```live
const bus = ["Ngozi", "Ibrahim", "Tari"];

for (const person of bus) {
  console.log(`${person}, your money!`);
}
```

*"For each person of the bus."* No counting, no zero, no mistakes. He just goes from one to the next until they're finished. If there are three hundred people, the code is the same.

## "But you said const can't change!"

Bola caught that one. The bus is `const`, and people are entering it?

`const` means that the **name** will always point to this same bus. You can't say `bus = anotherBus`. But people can enter and leave the bus. The bus is still the bus.

Your house address doesn't change when a visitor comes.

<details class="think"><summary>There are 18 people in the list. What's the number of the last seat?</summary><p>17. The first one is 0, so the last is always one less than the length: <code>bus[bus.length - 1]</code>. If you ask for <code>bus[18]</code> you'll get <code>undefined</code>. Every developer in the world has done that. Many of them did it this morning.</p></details>

<p class="keep"><b>Keep this one</b> Square brackets, one name, many things. The first seat is 0. push joins the back, shift leaves from the front.</p>
