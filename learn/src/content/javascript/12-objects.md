---
title: A person is more than a name
summary: The conductor asked Tari for money. She'd already paid. Segun's list didn't know that.
order: 12
level: 3
minutes: 7
hook: Iya Bola has a whole exercise book of orders, and three questions about it.
challenge:
  task: Describe a shop, then answer questions about it.
  start: |+
    const shop = {
      name: "Mallam Sani Provisions",
      open: true,
      hours: { monday: "8am to 9pm", sunday: "2pm to 8pm" },
    };

    // 1. Add a phone property: "08030000000"
    // 2. Close the shop: change open to false

    // 3. hoursOn(day): the hours for that day, or "Closed" if they are not listed

    // 4. summary(place): for ANY shop object, returns
    //    "Mallam Sani Provisions is closed"  or  "... is open"

  checks:
    - say: The phone is added
      run: shop.phone === "08030000000"
    - say: The shop is closed
      run: shop.open === false
    - say: Sunday's hours are found
      run: hoursOn("sunday") === "2pm to 8pm"
    - say: An unlisted day is Closed
      run: hoursOn("friday") === "Closed"
    - say: Capitals don't confuse it
      run: hoursOn("Monday") === "8am to 9pm"
    - say: summary works for this shop
      run: summary(shop) === "Mallam Sani Provisions is closed"
    - say: And for another one
      run: 'summary({ name: "Bola Stores", open: true }) === "Bola Stores is open"'
quiz:
  - q: How do you read the phone of a customer object?
    options:
      - customer.phone
      - phone.customer
      - customer(phone)
    answer: 0
    why: The object first, then a dot, then the property.
  - q: When must you use square brackets, as in shop[day]?
    options:
      - When the property name is inside a variable
      - Always
      - Never
    answer: 0
    why: shop.day looks for a property called "day". shop[day] uses what day holds.
  - q: What does order.address?.city do if there is no address?
    options:
      - Crashes
      - Gives undefined quietly
      - Makes an address
    answer: 1
    why: ?. stops safely when something is missing.
  - q: What is a list of objects good for?
    options:
      - Many things that share the same details
      - One number
      - Styling
    answer: 0
    why: 'Products, students, orders: nearly all real data looks like this.'
---
*"Tari, your money!"* said the conductor.

"But Tari has *paid*," said Bola.

It was true. But where would the game keep that? The list only had names. Segun made a second list for who'd paid, and a third for where they were going. Then somebody came down, and he removed the name but forgot the other two lists. Now Ibrahim was going to Tari's house.

## Put it all on one card

Think of your student ID card. Your name, your level, your department, your photo. **It's all on one card**, because it all belongs to one person.

```live
const passenger = {
  name: "Tari",
  going: "Ojota",
  paid: true,
};

console.log(passenger.name);
console.log(passenger.going);
```

Curly brackets this time. It's called an **object**. Each thing on it has a **label** and a **value**, with a colon between them.

To read something, use a dot. `passenger.going` is *"the passenger's going"*. Think of the dot as **'s**.

<figure><img src="../img/lessons/object-card.svg" alt="An ID card for a passenger with three rows: name is Tari, going is Ojota, paid is true" width="720" height="360"></figure>

You can also change it: `passenger.paid = false;`. And you can add something new that wasn't there before: `passenger.bag = "big";`.

## Dot or square brackets?

There's a second way to read it, and people get confused about it for a long time. You won't.

```live
const prices = { Ojota: 500, Ketu: 700 };
const stop = "Ketu";

console.log(prices.Ojota);
console.log(prices[stop]);
```

- **When you know the label**, use the dot. `prices.Ojota`.
- **When the label is inside a box**, use square brackets. `prices[stop]` first opens the box called `stop`, finds *Ketu* inside, and *then* looks for Ketu.

Try `prices.stop` and see. It'll look for a label that's really called "stop". There isn't one. *Shrug.*

## Cards inside cards

```live
const trip = {
  driver: { name: "Baba Risi", years: 20 },
  passengers: ["Ngozi", "Tari"],
};

console.log(trip.driver.name);
console.log(trip.passengers[0]);
console.log(trip.conductor?.name);
```

*The trip's driver's name.* You just follow the dots.

Now look at the last line. There's no conductor on this trip! If you write `trip.conductor.name`, everything stops, with a red message: *Cannot read properties of undefined.* You'll meet that sentence more than any other in your whole career. All it means is, *"You asked for the name of somebody who isn't here."*

The small **`?.`** means *"if there is one"*. *"The conductor's name, **if there's a conductor**."* No crash.

## The shape of nearly everything

Now put the cards in a bus:

```live
const bus = [
  { name: "Tari", paid: true },
  { name: "Femi", paid: false },
  { name: "Ada", paid: false },
];

const owing = bus.filter((person) => !person.paid);
console.log(owing.map((person) => person.name));
```

*Keep the ones who haven't paid. Give me their names.*

**A list of objects.** Stop here for a moment, because this is a big one. Your WhatsApp chats are a list of objects. So are Instagram posts, bank transactions, the products in Sade's shop, and the football results. Nearly every app you've ever used is this shape underneath.

You can read it now.

<details class="think"><summary>How would you put one WhatsApp message on a card? What would the labels be?</summary><p>Maybe <code>from</code>, <code>text</code>, <code>time</code> and <code>read</code>. And the blue ticks? That's just <code>read: true</code>. When you look at an app and start seeing the cards behind it, you're thinking like a developer.</p></details>

*"Femi! Ada! Your money!"* said the conductor. He left Tari in peace.

<p class="keep"><b>Keep this one</b> One card for one thing. Dot for a label you know, square brackets for a label in a box, and ?. for someone who may not be there.</p>
