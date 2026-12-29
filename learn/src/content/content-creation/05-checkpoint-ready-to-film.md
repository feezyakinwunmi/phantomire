---
title: 'Checkpoint: ready to film'
summary: Turn an idea into a plan you can finish in one hour.
order: 5
level: 1
minutes: 20
challenge:
  task: Plan one real video that you'll film this week.
  fields:
  - label: The hook
    rows: 2
  - label: 'Shot list: at least six shots, one on each line'
    rows: 7
    hint: 'Close up: hands opening the foil'
  - label: Where and when will you film? Name the place and the time
    rows: 1
    hint: Behind the hostel kitchen, Saturday, 8am
  - label: What do you need with you?
    rows: 2
    hint: Phone, charged. Cloth. Rice.
  - label: What could go wrong, and what will you do then?
    rows: 2
    hint: Rain. I'll film by the window.
  checks:
  - say: The hook has 4 to 16 words
    field:
    - 1
    minWords: 4
    maxWords: 16
  - say: Six shots or more
    field:
    - 2
    minLines: 6
  - say: At least two are close-ups
    field:
    - 2
    linesWith: \b(close|closeup|close-up|zoom|detail)
    min: 2
  - say: You named a time or a day
    field:
    - 3
    text: (\b\d{1,2}\s*(:\d\d)?\s*(am|pm)\b|monday|tuesday|wednesday|thursday|friday|saturday|sunday|morning|afternoon|evening|tomorrow|today)
  - say: Your things are listed, 3 words or more
    field:
    - 4
    minWords: 3
  - say: You have a backup plan, in 6 words or more
    field:
    - 5
    minWords: 6
quiz:
- q: What is a shot list?
  options:
  - The pictures you need, written down
  - A list of apps
  - A list of followers
  answer: 0
  why: You film faster and don't get home to find something missing.
- q: Why film the same step from two angles?
  options:
  - So you can cut between them and hide mistakes
  - To use more storage
  - It is a rule
  answer: 0
  why: Changing the picture also keeps people watching.
- q: What is "B-roll"?
  options:
  - Bad video
  - Extra pictures that show what you're talking about
  - The second video
  answer: 1
  why: If you say "wash the rice", show hands washing rice.
- q: You planned eight shots and the light is going. What do you film first?
  options:
  - The ones the video can't work without
  - The easiest ones
  - Yourself saying hello
  answer: 0
  why: Get the must-have shots first. The rest is a bonus.
---
Most videos that never get posted died here: no plan, dead battery, and no idea what to film next.

## The shot list

Write what the camera sees, not what you'll say.

| Shot | How close | For which line |
|---|---|---|
| Burnt rice in a pot | Close | "Your rice burns because..." |
| Me, holding the lid | Middle | "...you keep opening it" |
| Steam leaving | Close | "Every time you do..." |
| Foil going over the pot | Close | "Cover it with foil" |
| Turning the fire down | Close | "Low" |
| Plate, perfect rice | Close | The ending |

**Wide** shows where you are. **Middle** shows you from the waist up. **Close** shows the thing itself. Beginners film everything from the middle, and it gets boring.

## Before you leave the house

- Battery full, power bank packed
- Enough storage: delete or move old videos
- Lens wiped. Your pocket makes it foggy, and this fixes half of all "bad cameras"
- Aeroplane mode on, so a call doesn't end your best take

## Ask first

Filming in a shop, a church, a school or an office? Ask the person in charge. Filming near people? Tell them, and let them move out of the picture.
