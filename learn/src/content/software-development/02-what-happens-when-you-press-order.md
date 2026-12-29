---
title: What happens when you press "Order"?
summary: One tap, less than two seconds, and a journey longer than Epe to Ikeja.
order: 2
level: 1
minutes: 6
hook: Who builds all these parts? One tired genius in a dark room? Not at all. Come and meet the team.
quiz:
- q: What is the frontend?
  options:
  - The part people see and touch on the screen
  - The first computer that a company ever bought
  - The person who stands at the entrance of an office
  answer: 0
  why: Buttons, pictures, words, colours. If your thumb can reach it, it's the frontend.
- q: Where are all the orders, names and prices kept so they aren't forgotten?
  options:
  - In the button that the customer presses
  - In the database
  - In the colours of the page
  answer: 1
  why: The database is the big exercise book that never loses a page.
- q: You turn off your phone. Why is your WhatsApp still able to receive messages?
  options:
  - Your battery keeps a small secret power for messages
  - Your friends' phones keep the messages for you forever
  - A server somewhere else is always on, and it holds them for you
  answer: 2
  why: Your phone is only one end. The backend stays awake while you sleep.
---
"Let me show you something," said Amaka. She opened a food app on her phone, pressed **Order**, and put the phone down.

A small tick appeared. *Your order has been received.*

"How long did that take?"

"One second?"

"In that one second," she said, "your order left this table, travelled to another country, woke somebody up, got written in a book, and came back. Do you want to follow it?"

## A place you already know

Look around the shop. There's the counter in front, where customers stand. They see the food, the prices on the wall, and Bola's face.

Then there's the kitchen at the back. No customer enters it. That's where the real work happens.

And on a shelf in the kitchen there's a big exercise book. Who ordered, who paid, who's owing.

**Every app in the world is arranged like this shop.**

<figure><img src="../img/lessons/front-back-book.svg" alt="Three parts in a row. The counter is labelled frontend, the kitchen is labelled backend, and the exercise book is labelled database" width="720" height="350"></figure>

### The counter is the frontend

The **frontend** is everything you can see and touch. The buttons, the pictures of food, the words, the colours. When you say "this app is fine", you're talking about the frontend.

### The kitchen is the backend

The **backend** is the part you never see. It takes the order and *thinks*. Is this food still available? Is the price correct? Has this person paid? Who should deliver it?

It doesn't live inside your phone. It lives on a **server**, which is just a computer in another building that never sleeps. Its whole life is waiting for people like you to ask it something.

### The exercise book is the database

The **database** is where everything is written down so that nobody forgets. Names, orders, prices, passwords, messages.

If the shop closes and opens again tomorrow, the kitchen starts fresh. But the book still remembers.

## Now follow the tap

1. You press **Order**. That's the counter.
2. Your phone sends a small message over the internet: *"Bola wants two plates of jollof."*
3. The kitchen receives it. "Do we have jollof? Yes. How much? ₦3,000."
4. The kitchen writes it in the book.
5. The kitchen sends back an answer: *"Done."*
6. The counter shows you a tick.

All of that, before you've dropped your thumb.

"And if the network is bad?" asked Bola.

"Then the message is stuck on the road. That's when you see that small circle turning and turning."

"Ahhh," said Bola. He'd hated that circle all his life. Now he almost felt sorry for it.

<details class="think"><summary>Think about it: you change your profile picture on your phone. Later you log in on your friend's laptop and the new picture is there. Where was it kept?</summary><p>Not on your phone. It went through the kitchen and into the book. Your friend's laptop asked the same kitchen, and the kitchen looked in the same book.</p></details>

## One more word: API

The kitchen has a small window where the waiter drops the order and picks up the food. There are rules. You drop the paper *here*, you write it like *this*, and you wait *there*. You can't climb through the window to stir the pot yourself.

That window is called an **API**. It's the agreed way for one piece of software to ask another one for something.

You use them without knowing. When a food app shows you a map, it didn't draw the map. It asked Google's kitchen through Google's window. When a shop collects your card payment, it asked a payment company through *their* window.

So when somebody says "we'll use their API", they mean "we'll ask at their window".

## Two words you'll hear every week

- A **frontend developer** builds the counter.
- A **backend developer** builds the kitchen and the book.
- And someone who can do both is called a **full-stack developer**.

"Which one are you?" Bola asked.

"Full-stack," said Amaka. "I cook and I serve."

From the back, Iya Bola shouted, "*Me too!*"

<p class="keep"><b>Keep this one</b> Frontend is the counter. Backend is the kitchen. The database is the book that never forgets.</p>
