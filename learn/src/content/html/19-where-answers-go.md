---
title: Where answers go
summary: What really happens when someone presses Send, and how to keep their details safe.
order: 19
level: 3
minutes: 10
challenge:
  task: Fix this form so it sends everything, privately, to the right place.
  start: |
    <!-- Send to https://example.com/join. The course is always "html". -->
    <form>
      <label for="mail">Email</label>
      <input id="mail" type="email">

      <label for="pass">Choose a password</label>
      <input id="pass">

      <button>Show password</button>
      <button>Join</button>
    </form>
  checks:
  - say: Sent to the right address
    find: form[action="https://example.com/join"]
  - say: Sent privately
    find: form[method="post" i]
  - say: The email box has a name
    find: '#mail[name]'
  - say: The password box has a name and hides the typing
    find: '#pass[name][type="password"]'
  - say: The browser knows it is a new password
    find: '#pass[autocomplete="new-password"]'
  - say: A hidden box carries the course
    find: input[type="hidden"][name="course"][value="html"]
  - say: Show password does not send the form
    find: button[type="button"]
    text: Show password
  - say: Join still sends it
    find: button:not([type]), button[type="submit"]
    text: ^\s*Join\s*$
quiz:
- q: A login form uses method="get". What goes wrong?
  options:
  - Nothing
  - The password appears in the address bar and history
  - The form is slower
  answer: 1
  why: GET puts the answers in the address. Use POST for anything private.
- q: An input has no name attribute. What is sent?
  options:
  - Its id
  - Its label
  - Nothing
  answer: 2
  why: Only boxes with a name are sent. This is a very common reason for missing data.
- q: Which form should use GET?
  options:
  - A search box
  - A payment
  - A sign-up
  answer: 0
  why: A search changes nothing, and having the words in the address lets people share the results.
- q: A plain <button> inside a form does what?
  options:
  - Nothing
  - Sends the form
  - Clears the form
  answer: 1
  why: Submit is the default. Write type="button" when it should not send.
---
## Two questions

Every form answers two questions:

```html
<form action="https://example.com/orders" method="post">
```

- `action`: **where** do the answers go?
- `method`: **how** do they travel?

Leave out `action` and the form sends to the page it's on.

## GET and POST

**GET** puts the answers in the address:

```text
https://example.com/search?food=jollof&area=yaba
```

People can bookmark it, share it and see it. That's perfect for searching.

**POST** carries them inside the request, out of the address bar. Use it whenever you create, change, pay or log in.

POST alone doesn't hide the data from someone watching the network. The address must also start with `https://`.

## The name is the key

Each answer travels as `name=value`. **No name, no answer.** If a business says "customers fill my form but the phone number never arrives", check this first.

```html
<!-- This is never sent -->
<input id="phone" type="tel">

<!-- This is -->
<input id="phone" name="phone" type="tel">
```

## Boxes people don't see

```html
<input type="hidden" name="campaign" value="january-flyer">
```

Useful for tracking where an order came from. It's hidden from the page, not secret. Anyone can read or change it, so never put a price there and trust it.

## Three kinds of button

| Button | What it does |
|---|---|
| `type="submit"` | Sends the form. This is the default |
| `type="button"` | Nothing, until JavaScript gives it a job |
| `type="reset"` | Clears everything. Avoid it, because people press it by mistake |

## Look after people's details

1. Collect only what you'll use.
2. Say why you need it and who will see it.
3. Never ask for a BVN, card PIN or one-time code.
4. Nigeria has a data protection law. If you collect people's details for a business, learn what it asks of you.
