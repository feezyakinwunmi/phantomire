---
title: 'Final project: style a real business'
summary: Kehinde the mechanic doesn't care about websites. Bimpe has one afternoon to change his mind.
order: 20
level: 5
minutes: 15
hook: ''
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
Kehinde fixes cars, two streets away. He's the best on this side of Epe, and nobody outside the area has heard of him.

"I don't need fine things," he said, wiping his hands. "I need *cars*."

"Give me one afternoon," said Bimpe.

And now it's your afternoon too. There's a plain page waiting for you below. It has HTML, and nothing else. You can style it for Kehinde. Or, much better, change the words to somebody **you** know: your barber, your aunty's shop, the woman who sews.

## Before you touch the keyboard

Take the pencil. There are only three questions:

**1. What do I want the visitor to do?** For Kehinde, it's *call*. Not read, not admire. Call.

**2. What should they see first?** That thing gets your strongest colour. **Nothing else does.**

**3. How should it feel?** Choose two words. Bimpe wrote *"strong"* and *"clean"*. Then, every time she had to choose something, she asked: *is this strong? Is it clean?* Pink, curly letters? No. A deep blue, with big plain letters? Yes.

Those two words will save you hours of moving things around.

<figure><img src="../img/lessons/three-questions.svg" alt="A notebook page with three questions: what should they do, what do they see first, how should it feel. The answers are call, the button, strong and clean" width="720" height="360"></figure>

## Then, from big to small

| Step | What you do | Where you learnt it |
|---|---|---|
| 1 | Mix your tins: brand, ink, paper, space, radius | Lesson 18 |
| 2 | The page: letters, line height, colours | 2 and 3 |
| 3 | The wrapper: stop growing, stand in the middle | 7 |
| 4 | The strip at the top | 12 |
| 5 | The big part: heading, words, **the button** | 9 |
| 6 | The services, in a crate | 13 |
| 7 | The bottom | 6 |
| 8 | A media query, but only if you need one | 16 |

Look at the page after every step. You know why by now.

## When they say "make it pop"

You'll hear this from clients for the rest of your life. *"It's fine, but can you make it pop?"*

They don't know what they mean, and that's okay. It isn't their job to know. Ask them this:

> **"Which *one* thing should people notice first?"**

They'll always have an answer. Make that one stronger, and make the others quieter. They'll say, *"YES. That's what I meant."*

## Before you say you've finished

- **Make it very narrow**, about 340. Does anything slide? (Switch on the red light.)
- **Press Tab.** Can you always see where you are? Did you keep the torch?
- **Stretch out your arm, close your eyes, and open them.** What did you see first? Was that the plan?
- If it feels messy and you don't know why, **check your spaces**. They probably don't agree with each other.
- **Take away one thing.** Is it better? It often is.
- And then the final examiner: **a small Android phone, in the sun.** Yes. Go and find your own Alhaji.

## What Kehinde said

Bimpe walked over at 5pm. She put the phone in his hand and stepped back.

It was deep blue, with *Sure Gear Autos* in big plain letters. Three services stood in a row. And there was one orange button that said *Call the workshop*.

He looked at it. He wiped his hand properly this time, and scrolled.

"This is *me*?"

"It's you."

He pressed the button. His own phone rang, in his own pocket, and he jumped.

He was quiet for some time. Then he called to the boy under the car. "*Come and see this!*"

On Thursday, a woman drove in from Ajah. She'd never been to that street before. "I saw you online," she told him. "You looked serious."

## You, now

Look at the first box in lesson one again. One word, purple. That was you, not so long ago.

Now you know why a page slides. You know why text makes people tired. You can hear *"small darker"* without crying. You can look at any website in the world, right-click, and see how it was made.

Put your page online, as Bola did in HTML. Take a screenshot, and send it to the person it's about: *"I made this for you. Can I finish it?"* Many people met their first client in exactly that way.

And tag **@phantomire01**. Bimpe wants to see it. She has opinions.

## What's next?

Your page has walls, and now it's beautiful. But when people press things, it can't *think* yet. It can't add up a bill, or remember a name, or say *"Good morning"* in the morning.

For that, you need the electrician. **JavaScript** is waiting for you.

<details class="think"><summary>One last question. Bimpe used to say, "I'm not a computer person." What do you think she says now?</summary><p>She still braids hair, from Tuesday to Saturday. On Mondays she designs. When customers ask her how she learnt it, she says, "It's the same thing. You part it well, you go from big to small, and you know when to stop."</p></details>

<p class="keep"><b>Keep this one</b> What should they do, what do they see first, how should it feel. Big to small. And know when to stop.</p>
