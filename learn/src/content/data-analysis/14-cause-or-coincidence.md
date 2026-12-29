---
title: Cause, or coincidence?
summary: Two things that move together may have nothing to do with each other.
order: 14
level: 4
minutes: 13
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
This is one of the most expensive mistakes in analysis, and clever people make it every day.

## Together isn't because

When two numbers move together, there are four possibilities:

1. **A causes B.**
2. **B causes A.** Successful shops advertise more. Did adverts make them successful, or did success pay for the adverts?
3. **Something else causes both.** Serious students buy more books *and* study harder.
4. **Chance.** Compare enough things and some will match by accident.

## How to get closer to the truth

**Change one thing, and compare.** Send the new message to 100 customers chosen at random and the old one to another 100, in the same week. If the new one does clearly better, you have real evidence. This is called an **A/B test**.

If you can't test, at least:

- look at what else changed at the same time
- compare with a similar group that didn't change
- check whether the cause came *before* the effect

## How many is enough?

Toss a coin 4 times and you might get 3 heads. That isn't a special coin. Small numbers jump around. There's no magic size, but be very careful under 30, and prefer hundreds when you're comparing two groups.

## Words that keep you honest

- Say: "Customers who saw the advert **also** bought more."
- Don't say: "The advert **made** them buy more", unless you tested it.

Your reader will jump to "because" by themselves. It's your job to slow them down.
