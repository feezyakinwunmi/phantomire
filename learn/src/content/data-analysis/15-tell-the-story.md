---
title: Three minutes
summary: Ngozi has fourteen pages. Sade has a customer on the phone, a baby on her back, and three minutes.
order: 15
level: 4
minutes: 6
hook: It's time for your own exercise book.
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
Ngozi had worked for three days. She had fourteen pages, and she'd printed them, in *colour*.

Sade opened the door. She had a phone between her ear and her shoulder, and her sister's baby was tied on her back.

"Ngozi! Come in, sit down. I have three minutes. What did you find?"

Ngozi looked at page one. ***Methodology.***

"...Um," she said.

## Nobody pays for the cooking

When you buy food, does the woman tell you what time she woke up, and how she cut each onion? She gives you the plate.

You worked hard, and you want them to *see* how hard you worked. That's human. But they didn't come for your work. **They came for the answer.**

So start with it. Don't build up to it like a film. Say it first.

## Three sentences

If you've really understood something, you can say it in three sentences:

<figure><img src="../img/lessons/three-sentences.svg" alt="Three steps: what's happening, why it matters, what to do" width="720" height="320"></figure>

1. **What's happening:** *"On Mondays, one in three of our cakes comes back."*
2. **Why it matters:** *"On other days, it's one in twenty. It's costing us ₦60,000 a month."*
3. **What to do:** *"Let's bake half as many on Mondays for four weeks. Then I'll count again."*

That's thirty seconds. And look, she can *act*. She doesn't need page two.

And if you can't do it in three sentences? Then you haven't finished understanding it yet. Go back. It isn't an insult. It's the best test there is.

## Give numbers a body

Your brain wasn't made for `0.25`. It was made for goats and people and cups of rice.

| Don't say | Say |
|---|---|
| 0.25 | One in every four |
| 14.3% | About one in seven |
| ₦12,775,000 a year | ₦35,000 every single day |
| 480,000 minutes | Eleven months without sleep |

They're the same numbers. But you *felt* the ones on the right.

And use the words that you'd use at home. Nobody has ever said "utilise" to their mother. *Aggregate* is a type of stone. Say **total**.

## Who's listening?

The facts are the same, but the message is different:

- **The owner** wants to know, *"What should I do, and what will it cost me?"*
- **The workers** want to know, *"What changes for me tomorrow morning?"*
- **Another analyst** wants to know, *"How did you count that?"*

If you give the owner the third answer, she'll look at her phone. If you give the analyst the first one, he won't believe you.

## Say the weak part aloud

There's nearly always a hole somewhere. *"This is only one month."* *"I couldn't find the records for week two."*

You'll want to hide it. Don't! Say it in one sentence, and say how much it matters: *"I only have one month, so let's check again in March."*

It's strange, but it works. When you tell people where the ice is thin, they trust you on all the other parts. And if *they* find the hole first, it's finished. They'll wonder what else you've hidden.

## Be wicked with the scissors

Fourteen pages. Which **one** chart proves the point? Show that one. Keep the other thirteen in your bag. If she asks, "But what about Saturdays?", *then* you bring out page nine, like a magician.

<details class="think"><summary>Which title would you put on the slide? "Delivery performance analysis, Q1" or "Half of our deliveries are late on Fridays"?</summary><p>The second! If a person only reads the titles, they should still get the whole story. Try it with your next presentation: read only the titles, aloud, one after another. If it sounds like a story, you're ready. If it sounds like a table of contents, you're not.</p></details>

Ngozi put the fourteen pages on the floor.

"Lekki buys half of your expensive gowns," she said. "You send them by bus, and they wait four days. If you pay a rider for Lekki every Saturday, it'll cost ₦15,000. One gown will cover it."

Sade took the phone away from her ear. "I'll call you back," she told the customer.

She had two minutes left, and she used them to ask for the rider's number.

<p class="keep"><b>Keep this one</b> The answer first. Three sentences. One chart. And say the weak part aloud.</p>
