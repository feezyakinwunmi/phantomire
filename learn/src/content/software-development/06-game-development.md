---
title: Game development
summary: Segun wants to make a game where you dodge danfos. It's not as impossible as it sounds.
order: 6
level: 2
minutes: 6
hook: There's software in places you'd never look. One of them is probably making noise in your street right now.
quiz:
- q: What is a game engine?
  options:
  - The part of a phone that becomes hot when you play for long
  - A workshop with ready-made tools for building games
  - A person who knows how to win every level of a game
  answer: 1
  why: You don't build gravity from the beginning. The engine has it already, waiting for you.
- q: Which language goes with the Unity engine?
  options:
  - HTML
  - Swift
  - C#
  answer: 2
  why: You say it "C sharp", like the music note. Unreal uses C++, and Godot has its own, called GDScript.
- q: Apart from code, what else does a game need?
  options:
  - Drawings, sound, a story, and rules that make it fun
  - Only a very strong laptop and a very fast internet
  - A famous person's face and a very long name
  answer: 0
  why: Making it fun is the hardest part, and no engine can do that for you.
---
"Aunty Amaka," said Segun. He'd stopped pretending now. "All this website and app is fine. But how do they make **games**?"

Amaka closed her laptop. "What game would you make?"

He didn't even breathe first. "You're crossing the road at Oshodi. Danfos are coming. You have to dodge them. And if you enter one, the conductor will be shouting '*Enter with your change o!*' and you have to find change before your bus stop."

There was silence.

"I'd play that," said Bola.

"I'd *pay* for that," said Iya Bola, from the back.

## What's inside a game?

A game is software like any other. It has instructions. But there's something different about it.

A website waits for you. It sits still until you press something. **A game never waits.** Even when you're doing nothing, the danfos are still moving, the clock is still counting, the music is still playing.

So inside every game, the same small circle goes round and round, very fast:

<figure><img src="../img/lessons/game-loop.svg" alt="A circle with three steps: what did the player press, move everything, draw the picture. It repeats 60 times a second" width="720" height="400"></figure>

1. **What did the player press?** Left. Okay.
2. **Move everything.** The boy goes left. The danfo comes closer. Did they touch?
3. **Draw the picture** on the screen.

Then again. And again. About **sixty times every second**. Your eyes see smooth movement, but really it's sixty still pictures, like when you draw a man on the corners of an exercise book and flip the pages.

It's called the **game loop**, and it's the heart of every game you've ever played.

## You don't start from nothing

Imagine if every bus owner had to first invent the wheel.

Nobody builds games from zero any more. They use a **game engine**. It's a workshop where the common things are already made: things that fall when you drop them, things that bounce, light, sound, a camera that follows the player.

There are three big ones:

| Engine | Language | People use it for |
|---|---|---|
| **Unity** | C# | Phone games, and all kinds of small and big games |
| **Unreal** | C++ | Games that look like films |
| **Godot** | GDScript | Smaller games. It's free, light and kind to beginners |

(You say **C#** as "C sharp", like in music. **C++** is "C plus plus".)

There are also games that run inside a website, made with plain **JavaScript**. If Segun learns the web, he can make a simple version of his danfo game without installing anything.

## Code is only half

"So if I learn C#, I'll make a game?"

"You'll make something that *moves*," said Amaka. "To make a *game*, you need more people, or more caps."

- Somebody **draws**: the boy, the danfo, the road.
- Somebody makes the **sound**. That conductor's voice matters!
- Somebody writes the **story**, if there is one.
- And somebody decides the **rules**. How fast should the bus be? How many lives? If it's too easy, people leave. If it's too hard, they also leave, and they insult you.

That last person is the **game designer**. It's a real job, and it's one of the hardest, because "fun" isn't something you can calculate. You change one small thing, you give it to a friend, and you watch their face.

<details class="think"><summary>Think about it: what's one game you couldn't stop playing? What exactly made you say "just one more"?</summary><p>Maybe you nearly won. Maybe there was something new after each level. Maybe your friend's score was higher. Somebody sat down and planned that feeling. If thinking about it excites you, you may be a game designer.</p></details>

## The honest part

Games are one of the most beautiful things to build, and one of the slowest to earn from. Big games take hundreds of people several years. Many small games never make money at all.

So here's what we'd tell Segun. Start tiny. One road, one bus, one boy. Finish it. A small game that's finished teaches you more than a big one that's only in your head.

He's already drawn the danfo. It has a sticker at the back: *No food for lazy man.*

<p class="keep"><b>Keep this one</b> A game is a loop that never waits for you. Engines like Unity, Unreal and Godot give you the wheel, so you can spend your time on the fun.</p>
