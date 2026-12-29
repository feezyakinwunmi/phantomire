---
title: A script you can say
summary: Write how you talk, then cut a third.
order: 4
level: 1
minutes: 15
challenge:
  task: Write a full 30-second script. Say it aloud before you finish.
  fields:
  - label: Hook
    rows: 2
    hint: The words people hear first
  - label: 'Middle: the steps or the story'
    rows: 6
  - label: 'Ending: what they should do or remember'
    rows: 2
  checks:
  - say: The hook has 4 to 16 words
    field:
    - 1
    minWords: 4
    maxWords: 16
  - say: The hook has no greeting
    field:
    - 1
    absent: ^\s*(hi|hey|hello|welcome|good (morning|evening|afternoon)|so today|in this video|my name)\b
  - say: The middle has 30 to 70 words
    field:
    - 2
    minWords: 30
    maxWords: 70
  - say: No sentence is longer than 18 words
    field:
    - 1
    - 2
    - 3
    maxSentence: 18
  - say: 'You speak to one person: you or your'
    field:
    - 2
    text: \b(you|your|you're|you’re|una|unu)\b
  - say: The ending has 4 to 20 words
    field:
    - 3
    minWords: 4
    maxWords: 20
  - say: No stiff words such as "furthermore" or "utilise"
    field:
    - 1
    - 2
    - 3
    absent: \b(furthermore|moreover|utili[sz]e|therefore|in conclusion|individuals|hence)\b
quiz:
- q: About how many words fit in 30 seconds of normal talking?
  options:
  - '20'
  - '75'
  - '250'
  answer: 1
  why: Most people speak about 150 words a minute, so 75 in half a minute.
- q: How do you know a sentence is written, not spoken?
  options:
  - You run out of breath or stumble when you say it
  - It is short
  - It has a name in it
  answer: 0
  why: Read it aloud. Where you stumble, shorten it.
- q: What belongs in the middle of a short video?
  options:
  - Your life story
  - Only the steps that keep the promise
  - Every fact you know
  answer: 1
  why: One video, one idea. Save the rest for the next one.
- q: Do you have to memorise a script?
  options:
  - Yes, every word
  - No, learn one line at a time and cut between them
  answer: 1
  why: Film a line, breathe, film the next. Editing joins them.
---
A script isn't a speech. It's a way to stop yourself from talking for four minutes about something that needs thirty seconds.

## The simple shape

1. **Hook:** why they should stay.
2. **Middle:** the thing you promised.
3. **Ending:** one thing to do or remember.

## An example

> **Hook:** Your rice burns because of the lid.
>
> **Middle:** You keep opening it. Every time you do, the steam leaves and the bottom dries out. So wash your rice, add the water, and cover it with foil under the lid. Turn the fire down low. Now leave it for twenty minutes. Don't touch it.
>
> **Ending:** Try it tonight, and tell me if the bottom burned.

That's about 65 words, so roughly 25 seconds.

## Write how you talk

- Record yourself explaining it to a friend, then type what you said.
- Use short sentences.
- If you'd never say "furthermore" at the bus stop, don't say it here.
- Pidgin and Yoruba, Hausa or Igbo words are fine if your viewer speaks that way. Add captions for everybody else.

## Then cut

Read it aloud. Remove every line that doesn't help the promise. When you think it's short enough, remove one more.
