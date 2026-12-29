---
title: Forms
summary: Collect a name, an order or a booking. Small choices here decide whether people finish or give up.
order: 16
level: 3
minutes: 16
challenge:
  task: Repair this form. The labels, types and button are all wrong.
  start: |
    <form>
      Name <input>
      Phone <input type="text">
      Email <input type="text">
      Message <input type="text">
      <button>Submit</button>
    </form>
  checks:
  - say: Four labels tied to their boxes
    find: label[for]
    text: \S+
    count: 4
  - say: Every box has an id and a name
    find: input[id][name], textarea[id][name]
    count: 4
  - say: The right keyboard for phone
    find: input[type="tel"]
  - say: The right keyboard for email
    find: input[type="email"]
  - say: A bigger box for the message
    find: textarea[rows]
  - say: Name cannot be left empty
    find: input[required]
  - say: The button says what happens
    find: button
    text: ^(?!\s*submit\s*$)[\s\S]*\w+\s+\w+
quiz:
- q: Why use type="tel" for a phone number?
  options:
  - It checks that the number is real
  - It opens the number keyboard on a phone
  - It hides the number
  answer: 1
  why: The right type brings up the right keyboard, which makes typing faster. It does not check that the number exists.
- q: What connects a label to its input?
  options:
  - They are near each other
  - for on the label matches id on the input
  - They have the same colour
  answer: 1
  why: Once connected, tapping the label selects the box, and screen readers announce it.
- q: Can HTML alone save form answers in a database?
  options:
  - 'Yes'
  - No, the form must send them to something that can save them
  answer: 1
  why: HTML collects the answers. A server or a form service receives and stores them.
- q: Someone taps the label and nothing happens. Why?
  options:
  - The label's for does not match the input's id
  - The input is required
  - Labels cannot be tapped
  answer: 0
  why: Once they match, tapping the words selects the box.
---
Everything you've ever typed into a website went through a form.

```live
<form>
  <p>
    <label for="name">Your name</label><br>
    <input id="name" name="name" type="text" required>
  </p>
  <p>
    <label for="phone">Phone number</label><br>
    <input id="phone" name="phone" type="tel" placeholder="0803 000 0000">
  </p>
  <button type="submit">Book a seat</button>
</form>
```

- `<label>` says what the box is for. Its `for` must match the input's `id`.
- `<input>` is the box.
- `name` is the label the answer travels with when it's sent.
- `required` stops the form from being sent while the box is empty.

## Choose the right type

The `type` changes the keyboard on a phone and checks simple mistakes.

| Type | Use it for |
|---|---|
| `text` | Names, addresses |
| `tel` | Phone numbers |
| `email` | Email addresses |
| `number` | How many |
| `date` | A day |
| `password` | Hidden typing |

## Letting people choose

```live
<form>
  <p>
    <label for="food">Food</label><br>
    <select id="food" name="food">
      <option>Jollof rice</option>
      <option>Fried rice</option>
      <option>Amala</option>
    </select>
  </p>

  <fieldset>
    <legend>How will you get it?</legend>
    <label><input type="radio" name="how" value="pickup"> I will pick it up</label><br>
    <label><input type="radio" name="how" value="delivery"> Deliver it to me</label>
  </fieldset>

  <p><label><input type="checkbox" name="pepper"> Extra pepper</label></p>

  <p>
    <label for="note">Anything else?</label><br>
    <textarea id="note" name="note" rows="3"></textarea>
  </p>
</form>
```

- **Radio buttons** allow one choice. They must share the same `name`.
- **Checkboxes** allow as many as people like.
- **`<select>`** is good for a long list.

You can also place the input inside the label, as we did with the radio buttons. Then you don't need `for` and `id`.

## Where do the answers go?

HTML collects the answers, but it can't store them. They must be sent somewhere: a form service such as Workbase Form or Google Forms, or a server you build later with JavaScript and a database.

## Forms people finish

1. **Ask for less.** Every extra box loses someone. Do you truly need a date of birth?
2. **Always use a label.** A placeholder disappears once people start typing.
3. **Say what the button does.** "Book a seat" beats "Submit".
4. **Be careful with private details.** Don't ask for a BVN, card PIN or password. A real business never needs those in a simple form.

## Your turn

Build a form for a birthday cake order: name, phone, date needed, flavour and a message for the cake.

```live
<form>
  <p>
    <label for="name">Your name</label><br>
    <input id="name" name="name">
  </p>

  <button>Order my cake</button>
</form>
```
