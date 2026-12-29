---
title: And, or, not
summary: Join questions together, and handle what is empty.
order: 7
level: 2
minutes: 12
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
```live
const age = 20;
const hasTicket = true;

if (age >= 18 && hasTicket) {
  console.log("Come in");
}
```

| Sign | Read it as | True when |
|---|---|---|
| `&&` | and | both are true |
| `\|\|` | or | at least one is true |
| `!` | not | the thing is false |

## Brackets make it clear

`isStaff || age >= 18 && hasTicket` works, because `&&` goes first. But nobody should have to remember that:

```js
isStaff || (age >= 18 && hasTicket)
```

## You can return the question itself

New developers often write this:

```js
if (age >= 18) {
  return true;
} else {
  return false;
}
```

The question is already `true` or `false`, so this is enough:

```js
return age >= 18;
```

## Empty things

```live
const name = "";

if (!name) {
  console.log("Please type your name.");
}

console.log(name || "guest");
```

Empty text counts as false. So `name || "guest"` means "the name, or guest if there isn't one".

**Careful with zero.** `0` also counts as false. If 0 is a real answer, as in "0 children", use `??` instead. It only replaces `null` and `undefined`.
