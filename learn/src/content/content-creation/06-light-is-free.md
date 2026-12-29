---
title: Light is free
summary: A cheap phone in good light beats an expensive one in the dark.
order: 6
level: 2
minutes: 11
challenge:
  task: Find the best light where you live. Go and look, then write what you found.
  fields:
  - label: Which spot has the best light, and at what time?
    rows: 2
    hint: The corridor by the stairs, about 9am
  - label: Where is the light coming from when you stand there?
    rows: 1
    hint: From the left, through the big window
  - label: What will you do when there is no power at night?
    rows: 2
  - label: Film the same sentence in two places. What is different?
    rows: 3
  checks:
  - say: You named a spot and a time
    field:
    - 1
    text: (\d|morning|afternoon|evening|noon|sunrise|sunset)
  - say: In 5 words or more
    field:
    - 1
    minWords: 5
  - say: You said the direction of the light
    field:
    - 2
    text: \b(front|left|right|side|above|window|door|behind)\b
  - say: You have a night plan, in 6 words or more
    field:
    - 3
    minWords: 6
  - say: You compared the two, in 12 words or more
    field:
    - 4
    minWords: 12
quiz:
- q: Where should a window be when you film your face?
  options:
  - Behind you
  - In front of you or to the side
  - Above you
  answer: 1
  why: With the light behind you, the phone darkens your face.
- q: Why is noon sun difficult for faces?
  options:
  - It makes hard shadows under the eyes
  - It is too cold
  - Phones stop working
  answer: 0
  why: Move into open shade, such as beside a building.
- q: Your video flickers under a bulb. What do you try?
  options:
  - Another light, or daylight
  - A new account
  - A filter
  answer: 0
  why: Some bulbs flicker faster than you can see, but the camera catches it.
- q: What does pressing and holding on your face on the screen usually do?
  options:
  - Takes a photo
  - Locks the focus and brightness
  - Deletes the video
  answer: 1
  why: The picture stops jumping between bright and dark as you move.
---
Before you save for a new phone, move two steps to the left.

## Face the light

Stand facing a window or an open door. Now turn your back to it. The first one is a creator. The second one is a shadow.

- **Best:** near a window, outside in open shade, early morning, late afternoon.
- **Hard:** noon sun from above, one bulb behind you, coloured party lights.

## When you only have a bulb

Put it in front of you, a little above your eyes. If it's harsh, bounce it: point it at a white wall or a white cloth, and let the soft light come back to you.

**Be careful.** Never put cloth or paper over a bulb. It can catch fire.

## Lock it

On most phones, press and hold on your face until the focus locks. Then slide to make it a bit brighter or darker. The picture will stop changing when you move.

## Backgrounds

Look at what's behind you before you press record:

- Is something growing out of your head, like a pole?
- Can people read something private: an address, a letter, a car number, a school badge?
- Is it so busy that nobody sees you?

A plain wall is good. A tidy corner that says something about you is better.
