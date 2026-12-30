---
title: 'Checkpoint: Iya Bola''s receipt'
summary: '"The church wants a receipt," she said. "With a stamp." Segun can do everything but the stamp.'
order: 5
level: 1
minutes: 12
hook: The conductor can talk, but he can't think yet. He lets everybody in, even the ones with no money.
challenge:
  task: Build receipt(name, price, quantity, discount). The discount is a percentage. Everything may arrive as text from a form.
  start: |
    // formatNaira(4500) should give ₦4,500
    function formatNaira(amount) {

    }

    // receipt("Ada", 2000, 3, 10) should give
    // Ada: 3 items, you pay ₦5,400
    function receipt(name, price, quantity, discount) {

    }

    console.log(receipt("Ada", 2000, 3, 10));
  checks:
    - say: formatNaira(4500) gives ₦4,500
      run: formatNaira(4500) === "₦4,500"
    - say: It works for millions
      run: formatNaira(1250000) === "₦1,250,000"
    - say: Ada's receipt is exact
      run: 'receipt("Ada", 2000, 3, 10) === "Ada: 3 items, you pay ₦5,400"'
    - say: No discount works too
      run: 'receipt("Bayo", 1500, 2, 0) === "Bayo: 2 items, you pay ₦3,000"'
    - say: It works when the numbers arrive as text
      run: 'receipt("Eno", "1000", "4", "25") === "Eno: 4 items, you pay ₦3,000"'
    - say: Extra spaces around the name are removed
      run: 'receipt("  Kunle ", 500, 2, 0) === "Kunle: 2 items, you pay ₦1,000"'
    - say: receipt uses formatNaira
      source: function receipt[\s\S]*formatNaira\(
quiz:
  - q: Your total shows 25001500 instead of 4000. What went wrong?
    options:
      - Text was joined instead of added
      - The computer is broken
      - The numbers are too big
    answer: 0
    why: One of them was text. Turn it into a number first.
  - q: Why write formatNaira() as its own function?
    options:
      - So every amount looks the same, and you change it in one place
      - It runs faster
      - JavaScript requires it
    answer: 0
    why: Write a rule once and reuse it.
  - q: A function gives undefined. What is the usual reason?
    options:
      - It has no return
      - It has too many letters
      - It was called twice
    answer: 0
    why: Without return, a function gives back undefined.
  - q: What is the best way to find where a sum goes wrong?
    options:
      - Delete everything
      - console.log each step and compare with what you expected
      - Guess
    answer: 1
    why: See what the computer sees, one step at a time.
---
Iya Bola cooked for forty people at church. Now the treasurer wanted a receipt.

"Segun!" she called. "Bola said that your computer can do sums. Make me a receipt. And give them ten percent off, they're my people."

Segun opened his mouth to say, *"I'm building a game, ma."* Then he smelled the fried rice.

"Yes ma."

## Don't touch the keyboard

"Show me with a pencil," said Amaka. "Take a small one first. Ada bought three plates, at ₦2,000 each, with 10% off."

1. Before the discount: 2000 × 3 = **6000**
2. The discount: 6000 × 10 ÷ 100 = **600**
3. What she'll pay: 6000 − 600 = **5400**

"Now," said Amaka, "how many lines of code is that?"

"...Three," said Segun.

> **If you can do it on paper in steps, you can write it. Each step is a line, and each answer gets a name.**

And if you *can't* do it on paper, no computer will save you. That's not a rule about coding. It's a rule about thinking.

## One step, then look

Bimpe learnt this the hard way, and so did Bola. Don't write everything and then hope.

```live
const before = 2000 * 3;
console.log(before);

const off = before * 10 / 100;
console.log(off);
```

Is it 6000? Is it 600? *Then* write the next line. You already know what the answers should be, because you've done it with a pencil. So if the third number is wrong, you know that the problem is in the third line. You don't have to search the whole house.

## The two holes in the road

**The first hole.** Segun tested his receipt with numbers from a form, and it said:

*Total: ₦25,001,500.*

"For *rice?*" shouted Iya Bola from the kitchen.

You know this one. It's the cards again! `"2500" + 1500`. He'd forgotten to turn them into coins. The confusing thing is that `"1000" * 4` *does* work, because `*` forces them to become numbers. So some of your sums will be right and some will be madly wrong, and you'll think that the laptop has a spirit.

**So change everything to numbers first, at the door.** Then you never have to remember which is which.

**The second hole.** The naira sign. If your keyboard doesn't have ₦, copy it from this page.

## Make a small machine for money

₦ appears on this receipt five times. In one place it said ₦5400, and in another it said ₦5,400. The treasurer noticed.

So make one small function, `formatNaira`, whose only work in life is to dress up money. Use it everywhere. Then all your money will look the same, and if you ever want to change how it looks, there's only one place to go.

## This is the practice

The task below is a real tool. Shops, schools and churches need it every day. Give it a try with a pencil beside you.

<details class="think"><summary>My function keeps giving me <code>undefined</code>. What's the usual reason?</summary><p>You forgot <code>return</code>. He did the whole calculation, he got the right answer, and he went home without telling anybody. It'll happen to you at least five times. By the sixth, you'll smile.</p></details>

Segun printed it. The treasurer looked at it, turned it over, and looked again.

"Who did this for you?"

"One boy that's building a danfo," said Iya Bola.

She gave him two plates. *And* the extra meat.

<p class="keep"><b>Keep this one</b> Pencil first, then one line for each step, and look after every line. Turn the cards into coins at the door.</p>

You've finished the first session. You can make the computer speak, remember, calculate and learn new words. In the next one, it starts to *think*.
