# Phantomire Learn

Free lessons at learn.phantomiretechnologies.com. The main site builds and publishes this folder: see `scripts/build-learn.mjs`. Built with Astro, so visitors download plain, light pages.

## Run it

```bash
npm install
npm run dev      # work on it at http://localhost:4321
npm run build    # make the finished site in /dist
```

## Where things are

| I want to change | Open |
|---|---|
| A lesson | `src/content/<course>/<lesson>.md` |
| The course list, or open a course | `src/data/courses.js` |
| Phone, email, social links | `src/data/site.js` |
| Colours and shared styles | `public/site.css` (the purple is `--violet`) |
| Landing page styles | `public/home.css` |
| Editor, session tests, streak, locks | `public/app.js` |
| Lesson pictures | `tools/draw-lesson-pictures.py`, then run it with Python |
| Accounts and saved progress | `public/account.js` |
| Home page | `src/pages/index.astro` |

## Add a course

1. Create a folder in `src/content` with the same name as its `id` in `courses.js`.
2. Copy a lesson from `html` into it and change the words, `order`, `level` (its session) and quiz.
3. Set `open: true` for that course.

In a lesson, a code block marked `live` becomes an editor with a live result. One marked `html` is only for reading.

## How a course works

- A course has **sessions**, named in `levels` in `src/data/courses.js`. A lesson's `level` says which session it is in.
- Students read a session's lessons freely, then take **one test**. It uses up to 10 of the `quiz` questions from those lessons, and 8 out of 10 opens the next session.
- A **day counts for the streak** when they finish a lesson, pass a test or answer Today's question.
- Tests are saved as `course/test-1` and Today's question as `daily/2027-01-14`, in the same `learn_progress` table.

- HTML, CSS and JavaScript open after the first two sessions of Software development. That is the `needs` line in `src/data/courses.js`. Remove it to open them to everybody. Students who had already started keep their place.

## How to write a lesson

Write for someone who has never heard of the subject. Software development, HTML, CSS and Cybersecurity are the examples to follow. The first three share one story: Bola and his mother's food shop, Bimpe and her salon, and Amaka the developer.

- Begin with a person and something that happens to them. Explain after.
- Say what a new word means the first time, and compare it with something from daily life.
- Never begin a course with a task. Lesson one answers "What is this?"
- Finish with `hook`: one line that makes them want the next lesson.
- Boxes you can use: `<div class="chat">` for messages (add `sms`, `call` or `mail`), `<details class="think">` for a question to think about, `<p class="keep">` for the one thing to remember, and `<figure>` for a picture.

## Practice tasks

A `challenge` is optional, for the student and for you. It never blocks the next lesson. There are five kinds:

- **Code** (HTML): `start` is the code to begin with, and each check looks for an element.
- **Style** (CSS): the page is really drawn at different screen widths, then measured.
- **Writing** (Content creation, YouTube): `fields` are boxes to write in, and each check reads the words. A field with `options` is a list to choose from.
- **JavaScript**: the student's code runs in a sealed frame (`public/runner.js`), then each `run` line is asked about it.
- **Numbers and formulas** (Data analysis): `table` shows the facts, `equals` checks a number and `formula` checks a spreadsheet formula.

Every check has `say`, which is what the student reads. The full list of options is in `src/content.config.ts`.

## Accounts and database

It uses the same Supabase project as the main site. The address and publishable key are in `src/data/site.js`. Never put the secret or service_role key there.

1. `database/1-learn-setup.sql` adds the student tables and makes only the existing login an admin.
2. `supabase/functions/sign-up/index.ts` is the `sign-up` function. "Verify JWT" must be off.

Students are in the `learn_students` table, and lessons passed are in `learn_progress`.

The lesson locks run in the browser. That is fine for free lessons, but paid lessons must be protected on the server.

## Ambassador links

`learn.phantomiretechnologies.com/join?ref=CODE` fills in the ambassador's code and saves it with the sign-up.

## Home screen app

Students can add Learn to their phone. `public/app.webmanifest` sets the name and icon, `public/install.js` runs the button, and `public/sw.js` keeps opened pages for bad network.

## Address

`LEARN_ON_SUBDOMAIN` in the main `next.config.ts` is on, so `/learn` opens learn.phantomiretechnologies.com. If it is ever turned off, also change `site` in `astro.config.mjs` and the share link in `public/app.js`.

## Security

- The database rules let a student see and change only their own details.
- `next.config.ts` sends the browser protections. `LEARN_RULES` lists what Learn may load, so add any new outside address there.
- To turn on the robot check, put the Cloudflare Turnstile site key in `src/data/site.js` and the secret key in Supabase as `TURNSTILE_SECRET`.
- After changing `supabase/functions/sign-up/index.ts`, paste it into Supabase and deploy it. Pushing to GitHub does not update it.
