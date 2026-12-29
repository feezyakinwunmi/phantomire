---
title: Be found, and look good on WhatsApp
summary: Bola shared the link. It looked like something a scammer would send.
order: 26
level: 5
minutes: 7
hook: The shop is growing, and one page isn't enough. But when Bola makes a second page, all his pictures disappear.
challenge:
  task: Write the full head for Zee Cakes, who bake birthday cakes in Surulere.
  start: |
    <head>

    </head>
  checks:
    - say: Letters like ₦ show correctly
      find: meta[charset="utf-8" i]
    - say: It fits a phone
      find: meta[name="viewport"][content*="width=device-width"]
    - say: A title under 60 letters with the name and place
      find: title
      text: ^(?=[\s\S]*Zee Cakes)(?=[\s\S]*Surulere)[\s\S]{10,60}$
    - say: A description of 50 to 160 letters
      find: meta[name="description"]
      content: 50
      contentMax: 160
    - say: A title for WhatsApp
      find: meta[property="og:title"][content]
      content: 5
    - say: A picture for WhatsApp, with its full address
      find: meta[property="og:image"][content^="https://"]
    - say: A small icon
      find: link[rel="icon"][href]
quiz:
  - q: Where does the title tag show?
    options:
      - In the browser tab and in Google results
      - At the top of the page itself
      - Nowhere
    answer: 0
    why: The title goes in the head. The big text people see on the page is the h1.
  - q: What happens without the viewport line?
    options:
      - The page will not open
      - Phones may show a tiny desktop version
    answer: 1
    why: The viewport line tells the phone to use its real width.
  - q: Will a good description put you first on Google?
    options:
      - Yes, always
      - No, but it can help people choose your result
    answer: 1
    why: Nobody can promise first place. Useful content, speed and other sites linking to you all count.
  - q: Why does og:image need the full https address?
    options:
      - It looks better
      - WhatsApp fetches it from outside your site and needs to know where
      - Google asks for it
    answer: 1
    why: A short path only makes sense from inside your own page.
---
Bola sent the link to the street's group chat. This is how it looked:

<div class="chat">
<b>Ora Estate Residents</b>
<p>http://iyabola-foods.netlify.app</p>
<p>Who sent this?</p>
<p>Don't press it o. Remember Aunty Bisi</p>
</div>

There was no picture, no name, nothing. Just a naked link. After what happened to Aunty Bisi, nobody was going to touch it.

"Why do *other* people's links have a fine picture and a title?" he asked.

"Because they filled in the part nobody sees," said Amaka.

## The mind of the page

In lesson one, we said `<head>` is like a person's mind. There's information inside, but you can't see it from outside. It's time to go in.

```html
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">

  <title>Iya Bola Foods | Hot jollof and ofada in Epe</title>
  <meta name="description" content="Fresh food every day from 11am. Order on WhatsApp, free delivery inside Epe.">

  <link rel="icon" href="logo.png">
</head>
```

What does each one do?

| This one | Does this |
|---|---|
| `charset` | Makes ₦, ọ and é show well, and not as `â‚¦` |
| `viewport` | Makes the page fit a phone |
| `title` | The words on the browser's tab, *and* the blue line on Google |
| `description` | The small grey words under it on Google |
| `icon` | The tiny picture on the tab |

If you can remember only one, let it be **`viewport`**. Without it, a phone pretends to be a laptop and shows your page very tiny, and people have to pinch it with two fingers. You've been on pages like that. You left.

## A title that works for you

Bola's title was **Home**.

Imagine Google showing ten results, and one of them just says *Home*. Whose home?

Say **who you are, what you do, and where**. Keep it under about 60 letters, or Google will cut it:

- Weak: `Home`
- Strong: `Iya Bola Foods | Hot jollof and ofada in Epe`

## Dressing up for WhatsApp

When you paste a link, WhatsApp quickly visits the page and looks for three special lines. If it finds them, your link wears a suit:

```html
<meta property="og:title" content="Iya Bola Foods">
<meta property="og:description" content="Hot jollof and ofada, every day from 11am.">
<meta property="og:image" content="https://example.com/jollof.jpg">
```

<figure><img src="../img/lessons/link-preview.svg" alt="Two WhatsApp messages. The first is a bare link. The second has a picture, a title and a description" width="720" height="380"></figure>

One thing catches everybody. The picture needs its **full address**, starting with `https://`. If you only write `jollof.jpg`, WhatsApp is standing outside your house, asking, "Which jollof?" A picture that's 1200 wide and 630 tall works well.

For a business that lives on WhatsApp, these three lines may be worth more than the whole page. The link *is* the first thing people see.

## And Google?

"How do I become number one?" asked Bola.

"Anybody who promises you that is lying to you," said Amaka. "Nobody controls Google. But you can help it."

1. **Use the words your customers use.** They search *"rice delivery in Epe"*. They don't search *"premium culinary experience"*.
2. Give every page its own title and description.
3. Keep your pictures small, so it opens fast.
4. Make a free **Google Business Profile**. That's how you show up on the map.

<details class="think"><summary>Try it: write the title for your mother's, your uncle's or your friend's business. Who, what, where, in under 60 letters.</summary><p>"Bimpe's Braids | Neat braids beside LASU Epe". Read it to someone who doesn't know the business. If they can tell you what it is, it works.</p></details>

He tried again that evening. This time there was a picture of the jollof, the name and a small description.

*"Ah!"* somebody wrote. *"Is this Iya Bola by the car wash? Please, 2 plates."*

<p class="keep"><b>Keep this one</b> viewport for phones, title for Google, og for WhatsApp. Who you are, what you do, and where.</p>
