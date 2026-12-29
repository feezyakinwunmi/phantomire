---
title: Where do the answers go?
summary: For three days, customers' phone numbers were disappearing. It was one missing word.
order: 19
level: 3
minutes: 7
hook: Somebody wants to pay Bola to build a form. His first real job. Can you do it with him?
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
"They're filling the form," said Bola. "I can see names, I can see food. But the *phone number* never comes. It's always empty!"

For three days they thought that customers were refusing to give their numbers. Iya Bola was even annoyed with them.

Amaka looked at the code for about four seconds.

## The envelope with no name on it

```html
<!-- This never arrives -->
<input id="phone" type="tel">

<!-- This does -->
<input id="phone" name="phone" type="tel">
```

Can you see it?

When a form is sent, every answer travels like this: `name=answer`. *food=jollof. how=delivery.* The box with no **`name`** has nothing to write in front of the `=`. So the browser throws it away, quietly, and doesn't tell anybody.

> **No name, no answer.** If someone ever tells you "the form works but one thing isn't coming", look here first.

(`id` is for the *label*. `name` is for the *journey*. They often have the same word, but they do different jobs.)

## Every form answers two questions

```html
<form action="https://example.com/orders" method="post">
```

- **`action`**: *where* should the answers go?
- **`method`**: *how* should they travel?

And there are two ways to travel.

<figure><img src="../img/lessons/get-post.svg" alt="On the left, a postcard that anyone can read, labelled GET. On the right, a sealed envelope, labelled POST" width="720" height="350"></figure>

### GET is a postcard

The answers are written on the outside, right there in the address:

```text
https://example.com/search?food=jollof&area=epe
```

Everybody who handles it can read it. It stays in your history. You can copy it and send it to a friend, and your friend sees the same thing. For a **search**, that's perfect.

### POST is an envelope

The answers go inside. They don't show in the address, and they don't stay in the history. Use it whenever somebody is ordering, paying, joining or logging in.

Now imagine a **login** form that uses GET. Your password would be sitting in the address bar, for the person behind you to read. It has happened to real companies.

One more thing: an envelope can still be opened on the road. What seals it is **`https://`** at the start of the address. So you need both, POST *and* https.

## Boxes nobody sees

Bola shared the form on a flyer and also on WhatsApp. "How will I know which one brought the person?"

```html
<input type="hidden" name="from" value="flyer">
```

A hidden box travels with the others, but it isn't shown. It's useful!

But *hidden* isn't *secret*. Anybody can open the page's code, read it, and even change it. So never put a price there and believe it when it comes back. Somebody will make their rice ₦1.

## Three kinds of button

| You write | What it does |
|---|---|
| `type="submit"` | Sends the form. If you don't say anything, it's this one |
| `type="button"` | Does nothing, until the electrician gives it work |
| `type="reset"` | Clears everything. Please don't. Someone will press it by mistake after filling twelve boxes |

The first one catches people. You put a small *Show password* button in the form, you forget to say `type="button"`, and when they press it, the whole form flies away.

## You're holding people's lives

When people type their number into your page, they're trusting you. So:

1. Take only what you'll use.
2. Tell them why you want it.
3. Never ask for BVN, PIN or a one-time code.
4. Nigeria has a law about people's data. If you collect it for a business, find out what the law expects from you.

<details class="think"><summary>Think about it: a church wants a form for prayer requests. GET or POST?</summary><p>POST, and https. Imagine someone's private pain sitting in the address bar on the family computer. When you're not sure, ask yourself: "Would they be fine if this was written on a postcard?"</p></details>

<p class="keep"><b>Keep this one</b> No name, no answer. GET is a postcard, POST is an envelope, and https is the seal.</p>
