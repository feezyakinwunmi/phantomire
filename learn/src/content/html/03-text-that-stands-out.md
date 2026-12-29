---
title: Make them see it
summary: The price was on the page. Nobody noticed it. Then it rained, and Bola learnt about notes.
order: 3
level: 1
minutes: 6
hook: The page can talk now, but nobody can answer it. It needs a door to WhatsApp.
challenge:
  task: Prepare this notice. Be careful, because one line needs special characters.
  start: |
    <p>Exam starts at 9am. Bring your ID card. Old fee 5,000 New fee 4,000. Hall B, Science Block, Main Campus. Use the <h1> tag once.</p>
  checks:
    - say: 9am is marked important
      find: strong
      text: 9am
    - say: The old fee is crossed out
      find: del, s
      text: 5,000
    - say: The address uses line breaks
      find: p br
      count: 2
    - say: The page shows the text <h1> without making a heading
      find: p
      text: Use the <h1> tag once
    - say: No real h1 was made by accident
      find: h1
      absent: true
    - say: A note to yourself that visitors cannot see
      source: <!--[\s\S]*\w[\s\S]*-->
quiz:
  - q: Which tag marks text as important?
    options:
      - <strong>
      - <big>
      - <br>
    answer: 0
    why: Strong means the words matter. Browsers show it in bold.
  - q: Who can see an HTML comment?
    options:
      - Nobody at all
      - Every visitor on the page
      - Anyone who looks at the page's source code
    answer: 2
    why: Comments are hidden on the page but still sent to the browser. Never put a password in one.
  - q: When is <br> the right choice?
    options:
      - To add space between sections
      - For lines in an address
    answer: 1
    why: Use br when the line break is part of the content. Use CSS for spacing.
  - q: How do you show <p> as text on a page?
    options:
      - '&lt;p&gt;'
      - '"<p>"'
      - <!-- <p> -->
    answer: 0
    why: The codes for less than and greater than stop the browser from reading it as a tag.
---
A customer came and asked, "How much is delivery?"

"It's on the page, sir," said Bola. "It's free."

The man checked again. "Where?"

It was there. It just looked like every other word around it. If you say everything in the same voice, nobody hears the important part.

## Raise your voice a little

```live
<p>Delivery is <strong>free</strong> inside Epe.</p>
<p>Please order <em>before</em> 12 noon.</p>
```

- **`<strong>`** means *this is important*. It comes out **bold**.
- **`<em>`** is short for *emphasis*. It's how you lean on a word when you're talking. It comes out *slanted*.

Read the second line aloud: "Please order *before* 12." You leaned on it, didn't you?

Notice where the tags are. They're **inside** the paragraph, holding only one word. You can put a small pot inside a big pot. Just close the small one first.

And be careful. If every word is bold, nothing is. It's like a person who shouts everything. After some time you stop listening.

## Start a new line

An address looks wrong when it's all on one line. For that, there's `<br>`, which means *break*.

```live
<p>
  Iya Bola Foods<br>
  Beside the car wash, Ora Estate<br>
  Epe, Lagos
</p>
```

Did you notice that it has no closing tag? There's nothing to put inside it. It's not a pot. It's more like pressing Enter.

Use it when the new line is really part of the thing, like an address or a poem. Don't use ten of them to push things down the page. That's the painter's job again.

## Small useful ones

```live
<p>Fish: <del>₦1,500</del> now <strong>₦1,200</strong></p>
<p>Water is H<sub>2</sub>O. The shop is 20m<sup>2</sup>.</p>
<p><small>Offer ends on Friday.</small></p>
```

`<del>` crosses out the old price. `<sub>` goes down and `<sup>` goes up. `<small>` is for the quiet things at the bottom.

## When the browser misunderstands you

One evening Bola wanted to write *"Children < 5 years eat free."* The browser got confused. It saw `<` and thought, *"Ah, a tag is starting!"*

So when you want to **show** those signs and not use them, you write a small code instead:

| You want to show | You type |
|---|---|
| < | `&lt;` (*less than*) |
| > | `&gt;` (*greater than*) |
| & | `&amp;` (*ampersand*) |
| © | `&copy;` |

What about ₦? Just type it. It doesn't confuse anybody.

## Notes to yourself

It rained that night, and the network went. When it came back, Bola had forgotten what he was doing. "I need to write it down," he said. "But if I write it on the page, customers will see it."

There's a way. It's called a **comment**.

```live
<!-- Change this price every Monday -->
<p>Crate of eggs: ₦6,000</p>
```

The browser skips everything between `<!--` and `-->`. The customers see only the eggs.

> **Careful.** The page hides it, but it isn't a secret. Anybody who knows how can open the page's code and read your notes. So write *"change this on Monday"*. Never write a password there.

<details class="think"><summary>Think about it: a comment says &lt;!-- the owner is owing us, don't add his logo yet --&gt;. What could go wrong?</summary><p>The owner's nephew is learning HTML too. One day he opens the code, and reads it to his uncle. Write notes as if someone will read them, because someday someone will.</p></details>

<p class="keep"><b>Keep this one</b> strong is for what matters, em is for how you'd say it, br starts a new line, and a comment is a note that isn't a secret.</p>
