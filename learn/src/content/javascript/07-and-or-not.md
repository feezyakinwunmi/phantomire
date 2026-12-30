---
title: And, or, not
summary: The conductor has rules. Staff ride free. Everyone else needs money AND a seat.
order: 7
level: 2
minutes: 6
hook: There are eighteen people at the bus stop. The conductor can't greet them one line at a time.
challenge:
  task: Write canEnter(age, hasTicket, isStaff). Guests need a ticket and must be 18 or older. Staff always enter.
  start: |+
    function canEnter(age, hasTicket, isStaff) {

    }

    // welcome(name): "Welcome, Tolu". If the name is empty or only spaces, "Welcome, guest"


  checks:
    - say: An adult with a ticket enters
      run: canEnter(20, true, false) === true
    - say: Exactly 18 is allowed
      run: canEnter(18, true, false) === true
    - say: No ticket, no entry
      run: canEnter(30, false, false) === false
    - say: Too young, even with a ticket
      run: canEnter(16, true, false) === false
    - say: Staff always enter
      run: canEnter(17, false, true) === true
    - say: welcome uses the name
      run: welcome("Tolu") === "Welcome, Tolu"
    - say: An empty name becomes guest
      run: welcome("") === "Welcome, guest" && welcome("   ") === "Welcome, guest"
quiz:
  - q: When is a && b true?
    options:
      - When both are true
      - When one is true
      - Never
    answer: 0
    why: And needs both.
  - q: When is a || b true?
    options:
      - Only when both are true
      - When at least one is true
      - When both are false
    answer: 1
    why: Or needs only one.
  - q: What does ! do?
    options:
      - Shouts
      - Turns true into false, and false into true
      - Repeats
    answer: 1
    why: '!isOpen reads as "not open".'
  - q: Which of these does an if treat as false?
    options:
      - '"0"'
      - '"" (empty text)'
      - '"no"'
    answer: 1
    why: Empty text, 0, null, undefined and NaN count as false. Any text with something in it counts as true.
---
Segun was now getting serious about his conductor. He wrote the rules on the wall:

*1. You need money **and** there must be a seat.*<br>
*2. If you're staff **or** you're the driver's cousin, enter.*<br>
*3. If you're **not** wearing shoes... we'll talk.*

"Look at the three words you made dark," said Amaka. "JavaScript has all of them."

```live
const money = 700;
const seats = 0;

if (money >= 500 && seats > 0) {
  console.log("Enter!");
} else {
  console.log("Wait for the next one.");
}
```

He has the money. But there's no seat. Change `seats` to `1`.

| You write | You say | It's true when |
|---|---|---|
| `&&` | **and** | *both* are true |
| `\|\|` | **or** | *at least one* is true |
| `!` | **not** | the thing is false |

<figure><img src="../img/lessons/and-or.svg" alt="On the left, a door with two locks that both need opening, labelled and. On the right, a room with two doors, where either one lets you in, labelled or" width="720" height="350"></figure>

**And** is a door with two locks. You need both keys.

**Or** is a room with two doors. Any one of them will do.

**Not** turns it over. `!isRaining` is *"it's not raining"*.

(The line `|` is usually near the Enter key. On a phone, look among the symbols.)

## Put brackets around what belongs together

*"Staff or adults with money can enter."*

Wait. Do staff also need money? In English it isn't clear. In code, it mustn't be unclear:

```js
isStaff || (age >= 18 && hasMoney)
```

*"Staff can enter. Or: somebody who's 18 and has money."* The computer would've worked it out the same way without the brackets. But the *next person* who reads it might not. Brackets are free.

## You're asking it twice

Nearly every beginner writes this:

```js
if (age >= 18) {
  return true;
} else {
  return false;
}
```

It isn't wrong. But listen to it: *"Is it true? If it's true, say true. If it's false, say false."*

The question is *already* the answer!

```js
return age >= 18;
```

The first time Segun saw that, he laughed for a full minute.

## When there's nothing there

What if someone doesn't type a name?

```live
const name = "";

if (!name) {
  console.log("Please, who are you?");
}

console.log(`Welcome, ${name || "my customer"}!`);
```

When the computer sees *empty* text, it treats it as **false**. So `!name` means *"there's no name"*.

And `name || "my customer"` is something you'll use all the time. *"The name. Or if there isn't one, this."* It's how you always have something to say.

**One warning.** `0` also counts as false! If you ask, "How many children?" and somebody honestly says `0`, then `children || "not said"` will ignore the answer. When zero is a real answer, use **`??`** instead. It only steps in when there's really *nothing* there.

<details class="think"><summary>"Free ride if you're a child or you're old." How would you write it? Say that a child is under 5 and old is 70 or more.</summary><p><code>age < 5 || age >= 70</code>. Many people write <code>&&</code> because they're thinking of "children <b>and</b> old people". But can one person be under 5 AND over 70? The computer looked for that person, and never found them. Nobody rode free.</p></details>

<p class="keep"><b>Keep this one</b> && is two locks, || is two doors, ! turns it over. And brackets are free, so use them.</p>
