---
title: Forms that catch mistakes
summary: Stop wrong phone numbers and impossible dates before they are sent, with no JavaScript.
order: 18
level: 3
minutes: 12
challenge:
  task: Make this booking form refuse bad answers.
  start: |
    <form>
      <label for="name">Full name</label>
      <input id="name" name="name">

      <label for="phone">Phone (11 digits)</label>
      <input id="phone" name="phone">

      <label for="seats">Seats (1 to 5)</label>
      <input id="seats" name="seats">

      <label for="day">Day (January 2027 only)</label>
      <input id="day" name="day">

      <button>Book</button>
    </form>
  checks:
  - say: Name is required, with 2 to 60 letters
    find: '#name[required][minlength="2"][maxlength="60"]'
  - say: Phone opens the number pad and is required
    find: '#phone[type="tel"][required]'
  - say: Phone accepts exactly 11 digits
    find: '#phone[pattern="[0-9]{11}"], #phone[pattern="\\d{11}"], #phone[pattern="0[0-9]{10}"]'
  - say: Phone explains itself with a title
    find: '#phone[title]'
    title: 8
  - say: Seats is a number from 1 to 5
    find: '#seats[type="number"][min="1"][max="5"]'
  - say: Day is a date within January 2027
    find: '#day[type="date"][min="2027-01-01"][max="2027-01-31"]'
  - say: The browser can fill in the name and phone
    find: '#name[autocomplete="name"] ~ #phone[autocomplete="tel"]'
quiz:
- q: Which pattern accepts exactly 11 digits?
  options:
  - '[0-9]{11}'
  - '[0-9]'
  - '11'
  answer: 0
  why: '[0-9] is any digit and {11} means exactly eleven of them.'
- q: Does a check in the browser make your data safe?
  options:
  - Yes, completely
  - No, the server must check again
  answer: 1
  why: Anyone can switch browser checks off. They help honest people. The server protects you.
- q: Which input allows 1 to 10 tickets?
  options:
  - <input type="number" min="1" max="10">
  - <input type="text" size="10">
  - <input maxlength="10">
  answer: 0
  why: Min and max set the lowest and highest numbers allowed.
- q: What does autocomplete="tel" do?
  options:
  - Checks the number is real
  - Lets the browser offer the person's saved number
  - Calls the number
  answer: 1
  why: It saves typing, which means more people finish the form.
---
## Rules you can add

| Attribute | Rule |
|---|---|
| `required` | Can't be empty |
| `minlength`, `maxlength` | How many letters |
| `min`, `max` | Lowest and highest number or date |
| `step` | Jumps, such as `step="500"` |
| `pattern` | Must match a shape |

Press the button with the boxes empty, then with bad answers:

```live
<form>
  <p>
    <label for="qty">Cartons (1 to 20)</label><br>
    <input id="qty" name="qty" type="number" min="1" max="20" required>
  </p>
  <p>
    <label for="mail">Email</label><br>
    <input id="mail" name="mail" type="email" required>
  </p>
  <button>Order</button>
</form>
```

## Patterns

A `pattern` describes the shape of an answer:

| Piece | Means |
|---|---|
| `[0-9]` | One digit |
| `[A-Z]` | One capital letter |
| `{4}` | Exactly four of the thing before it |
| `{2,5}` | Between two and five |

So `[A-Z]{3}[0-9]{4}` accepts `ABC1234` and refuses `abc1234`.

```live
<form>
  <label for="code">Ticket code, like ABC1234</label><br>
  <input id="code" name="code" pattern="[A-Z]{3}[0-9]{4}"
         title="Three capital letters, then four numbers" required>
  <button>Check</button>
</form>
```

Always add a `title` with a pattern. Without it, the browser says "match the requested format" and nobody knows what that means.

## Don't be too strict

A name can have one word, a hyphen, an apostrophe or letters like ọ and ṣ. If your pattern refuses someone's real name, your form is wrong, not the person. Check only what you truly need.

## Save people's thumbs

`autocomplete` tells the browser what a box is for, so it can offer saved details: `name`, `tel`, `email`, `street-address`.

> **Remember:** browser checks are a kindness, not a lock. Whoever receives the data must check it again.
