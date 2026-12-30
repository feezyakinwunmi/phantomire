---
title: Press post, then stay
summary: '"New video! Like, comment, share, subscribe, follow, turn on notifications." Nobody did any of it.'
order: 13
level: 3
minutes: 6
hook: A song she loves is trending. Can she just use it?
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
Zainab wrote under the video:

*"New video guys! Pls like, comment, share, save and follow for more, link in bio!!!"*

She posted it, put the phone in her pocket, and went to church.

When she came back, eleven people had asked her questions. The last one said, *"Ok. Guess she doesn't reply."*

## When the video is done, you aren't

Imagine that you invite people to your house. You open the door, you push them all inside, and then you climb out through the window. That's what she did.

There are three small things left. They take fifteen minutes.

## 1. The words underneath

It's called the **caption** too. (Yes, it's the same word as the ones on the screen. Nobody asked us.)

- **The first line** is the only one they'll see before they press "more". So it needs a small hook of its own. Not *"New video!"*. We can *see* that it's a new video. Try, *"My mother has never measured anything in her life."*
- **The middle** should give something that **isn't in the video.** The full recipe. The prices. What went wrong on the first try.
- **The end** is one request.

## 2. Ask for *one* thing

*Like, comment, share, save, follow.* That's five jobs. If somebody walks up to you and gives you five jobs, what do you do? You walk away.

> **One post, one request.**

<figure><img src="../img/lessons/one-ask.svg" alt="On the left, a person surrounded by five arrows pointing everywhere, looking confused. On the right, one clear arrow and a happy person" width="720" height="340"></figure>

What do you want most from *this* one?

- **You want them to talk:** *"Which would you eat first, the akara or the moi moi?"*
- **You want them to send it:** *"Send this to the person who always burns the rice."*
- **You want them to keep it:** *"Save it for Saturday morning."*
- **You want them to buy:** *"Send AKARA on WhatsApp, and I'll tell you what's left."*

Look at the first one. It isn't *"What do you think?"* Nobody knows what they think! It's an easy question, with two answers, and everybody has an opinion. They'll start arguing with each other. You just sit there and eat.

**And the hashtags?** They're labels on a shelf. They tell people, and the app, what's inside. Three to five of them, and make them true. `#akara #NigerianFood #hostelcooking`. If you put `#football` on a pot of beans, you're only annoying football people.

## 3. Stay in the house

Stay for the first hour. Reply to people like a *person*.

> *"Thank you for your feedback, valued customer."* ❌
>
> *"Ah, it's the water! Try half a cup and tell me."* ✅

They'll come back. And look closely at the questions. Each one is a video that somebody has *already asked you for*.

## When somebody is rude

It'll come. It comes to everybody.

- **He has a point?** *"You're right, I said it wrong. Thank you."* Then fix it. People will respect you for ever.
- **It's a joke about you, and it's a bit funny?** Laugh. Or leave it.
- **It's just an insult?** Delete it, block him, and drink water. You don't owe a stranger an argument in your own house.
- **It's a threat?** Take a screenshot, report it, and tell somebody you trust. Don't carry that alone.

## Every day?

*"You must post every day!"* says everybody.

Zainab posted every day for two weeks. Then she had exams, and she disappeared for two months.

Choose a speed that you can keep **during exams**. Two good ones a week, for six months, will beat fourteen in two weeks and then silence. It's a long road. Don't run the first hundred metres.

<details class="think"><summary>Write the first line for a video of a man repairing a shoe. What would make you press "more"?</summary><p>How about: "He told me these shoes have already buried two owners." You'd press it, wouldn't you? It's true, it's a bit funny, and the story's underneath. The first line opens the door by a small crack.</p></details>

<p class="keep"><b>Keep this one</b> Open the door a little, ask for one thing, and stay in the house for an hour.</p>

You can now take an idea all the way from your head to somebody else's phone. That's session three. The last one is about doing it for *years*, and getting paid.
