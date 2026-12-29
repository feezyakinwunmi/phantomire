---
title: A site with many pages
summary: Folders, file names and paths. The reason links work on your laptop and break online.
order: 27
level: 5
minutes: 11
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
## A tidy project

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

`index.html` is always the front door. When someone visits `example.com`, the server opens that file.

## Paths are directions

A path tells the browser how to walk from **the page you're on** to the file.

| You write | It means |
|---|---|
| `menu.html` | In this same folder |
| `img/logo.png` | Go into `img` |
| `../index.html` | Go up one folder |
| `../img/logo.png` | Go up one, then into `img` |
| `/img/logo.png` | Start from the top of the website |

From `index.html`, the logo is `img/logo.png`. From `pages/menu.html`, the same logo is `../img/logo.png`. The file didn't move. You did.

## The path that only works for you

```html
<img src="C:\Users\Tolu\Desktop\logo.png">
```

It looks perfect on your laptop. For everyone else it points to nothing. Also notice the slashes: the web uses `/`, never `\`.

## Names that never break

- Small letters only: `Logo.PNG` and `logo.png` are different online.
- No spaces: use a hyphen, as in `our-team.html`.
- Say what it is: `hall-front.webp`, not `IMG_20270118.webp`.

## The same menu on every page

Copy the menu to every page, and mark where people are:

```html
<nav>
  <ul>
    <li><a href="../index.html">Home</a></li>
    <li><a href="menu.html" aria-current="page">Menu</a></li>
    <li><a href="contact.html">Contact</a></li>
  </ul>
</nav>
```

With ten pages, changing one link means ten edits. That pain is exactly why tools like React and Next.js exist. For three or four pages, plain files are perfect.
