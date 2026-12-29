---
title: Text that stands out
summary: Make a price or a warning impossible to miss, break lines properly, and leave notes for yourself.
order: 3
level: 1
minutes: 12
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
Two tags do most of this work.

```live
<p>Delivery is <strong>free</strong> inside Ikeja.</p>
<p>Please order <em>before</em> 12 noon.</p>
```

- `<strong>` means "this is important". It shows as **bold**.
- `<em>` means "say this word with stress". It shows as *italic*.

Use them for a few words. If everything is bold, nothing is.

## Breaking a line

`<br>` starts a new line inside the same paragraph. It has no closing tag, because there is nothing to put inside it.

It fits addresses and phone numbers:

```live
<p>
  12 Market Road<br>
  Ikeja<br>
  Lagos State
</p>
```

Don't use a row of `<br>` tags to push things down the page. Spacing is CSS work, and that is the next course.

## Other small helpers

```live
<p>Was <del>8,000</del> now <strong>6,500 naira</strong></p>
<p>Water is H<sub>2</sub>O. The room is 20m<sup>2</sup>.</p>
<p><small>Offer ends on Friday.</small></p>
```

## Special characters

Because `<` starts a tag, you can't always type it as normal text. Use a code instead:

| You want | You type |
|---|---|
| < | `&lt;` |
| > | `&gt;` |
| & | `&amp;` |
| © | `&copy;` |

The naira sign ₦ needs no code. Just type or paste it.

## Notes to yourself

A **comment** doesn't show on the page:

```live
<!-- Change this price every Monday -->
<p>Crate of eggs: ₦6,000</p>
```

> **Careful:** anyone can open a page's source code and read your comments. Never leave a password or a private number there.

## Your turn

Make the time stand out, cross out the old price, and put the address on separate lines.

```live
<p>Film night starts at 6pm. Ticket 3,000 now 2,000. Main Hall, LASU.</p>
```
