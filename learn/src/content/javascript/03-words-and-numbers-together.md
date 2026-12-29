---
title: Words and numbers together
summary: Build messages, and turn typed answers into real numbers.
order: 3
level: 1
minutes: 13
challenge:
  task: Build a proper receipt line. The quantity came from a form, so it's text.
  start: |
    const item = "Bag of rice";
    const price = 78000;
    const typed = "3";

    // 1. Make quantity: typed, turned into a number
    // 2. Make cost: price times quantity
    // 3. Make message, exactly like this, using the names:
    //    3 x Bag of rice = ₦234,000

    console.log();
  checks:
  - say: quantity is a real number
    run: quantity === 3
  - say: cost is right
    run: cost === 234000
  - say: The message is exact
    run: message === "3 x Bag of rice = ₦234,000"
  - say: You used a template string
    source: '`[^`]*\$\{[^`]*`'
  - say: The comma was added by the computer
    source: toLocaleString\(
  - say: The message is shown
    run: logs.includes("3 x Bag of rice = ₦234,000")
quiz:
- q: What goes around a template string?
  options:
  - Single quotes
  - Backticks
  - Brackets
  answer: 1
  why: The backtick is usually next to the 1 key. It lets you use ${ } inside.
- q: Someone types 20 in a form. What do you get?
  options:
  - The number 20
  - The text "20"
  - Nothing
  answer: 1
  why: Everything typed into a page arrives as text. Use Number() before you add.
- q: What is Number("twenty")?
  options:
  - '20'
  - NaN
  - '0'
  answer: 1
  why: NaN means "Not a Number". It tells you the text could not be turned into one.
- q: What does (2500000).toLocaleString() give you?
  options:
  - '2500000'
  - 2,500,000
  - 2.5 million
  answer: 1
  why: It adds the separators people expect.
---
```live
const name = "Chiamaka";
const owed = 3500;

console.log(`Hello ${name}, you owe ₦${owed}.`);
```

That's a **template string**. It uses backticks, and `${ }` drops a value into the text. It's much easier than joining pieces with `+`.

## Typed numbers are text

```live
const typed = "20";

console.log(typed + 5);
console.log(Number(typed) + 5);
```

The first gives `205`. This mistake has charged real people the wrong amount. Whenever a number comes from a form, use `Number()` first.

## Money people can read

```live
const amount = 1250000;
console.log(`₦${amount.toLocaleString("en-NG")}`);
```

## Useful things text can do

```live
const word = "  Akwa Ibom ";

console.log(word.trim());
console.log(word.toUpperCase());
console.log(word.includes("Ibom"));
console.log(word.trim().length);
```

`trim()` removes spaces at both ends. People leave them there by accident all the time, especially on phones.
