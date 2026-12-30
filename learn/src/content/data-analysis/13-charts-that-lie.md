---
title: True numbers, false story
summary: '"9 out of 10 women LOVE this cream!" Mama Ngozi had already brought out her purse.'
order: 13
level: 3
minutes: 6
hook: Mama Ngozi has noticed something. Each time she wears her red wrapper, business is good. Should she wear it every day?
challenge:
  task: 'A post says: "Our school is the best! 98% against 96%." Its bar chart starts at 95.'
  fields:
    - label: With bars starting at 95, how many times taller does 98 look than 96?
      rows: 1
    - label: What is the real difference, in percentage points?
      rows: 1
    - label: Rewrite the claim so that it's honest
      rows: 2
    - label: Three questions you'd ask before believing it, one on each line
      rows: 4
    - label: Where have you seen a misleading number this month?
      rows: 2
  checks:
    - say: How it looks
      field:
        - 1
      equals: 3
    - say: How it is
      field:
        - 2
      equals: 2
    - say: The honest version has both numbers
      field:
        - 3
      text: (98[\s\S]*96|96[\s\S]*98)
    - say: It doesn't say "best"
      field:
        - 3
      absent: \bbest\b
    - say: Three questions
      field:
        - 4
      minLines: 3
      minLine: 3
    - say: You found an example, in 8 words or more
      field:
        - 5
      minWords: 8
quiz:
  - q: A bar chart starts at 95 instead of 0. What does that do?
    options:
      - Makes small differences look huge
      - Saves space
      - Nothing
    answer: 0
    why: A bar's length is its meaning, so bars must start at zero.
  - q: Someone shows only the best three months. What is this called?
    options:
      - Cherry-picking
      - Rounding
      - A trend
    answer: 0
    why: Ask to see the whole year.
  - q: '"9 out of 10 people love our cream." What do you ask?'
    options:
      - How many people, and how were they chosen?
      - Where can I buy it?
    answer: 0
    why: Ten friends of the owner prove nothing.
  - q: Is it wrong for a line chart to start above zero?
    options:
      - Always
      - Not always, if the axis is clearly labelled and the change is real
    answer: 1
    why: Lines show movement, not length. But small wiggles can still be made to look dramatic.
---
The woman in the advert had perfect skin. ***"9 out of 10 women love it!"*** said the voice.

"Ngozi, bring my purse."

"Mummy, wait. Nine out of *which* ten?"

She looked for the small writing at the bottom of the screen. It was there for one second. *Based on a survey of 20 staff members.*

Their own staff. They'd asked the people whose *salary* they were paying.

"Ah," said Mama Ngozi, and she sat down again.

**Was 9 out of 10 a lie?** No. It was true, and that's what makes it dangerous. You can tell a very big lie with only true numbers. Let me show you how they do it, so that nobody can do it to you.

## Trick 1: cut off the legs

Two phone networks. One works 94% of the time, and the other works 92%. They're nearly the same.

But look at the advert:

<figure><img src="../img/lessons/cut-axis.svg" alt="The same two numbers, 94 and 92, drawn twice. On the left the bars start at 90 and one looks double the other. On the right they start at 0 and look nearly equal" width="720" height="380"></figure>

On the left, one of them looks **twice** as good! Why? Because the bars don't start from zero. They start from 90. They cut off the legs of both of them, and only showed you the heads.

> **Bars must start at zero.** Look at the bottom of the chart before you look at the top.

(A *line* chart can start somewhere else, because you're looking at its movement and not at its height. But it should say so clearly.)

## Trick 2: pick only the sweet ones

*"Our sales are rising!"* And there's a chart, going up. For three months.

What about the other nine? It's like somebody picking cherries, and only showing you the ripe ones. So it's called **cherry-picking**. Always ask, *"Can I see the whole year?"*

## Trick 3: "It has doubled!"

You know this one. *From what?* From one customer to two.

## Trick 4: choose who to ask

*"80% of Nigerians want this!"* They asked fifty people. Outside one office. In Lekki. At lunchtime.

If you want to know what's in a pot of soup, one spoon is enough, **but you have to stir it first**. If you only take from the top, you'll think it's all oil. *Who* you ask matters more than *how many*.

## Trick 5: hide the other half

*"We solved 1,200 complaints this month!"* Clap for them. ...Out of how many? If it was 1,250, they're wonderful. If it was 9,000, please run.

## Trick 6: two rulers

They draw two lines on one chart, and each line has its own scale, one on the left and one on the right. By stretching one of them, you can make them cross, or touch, or do whatever you like. If you see two different scales, be careful.

## Four questions for your pocket

When anybody shows you a number, in an advert, at church, in politics or in a meeting, ask:

1. **Compared with what?**
2. **Out of how many?**
3. **Over what time?**
4. **Who counted, and what do they want me to do?**

You don't have to be rude. You can smile while asking.

## And then there's you

One day it'll be *your* chart. Your oga wants good news. The line is flat. And a small voice will say, *"If I start it from 90, it'll look better..."*

Before you do it, ask one question:

> **If they knew everything that I know, would they feel cheated?**

People forgive bad news. They forgive it quite quickly, really. What they never forgive is finding out later. If nobody can trust your numbers, you have nothing left to sell.

<details class="think"><summary>"Students who attend our lesson have a 95% pass rate!" What would you ask?</summary><p>"Pass what?" "How many students?" And the clever one: "Do you accept everybody, or only the bright ones?" If they choose who enters, then maybe the students were already going to pass. That's a very old trick, and many schools are standing on it.</p></details>

Mama Ngozi bought shea butter instead. It was ₦500, and nobody promised her anything.

<p class="keep"><b>Keep this one</b> Look at the bottom of the bars. Ask: compared with what, out of how many, and who counted?</p>

That's session three. You can find it, show it, and catch people who are playing with it. There's one session left, and it's the real work.
