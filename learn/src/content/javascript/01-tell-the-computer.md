---
title: Say something to the computer
summary: Segun wants to build the whole danfo game today. Amaka gives him one line.
order: 1
level: 1
minutes: 6
hook: The fare in Segun's game changes every time. He needs somewhere to keep it.
challenge:
  task: 'Make the computer answer three things: your name as text, the cost of 3 loaves at 1200 each, and how many minutes are in a day. Let the computer do the maths.'
  start: |+
    // Write three console.log lines here

  checks:
    - say: Three lines or more are shown
      run: logs.length >= 3
    - say: Your first line is text, not a number
      run: logs[0].trim().length > 1 && isNaN(logs[0])
    - say: The bread costs 3600
      run: logs.some((line) => /\b3600\b/.test(line))
    - say: A day has 1440 minutes
      run: logs.some((line) => /\b1440\b/.test(line))
    - say: The computer did the maths, not you
      source: ^(?![\s\S]*(3600|1440))[\s\S]*\*[\s\S]*\*
quiz:
  - q: What does console.log() do?
    options:
      - Saves a file
      - Shows a value so you can see it
      - Prints on paper
    answer: 1
    why: It writes to the console, a screen for developers. In these lessons it shows in the result box.
  - q: Why does "5" + "5" give "55"?
    options:
      - It is a bug
      - Quotes make them text, so they are joined
      - 5 + 5 is 55
    answer: 1
    why: Without quotes they are numbers, and you get 10.
  - q: What does // do?
    options:
      - Divides twice
      - Starts a note the computer ignores
      - Ends the program
    answer: 1
    why: Everything after // on that line is a comment for people.
  - q: In which order does JavaScript run your lines?
    options:
      - Top to bottom
      - Shortest first
      - All at once
    answer: 0
    why: One line after another, unless you tell it otherwise.
---
Segun sat down in front of the laptop and cracked his fingers. He'd drawn the danfo. He'd written the conductor's insults. He was ready.

"So," he said, "where do I put the danfo?"

"Today," said Amaka, "we're going to make the computer say *good morning*."

He looked at her as if she'd given him one grain of rice.

"Trust me," she said.

```live
console.log("Enter with your change o!");
```

Change the words between the quotes. Put your own conductor's words there. Did it say them back to you?

He did it. Then he did it nine more times. You could hear him laughing from the road.

## What's that long thing?

`console.log()` just means **"show me this"**. Whatever you put between the brackets, it shows. In the next few weeks you'll use it more than any other thing, because it's how you ask your code, *"What are you thinking right now?"*

Do you remember the cousin who cooks noodles with the wrapper still on? This is how you check on him in the kitchen.

He also works in order. **From top to bottom**, one line at a time. Never sideways, never two at once.

## Words and numbers are different people

```live
console.log(5 + 5);
console.log("5" + "5");
```

Look at the two answers. **10**. And **55**!

<figure><img src="../img/lessons/text-number.svg" alt="On the left, 5 plus 5 makes 10, like coins being added. On the right, two cards that say 5 are placed side by side and read 55" width="720" height="330"></figure>

- With no quotes, `5` is a **number**. It's like money. Put two of them together and you count them.
- With quotes, `"5"` is **text**. It's like a card with *5* written on it. Put two cards side by side, and you read *55*.

The computer can't tell what you *meant*. The quotes tell it. (Developers call text a **string**, like beads on a string.)

And when you write a number, don't put commas inside it. `1200`, not `1,200`.

## It can do your maths

| Sign | It means | Try |
|---|---|---|
| `+` | add | `500 + 250` |
| `-` | take away | `1000 - 350` |
| `*` | times | `3 * 1200` |
| `/` | share | `6000 / 4` |
| `%` | what's **left over** | `17 % 5` |

The last one looks strange. Seventeen passengers, and five can sit on each row. Three rows are full, and how many are left standing? **Two.** So `17 % 5` is `2`. It isn't about percentages at all. Keep it in your pocket. It's surprisingly useful later.

## The red message

Go back to the first box and delete one of the quotes. Just one.

Something red came out. Segun pulled his hand back from the keyboard as if it was hot.

"I've spoilt it."

"No," said Amaka. "It's *talking* to you. In HTML, when you made a mistake, the browser kept quiet and showed you something funny. JavaScript is better. It **tells** you."

Read it slowly. It usually names the problem, and sometimes the line. People who've done this for twenty years see red messages before breakfast. It isn't shouting. It's only pointing.

## Notes to yourself

```js
// The conductor is angry here. Don't change this line.
```

Everything after `//` on that line is for humans. The computer walks past it.

<details class="think"><summary>Don't run this yet: <code>"100" + 50</code>. What do you think will come out?</summary><p>Now go up and try it. It's <b>10050</b>. One of them is a card, so the computer turned the other one into a card too, and put them side by side. This small thing has charged real people the wrong money. We'll fix it in lesson three.</p></details>

<p class="keep"><b>Keep this one</b> console.log means "show me". Quotes make it text. And red isn't angry, it's only pointing.</p>
