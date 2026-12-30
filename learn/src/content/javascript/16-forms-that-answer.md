---
title: Forms that answer back
summary: '"What''s your name?" asked the game. Bola typed a space. The scoreboard said: 1st place, nobody.'
order: 16
level: 4
minutes: 6
hook: Now there are names and scores. Where will Segun put them all? He's not going to type a hundred li tags.
challenge:
  task: Finish this booking form.
  start: |
    <form id="booking">
      <label for="name">Name</label>
      <input id="name">
      <label for="phone">Phone</label>
      <input id="phone">
      <button>Book</button>
    </form>
    <p id="message"></p>

    <script>
      // When the form is sent:
      // - name empty, or only spaces:       Please type your name.
      // - phone is not exactly 11 digits:   That phone number is not complete.
      //   (people may type spaces: 0803 000 0000 is fine)
      // - all good:  Thank you, Zainab. We will call 08030000000.
      //   then empty both boxes

    </script>
  checks:
    - say: The page doesn't reload
      source: preventDefault\(\)
    - say: An empty name is caught
      run: (type("#name", "   "), type("#phone", "08030000000"), send("#booking"), text("#message") === "Please type your name.")
    - say: A short number is caught
      run: (type("#name", "Zainab"), type("#phone", "0803000"), send("#booking"), text("#message") === "That phone number is not complete.")
    - say: Letters are caught too
      run: (type("#name", "Zainab"), type("#phone", "0803abc0000"), send("#booking"), text("#message") === "That phone number is not complete.")
    - say: What they typed is kept after a mistake
      run: $("#name").value === "Zainab"
    - say: A good booking is thanked, spaces and all
      run: (type("#name", " Zainab "), type("#phone", "0803 000 0000"), send("#booking"), text("#message") === "Thank you, Zainab. We will call 08030000000.")
    - say: The boxes are emptied
      run: $("#name").value === "" && $("#phone").value === ""
quiz:
  - q: Why call event.preventDefault() in a submit?
    options:
      - To stop the page from reloading
      - To delete the form
      - To check the email
    answer: 0
    why: Otherwise the browser sends the form and your message disappears.
  - q: Should you listen for click on the button, or submit on the form?
    options:
      - Click
      - Submit, because it also catches the Enter key
      - Both
    answer: 1
    why: Many people press Enter, and on phones "Go".
  - q: Your JavaScript checks everything. Must the server check again?
    options:
      - 'No'
      - Yes, anyone can skip your page's checks
    answer: 1
    why: Checks in the browser are for kindness. Checks on the server are for safety.
  - q: What makes a good error message?
    options:
      - '"Invalid input"'
      - '"That number has 10 digits. It should have 11."'
      - A red box with no words
    answer: 1
    why: Say what is wrong and how to fix it.
---
Segun added a scoreboard. When you finish, the game asks for your name.

Bola won. Then he typed one space and pressed Enter.

**1st place: ______ , 420 points.**

"The winner is a ghost," said Bimpe.

You've built forms in HTML. They collected the answers and posted them away. Now you're going to **read** what people type, before it goes anywhere, and say something back to them.

```live
<form id="hello">
  <label for="who">Your name</label>
  <input id="who">
  <button>Enter the danfo</button>
</form>
<p id="out"></p>

<script>
  document.querySelector("#hello").addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#who").value.trim();
    document.querySelector("#out").textContent = name ? `Welcome, ${name}!` : "Ghosts can't enter. Who are you?";
  });
</script>
```

Try it with your name. Then try it with only spaces.

## Three new things

**`"submit"`, and not `"click"`.** Why listen to the form and not to the button? Because some people don't press the button. They press **Enter**. If you only watch the button, you'll miss them. The form knows about both.

**`event.preventDefault()`**. You know that when a form is sent, the page reloads. It's an old habit from the 1990s. So you'd say "Welcome!", and in the same second the page would refresh and wipe it off. This line says, *"Browser, thank you. Leave this one to me."*

**`.value`** is what they typed. It's always a card. You know what to do.

And this one is just a very short `if`:

`name ? "Welcome" : "Who are you?"`

*"Is there a name? Then this. Otherwise, that."* Read the `?` as *then* and the `:` as *otherwise*.

## Clean it before you complain

People write phone numbers like this: `0803 000-0000`. And many websites reply: ***INVALID PHONE NUMBER.***

Invalid? It's *correct*! A human being can read it. Why should the person do the work, when you have a computer?

```live
const typed = "0803 000-0000";

const digits = typed.replace(/[\s-]/g, "");
console.log(digits);
console.log(/^\d{11}$/.test(digits));
```

The first line removes the spaces and the dashes, quietly. The second one asks, *"Is it eleven digits, and nothing else?"*

Those things between the slashes are **patterns**, like the ticket code in HTML. `\d` is a digit. You don't have to memorise them. Honestly, nobody does. Everybody looks them up, and then forgets them again.

<figure><img src="../img/lessons/kind-form.svg" alt="On the left, a form that says INVALID. On the right, a form that says: that number has 10 digits, it should have 11" width="720" height="360"></figure>

## Say it like a human being

Compare these two:

> ❌ *Error: Invalid input*
>
> ✅ *That number has 10 digits. It should have 11.*

The second one tells you **what's wrong and how to fix it**. It's also not angry with you.

- **Keep what they typed.** If you empty the whole form because of one mistake, you deserve what they'll say about you.
- **One problem at a time**, close to where it happened.
- When it works, **say so**.

## It isn't a lock

You learnt this in HTML, and it's still true. Your checks are running on *their* phone, and a person who knows how can switch them off. So these checks are there to **help honest people**. When something is really being saved, or paid for, the server has to check everything again.

<details class="think"><summary>Think about it: what's the rudest message a website has ever given you? How would you rewrite it?</summary><p>"Password does not meet requirements." WHICH requirements?! Try: "Almost. It needs 2 more letters." It's the same check and the same code. The only difference is that somebody imagined a person on the other side.</p></details>

Bola tried his space again.

*"Ghosts can't enter,"* said the game. *"Who are you?"*

He put down the phone. "Okay, that's actually good."

<p class="keep"><b>Keep this one</b> Listen for submit, stop the reload, trim the value. Clean it before you complain, and speak like a human being.</p>
