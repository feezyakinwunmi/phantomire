---
title: Protect a website
summary: For everyone who learned to build one here.
order: 12
level: 3
minutes: 15
challenge:
  task: Review this website as if a client hired you. It's a school site, on WordPress.
  table:
  - - What you found
  - - 12 plugins, 5 of them not updated for two years
  - - The login is admin, with the password school2024
  - - Students see their results at  /results?id=1041
  - - The address begins with http, not https
  - - Three old staff still have accounts
  fields:
  - label: Suppose a student changes the 1041 in the address to 1042. What is the danger?
    rows: 3
  - label: How should the results page protect students?
    rows: 3
  - label: Put the five problems in order, the most serious first
    rows: 6
  - label: Explain the plugin problem to the principal, without technical words
    rows: 3
  checks:
  - say: You saw that others' results can be opened
    field:
    - 1
    text: \b(other|another|someone|anybody|anyone|different|everyone)
  - say: The server must check who is asking
    field:
    - 2
    text: \b(log ?in|logged|sign|check|own|permission|allowed|password|verify|belongs)
  - say: Explained in 8 words or more
    field:
    - 2
    minWords: 8
  - say: Five problems in order
    field:
    - 3
    minLines: 5
  - say: Your message to the principal has 15 to 70 words
    field:
    - 4
    minWords: 15
    maxWords: 70
  - say: 'No technical words: "vulnerability", "exploit", "patch"'
    field:
    - 4
    absent: \b(vulnerabilit|exploit|patch|malware|cve|injection)
quiz:
- q: Where must important checks happen?
  options:
  - In the visitor's browser only
  - On the server, always
  answer: 1
  why: Anyone can change what their own browser does.
- q: A visitor types <script> into your comment box. What should your page do?
  options:
  - Run it
  - Show it as harmless text
  answer: 1
  why: Otherwise their code runs for every other visitor. It's called cross-site scripting.
- q: Where should a secret key live?
  options:
  - In the page's JavaScript
  - On the server, in a setting that's never published
  - In a public GitHub project
  answer: 1
  why: Robots search public code for keys all the time.
- q: How should passwords be stored?
  options:
  - As plain text
  - Hashed, by a trusted login service or library
  - In a spreadsheet
  answer: 1
  why: Even you shouldn't be able to read them.
---
Most small websites are broken into by robots, not people. They knock on millions of doors with a list of known weak locks.

## The usual ways in

**1. Old software.** WordPress itself is solid. Forgotten plugins aren't. Update weekly, delete what you don't use, and never install a "nulled" theme.

**2. Weak logins.** `admin` and a guessable password fall quickly. Long password, two-step, a different username.

**3. Trusting the visitor.** Anything that comes from a browser can be changed:

- **Numbers in the address.** The page must ask: *is this person allowed to see this one?*
- **Words in a box.** Show them as text (`textContent`, not `innerHTML`).
- **Database questions.** Never join typed words into a query. Use your library's safe way, called *parameters*.
- **Prices.** Work out the total on the server, from your own price list.

**4. Leaked keys.** A secret key in public code can be found within minutes. If it happens, cancel the key first. Deleting the file isn't enough, because the history remembers.

**5. No https.** Without it, people on the same network can read passwords as they travel. It's free on nearly every host today.

## A weekly ten minutes

- [ ] Update everything
- [ ] Look at the list of users. Who's still here?
- [ ] Check that the backup ran
- [ ] Open the site on your phone. Does it look normal?

## Try this only on your own site

Changing the number in a real school's address to see someone else's result isn't "testing". Without permission it can be a crime, even if you mean well. If you notice a hole by accident, stop, and tell the owner.
