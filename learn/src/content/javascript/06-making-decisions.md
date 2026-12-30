---
title: If this, do that
summary: A passenger entered with ₦300. The fare is ₦500. The conductor let him in, and Segun was ashamed.
order: 6
level: 2
minutes: 7
hook: But what if he has no money and he's a policeman? One question isn't always enough.
challenge:
  task: 'Write grade(score) for this scale: 70 and above A, 60 B, 50 C, 45 D, below that F. Anything outside 0 to 100 gives "Check the score".'
  start: |
    function grade(score) {

    }

    console.log(grade(72));
  checks:
    - say: 70 is an A
      run: grade(70) === "A" && grade(100) === "A"
    - say: 69 is a B
      run: grade(69) === "B" && grade(60) === "B"
    - say: 50 is a C and 45 is a D
      run: grade(50) === "C" && grade(45) === "D"
    - say: 44 and 0 are F
      run: grade(44) === "F" && grade(0) === "F"
    - say: 101 is refused
      run: grade(101) === "Check the score"
    - say: So is -3
      run: grade(-3) === "Check the score"
quiz:
  - q: What is the difference between = and ===?
    options:
      - None
      - = stores a value, === asks if two are the same
      - === is for text only
    answer: 1
    why: Mixing them up is one of the most common bugs there is.
  - q: In if, else if, else, how many blocks run?
    options:
      - All of them
      - Only the first one that is true
      - The last one
    answer: 1
    why: After one matches, the rest are skipped.
  - q: What does age >= 18 mean?
    options:
      - Over 18 only
      - 18 or more
      - Not 18
    answer: 1
    why: The = includes 18 itself.
  - q: Why check the highest score first when giving grades?
    options:
      - A score of 85 is also above 50, so the first match would be wrong
      - It is faster to type
      - It isn't needed
    answer: 0
    why: Order matters. Go from the hardest condition to the easiest.
---
Bola tested the game. He entered the danfo with ₦300.

*"Welcome! Enter!"* said the conductor.

"What kind of conductor is this?" said Bola.

Segun was ashamed. His conductor was too nice. He had no brain. He said the same thing to everybody.

## Teaching him to think

```live
const money = 300;
const fare = 500;

if (money >= fare) {
  console.log("Enter, enter! Move inside!");
} else {
  console.log(`Come down! You need ₦${fare - money} more.`);
}
```

Read it aloud. It's nearly English. ***If** the money is enough, do this. Or **else**, do that.*

Change `money` to `500`. Then to `499`. Watch the exact point where he changes his mind.

<figure><img src="../img/lessons/if-else.svg" alt="A road that splits in two at a question: is the money enough? Yes goes into the bus, no goes back to the bus stop" width="720" height="380"></figure>

You make decisions like that all day. *If it's raining, I'll carry an umbrella. Else, I'll leave it.* You've been programming in your head since you were small.

## How to ask a question

| You write | You're asking |
|---|---|
| `a === b` | Are they exactly the same? |
| `a !== b` | Are they different? |
| `a > b` and `a < b` | Is it bigger? Is it smaller? |
| `a >= b` | Is it bigger, **or the same**? |
| `a <= b` | Is it smaller, **or the same**? |

The answer is always one of two words: **`true`** or **`false`**. Yes or no. There's no "maybe".

**Why three equals signs?** Because one was already taken! `=` means *becomes*. So when you want to *ask*, you use `===`.

There's also `==`, with two. It tries to be helpful, and it says that the card `"5"` and the coin `5` are the same. That kind of help causes trouble. Always use three.

## More than two roads

```live
const hour = 14;

if (hour < 12) {
  console.log("Good morning, my customer!");
} else if (hour < 17) {
  console.log("Good afternoon. Sun is hot o.");
} else {
  console.log("Last bus! Last bus!");
}
```

He goes down the questions from the top. **The first one that's true, he does it, and he stops.** He doesn't even look at the rest.

So the order matters a lot. Imagine that you're giving grades, and you ask first, *"Is it above 50?"* A person who scored 85 will hear *yes*, collect a C, and go home crying. Ask about the **highest one first**.

## Deal with trouble at the door

A good conductor doesn't let you sit down first and *then* ask if you've got money. He stops you at the door:

```js
function pay(money, fare) {
  if (money < fare) return "Come down!";
  return money - fare;
}
```

If there's a problem, say so and leave. After that line, everybody who's still here has enough money. You don't need an `else`, and the rest of your function is calm.

<details class="think"><summary>Segun wrote <code>if (money = fare)</code>. Everybody is entering, even people with nothing. Can you see why?</summary><p>There's only one <code>=</code>. He didn't <i>ask</i> if the money is the same as the fare. He <b>made</b> it the same! He put ₦500 in every poor person's pocket. Very kind, but the owner of the bus won't like it.</p></details>

<p class="keep"><b>Keep this one</b> One = means becomes, three === asks. The first true answer wins. And deal with trouble at the door.</p>
