---
title: When AI writes the page
summary: It took ten seconds, and it looked perfect. Mr Tolu read it, and said, "Who is Sandra?"
order: 29
level: 5
minutes: 7
hook: It's time. One real business, one real page, and your name behind it.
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
Bola had a new client. Mr Tolu, the tailor. Mr Tolu was in a hurry.

"Let AI write the first one," said Amaka. "You're ready for it now. You weren't ready before."

He typed one line: *Make a website for a tailor.* Ten seconds later, there it was. It was gorgeous. He sent it straight to Mr Tolu, feeling like a king.

His phone rang.

"Bola. It's very fine. But who's *Sandra*?"

"Sir?"

"It says here: *'Best tailor I've ever used! Sandra K., Victoria Island.'* I don't have any customer called Sandra. And why does it say I'm open on Sunday? I'm a *deacon*."

## It doesn't know. It fills the gap

If you've done Software development, you remember the pizza. It's the same thing. AI has read millions of tailors' pages, and it knows what they *usually* look like. They usually have a happy customer. So it made you one.

Here's what to look out for:

**It invents facts.** Prices, addresses, awards, reviews, *"10,000 happy clients"*. If **you** didn't give it that fact, treat it as made up.

**It loves cartons.** `<div>` inside `<div>` inside `<div>`. No header, no main.

**It forgets Mrs Ade.** Missing labels. `alt="image"`. Painted buttons.

**It changes things quietly.** This is the dangerous one. You ask for a new footer. It gives you a new footer, *and* the phone number is different. It doesn't mention it.

<figure><img src="../img/lessons/ai-check.svg" alt="A page from AI with a checklist beside it: facts, claims, links, structure, people, phone" width="720" height="380"></figure>

## Tell it the truth, and it'll use it

Bola tried again. This time he didn't write one line. He wrote it like you'd brief a new worker who's never met the client:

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

Look at that last rule. It's the cleverest line there. You're giving it permission to say *"I don't know."* Without it, it'll fill the gap with Sandra.

Do you notice something else? He could write *"Use header, main, section and footer"* because **he knows what those are**. That's what these thirty lessons have been giving you. The words to ask with.

## The five-minute check

Never send an AI page before doing this. Put your finger on each one:

1. **Facts.** Every name, price, number and address. Compare them with what the client sent *you*.
2. **Claims.** "The best in Ikeja." Says who?
3. **Links.** Tap every one.
4. **Structure.** One `<h1>`, headings in order, a real header and main.
5. **People.** Labels, alt text, the Tab key.
6. **Phone.** Open it on a real one.

## Don't feed it people's secrets

Don't paste passwords, or a list of a client's customers with their phone numbers. Once you've typed it, you don't know where it goes. Use made-up names while you work, and put the real ones in with your own hands.

## So why would anyone pay you?

Bola asked that. Mr Tolu can open the same AI by himself.

"He can," said Amaka. "And he'll get a page with Sandra on it. The difference is that he won't *know* what else is wrong. He caught Sandra because he knows his customers. Would he have caught the missing labels? The number that changed?"

> **AI can make a page that looks good. You can tell if it *is* good. That's the part people pay for.**

<details class="think"><summary>Try it: ask an AI to make a page for a business you know very well. Then hunt for what it invented.</summary><p>You'll find something. An award, a year, a customer. After you've caught it once with your own eyes, you'll never send one without checking again.</p></details>

(Sandra is still a joke between Bola and Mr Tolu. When a customer complains, he says, "*Sandra* never complained.")

<p class="keep"><b>Keep this one</b> Give it real facts, let it say "I don't know", and check everything with your finger. Beware of Sandra.</p>
