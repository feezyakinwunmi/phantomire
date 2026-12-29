---
title: Get data from the internet
summary: Ask another computer, wait, and handle a bad network.
order: 19
level: 5
minutes: 17
challenge:
  task: Load the bus times, and survive a bad network.
  start: |
    <button id="load">Show buses</button>
    <p id="status"></p>
    <ul id="buses"></ul>

    <script>
      // Good address:  https://practice.example/buses
      //   It gives a list such as [{ to: "Ikeja", time: "7:30" }, ...]

      async function load(address) {
        // 1. While waiting, #status says  Loading...
        // 2. Draw one <li> for each bus:  7:30 to Ikeja
        //    then empty #status
        // 3. If anything goes wrong, #status says
        //    Could not load the buses. Try again.
      }

      // 4. The button loads the good address

    </script>
  checks:
  - say: It says Loading... while waiting
    run: (click("#load"), text("#status") === "Loading...")
  - say: Then three buses appear
    run: (await wait(150), document.querySelectorAll("#buses li").length === 3)
  - say: The first line is exact
    run: text("#buses li") === "7:30 to Ikeja"
  - say: The status is empty again
    run: text("#status") === ""
  - say: A missing page (404) is handled
    run: (await load("https://practice.example/nothing"), text("#status") === "Could not load the buses. Try again.")
  - say: No network is handled
    run: (await load("https://practice.example/offline"), text("#status") === "Could not load the buses. Try again.")
  - say: Pressing twice doesn't double the list
    run: (await load("https://practice.example/buses"), await load("https://practice.example/buses"), document.querySelectorAll("#buses li").length === 3)
quiz:
- q: What does await do?
  options:
  - Stops the whole page
  - Waits for the answer before the next line of that function
  - Makes the internet faster
  answer: 1
  why: The rest of the page keeps working while your function waits.
- q: A page returns 404. Does fetch throw an error?
  options:
  - Yes, always
  - No, so you check response.ok yourself
  answer: 1
  why: fetch only fails when there's no connection. A 404 is still an answer.
- q: Where should a secret key go?
  options:
  - In your JavaScript file
  - On a server, never in the page
  - In localStorage
  answer: 1
  why: Anyone can open your page's code and copy it.
- q: What should people see while data loads?
  options:
  - Nothing
  - Something that says it is loading
  - The old error
  answer: 1
  why: On a slow network, silence looks like a broken page.
---
Weather, football scores, exchange rates, your own database: they all live on other computers. `fetch` asks for them.

```live
async function show() {
  const response = await fetch("https://practice.example/buses");
  const buses = await response.json();

  console.log(buses);
}

show();
```

`practice.example` works only inside these lessons. It answers with a small list, so you don't use your data.

- **`fetch`** asks.
- **`await`** waits for the answer. It only works inside an `async` function.
- **`response.json()`** turns the text into a list or object.

## The network will fail

On a bus, in a basement, when data finishes. Plan for it:

```live
async function show(address) {
  try {
    const response = await fetch(address);
    if (!response.ok) throw new Error("Bad answer");

    const buses = await response.json();
    console.log(`${buses.length} buses`);
  } catch {
    console.log("Something went wrong. Try again.");
  }
}

show("https://practice.example/buses");
show("https://practice.example/nothing");
```

- **`try`** means *attempt this*.
- **`catch`** means *if any of it fails, do this instead*.
- **`response.ok`** is `false` for a 404 or a server problem. `fetch` won't complain by itself, so you must ask.

## Three states, every time

Loading, worked, failed. Beginners build only the middle one. People on a weak network live in the other two.

## Keys

Some services give you a secret key. If you put it in your page, it isn't secret any more. It belongs on a server. Some keys are made to be public, and the service's guide will say so.
