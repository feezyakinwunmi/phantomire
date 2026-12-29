---
title: 'Final project: a page for a real business'
summary: Put it all together. Choose a real business near you and build the page they should already have.
order: 30
level: 5
minutes: 65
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
Reading about swimming doesn't teach you to swim. This is the lesson that counts.

## 1. Choose your business

Pick somebody real: a food seller, a barber, a tailor, a phone repairer. Ask them:

- What do you sell, and how much is it?
- When are you open?
- How do customers find or reach you?
- May I take two photos and use them?

## 2. Plan it on paper

Put the page in the order a customer thinks:

1. What is this, and is it for me?
2. What can I get, and for how much?
3. Where and when?
4. How do I order?

## 3. Build it

Start from this page. Replace **every** detail with real ones.

```live
<header>
  <h1>Iya Bola Foods</h1>
  <p>Hot, fresh food in Yaba, every day.</p>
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
    <p>Beside the main park, Yaba.<br>
    <strong>Monday to Saturday, 11am to 8pm</strong></p>
  </section>

  <section>
    <h2>How to order</h2>
    <ol>
      <li>Send us a message</li>
      <li>Pay by transfer</li>
      <li>Pick up, or we deliver</li>
    </ol>
  </section>
</main>

<footer>
  <p>Call <a href="tel:+2348030000000">0803 000 0000</a></p>
</footer>
```

**Copy your work into a file before you leave this page.** The boxes here don't save what you type.

## 4. Check it like a professional

- One `<h1>`, and headings in order
- Every picture has useful `alt` text
- The WhatsApp and phone links really open
- Prices and opening hours confirmed by the owner
- It reads well on a phone

## 5. Use AI properly

Now ask an AI tool to improve your page. Because you know HTML, you can give clear instructions:

```text
Here is my HTML page for a food seller in Lagos. Keep the prices,
phone number and wording exactly as they are. Add simple CSS so it
looks clean on a phone. Use semantic tags, and explain each change.
```

Then read what it gives you. Did it change a price? Invent a customer review? Remove your `alt` text? Catching those mistakes is what people will pay you for.

## 6. Put it online

1. Save the page as `index.html` in a folder with your pictures.
2. Go to `app.netlify.com/drop` and drag the folder in.
3. You get a link you can share. Create a free account to keep it.

## 7. Show us

Post your page and tag **@phantomire01**. Then show the owner. If they like it, you may have just found your first client.

## What next?

You can now build a page that works. CSS will make it beautiful, and that course opens soon. If you want a teacher beside you, the live class starts from exactly where you are now.
