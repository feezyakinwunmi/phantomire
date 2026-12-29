---
title: 'Lists: if you can count it, list it'
summary: Iya Bola tells Bola how to cook her jollof. He writes it down wrongly, and it's the numbers' fault.
order: 6
level: 1
minutes: 6
hook: Tomorrow the page will break, and Bola won't know why. That's the lesson every developer remembers.
challenge:
  task: Write a recipe with a shopping list grouped into two parts, then the steps.
  start: |
    <h1>Indomie and egg</h1>
  checks:
    - say: An unordered list with two groups
      find: body > ul > li > ul
      count: 2
    - say: At least two things in each group
      find: ul ul > li:nth-child(2)
      text: \S+
      count: 2
    - say: Four or more steps in order
      find: ol > li
      text: \S+
      count: 4
    - say: Only li sits directly inside a list
      find: ul > :not(li), ol > :not(li)
      absent: true
    - say: No typed numbers in the steps
      find: ol > li
      text: ^\s*\d+[.)]
      absent: true
quiz:
  - q: You are writing the steps to cook indomie. Which list?
    options:
      - <ul>
      - <ol>
    answer: 1
    why: The order matters, so use an ordered list.
  - q: What goes directly inside a ul?
    options:
      - <li> items
      - <p> paragraphs
      - Plain text
    answer: 0
    why: Only li elements go directly inside. Put your text, links or pictures inside each li.
  - q: Where does a list inside a list go?
    options:
      - Inside the li it belongs to
      - Between two li items
      - After the closing ul
    answer: 0
    why: The smaller list is part of that item, so it lives inside it.
  - q: You add a step in the middle of an ol. What must you renumber?
    options:
      - Every step after it
      - Nothing
      - The first step
    answer: 1
    why: The browser counts for you. That is why you never type the numbers.
---
"Write down what we need from the market," said Iya Bola. So Bola wrote:

*Rice, tomatoes, pepper, onions, oil, salt, chicken.*

"I can't see it well," she said. "Write it *down*. One, one, one."

She meant a list. You've been making them all your life. HTML has two kinds.

## When the order doesn't matter

```live
<h2>From the market</h2>
<ul>
  <li>Rice</li>
  <li>Tomatoes</li>
  <li>Pepper</li>
</ul>
```

You can buy the pepper before the rice. It's still the same shopping. So you use `<ul>`, an **unordered list**, and it gives you dots.

## When the order matters

```live
<h2>How we cook it</h2>
<ol>
  <li>Fry the tomatoes and pepper</li>
  <li>Add water and seasoning</li>
  <li>Add the rice</li>
  <li>Cover it, and turn down the fire</li>
</ol>
```

If you add the rice before the water, you'll be eating something else. So this is an `<ol>`, an **ordered list**, and it gives you numbers.

In both of them, each thing goes inside its own **`<li>`**, which means *list item*.

<figure><img src="../img/lessons/lists.svg" alt="On the left, a shopping bag with dots beside each item, labelled ul. On the right, a pot with steps numbered 1 to 3, labelled ol" width="720" height="350"></figure>

So the only question is: **if I mix them up, does it spoil?** If yes, `<ol>`. If no, `<ul>`.

## Don't type the numbers

The first time, Bola typed the numbers by himself: *1. Fry. 2. Add water.* Then his mother said, "You forgot the onions! They go first."

He had to change every number after it.

When you use `<ol>`, the browser does the counting. Go up to the box, cut one of the steps and paste it somewhere else. Look at the numbers. They fixed themselves.

## A list inside a list

"What kind of rice do we sell?" Two kinds. "And swallow?" Two kinds.

So each thing on the list has its own small list. You put the small one **inside the `<li>` it belongs to**:

```live
<ul>
  <li>Rice
    <ul>
      <li>Jollof</li>
      <li>Ofada</li>
    </ul>
  </li>
  <li>Swallow
    <ul>
      <li>Amala</li>
      <li>Eba</li>
    </ul>
  </li>
</ul>
```

Look carefully at where the first `</li>` is. It isn't after the word *Rice*. It comes after the small list has finished. The small list lives *inside* Rice. It's like putting a nylon inside another nylon, before you tie the outside one.

And do you see how the lines step inwards? That's called **indenting**. The browser doesn't care about it. But *you* will care, on the day something breaks and you're looking for where it went wrong.

## The list you've been using without knowing

The menu at the top of nearly every website is really a list of links:

```live
<ul>
  <li><a href="#">Home</a></li>
  <li><a href="#">Menu</a></li>
  <li><a href="#">Contact</a></li>
</ul>
```

"It doesn't look like that on real websites," said Bola.

"That's the painter," said Amaka. "She removes the dots and puts them side by side. Underneath, it's still this."

<details class="think"><summary>Think about it: "Three things to bring to the exam" and "How to register for the exam". Which list is each one?</summary><p>What to bring is a ul: your pen, your ID and your slip, in any order. How to register is an ol, because step two won't work before step one.</p></details>

<p class="keep"><b>Keep this one</b> Dots when the order doesn't matter, numbers when it does. Every item goes in an li, and small lists live inside the item they belong to.</p>
