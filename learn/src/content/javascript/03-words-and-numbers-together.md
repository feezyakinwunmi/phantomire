---
title: Cards and coins
summary: One passenger typed "2" and the game charged him for 25 people.
order: 3
level: 1
minutes: 6
hook: Segun has written the same three lines eleven times. The computer can learn a new word.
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
Now the game asks a question. *How many people?* Segun typed `2`. The conductor was supposed to add 5 more who were already waiting.

*"Twenty-five people!"* said the conductor.

It's a twelve-seater.

## Everything people type is a card

```live
const typed = "2";

console.log(typed + 5);
console.log(Number(typed) + 5);
```

**25**, and then **7**.

When somebody types in a box, the computer always receives **text**. Even if they typed a number. It's the card with *2* written on it, and not two coins.

So before you do any maths, you change the card into coins, with **`Number()`**.

> **Did it come from a person's keyboard? Wrap it in `Number()` first.** Always, even when it seems to work without it.

And what if somebody types *"two"*, in letters? `Number("two")` gives you `NaN`. It means **N**ot **a** **N**umber. It's the computer's way of saying, "Oga, I tried."

## Speaking in full sentences

The conductor should say, *"Segun, your fare is ₦500."* The name and the fare can change, though.

You could join pieces with `+`, but it becomes ugly quickly, and you'll always forget a space somewhere. There's a much sweeter way:

```live
const name = "Segun";
const fare = 500;

console.log(`${name}, your fare is ₦${fare}. Enter with your change!`);
```

<figure><img src="../img/lessons/template.svg" alt="A sentence with two gaps. The name Segun and the number 500 drop into the gaps" width="720" height="320"></figure>

Look at the marks around the sentence. They aren't normal quotes. They're **backticks**: `` ` ``. On a laptop, it's the key at the top left, near the number 1. On a phone, hold down the quote key or look among the symbols.

Inside backticks, `${ }` is a **gap**. Whatever's in the box called `name` drops into that gap. It's like the invitation cards that say *"Dear ______"*.

It's called a **template string**. You'll use it every day of your life.

## Money that people can read

Quickly, how much is this? `1250000`.

You had to count the zeros, didn't you?

```live
const amount = 1250000;
console.log(`₦${amount.toLocaleString("en-NG")}`);
```

`toLocaleString()` puts the commas in for you. The number itself hasn't changed. It's only dressed up to go out.

## Washing what people typed

On a phone, people leave a space at the end without knowing. To the computer, `"Segun "` and `"Segun"` are two different people!

```live
const word = "  Ojota ";

console.log(word.trim());
console.log(word.toUpperCase());
console.log(word.includes("jot"));
console.log(word.trim().length);
```

- **`trim()`** cuts the spaces at both ends.
- **`toUpperCase()`** shouts it. **`toLowerCase()`** whispers it.
- **`includes()`** asks, *"Is this inside?"*
- **`length`** counts the letters.

<details class="think"><summary>Think about it: someone types " 08030000000 " into a form. What should you do first?</summary><p><code>trim()</code> it. But don't use <code>Number()</code> on it! A phone number isn't something you add up. If you turn it into coins, the first 0 disappears. It's written with digits, but it's really a name. Keep it as text.</p></details>

<p class="keep"><b>Keep this one</b> What people type is a card. Number() turns it into coins. Backticks and ${ } let you speak in full sentences.</p>
