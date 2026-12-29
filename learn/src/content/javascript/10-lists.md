---
title: Lists
summary: Keep many things under one name.
order: 10
level: 3
minutes: 13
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
```live
const market = ["yam", "pepper", "fish"];

console.log(market[0]);
console.log(market.length);

market.push("crayfish");
console.log(market);
```

A list, called an **array**, holds many values in order. Counting starts from **0**.

## Go through it

```live
const students = ["Ngozi", "Ibrahim", "Tari"];

for (const student of students) {
  console.log(`${student}: present`);
}
```

## What you'll use

| Code | What it does |
|---|---|
| `list.push(x)` | add at the end |
| `list.pop()` | take off the last |
| `list.shift()` | take off the first |
| `list.includes(x)` | is it there? |
| `list.indexOf(x)` | where is it? `-1` if it's not there |
| `list.join(", ")` | make one text |

## A const list can still change

```live
const bag = ["book"];
bag.push("pen");
console.log(bag.join(" and "));
```

`const` means the *name* always points to the same list. What's inside the list can change. It's like a house: the address stays, people move in and out.
