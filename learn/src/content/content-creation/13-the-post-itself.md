---
title: The post itself
summary: The caption, one clear request, and the hour after you post.
order: 13
level: 3
minutes: 12
challenge:
  task: Write the post for your video.
  fields:
  - label: First line of the caption
    rows: 1
  - label: The rest of the caption
    rows: 4
  - label: One request at the end
    rows: 1
  - label: Three to five hashtags
    rows: 1
    hint: '#hostelcooking #jollof'
  - label: 'Reply to this comment: "This doesn''t work, I tried it"'
    rows: 2
  checks:
  - say: The first line has 4 to 14 words
    field:
    - 1
    minWords: 4
    maxWords: 14
  - say: The caption adds something, in 15 words or more
    field:
    - 2
    minWords: 15
  - say: 'Your request asks for one thing: not like, share and follow together'
    field:
    - 3
    absent: (like|share|follow|comment|save|subscribe)[\s\S]*(like|share|follow|comment|save|subscribe)
  - say: In 3 words or more
    field:
    - 3
    minWords: 3
  - say: Three to five hashtags
    field:
    - 4
    hashtags: true
    min: 3
    max: 5
  - say: Your reply is kind and useful, in 8 words or more
    field:
    - 5
    minWords: 8
quiz:
- q: How many things should you ask people to do at the end?
  options:
  - One
  - Like, share, save, follow and comment
  - None, ever
  answer: 0
  why: Given five jobs, most people do none.
- q: Which request gets better comments?
  options:
  - Comment below
  - Which one would you eat first, the rice or the plantain?
  - Drop a fire emoji
  answer: 1
  why: An easy, exact question is easy to answer.
- q: What is a good use of the first line of a caption?
  options:
  - Hashtags
  - A reason to read on
  - The date
  answer: 1
  why: Most apps hide the rest until someone taps.
- q: What are hashtags for?
  options:
  - Guaranteed views
  - Telling the app and people what the post is about
  - Decoration
  answer: 1
  why: A few exact ones are enough. Thirty random ones help nobody.
---
You're not finished when the video is finished.

## The caption

1. **First line:** a reason to read on.
2. **Middle:** something that isn't in the video. The recipe, the price list, the mistake you made.
3. **End:** one request.

## Ask for one thing

Choose what you want most from *this* post:

- **Comments:** "What burns in your kitchen most?"
- **Shares:** "Send this to the person who always burns the rice."
- **Saves:** "Save it for Sunday."
- **Orders:** "Send RICE on WhatsApp and I'll tell you what's left."

## The first hour

Stay around. Reply to people like a person, not a company. A real answer brings them back, and their question may be your next video.

## When someone is rude

- **A fair complaint:** thank them, and fix it or explain.
- **A joke at your expense:** laugh, or leave it.
- **Insults and threats:** delete, block, report. You don't owe anyone an argument. If a threat feels real, save a screenshot and tell someone you trust.

## How often?

Choose a pace you can keep during exams. Two good posts a week for six months beats every day for two weeks.
