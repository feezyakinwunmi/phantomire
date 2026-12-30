---
title: Don't let them get down
summary: Uncle greeted everybody. Then he greeted their families. By then, thirty-one people had left.
order: 6
level: 2
minutes: 7
hook: It's time to plan ten of them. "Ten?!" says Uncle.
challenge:
  task: Plan the shape of an 8-minute video.
  fields:
    - label: 'First 20 seconds: what will you say and show?'
      rows: 3
    - label: The parts of the video, one on each line, with the minute
      rows: 6
      hint: 1:00 what you need
    - label: Something that will make people stay for the last part
      rows: 2
    - label: Your last sentence, leading to another video
      rows: 2
  checks:
    - say: The start is planned, in 15 words or more
      field:
        - 1
      minWords: 15
    - say: It doesn't open with a long welcome
      field:
        - 1
      absent: ^\s*(hi|hey|hello|welcome|good (morning|evening|afternoon))\b
    - say: Four parts or more
      field:
        - 2
      minLines: 4
    - say: Each has a minute
      field:
        - 2
      linesWith: \d+[:.]\d\d|\bminutes?\b|\bmin\b
      min: 4
    - say: There is a reason to stay, in 6 words or more
      field:
        - 3
      minWords: 6
    - say: The ending names the next video, in 6 words or more
      field:
        - 4
      minWords: 6
quiz:
  - q: What is audience retention?
    options:
      - How many people subscribe
      - How much of the video people watch
      - How many comments you get
    answer: 1
    why: The graph in YouTube Studio shows where they leave.
  - q: The graph falls steeply in the first 30 seconds. What is likely wrong?
    options:
      - The start is slow, or isn't what the title promised
      - The ending
      - The music
    answer: 0
    why: Get to the point, and show that they're in the right place.
  - q: Should you make videos longer to get more hours?
    options:
      - Yes, always add more talking
      - Only if the extra part is worth watching
    answer: 1
    why: Ten minutes that people finish beat twenty that they leave.
  - q: What is a good last sentence?
    options:
      - '"So that''s it, bye"'
      - One that leads to the next video
      - A list of thanks
    answer: 1
    why: People leave the moment they feel it's over.
---
Forty people had clicked on Uncle's second video. Ikenna opened the graph.

It started at the top. Then it fell off a cliff.

"What's this?"

"Those are people getting down from your bus, sir."

"*Where?* We haven't even left the park!"

They watched it together. *"Good morning, good afternoon, and good evening, depending on when you're watching. I greet you all. I greet your families. I greet those in the diaspora..."*

By the time he said the word *brake*, thirty-one of the forty had gone.

## The graph never lies

It's called **audience retention**. It's a big name for a small question: ***how much of it did they watch?***

And it matters more than nearly anything else. Those hours you need for the gate? They come from here. And if people stay with you, YouTube says, *"Ah, people like it inside there,"* and it brings more.

<figure><img src="../img/lessons/retention.svg" alt="A line that starts high. One line falls steeply in the first 30 seconds. Another stays up nearly to the end" width="720" height="360"></figure>

## The first thirty seconds

A passenger's just entered. He's still holding the door. What does he need to hear?

1. **"You're in the right bus."** Show the problem, or the result. *Now.*
2. **"This is where we're going."** One sentence.
3. **Move.** Don't say, *"Before we begin, please subscribe."* He hasn't even sat down.

Listen to this one:

> *"This is the certificate. It took me nine days, and I didn't pay any agent. I'll show you every page. And I'll show you the one mistake that made them refuse me the first time."*

It's fifteen seconds long. Did you see what she did at the end? *What mistake?* Now you can't get down.

## On the road

- **Change what they're seeing.** Come closer. Show the hands. Go outside. Put words on the screen. If the window shows the same wall for four minutes, people will sleep.
- **Tell them what's coming.** *"There are two more steps, and the last one is where people lose their money."* It's what your grandmother did when she was telling a story. She always stopped just before the lion.
- **And cut.** If you yourself are bored when you're editing it, *they* left a minute ago.

## Should I make it longer, for the hours?

"If I talk for forty minutes," said Uncle, "I'll get more hours!"

If you add water to soup, you have more soup. But will they finish the plate?

A video that's ten minutes long, and people watch seven, gives you **seven**. A video that's forty minutes long, and people run away after two, gives you *two*. Make it as long as it's **interesting**, and not one minute more.

## The last sentence

*"So... yeah. That's all. Thank you for watching. God bless."*

The graph drops like a stone. Everybody heard "that's all", so they stood up.

Don't tell them that it's over. Open another door:

> *"So now you know that the engine's good. But the gearbox can still cheat you. That one's here."*

And they'll follow you into the next one with their shoes still on.

## Go back after a week

Open the graph in YouTube Studio, and read it like a doctor:

- **A cliff at the beginning?** The start was slow, or the title promised something else.
- **A hole in the middle?** You were boring there. Go and watch that minute. You'll know immediately.
- **A small hill?** People went *back* to see something again! They're telling you, *"This part!"* Make a whole video about that part.

<details class="think"><summary>Uncle wants to keep his greeting. It's polite, he says. How can he keep it?</summary><p>He can show the smoke first. "This white smoke means your engine's drinking water. Good morning. My name's Uncle Nnamdi, and I've buried two engines." It's four seconds, it's polite, and it's funny. The greeting wasn't the problem. Making them wait for the bus to move was the problem.</p></details>

His third video began with a loud, terrible noise from an engine. Then Uncle's face came in from the side of the screen.

"Did you hear that?" he said. "That's the sound of ₦400,000 leaving your pocket. Good morning."

Nobody got down.

<p class="keep"><b>Keep this one</b> Right bus, where we're going, move. Don't add water to the soup. And never say "that's all".</p>
