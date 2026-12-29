---
title: 'Checkpoint: an event registration form'
summary: Build the kind of form that businesses pay for, with nobody telling you the tags.
order: 20
level: 3
minutes: 35
challenge:
  task: Build a registration form for a tech event. Send it to https://example.com/register.
  start: |
    <!-- Start here -->
  checks:
  - say: The form posts to the right address
    find: form[action="https://example.com/register"][method="post" i]
  - say: A required name and a required email
    find: form:has(input[type="email"][name][required]):has(input:not([type])[name][required], input[type="text"][name][required])
  - say: A phone box with a pattern and an explanation
    find: input[type="tel"][name][pattern][title]
  - say: Tickets from 1 to 4
    find: input[type="number"][name][min="1"][max="4"][required]
  - say: A ticket type chosen from at least two, sharing a name
    find: input[type="radio"][name][value]
    count: 2
    sameName: true
  - say: That choice sits in a fieldset with a legend
    find: fieldset > legend
    text: \S+
  - say: A list of at least three schools or cities, starting empty
    find: select[name] option[value=""]:first-child ~ option:nth-child(4)
  - say: A box for questions
    find: textarea[name][maxlength]
  - say: A required box to agree to be contacted
    find: input[type="checkbox"][name][required]
  - say: A hidden box that says where the person came from
    find: input[type="hidden"][name][value]
  - say: At least six labels
    find: label
    text: \S+
    count: 6
  - say: A button that says what will happen
    find: button:not([type="button"])
    text: \w+\s+\w+
quiz:
- q: People abandon your form halfway. What do you try first?
  options:
  - Add more colours
  - Ask for fewer things
  - Make every box required
  answer: 1
  why: Each extra question costs you people. Keep only what you need.
- q: A placeholder is used in place of a label. What is the problem?
  options:
  - None
  - It disappears when people type, and screen readers may miss it
  - It is slower
  answer: 1
  why: Always have a real label. A placeholder is only an example.
- q: Your radio buttons allow two choices at once. Why?
  options:
  - They have different names
  - They have no id
  - They are in a fieldset
  answer: 0
  why: Give every button in the group the same name.
- q: Someone enters 0 seats. What stops it?
  options:
  - maxlength="1"
  - min="1" on a number input
  - required
  answer: 1
  why: Required only means not empty, and 0 is not empty.
---
## The message you received

> Hi, we have a tech event in March. We need people to register online. Regular ticket or VIP, maximum 4 per person. We want to know their school, so we can plan buses. Some people always have questions, so give them space. Oh, and we need permission to message them on WhatsApp.

## Think before you build

- Which answers must be there, and which are optional?
- What kind of choice is each question?
- What could someone type by mistake?
- What should the button say? "Submit" says nothing.

## Order matters

Start with what's easy: name, then contact, then the choices, then questions, then permission. By the time people reach the harder parts, they've already started and want to finish.

## Test it like a difficult customer

1. Press the button with everything empty.
2. Type a phone number with letters in it.
3. Ask for 50 tickets.
4. Use only the Tab key and the space bar. Can you finish?
5. Tap each label. Does it select its box?

A form that survives all five is better than many on real websites.
