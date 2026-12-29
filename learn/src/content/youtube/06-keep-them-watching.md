---
title: Keep them watching
summary: Watch time opens the door, and makes YouTube suggest you.
order: 6
level: 2
minutes: 14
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
YouTube wants people to stay on YouTube. If your videos help with that, it shows them to more people. It's that simple, and that hard.

## The first 30 seconds

Do three things, quickly:

1. **Prove they're in the right place.** Show the result or the problem.
2. **Say what they'll get.**
3. **Start.** No long intro, no "before we begin, subscribe".

> "This is the certificate. It took me nine days and I didn't pay an agent. I'll show you every page, and the one mistake that got my first try refused."

Notice the last part. Now you want to know the mistake.

## The middle

- **Change something often:** the angle, the place, words on screen.
- **Say what's coming:** "Two more steps, and the last one is where people lose money."
- **Cut it.** If you're bored while editing, they left a minute ago.

## The end

Never say "So yeah, that's all". The graph falls off a cliff. Go straight to the next one:

> "Now you have the certificate, but the bank will ask for one more thing. I explain it here."

## Read the graph

After a week, open the retention graph in YouTube Studio:

- **A steep fall at the start:** the opening is slow, or the title promised something else.
- **A dip in the middle:** a boring part. Learn from it.
- **A bump:** people went back to watch again. Make a full video about that part.
