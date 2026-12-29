---
title: Tell the story
summary: The best analysis in the world is useless if nobody understands it.
order: 15
level: 4
minutes: 13
challenge:
  task: 'The facts: 200 deliveries. 50 were late. 30 of the late ones were on Friday. There were 60 deliveries on Fridays. Two riders share one bike on Fridays.'
  fields:
  - label: What share of all deliveries was late, in %?
    rows: 1
  - label: What share of Friday deliveries was late, in %?
    rows: 1
  - label: What share was late on the other days? Round to a whole number
    rows: 1
  - label: Your message to the owner. The answer first, then the proof, then what to do
    rows: 6
  checks:
  - say: Overall is right
    field:
    - 1
    equals: 25
  - say: Friday is right
    field:
    - 2
    equals: 50
  - say: The other days are right
    field:
    - 3
    equals: 14
    near: 1
  - say: The message has 30 to 90 words
    field:
    - 4
    minWords: 30
    maxWords: 90
  - say: The first sentence mentions Friday or being late
    field:
    - 4
    text: ^[^.!?]*\b(friday|late)
  - say: It tells the owner what to do
    field:
    - 4
    text: \b(rent|hire|second|another|extra|move|start|try|should|could|add|buy)
  - say: No stiff words such as "aggregate" or "utilise"
    field:
    - 4
    absent: \b(aggregate|utili[sz]e|leverage|analysis reveals|dataset|metrics)\b
quiz:
- q: Where does the main answer go?
  options:
  - At the end, as a surprise
  - At the beginning
  - In a footnote
  answer: 1
  why: Busy people may read only the first line.
- q: Which slide title is best?
  options:
  - '"Data"'
  - '"Half of our deliveries are late on Fridays"'
  - '"Delivery analysis Q1"'
  answer: 1
  why: It gives the finding, not the subject.
- q: Your result has a weakness. What do you do?
  options:
  - Hide it
  - Say it plainly, and say how much it matters
  answer: 1
  why: If they find it by themselves, they'll doubt everything else.
- q: How do you explain 0.25 to a market trader?
  options:
  - A quarter, or one in every four
  - Zero point two five
  - 25 basis points
  answer: 0
  why: Use pictures people already have in their heads.
---
You found the answer. Now somebody has to **believe** it and **do** something.

## Three sentences

1. **What is happening:** "One in three of our cakes comes back on Mondays."
2. **Why it matters:** "On other days it's one in twenty. It costs us ₦60,000 a month."
3. **What to do:** "Bake half as many on Mondays for four weeks, and we'll count again."

If you can say it in three sentences, you understand it. If you can't, go back.

## Make numbers human

| Instead of | Say |
|---|---|
| 0.25 | one in every four |
| 14.3% | about one in seven |
| ₦12,775,000 a year | ₦35,000 every day |
| 480,000 minutes | eleven months without sleep |

## Know who's listening

- **The owner:** what should I do, and what will it cost?
- **The staff:** what changes for me tomorrow?
- **Another analyst:** how did you count?

Same facts, three different messages.

## Say what you don't know

"This is only one month. We should check again in March." It doesn't make you look weak. It makes people trust the parts you're sure of.

## Cut

You worked for three days. Nobody wants to see all of it. Show the one chart that proves the point. Keep the rest ready for questions.
