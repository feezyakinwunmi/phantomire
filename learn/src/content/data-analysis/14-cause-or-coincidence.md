---
title: The red wrapper
summary: Every time she wears it, she sells more. She's thinking of wearing it every day.
order: 14
level: 4
minutes: 6
hook: Ngozi has fourteen pages of findings. Sade has a customer on the phone, and three minutes.
challenge:
  task: 'A lesson centre says: "Students who bought our textbook scored 15 marks higher. The book works!"'
  fields:
    - label: What else could explain the higher scores? Give two, one on each line
      rows: 3
    - label: How would you test the book fairly?
      rows: 4
    - label: How many students would you want at the very least, and why not 5?
      rows: 2
    - label: Rewrite their claim so that it says only what they know
      rows: 2
  checks:
    - say: Two other explanations
      field:
        - 1
      minLines: 2
      minLine: 3
    - say: Your test has two groups to compare
      field:
        - 2
      text: \b(two|half|halves|groups?|others?|without|random|some)
    - say: Explained in 15 words or more
      field:
        - 2
      minWords: 15
    - say: You gave a number of students
      field:
        - 3
      text: \d
    - say: And a reason, in 8 words or more
      field:
        - 3
      minWords: 8
    - say: The new claim doesn't say the book caused it
      field:
        - 4
      absent: \b(works|caused|causes|because of|improves|improved|makes|made)\b
    - say: It is 8 words or more
      field:
        - 4
      minWords: 8
quiz:
  - q: Ice cream sales and drowning both rise in hot months. Why?
    options:
      - Ice cream causes drowning
      - The heat causes both
      - It's magic
    answer: 1
    why: A third thing, the weather, moves them both.
  - q: What is the best way to test whether a new flyer works?
    options:
      - Ask the designer
      - Use the new one in half of the places and the old one in the rest, then compare
      - Print more
    answer: 1
    why: Change one thing and keep the rest the same.
  - q: You asked 6 people and 4 liked it. Can you say 67% of students like it?
    options:
      - 'Yes'
      - No, that's far too few people
    answer: 1
    why: One more person would change the result a lot.
  - q: Sales rose after you changed the logo in December. What else might explain it?
    options:
      - Christmas
      - Nothing
    answer: 0
    why: Always ask what else changed at the same time.
---
"Ngozi, I've discovered something," said Mama Ngozi. She was very serious. "It's my red wrapper."

"What about it?"

"When I wear it, I sell. When I don't wear it, I don't sell. I've checked."

And she *had* checked! She'd been writing it down. (Ngozi was secretly proud.) Eight times out of ten, on the red wrapper days, the shop was full.

"I should wear it every day," said her mother.

Ngozi looked at the dates. Then she began to smile.

"Mummy, when do you wear that wrapper?"

"On Fridays, of course. For—" She stopped.

On **Fridays**. When people have just been paid for the week. When they're buying things for the weekend.

It was never the wrapper. It was *Friday*.

## Walking together isn't holding hands

This is one of the most expensive mistakes in the world. Big companies make it, and so do clever people with PhDs.

When two things happen together, our minds want to say ***"because"***. But there are four possible stories:

<figure><img src="../img/lessons/cause.svg" alt="The red wrapper and the good sales both have an arrow coming from Friday. There is no arrow between the wrapper and the sales" width="720" height="370"></figure>

1. **The first causes the second.** You added salt, and the soup became salty.
2. **It's the other way round!** *"Rich companies advertise a lot. So advertising made them rich!"* Or did they start advertising *after* they got rich?
3. **Something else is causing both.** That's Friday. It's also why people buy more ice cream in the same months that more people drown. Is ice cream dangerous? No. It's *hot*. So they're eating ice cream, and they're swimming.
4. **It's just chance.** If you compare enough things, two of them will match by accident.

The third one is the thief that catches most people. So whenever you see two things moving together, look for the **Friday**.

## So how can you ever know?

**You test it.** Change only one thing, and keep everything else the same.

Sade wrote a new message for her customers, and she thinks it's better than the old one. She could send it to everybody. Then sales go up... but it's also the week of Eid. So what caused it?

Here's the better way. She takes 200 customers, and she shares them into two groups **without choosing**, like shuffling cards. A hundred of them get the old message, and a hundred get the new one, *on the same day*. Eid is there for both groups. The rain is there for both groups. The only difference is the message.

If the second group buys clearly more, *now* she can say "because".

It's called an **A/B test**. Every big app that you use is doing this to you right now.

If you can't test, you can still be careful:

- What **else** changed at that time? December has Christmas in it. *Everything* sells in December.
- Is there a similar place that didn't change? What happened there?
- Did the cause really come **before** the effect?

## How many is enough?

Throw a coin four times. You could easily get three heads. Would you say, "This coin has a spirit"?

Small numbers jump around. *"I asked six people and four of them liked it! 67%!"* No. You asked **six people**. If one of them had woken up angry, it'd be 50%.

There's no magic number. But below about thirty, be very shy. And when you're comparing two groups, try to have hundreds.

## Careful with your mouth

- ✅ *"People who saw the advert **also** bought more."*
- ❌ *"The advert **made** them buy more."*

It's one small word. But the first one is what you **know**, and the second one is what you **hope**. Your listener will jump to "because" without any help. It's your job to hold their hand for a moment.

<details class="think"><summary>"Children who eat breakfast do better at school. So breakfast makes you clever!" Where's the Friday?</summary><p>Maybe it's the home. In a house where there's breakfast every morning, there may also be more money, more quiet, and somebody checking the homework. Breakfast could really be helping too! But this sentence alone can't prove it. You'd have to test it, by giving breakfast to some of the schools and comparing.</p></details>

Mama Ngozi thought about it for a while.

"I'll still wear it," she said. "It suits me."

And *that*, nobody can argue with.

<p class="keep"><b>Keep this one</b> Together isn't because. Look for the Friday. And if you want to be sure, change one thing and compare.</p>
