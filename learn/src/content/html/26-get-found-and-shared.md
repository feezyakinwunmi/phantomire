---
title: Get found and shared
summary: The hidden part of the page decides what Google shows and how your link looks on WhatsApp.
order: 26
level: 5
minutes: 13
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
Everything inside `<head>` is invisible, yet it does a lot of work.

```html
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">

  <title>Mama Tee Catering | Party food in Lagos</title>
  <meta name="description" content="Jollof, small chops and swallow for 20 to 500 guests. Order on WhatsApp.">

  <link rel="icon" href="logo.png">
</head>
```

| Line | What it does |
|---|---|
| `charset` | Makes ₦, é and ọ show correctly |
| `viewport` | Makes the page fit a phone screen |
| `title` | The browser tab and the blue line in Google |
| `description` | Google may show it under the title |
| `icon` | The small picture in the tab |

If you remember only one, remember `viewport`. Without it, your page looks tiny on phones.

## Write a title that works

Say who you are, what you do and where. Keep it under about 60 letters so it isn't cut off.

- Weak: `Home`
- Better: `Kunle Barbing Salon | Haircuts near LASU`

## How your link looks on WhatsApp

When you paste a link in a chat, WhatsApp shows a picture and a title. These lines control them:

```html
<meta property="og:title" content="Mama Tee Catering">
<meta property="og:description" content="Party food for 20 to 500 guests in Lagos.">
<meta property="og:image" content="https://example.com/jollof.jpg">
```

The image needs the full address, starting with `https://`. A size of 1200 by 630 works well.

For a business that lives on WhatsApp, this matters as much as the page itself.

## Being found on Google

1. Use the words your customers use. People search "cake in Lagos", not "artisanal confectionery".
2. Give every page its own title and description.
3. Keep pages fast, with small pictures.
4. Create a free Google Business Profile, so you can appear on Maps.

Be careful with anybody who promises you first place on Google. Nobody controls that.

## Your turn

Practise the part people see first. Write a title and a description for a business you know, as they'd look on Google.

```live
<p style="color:#1a0dab; font-size:20px; margin-bottom:0">
  Business name | What you do and where
</p>
<p style="color:#4d5156; margin-top:4px">
  One or two short sentences. What do you offer, and what should people do next?
</p>
```
