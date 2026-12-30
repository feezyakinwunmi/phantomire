---
title: Ask another computer
summary: '"Let the game use the real bus times," said Bola. But they''re not in the phone. They''re far away.'
order: 19
level: 5
minutes: 7
hook: One more. Not a game this time. Something that somebody can use on Monday.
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
"What if the danfos in the game came at the *real* times?" said Bola.

Segun's eyes became very big.

But the bus times aren't in his code. They're on some other computer, in some other building. Somebody has to go and **ask**.

## Send somebody, and wait

You send your small brother to the junction to ask when the next bus is coming. What do you do while he's gone? You wait. You don't know the answer *yet*.

```live
async function show() {
  const answer = await fetch("https://practice.example/buses");
  const buses = await answer.json();

  console.log(buses);
}

show();
```

- **`fetch`** is *"go and ask at this address"*.
- **`await`** is *"wait here until he comes back"*.
- **`answer.json()`** opens what he brought. It's JSON, the folded clothes from the last lesson.
- **`async`** goes in front of any function that has waiting inside it. It's like a sign on the door: *this one may take some time.*

And look at what came back. **A list of objects!** You know exactly what to do with that. You've been getting ready for this since lesson ten.

(`practice.example` is a pretend address that only works in our lessons, so that we don't chop your data.)

<figure><img src="../img/lessons/fetch.svg" alt="Your page sends a question to a server far away, waits with a clock, and a list comes back" width="720" height="340"></figure>

This is the **window** that Amaka talked about in Software development, the *API*. Weather, football scores, exchange rates, maps. Somebody has a kitchen with a window, and you `fetch` from it.

## Sometimes he doesn't come back

Now let's be serious. You're in Nigeria. You're on a bus, in a tunnel, or your data has just finished. What does your page do?

If you haven't thought about it, it does nothing. It just stands there. The person presses again, and again.

```live
async function show(address) {
  try {
    const answer = await fetch(address);
    if (!answer.ok) throw new Error("Bad answer");

    const buses = await answer.json();
    console.log(`${buses.length} buses are coming`);
  } catch {
    console.log("I couldn't reach them. Check your network and try again.");
  }
}

show("https://practice.example/buses");
show("https://practice.example/nothing");
```

- **`try`** is *"attempt this"*.
- **`catch`** is *"if **anything** in there goes wrong, do this instead"*. It's the net under somebody who's climbing.

And **`answer.ok`**? This one surprises people. If your brother goes to the junction, and there's *nobody there*, he still comes back. He says, "I went. There was nobody." From `fetch`'s side, that's a successful trip!

So a **404**, which means *"there's nothing at this address"*, isn't an error to `fetch`. **You have to ask.** `if (!answer.ok)` is *"did you actually get something, or did you just go for a walk?"*

## Three faces, always

> **Loading. It worked. It failed.**

Beginners only build the one in the middle, because on their Wi-Fi, that's all they ever see. But think about Alhaji, with his small phone and one bar of network. He **lives** in the other two.

- *"Loading the buses..."*
- *The buses.*
- *"I couldn't reach them. Try again."*, with a button.

Build all three, every time. This is one of the clearest differences between a beginner's work and a professional's.

## About secret keys

Some windows will ask you for a **key** before they serve you. If you write that key in your page, then it's no longer a secret, because anybody can open your code and read it. Secret keys belong in the kitchen, on a server.

(Some keys are *made* to be public, and the service's guide will tell you so. If it doesn't say, treat it as a secret.)

<details class="think"><summary>Your friend's app shows a white screen when there's no network. What would you tell him?</summary><p>"You built only one face." Ask him to switch on airplane mode and open his own app. He'll see it immediately. It's the cheapest test in the world, and nearly nobody does it.</p></details>

<p class="keep"><b>Keep this one</b> fetch asks, await waits, and answer.ok checks that he really brought something. And always build three faces.</p>
