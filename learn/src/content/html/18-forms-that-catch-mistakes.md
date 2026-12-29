---
title: Forms that catch mistakes
summary: A customer ordered -3 plates of rice. Iya Bola asked if he was bringing them.
order: 18
level: 3
minutes: 6
hook: The form is clean and polite. But when you press Send, where does everything really go?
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
"Bola," said his mother, squinting at the phone. "This man ordered *minus three* plates."

"What?"

"Is he coming to *give* us rice?"

He'd typed `-3`. Maybe his finger slipped. The form didn't mind at all. It accepted it with its full chest.

You can teach the form to say, *"Oga, please check that again."* And you don't need any JavaScript for it.

## The rules you can give a box

| You write | You mean |
|---|---|
| `required` | Don't leave this empty |
| `min="1"` `max="20"` | Not below 1, not above 20 |
| `minlength="2"` `maxlength="60"` | At least 2 letters, at most 60 |
| `step="500"` | Go up in 500s |

Try to break this one. Leave it empty. Order 50. Order minus three. Write your email without the @.

```live
<form>
  <p>
    <label for="qty">Plates (1 to 20)</label><br>
    <input id="qty" name="qty" type="number" min="1" max="20" required>
  </p>
  <p>
    <label for="mail">Email</label><br>
    <input id="mail" name="mail" type="email" required>
  </p>
  <button>Order</button>
</form>
```

It stopped you every time, politely, and it told you what was wrong.

## Patterns: the shape of an answer

Some answers have a *shape*. A Nigerian phone number is eleven digits. A ticket code may be three letters, then four numbers.

You can describe the shape with **`pattern`**. It looks frightening at first, so let's read it slowly, piece by piece:

<figure><img src="../img/lessons/pattern.svg" alt="The pattern [A-Z]{3}[0-9]{4} split in two. The first part means three capital letters. The second part means four numbers" width="720" height="300"></figure>

- `[A-Z]` means *one capital letter*
- `{3}` means *three of them*
- `[0-9]` means *one number*
- `{4}` means *four of them*

So `[A-Z]{3}[0-9]{4}` is: three capital letters, then four numbers. Like `EPE2027`.

```live
<form>
  <label for="code">Ticket code, like EPE2027</label><br>
  <input id="code" name="code" pattern="[A-Z]{3}[0-9]{4}"
         title="Three capital letters, then four numbers" required>
  <button>Check</button>
</form>
```

And a phone number? Eleven digits: `[0-9]{11}`. You just worked that out before you read it, didn't you?

**Always add a `title` with a pattern.** Without it, the browser only says, *"Please match the requested format."* What format? Nobody knows. People shout at their phones over that sentence.

## Don't be a wicked gateman

Bola got excited, and made a pattern for *names*. Only A to Z.

Then a woman called **Ọmọ́táyọ̀** tried to order, and the form told her that her own name was wrong.

> **If your form refuses somebody's real name, the form is wrong, not the person.**

Names can have one word, five words, a hyphen, an apostrophe and marks on the letters. Check only what you truly need to check.

## Save their thumbs

Have you noticed how some forms already know your phone number, and offer it to you? That's `autocomplete`:

```html
<input id="phone" name="phone" type="tel" autocomplete="tel">
```

You can use `name`, `tel`, `email` and `street-address`. The person taps once, and it's filled in.

<details class="think"><summary>Think about it: if the form checks everything, is Bola now safe from bad orders?</summary><p>Not really. These checks happen inside the visitor's browser, and a person who knows how can switch them off. They're like a polite sign at the gate. So whoever receives the answers must check them again. A form's rules are a <i>kindness</i> to honest people. They're not a lock against bad ones.</p></details>

<p class="keep"><b>Keep this one</b> min, max, required and pattern. Explain a pattern with a title. Never refuse a person's real name.</p>
