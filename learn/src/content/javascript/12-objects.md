---
title: 'Objects: describe one thing'
summary: A student is more than a name.
order: 12
level: 3
minutes: 14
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
```live
const student = {
  name: "Tari",
  level: 200,
  paid: true,
};

console.log(student.name);

student.level = 300;
console.log(student);
```

An object groups details that belong together. Each has a name, called a **property**, and a value.

## Dot or square brackets?

```live
const prices = { small: 1500, large: 4000 };
const chosen = "large";

console.log(prices.small);
console.log(prices[chosen]);
```

Use the dot when you know the name. Use brackets when the name is held in a variable. Try `prices.chosen` and see what you get.

## Objects inside objects

```live
const order = {
  customer: { name: "Ireti", area: "Yaba" },
  items: ["rice", "beans"],
};

console.log(order.customer.area);
console.log(order.items[0]);
console.log(order.rider?.name);
```

There's no rider yet. `?.` says "if there is one". Without it, the page would crash, and *"Cannot read properties of undefined"* is the error you'll meet most in your life.

## A list of objects

```live
const students = [
  { name: "Tari", paid: true },
  { name: "Femi", paid: false },
];

const owing = students.filter((student) => !student.paid);
console.log(owing.map((student) => student.name));
```

This is the shape of nearly everything: products, messages, posts, bookings.
