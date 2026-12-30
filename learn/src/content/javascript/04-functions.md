---
title: Teach it a new word
summary: '"Don''t make me repeat myself," said the conductor. Segun''s code was repeating itself eleven times.'
order: 4
level: 1
minutes: 7
hook: Iya Bola has heard that Segun can make the computer calculate. She has a job for him.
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
There are eleven bus stops in the game. At each one, Segun worked out the fare: ₦200 to enter, plus ₦50 for every kilometre.

He wrote those lines eleven times. Then he remembered that it should be ₦60.

"Teach it once," said Amaka. "Then just *call* it."

## Give the recipe a name

When Iya Bola says, *"Bola, do the stew,"* she doesn't explain it again. She taught him once. Tomatoes, pepper, onions, forty minutes. Now it's one word: *stew*.

```live
function fareFor(distance) {
  return 200 + distance * 50;
}

console.log(fareFor(4));
console.log(fareFor(12));
```

You've just taught the computer a word that it didn't know. It's called a **function**.

<figure><img src="../img/lessons/function-machine.svg" alt="A machine labelled fareFor. The number 4 goes in on one side, and 400 comes out on the other" width="720" height="320"></figure>

Think of the grinding machine at the market. You pour something in at the top, it does its work, and something comes out at the bottom.

- **`fareFor`** is the name of the machine.
- **`distance`** is the mouth. It's a name for *whatever you'll pour in*. It's called a **parameter**.
- **`return`** is where the answer comes out.
- **`fareFor(4)`** switches it on with a 4 inside. It's known as **calling** the function.

If you only write the function and never call it, nothing happens. It's a machine with no light. That one catches everybody at least once.

## Handing it over, or only shouting it

This is important, so go slowly.

```live
function shout(a, b) { console.log(a + b); }
function give(a, b)  { return a + b; }

const x = shout(2, 3);
const y = give(2, 3);

console.log(x);
console.log(y * 10);
```

`shout` shows 5 on the screen, and that's all. When you look in the box `x`, there's nothing in it. It says `undefined`, which means *"nobody put anything here"*.

`give` puts the 5 **in your hand**. Now you can multiply it, keep it, or pass it to somebody else.

Imagine that you ask your brother, "How much is garri now?" and he shouts it to the whole street, but doesn't tell you. That's `console.log`. **`return` is when he turns to you and tells you.**

> **Most of your functions should `return`.** And if a function keeps giving you `undefined`, you probably forgot it.

One more thing: `return` also ends the work. Anything you write after it, in the same function, will never run. He's told you the answer and gone home.

## The short way of writing it

You'll see this everywhere, so don't let it frighten you:

```live
const double = (n) => n * 2;

console.log(double(21));
```

It's the same machine in a smaller body. It's called an **arrow function**. Read the arrow as *"gives you"*: *"n gives you n times 2."* It doesn't need the word `return` when it's this short.

## One machine, one job

The grinding machine grinds. It doesn't also iron your clothes.

If you're describing your function and you say the word **"and"**, *"it works out the fare **and** checks the seat **and** shouts"*, then you've got three functions standing in one coat.

<details class="think"><summary>Think about it: what would <code>fareFor(0)</code> give you? Is that fair?</summary><p>It gives 200. You entered, and you came down at the same place, and he still collected ₦200. Any Lagos conductor would agree with that function completely. But it's a good habit: always ask what your machine does with zero.</p></details>

<p class="keep"><b>Keep this one</b> Write it once, call it by name. return puts the answer in your hand. One machine, one job.</p>
