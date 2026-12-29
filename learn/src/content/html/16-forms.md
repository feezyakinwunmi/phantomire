---
title: 'Forms: the page that listens'
summary: Until now, the page only talked. Today it asks its first question.
order: 16
level: 3
minutes: 8
hook: Some questions have only three answers. Some have thirty-six. How do you ask each one?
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
Every page Bola had built was like a radio. It talked, and people listened.

"But I want to *hear* from them," said Iya Bola. "Who wants food tomorrow? How many plates? What's the phone number?"

That's a **form**. You've filled hundreds: when you joined this site, when you registered for JAMB, every time you log in. Now you're moving to the other side of the table.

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
  <button type="submit">Book my plate</button>
</form>
```

Press the button without typing anything. Did you see that? It refused! You didn't write any clever code for that. One small word, `required`, did it.

## The parts, one by one

<figure><img src="../img/lessons/form-parts.svg" alt="One form box with labels: label is the question, input is the space for the answer, button sends it" width="720" height="340"></figure>

**`<input>`** is the empty space where people type.

**`<label>`** is the question. *Your name.* Look at how it's tied to its box: the label says `for="name"`, and the box says `id="name"`. **They must match.** It's like a luggage tag at the airport. Half is on the bag, and half is with you.

Why tie them? Tap the words "Your name" up there. Not the box, the *words*. The box woke up! On a small phone with big thumbs, that's a blessing. And somebody who can't see hears "Your name" when they reach the box, and not just "blank".

**`name`** is what's written on the envelope when the answer travels. Without it, the answer never leaves. We'll come back to this one, because it causes so much pain.

**`<button>`** sends everything.

## Give people the right keyboard

Did you ever have to type a phone number, and your phone brought out A, B, C, D? Annoying, isn't it?

Somebody forgot this small thing:

| You write | What people get |
|---|---|
| `type="text"` | The normal keyboard |
| `type="tel"` | Big number keys |
| `type="email"` | A keyboard with @ on it. It also checks for the @ |
| `type="number"` | For *how many* |
| `type="date"` | A calendar |
| `type="password"` | Hidden dots |

One word, and your form becomes kind.

## When people need to choose

Sometimes you don't want them to type. You want them to pick:

```live
<form>
  <p>
    <label for="food">Food</label><br>
    <select id="food" name="food">
      <option>Jollof rice</option>
      <option>Ofada</option>
      <option>Amala</option>
    </select>
  </p>

  <fieldset>
    <legend>How will you get it?</legend>
    <label><input type="radio" name="how" value="pickup"> I'll come and pick it</label><br>
    <label><input type="radio" name="how" value="delivery"> Bring it to me</label>
  </fieldset>

  <p><label><input type="checkbox" name="pepper"> Extra pepper</label></p>

  <p>
    <label for="note">Anything else?</label><br>
    <textarea id="note" name="note" rows="3"></textarea>
  </p>
</form>
```

Play with it. The round ones let you pick only **one**. The square ones, as many as you like. `<textarea>` is a bigger space for people who have a lot to say. The next lesson is all about these.

## So where does it go?

Bola pressed the button and waited. "Where did it go?"

Good question. HTML *collects* the answers. It's the waiter with the paper. But it can't keep them, because it has no exercise book. They have to be **sent** to something that can: a form service like Google Forms or Workbase Form, or a backend that you'll build one day.

## Forms people actually finish

Bola's first form had fourteen boxes. It asked for date of birth and state of origin. *To buy rice.*

"Remove everything you won't use tomorrow," said Amaka. He was left with four.

- **Ask for less.** Every extra box, somebody gives up.
- **Always use a label.** Those grey words inside the box, the `placeholder`, disappear when you start typing. Then you forget what the question was.
- **Say what the button does.** *Book my plate*, not *Submit*.
- **Never ask for a BVN, a card PIN or somebody's password.** If you've done Cybersecurity, you know exactly what kind of person asks for that.

<details class="think"><summary>Think about it: what's a form you once abandoned halfway? Why did you leave?</summary><p>Too long? It asked for something private? You made one mistake and it cleared everything? Remember that feeling. Your visitors have it too, and they won't call to tell you. They'll just leave.</p></details>

<p class="keep"><b>Keep this one</b> The label's <code>for</code> matches the box's <code>id</code>. The <code>name</code> is what travels. Ask for less, and give them the right keyboard.</p>
