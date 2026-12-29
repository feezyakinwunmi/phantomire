---
title: Forms that answer
summary: Read what people type, check it, and reply kindly.
order: 16
level: 4
minutes: 16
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
```live
<form id="hello">
  <label for="who">Your name</label>
  <input id="who">
  <button>Say hello</button>
</form>
<p id="out"></p>

<script>
  document.querySelector("#hello").addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#who").value.trim();
    document.querySelector("#out").textContent = name ? `Hello, ${name}` : "Who are you?";
  });
</script>
```

- **`event.preventDefault()`** stops the browser from reloading the page.
- **`.value`** is what they typed. It's always text.
- **`condition ? a : b`** is a short if: *if there's a name, this, otherwise that.*

## Clean before you check

People type spaces, dashes and brackets in phone numbers. Don't complain. Remove them:

```live
const typed = "0803 000-0000";

const digits = typed.replace(/[\s-]/g, "");
console.log(digits);
console.log(/^\d{11}$/.test(digits));
```

Those slashes hold a **pattern**. `[\s-]` is a space or a dash. `^\d{11}$` is "11 digits and nothing else". You don't have to memorise patterns. Everyone looks them up.

## Be kind

- Keep what they typed when something's wrong.
- Say how to fix it.
- Show one problem at a time, near the form.

## Not a lock

Your checks run on *their* phone, and anyone can turn them off. They help honest people. When you store things for real, the server must check everything again.
