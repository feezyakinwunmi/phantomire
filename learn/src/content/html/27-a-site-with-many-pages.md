---
title: More than one page
summary: Bola moved one file into a folder. Every picture on the page vanished.
order: 27
level: 5
minutes: 7
hook: It works, it's found, it's growing. And it's becoming slow. Let's find out who's eating the time.
challenge:
  task: This is pages/menu.html. Its folders are drawn in the comment. Correct every path.
  start: |
    <!--
      index.html
      css/style.css
      img/logo.png
      pages/menu.html   (you are here)
      pages/contact.html
    -->
    <link rel="stylesheet" href="css/style.css">
    <img src="C:\site\img\logo.png" alt="Bright Path logo">
    <a href="index.html">Home</a>
    <a href="pages/menu.html">Menu</a>
    <a href="/pages/Contact.html">Contact</a>
  checks:
    - say: The stylesheet is one folder up
      find: link[href="../css/style.css"]
    - say: The logo is one folder up
      find: img[src="../img/logo.png"]
    - say: Home is one folder up
      find: a[href="../index.html"]
      text: Home
    - say: Menu is in this folder
      find: a[href="menu.html"], a[href="./menu.html"]
      text: Menu
    - say: Contact is in this folder, with the right capitals
      find: a[href="contact.html"], a[href="./contact.html"]
      text: Contact
    - say: The menu tells people which page they are on
      find: a[aria-current="page"]
      text: Menu
      count: 1
      exact: true
    - say: The links are inside a nav
      find: nav a
      count: 3
quiz:
  - q: From pages/menu.html, how do you reach index.html, one folder up?
    options:
      - index.html
      - ../index.html
      - pages/index.html
    answer: 1
    why: Two dots mean go up one folder.
  - q: Your link is C:\Users\Tolu\site\menu.html. What happens online?
    options:
      - It works
      - It works only on your own computer
      - It is faster
    answer: 1
    why: That address exists only on your machine. Use a path relative to the page.
  - q: Why must the home page be called index.html?
    options:
      - Servers open that file when no name is given
      - It is shorter
      - Google asks for it
    answer: 0
    why: Visiting example.com/ really opens example.com/index.html.
  - q: Which file name is safest?
    options:
      - My Menu (new).html
      - menu-2027.html
      - Menu 2027.HTML
    answer: 1
    why: Small letters, numbers and hyphens only. Spaces and brackets cause trouble.
---
The site needed more pages now. A menu page, a contact page. Bola's folder had 31 files in it, all thrown together like a bag after a journey.

"Let me arrange it," he said. He made a folder called `pages`, and he moved `menu.html` inside.

He opened it. Every picture was gone.

He hadn't touched the pictures!

## A tidy house

This is how a small website is usually arranged:

```text
my-site/
  index.html
  css/
    style.css
  img/
    logo.png
  pages/
    menu.html
    contact.html
```

There's a room for pictures, a room for styles, and a room for pages.

**`index.html`** is special. It's the **front door**. When someone types just `iyabolafoods.com`, the server goes and looks for a file with exactly that name. So the home page must always be called that.

## A path is directions

Now, why did the pictures vanish?

If you're standing at the gate and somebody asks for the kitchen, you say, *"Go straight in."* But if you're standing in the **bedroom**, "go straight in" takes you into the wardrobe. The kitchen hasn't moved. **You** have. So the directions must change.

A **path** is directions from *the page you're standing on* to the file you want.

<figure><img src="../img/lessons/paths.svg" alt="A house plan. From index.html, the logo is img/logo.png. From inside the pages room, you go up first: ../img/logo.png" width="720" height="400"></figure>

| You write | It means |
|---|---|
| `menu.html` | It's in this same room |
| `img/logo.png` | Enter the room called `img` |
| `../index.html` | Go **out** of this room first |
| `../img/logo.png` | Go out, then enter `img` |

Those two dots, `..`, mean **go out one door**. That's all.

From `index.html`, the logo is `img/logo.png`. After Bola moved `menu.html` into the `pages` room, it needed `../img/logo.png`. *Out first, then into img.*

He added two dots and a slash, and all the pictures came back.

## The path that only works for you

A friend of Bola's sent him this and said, "It's working on my own laptop!"

```html
<img src="C:\Users\Tolu\Desktop\logo.png">
```

Of course it works on Tolu's laptop. It says, *"Go to Tolu's desktop."* Everybody else in the world doesn't have Tolu's desktop.

If you ever see `C:` in a path, somebody is about to be disappointed.

(And notice the slashes. The web always leans this way: `/`.)

## Names that never disturb you

- **Small letters only.** Online, `Logo.PNG` and `logo.png` are two different people.
- **No spaces.** Write `our-team.html`, with a hyphen.
- **Say what it is.** `front-of-shop.webp`, not `IMG_20270118.webp`. You'll thank yourself in June.

## "You are here"

The same menu goes on every page. But have you seen those maps in a mall that say **You are here**? Do that for people:

```html
<nav>
  <ul>
    <li><a href="../index.html">Home</a></li>
    <li><a href="menu.html" aria-current="page">Menu</a></li>
    <li><a href="contact.html">Contact</a></li>
  </ul>
</nav>
```

**`aria-current="page"`** tells Mrs Ade's phone which page she's on. Later, the painter can use it to give that link a colour.

Now here's a pain you'll feel for yourself. If you have ten pages and you change one word in the menu, you must change it ten times. After the third time, Bola put his head on the table.

"That pain," said Amaka gently, "is why people invented things like React. But for three or four pages? This is perfect."

<details class="think"><summary>You're standing in pages/contact.html. How do you get to css/style.css?</summary><p><code>../css/style.css</code>. Out of the pages room, then into css. If you got that, you've understood something that confuses people for months.</p></details>

<p class="keep"><b>Keep this one</b> index.html is the front door. A path is directions from where you're standing, and two dots mean "go out first".</p>
