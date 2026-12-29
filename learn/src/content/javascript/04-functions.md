---
title: 'Functions: write once, use many times'
summary: Teach the computer a new word.
order: 4
level: 1
minutes: 14
challenge:
  task: Write the two functions this delivery business needs.
  start: |+
    // deliveryCost(km): 800 to start, plus 150 for every km
    function deliveryCost(km) {

    }

    // greeting(name): returns text such as  Hello Musa, your rider is coming.


  checks:
  - say: 0 km costs 800
    run: deliveryCost(0) === 800
  - say: 10 km costs 2300
    run: deliveryCost(10) === 2300
  - say: It works for any distance
    run: deliveryCost(7) === 1850 && deliveryCost(33) === 5750
  - say: It gives back a number, not text
    run: typeof deliveryCost(1) === "number"
  - say: greeting works for Musa
    run: greeting("Musa") === "Hello Musa, your rider is coming."
  - say: And for anybody
    run: greeting("Aunty Bisi") === "Hello Aunty Bisi, your rider is coming."
quiz:
- q: What does return do?
  options:
  - Shows a value on the screen
  - Gives a value back to whoever called the function
  - Starts the function again
  answer: 1
  why: Showing is for people. Returning is for the rest of your code.
- q: In function area(width, height), what are width and height?
  options:
  - 'Parameters: names for what will be passed in'
  - Two functions
  - Fixed numbers
  answer: 0
  why: They get their values when you call it, as in area(3, 5).
- q: A function is written but nothing happens. Why?
  options:
  - It must be called
  - Functions are slow
  - It needs CSS
  answer: 0
  why: Writing it teaches the computer. Calling it, with brackets, makes it run.
- q: What happens to lines after a return?
  options:
  - They run twice
  - They do not run
  - They run first
  answer: 1
  why: The function ends there.
---
```live
function addVat(price) {
  return price * 1.075;
}

console.log(addVat(1000));
console.log(addVat(48000));
```

A function is a recipe with a name. Write it once and use it as many times as you want.

- `price` is a **parameter**. It's a name for whatever you pass in.
- `return` hands the answer back.
- `addVat(1000)` **calls** it.

## Return is not the same as console.log

```live
function shows(a, b)   { console.log(a + b); }
function returns(a, b) { return a + b; }

const x = shows(2, 3);
const y = returns(2, 3);

console.log(x);
console.log(y * 10);
```

`shows` only prints, so `x` is `undefined`, meaning "nothing here". `returns` gives you a value you can keep working with. Most functions should return.

## The short way

You'll see this everywhere:

```live
const double = (n) => n * 2;

console.log(double(21));
```

It's called an **arrow function**. With one expression and no curly brackets, it returns by itself.

## A good function

Does **one** job, and its name says which: `deliveryCost`, `isOpen`, `formatNaira`. If you need the word "and" to describe it, make two.
