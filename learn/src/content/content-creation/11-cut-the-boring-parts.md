---
title: Cut the boring parts
summary: Editing is mostly deciding what to remove.
order: 11
level: 3
minutes: 14
challenge:
  task: Edit your video in any free app. Then answer.
  fields:
  - label: Which app did you use?
    rows: 1
  - label: How long was it before, and how long is it now?
    rows: 1
    hint: 6 minutes, now 38 seconds
  - label: Name three things you removed, one on each line
    rows: 3
  - label: At which second would a stranger get bored, and what did you do about it?
    rows: 2
  checks:
  - say: You named the app
    field:
    - 1
    minWords: 1
  - say: You wrote both lengths
    field:
    - 2
    text: \d[\s\S]*\d
  - say: Three things removed
    field:
    - 3
    minLines: 3
  - say: You found the boring moment and named the second
    field:
    - 4
    text: \d
  - say: And said what you did, in 8 words or more
    field:
    - 4
    minWords: 8
quiz:
- q: What is the first job in editing?
  options:
  - Adding effects
  - Removing everything that isn't needed
  - Choosing a font
  answer: 1
  why: Cut first. You may find you don't need any effects.
- q: What is a jump cut?
  options:
  - Cutting out the pause between two sentences
  - A video of jumping
  - A slow fade
  answer: 0
  why: It keeps the energy up. Hide it with a closer shot or another picture.
- q: Which transition do professionals use most?
  options:
  - Spinning stars
  - A simple cut
  - Page turn
  answer: 1
  why: The best edit is the one nobody notices.
- q: Your video has a watermark from another app. Why remove it?
  options:
  - It is illegal everywhere
  - It looks careless and takes attention away from you
  - It makes the file bigger
  answer: 1
  why: Export a clean copy, or crop it out if it's your own footage.
---
You need any free editor that can cut, add words and add sound. CapCut, InShot and VN are common ones, and Instagram, TikTok and YouTube have simple editors inside them. Use the one you already have. Changing apps won't fix a slow video.

## Edit in this order

1. **Put the clips in order.**
2. **Cut the start and end of each one.** Remove breaths, "erm" and walking to the camera.
3. **Watch it once without touching anything.** Where did you get bored? Cut there.
4. **Cover the jumps** with close-ups or B-roll.
5. **Add words on screen.**
6. **Add music last,** quietly.

Most beginners start at number six.

## The three questions

For every clip, ask:

- Does it help the promise?
- Have I already said this?
- Would I notice if it was gone?

If the answer to the last one is no, delete it.

## Speed

Fast isn't the goal. A pause before the answer makes people lean in. Cut the **empty** pauses and keep the ones that mean something.

## Save it properly

Export at 1080p. Keep the original clips until the video has been out for a week, because someone will spot a mistake.
