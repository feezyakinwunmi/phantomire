---
title: 'Final project: a page for a real business'
summary: This is where the story stops being about Bola.
order: 30
level: 5
minutes: 15
hook: ''
challenge:
  task: Build the full page for your real business. This is the final test of the course.
  start: |
    <!-- Your best work goes here -->
  checks:
    - say: A header with the business name in the only h1
      find: header h1
      text: \S+
      count: 1
      exact: true
    - say: One main with at least three sections
      find: main > section > h2
      text: \S+
      count: 3
    - say: A WhatsApp link that opens with a message
      find: a[href^="https://wa.me/234"][href*="?text="]
      text: \S+
    - say: A price table with a caption and headings
      find: main table caption ~ thead th[scope="col"]
      text: \S+
      count: 2
    - say: At least three rows of prices
      find: tbody tr
      text: ₦\s?\d
      count: 3
    - say: A described picture with its size
      find: img[alt][width][height]
      alt: 10
    - say: Opening hours that computers can read too
      find: time[datetime]
      text: \S+
    - say: Two questions people often ask
      find: details > summary
      text: \?\s*$
      count: 2
    - say: An order form that sends privately
      find: form[method="post" i][action]
    - say: Every box in it has a label
      find: form label
      text: \S+
      count: 3
    - say: Phone and quantity are checked
      find: form:has(input[type="tel"][required]):has(input[type="number"][min])
    - say: A footer with the address and phone
      find: footer a[href^="tel:+234"]
      text: \S+
    - say: No skipped headings, no divs used as buttons
      find: h4, h5, div[onclick]
      absent: true
quiz:
  - q: What should you do before putting a real person's business online?
    options:
      - Nothing, it is free publicity
      - Ask for permission and check the details with them
    answer: 1
    why: It is their name, prices and phone number. Asking is right, and it may start a paid job.
  - q: An AI tool wrote your page. What must you still check?
    options:
      - Nothing
      - Prices, phone numbers, links, and how it looks on a phone
    answer: 1
    why: AI can invent details that look real. You are responsible for what you publish.
  - q: The owner says a price is wrong after you publish. What do you do?
    options:
      - Wait for the next update
      - Correct it straight away and check the rest with them
      - Tell them to post about it
    answer: 1
    why: A wrong price costs them money and trust. Fix it first, then find out how it happened.
  - q: What makes this page different from one AI made alone?
    options:
      - It has more colours
      - Every fact is real and someone checked it
      - It is longer
    answer: 1
    why: True, tested and useful is what a client is paying for.
---
Do you remember the first day? One line of code, typed with one finger. *Iya Bola Foods.* He shouted so loudly that his mother dropped a spoon.

You've come exactly as far as he did. You've been in every one of those lessons with him.

So now, it's your turn. Not another example. A **real** business, near you, that should have a page and doesn't.

## 1. Find your Iya Bola

Look around. The woman who sells food. The barber. The tailor. The man who repairs phones. The one whose number you had to ask three people for.

Go and greet them. Tell them that you're learning, and you'd like to make them a small page, free. Then ask:

- What do you sell, and how much is it?
- When are you open?
- How do people find you now?
- **What do customers always ask you?** (This one is gold. Remember Alhaji and the fish.)
- Can I take two photos, and can I use them?

Listen more than you talk.

## 2. Get the pencil

A customer opens the page. What do they ask, in order?

1. *What's this? Is it for me?*
2. *What do they have, and how much is it?*
3. *Where are they, and when are they open?*
4. *Okay, how do I order?*

That's your page, from top to bottom. The customer has designed it for you.

## 3. Build it

Here's Bola's page to start from. Change **every single thing** to your own person's real details.

```live
<header>
  <h1>Iya Bola Foods</h1>
  <p>Hot, fresh food in Epe, every day.</p>
  <p><a href="https://wa.me/2348030000000">Order on WhatsApp</a></p>
</header>

<main>
  <img src="img/plate.svg" alt="Jollof rice with fried plantain and an egg" width="600" height="400">

  <section>
    <h2>Menu</h2>
    <table border="1">
      <tr><th>Food</th><th>Price</th></tr>
      <tr><td>Jollof rice</td><td>₦1,500</td></tr>
      <tr><td>Fried plantain</td><td>₦500</td></tr>
    </table>
  </section>

  <section>
    <h2>Find us</h2>
    <p>Beside the car wash, Ora Estate.<br>
    <strong>Monday to Saturday, 11am to 8pm</strong></p>
  </section>

  <section>
    <h2>How to order</h2>
    <ol>
      <li>Send us a message</li>
      <li>Pay by transfer</li>
      <li>Come and pick it, or we'll bring it</li>
    </ol>
  </section>
</main>

<footer>
  <p>Call <a href="tel:+2348030000000">0803 000 0000</a></p>
</footer>
```

**Please copy your work out of the box before you leave this page.** The box doesn't save it. (We've all learnt from Bola's laptop.)

## 4. Check it like Segun

- One `<h1>`, and the headings go in order.
- The picture says what it is.
- Tap the WhatsApp link. Does the right chat open?
- The prices and the hours: read them aloud **to the owner**.
- Try it with your eyes closed, for Mrs Ade.
- Try it on data, for Alhaji.

Want AI to help you make it better? Go ahead. You know how to talk to it now. And you know what to look for when it answers.

## 5. Put it on the main road

1. Save the page as `index.html`, in a folder with your pictures.
2. Go to **app.netlify.com/drop** and drag the folder in.
3. You'll get a link. Make a free account, so that it stays.

That's it. It's on the internet. Somebody in Canada can open it.

## 6. Show them

Don't send it. **Go there.** Put your phone in their hand and say nothing. Watch their face when they see their own name.

I can't describe that face to you. You'll have to go and see it yourself.

Then post it, and tag **@phantomire01**, because we'd truly love to see it.

<details class="think"><summary>What if they don't like it, or they say no?</summary><p>Then you've lost one afternoon, and you've built one real page. Ask what they'd change, and thank them. Then go to the next shop. Bola's first idea was a form with fourteen boxes, and he still turned out all right.</p></details>

## What comes next?

Your page works now. It has walls, doors and windows. But let's be honest, it's plain. It needs paint.

Bimpe, from the salon next door, has been watching all this time. She's the one who kept saying the button was in the wrong place. In our **CSS** course, it's her turn.

And in case nobody has said it to you today: you started this course not knowing what a tag was. You can now build something real for somebody who needs it. That's not small. Well done.

<p class="keep"><b>Keep this one</b> Find one person. Listen. Build it. Put it in their hand. That's the whole job, and you can do it now.</p>
