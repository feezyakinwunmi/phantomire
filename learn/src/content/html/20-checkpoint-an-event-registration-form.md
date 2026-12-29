---
title: 'Checkpoint: Bola''s first paid job'
summary: ₦15,000, for one form. He couldn't sleep.
order: 20
level: 3
minutes: 12
hook: Next session, the page gets a voice, a map and some drawings. And it learns to be kind to people we forget.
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
<div class="chat">
<b>Mr Lawal (Tech Event)</b>
<p>Hello, Halima gave me your number. She said you do forms.</p>
<p class="me">Yes sir 😊</p>
<p>We have a tech event in March. We need people to register online. Regular ticket or VIP, maximum 4 per person. We want to know their school, so we can plan buses. Some people always have questions, so give them space. Oh, and we need permission to message them on WhatsApp.</p>
<p>I can pay 15k. Is it okay?</p>
</div>

Bola read the last line and dropped the phone on the bed. Then he picked it up, waited two minutes so he wouldn't look desperate, and answered: *"Yes sir, that's fine."*

Then he ran to Amaka.

## Read it like a developer

"Don't open your laptop," said Amaka. "Read it again. Hear the boxes inside it."

Do it with him. Before you open this, try to find them yourself:

<details class="think"><summary>What did you hear?</summary><p>"Register" needs a name, an email and a phone number. "Regular or VIP" is two round buttons sharing a name. "Maximum 4" is a number box with min 1 and max 4. "Their school" is a list that starts empty. "Always have questions" is a textarea. "Permission" is one checkbox that's required. And you may want a hidden box to know where they came from.</p></details>

## In what order?

Bola put the permission box first, because it was the last thing in his head.

"If a stranger stops you on the road," said Amaka, "does he ask for your signature first, or greet you first?"

Start with what's **easy**: the name. Then how to reach them. Then the choices. Then the open question. Then permission. By the time people get to the harder ones, they've already done four, and they want to finish.

And the button? *Submit* says nothing. **Reserve my seat** says everything.

## Now be a wicked customer

When Bola finished, he was happy. He gave it to Segun and said, "Test it."

Segun cracked his fingers.

1. He pressed the button with everything empty.
2. He typed *"call me"* in the phone box.
3. He asked for 50 tickets. Then 0. Then half a ticket.
4. He put the mouse away, and tried to finish it with only the Tab key and the space bar.
5. He tapped the *words* beside every box, to see if the box woke up.

He found three problems. Bola was offended for about ten minutes. Then he fixed them.

> **A friend who breaks your form is saving you from a customer who will.**

This is the practice for this session, and we want you to really try it. Real businesses pay for exactly this. If it survives Segun's five tests, it's better than many forms you've filled this year.

## Monday morning

Mr Lawal tried it on his phone. He tried to buy five tickets, and it refused him.

<div class="chat">
<b>Mr Lawal (Tech Event)</b>
<p>It refused me 5 tickets 😂 very good</p>
<p>Account number?</p>
</div>

Bola waited to see the money in his *own bank app*. (He'd done the Cybersecurity course too.) Then he took ₦5,000 out of it, folded it, and put it in his mother's hand.

She looked at it. "What's this?"

"From the internet," he said.

She still has that note. She refuses to spend it.

<p class="keep"><b>Keep this one</b> Hear the boxes inside the message. Start with the easy ones. And let a wicked friend test it before a real customer does.</p>
