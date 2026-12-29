---
title: 'Final project: style a real business'
summary: One page, from plain HTML to something you can charge for.
order: 20
level: 5
minutes: 60
challenge:
  task: Style the whole page for this mechanic, or change the words to a real business you know.
  start: |
    <style>
      /* Your best work goes here */
    </style>
    <header class="top">
      <b class="logo">Sure Gear Autos</b>
      <a class="btn" href="https://wa.me/2348030000000">WhatsApp us</a>
    </header>
    <main class="page">
      <section class="hero">
        <h1>Your car, fixed today</h1>
        <p>Brakes, engine and AC repairs in Ojota. You see the price before we start.</p>
        <a class="btn" href="tel:+2348030000000">Call the workshop</a>
      </section>
      <section>
        <h2>What we fix</h2>
        <div class="services">
          <article class="card"><h3>Brakes</h3><p>From ₦15,000</p></article>
          <article class="card"><h3>Oil and filter</h3><p>From ₦28,000</p></article>
          <article class="card"><h3>Air conditioning</h3><p>From ₦20,000</p></article>
        </div>
      </section>
    </main>
    <footer class="foot">Open Monday to Saturday, 8am to 6pm</footer>
  checks:
  - say: Colours and sizes come from variables, three or more
    source: :root\s*\{(?:[^}]*--[\w-]+\s*:){3}
  - say: Your font has a fallback
    find: body
    prop: font-family
    is: ',\s*(sans-serif|serif|system-ui)'
  - say: The header is one row, lined up through the middle
    find: .top > *
    row: 2
    width: 1000
  - say: The content is centred, with a limit
    find: .page
    centred: true
    width: 1500
  - say: The limit is 1200px or less
    find: .page
    box: width
    max: 1200
    width: 1500
  - say: The main heading is large on a laptop
    find: h1
    prop: font-size
    min: 36
    width: 1000
  - say: And smaller on a phone
    find: h1
    prop: font-size
    max: 36
    width: 360
  - say: Buttons are 44px or taller
    find: .btn
    box: height
    min: 44
    count: 2
  - say: Button text can be read
    find: .btn
    contrast: 4.5
    count: 2
  - say: Three services side by side on a laptop
    find: .card
    row: 3
    width: 1000
  - say: Not on a phone
    find: .card
    notRow: 3
    width: 360
  - say: Cards have space inside and round corners
    find: .card
    prop: border-top-left-radius
    min: 4
    count: 3
  - say: Buttons respond to a mouse and a keyboard
    source: :hover[\s\S]*:focus|:focus[\s\S]*:hover
  - say: The footer can be read
    find: .foot
    contrast: 4.5
  - say: Nothing slides sideways on a phone
    find: body
    fits: true
    width: 340
quiz:
- q: A client says "make it pop". What do you ask?
  options:
  - Nothing, add animation
  - Which one thing should people notice first?
  - For a bigger logo
  answer: 1
  why: '"Pop" usually means nothing stands out. Find the one thing, and quieten the rest.'
- q: The page looks fine but feels messy. What do you check first?
  options:
  - Whether spacing and sizes repeat
  - The number of colours in the logo
  - The file size
  answer: 0
  why: Uneven spacing is the most common reason a page feels unprofessional.
- q: Which one is the best test of your page?
  options:
  - Your friend with a small Android phone in the sun
  - Your own laptop at night
  - The code editor
  answer: 0
  why: That is where your client's customers are.
- q: What should you do before sending it to the client?
  options:
  - Check every link, the phone view and the contrast
  - Add more shadows
  - Remove the prices
  answer: 0
  why: Broken links and unreadable text cost more trust than a plain design.
---
This is the page you'll show people. Take your time.

## Decide before you type

Answer these three on paper:

1. **What should a visitor do?** For a mechanic, call or message.
2. **What should they notice first?** That gets your strongest colour, and nothing else does.
3. **How should it feel?** Pick two words, such as "clean and strong". Every choice must agree with them.

## A plan that works

| Step | What you do |
|---|---|
| 1 | Variables: brand, ink, paper, space, radius |
| 2 | `body`: font, line height, colours |
| 3 | The page wrapper: limit, centre, side padding |
| 4 | The header |
| 5 | The hero: heading, text, button |
| 6 | The cards, with one grid line |
| 7 | The footer |
| 8 | A media query, only if you need it |

## Before you say it's finished

- Open it at 340px wide. Does anything slide?
- Press Tab. Can you see where you are?
- Read it at arm's length. What do you notice first? Was that the plan?
- Remove one thing. Is it better? Often it is.

## Then use it

Put a real business in it: your aunt's shop, your barber, your mechanic. Send them a screenshot and ask, "Can I finish this for you?" That's how many people get their first client.

You came in knowing tags. You're leaving able to design a page that works on every screen. JavaScript is next: it makes the page think.
