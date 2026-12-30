---
title: Write it the way you talk
summary: Her video about boiling beans was four minutes long. The beans were ready before she was.
order: 4
level: 1
minutes: 6
hook: Tomorrow is filming day. She has no list, no plan, and eleven percent battery.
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
Mama watched the new video on the small screen. She watched all four minutes of it, because she loves her daughter.

"It's good," she said. "But when are you going to put the beans?"

## Thirty seconds is about 75 words

That's how much a normal person says in half a minute. It isn't a lot! Count it on this page, and you'll see how quickly it finishes.

So you can't say everything. You have to choose. And the way to choose is to **write it down first**. It's called a **script**. It isn't a speech, and it isn't for sounding clever. It's there to stop you from talking for four minutes about something that needs thirty seconds.

## Three parts

<figure><img src="../img/lessons/script-parts.svg" alt="A bar split into three: a short hook, a long middle, and a short ending" width="720" height="300"></figure>

1. **The hook.** Why should I stay?
2. **The middle.** The thing that you promised. *Only* that.
3. **The ending.** One thing to do, or one thing to remember.

Here's one, from beginning to end:

> **Hook:** Your rice burns because of the lid.
>
> **Middle:** You keep opening it. Every time you do, the steam leaves, and the bottom dries out. So wash your rice, add the water, and cover it with foil under the lid. Turn the fire down low. Now leave it for twenty minutes. Don't touch it.
>
> **Ending:** Try it tonight, and tell me if the bottom burned.

Read it aloud, and time yourself. It's about twenty-five seconds. Is there anything missing? You didn't hear where the rice came from, or how long she's been cooking. Did you miss it?

## Read it with your mouth

This is the trick that fixes everything: **say it aloud.**

Zainab had written, *"Subsequently, one must ensure that the oil attains a sufficient temperature."*

She tried to say it. She ran out of air in the middle.

"Who's *that*?" shouted her mother from the kitchen.

If you stumble, or you run out of breath, it isn't your mouth's fault. That sentence was **written**, and not spoken. Cut it into two, or say it the way you'd say it to Tobi. *"Make sure the oil is hot."*

An easier way is to do it backwards. Record yourself explaining it to a friend. Then type what you *said*. There's your script.

And if your person speaks Pidgin, speak Pidgin. If she laughs in Yoruba or Hausa or Igbo, let her laugh. Just put the words on the screen for everybody else.

## Then take out the scissors

Read it again. For each line, ask: *does this help the promise that I made?* If it doesn't, it goes, even if it's your favourite line. *Especially* if it's your favourite line.

When you think it's short enough, take out one more.

## Do I have to memorise it?

No! Nobody does. You learn **one line**. You say it. You stop. You look at the paper, and you learn the next one. Then you cut out the stops when you edit. It's how nearly everybody on your phone is doing it. It looks like one smooth speech because they've hidden all the breathing.

<details class="think"><summary>What would you cut? "Hi guys, so I've always loved cooking since I was small, and today I want to share with you a tip that my aunty taught me, about onions."</summary><p>Everything before "onions"! Try: "Cut your onions like this and you won't cry." The aunty can come back in the middle if she's funny. Your childhood can wait for the documentary.</p></details>

The new beans video was twenty-eight seconds. Mama watched it once. Then she pressed play again, by herself.

<p class="keep"><b>Keep this one</b> Hook, middle, ending. About 75 words for thirty seconds. If your mouth trips on it, cut it.</p>
