---
title: Checking AI's HTML
summary: AI writes the first draft. You decide whether it is right. This is the skill people pay for.
order: 29
level: 5
minutes: 14
challenge:
  task: AI wrote this for Tolu's Tailoring. The client's facts are in the comment. Correct everything.
  start: |
    <!-- FACTS: Tolu's Tailoring, Ikeja. Opens 9am to 6pm. Phone 0803 000 0000.
         No reviews yet. Senator wear from 25,000 naira. -->
    <div class="header"><div class="h1">Tolu's Tailoring</div></div>
    <div class="content">
      <h3>Senator wear from ₦15,000</h3>
      <p>Open 24 hours in Victoria Island.</p>
      <p>"Best tailor in Nigeria!" - Sarah J.</p>
      <img src="img/plate.svg" alt="image">
      <a href="tel:+15550100">Call now</a>
    </div>
  checks:
  - say: A real header and h1
    find: header h1
    text: Tolu's Tailoring
  - say: The content is in main
    find: main
    count: 1
    exact: true
  - say: The right price
    find: main h2
    text: ₦25,000
  - say: The right place and hours
    find: main p
    text: Ikeja
  - say: Hours are 9am to 6pm
    find: main p
    text: 9am to 6pm
  - say: The invented review is gone
    find: body
    text: Sarah J
    absent: true
  - say: No false opening hours or area
    find: body
    text: 24 hours
    absent: true
  - say: The phone link is the client's
    find: a[href="tel:+2348030000000"]
    text: \S+
  - say: The picture has a useful description
    find: main img[alt]:not([alt="image"])
    alt: 8
quiz:
- q: AI added five customer reviews to a client's page. What do you do?
  options:
  - Keep them, they look good
  - Remove them unless they are real
  - Change the names
  answer: 1
  why: Invented reviews are lies told in your client's name, and can get them in trouble.
- q: Which prompt will give the better page?
  options:
  - Make me a nice website
  - Make a one-page site for a tailor in Ikeja with these prices, this number, semantic HTML and labels on the form
  answer: 1
  why: The more real facts you give, the less it has to invent.
- q: AI gives you code you do not understand. What next?
  options:
  - Publish it
  - Ask it to explain, test it, and check anything that handles data or money
  - Delete everything
  answer: 1
  why: You are responsible for what you publish, so understand what it does.
- q: What should you never paste into a public AI tool?
  options:
  - A heading
  - A client's passwords or customers' details
  - Your HTML
  answer: 1
  why: You may lose control of where it goes. Replace real details with examples.
---
AI can produce a whole page in ten seconds. That page will look finished, which is exactly what makes its mistakes dangerous.

## What AI gets wrong

**It invents facts.** Prices, addresses, awards, reviews, "10,000 happy customers". If you didn't supply it, assume it's made up.

**It overuses `<div>`.** Boxes inside boxes, with no headings or landmarks.

**It forgets people.** Missing labels, `alt="image"`, fake buttons.

**It uses old habits.** It learned from millions of pages, including bad ones.

**It changes things quietly.** You ask for a new footer, and the phone number is different too.

## Give it real facts

```text
Write a one-page site in HTML only.

Business: Tolu's Tailoring, Ikeja
Hours: Monday to Saturday, 9am to 6pm
Prices: Senator wear from ₦25,000. Kaftan from ₦18,000
Contact: WhatsApp 2348030000000

Rules:
- Use header, main, section and footer
- Do not invent reviews, awards or numbers
- If something is missing, write [ASK CLIENT]
```

The last rule is powerful. It gives the AI something honest to do when it doesn't know.

## The five-minute review

1. **Facts.** Compare every name, price, number and address with what the client sent.
2. **Claims.** Is it true? Can the client prove it?
3. **Links.** Tap every one.
4. **Structure.** One `<h1>`, headings in order, real landmarks.
5. **People.** Labels, alt text, Tab key.
6. **Phone.** Open it on yours.

## Keep secrets out

Don't paste passwords, keys, or lists of customers into an AI tool. Use made-up examples while you work, then put the real details in yourself.

## Why this is worth money

A client can open ChatGPT without you. What they can't do is tell a good page from a page that only looks good. You can now.
