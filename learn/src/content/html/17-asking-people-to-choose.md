---
title: Let people choose
summary: Somebody ordered to "Lekki" and lives in Ikeja. The form did it, not him.
order: 17
level: 3
minutes: 6
hook: One man ordered minus three plates. The form said, "Okay." We need to talk about that.
challenge:
  task: Build this order form. Think about which kind of choice each question needs.
  start: |
    <!--
      Size: Small, Medium or Large (one only, Medium already chosen)
      Extras: Egg, Plantain, Salad (any number)
      Area: a list grouped into Island and Mainland, two areas in each
    -->
    <form>

    </form>
  checks:
    - say: Three radio buttons that share one name
      find: input[type="radio"][name][value]
      count: 3
      exact: true
      sameName: true
    - say: Medium is chosen at the start
      find: input[type="radio"][value="medium" i][checked]
    - say: Three checkboxes with values
      find: input[type="checkbox"][name][value]
      count: 3
      exact: true
    - say: Each question in its own fieldset with a legend
      find: fieldset > legend
      text: \S+
      count: 2
    - say: Areas grouped with optgroup
      find: select optgroup[label]
      count: 2
      exact: true
    - say: Two areas in each group
      find: optgroup > option:nth-child(2)
      text: \S+
      count: 2
    - say: Every box has a label
      find: label
      text: \S+
      count: 7
quiz:
  - q: Three delivery options, and only one may be chosen. What do you use?
    options:
      - Three checkboxes
      - Three radio buttons with the same name
      - Three radio buttons with different names
    answer: 1
    why: Sharing a name is what makes them one group, so choosing one clears the others.
  - q: 36 states plus the FCT. What is best on a phone?
    options:
      - 37 radio buttons
      - A select
      - A text box
    answer: 1
    why: A select keeps a long, fixed list in one small space.
  - q: You want suggestions, but people may type something else. Which one?
    options:
      - <datalist>
      - <select>
      - <fieldset>
    answer: 0
    why: Datalist suggests. Select restricts.
  - q: What is sent when a radio button has value="express" and is chosen?
    options:
      - The words in the label
      - express
      - 'true'
    answer: 1
    why: The value attribute is what travels. The label is only for people.
---
On Tuesday a delivery went to the wrong place. The man was angry. "I never chose Lekki!"

Bola checked the form. It was true. The list *started* on Lekki. The man just didn't notice it, and moved on.

How you ask matters. So let's learn to ask well.

## Which one do I need?

| The question | Use this |
|---|---|
| Pick **one**, from a few | Radio buttons (the round ones) |
| Pick **any number** | Checkboxes (the square ones) |
| Pick **one**, from many | A `<select>` list |
| Type anything, but I'll suggest | An `<input>` with a `<datalist>` |
| Just yes or no | One checkbox |

## The round ones are a team

Why are they called *radio* buttons? In old cars, the radio had big buttons for the stations. When you pressed one, the one that was down jumped up. Only one could be down at a time.

```live
<form>
  <fieldset>
    <legend>How will you pay?</legend>
    <label><input type="radio" name="pay" value="transfer" checked> Transfer</label><br>
    <label><input type="radio" name="pay" value="card"> Card</label><br>
    <label><input type="radio" name="pay" value="cash"> Cash</label>
  </fieldset>
</form>
```

How does the browser know that they're a team? **They all have the same `name`.** That's the whole secret.

Don't believe me? Change one `name="pay"` to `name="something"`. Now choose. You can pick two at once! You've broken up the team. This is one of the most common mistakes in forms, and now you'll catch it in five seconds.

- **`checked`** means this one is already chosen when the page opens.
- **`value`** is what's sent. The customer reads "Transfer", and Bola receives `transfer`.

## The box around the question

Think about a person who's listening to the page and not looking at it. She hears: *"Transfer."* Transfer? Transfer *what*?

**`<legend>`** is the question, and **`<fieldset>`** is the fence that keeps the answers together with it. Now she hears: *"How will you pay? Transfer."* Ah.

## Long lists, in groups

```live
<label for="area">Where should we bring it?</label><br>
<select id="area" name="area">
  <option value="">Choose your area</option>
  <optgroup label="Epe">
    <option value="ora">Ora Estate</option>
    <option value="mojoda">Mojoda</option>
  </optgroup>
  <optgroup label="Far (delivery fee)">
    <option value="ajah">Ajah</option>
    <option value="lekki">Lekki</option>
  </optgroup>
</select>
```

`<optgroup>` puts a small title over each group.

And look at the very first option. **It's empty.** *Choose your area.* That one line would have saved Tuesday. If the first thing on the list is a real place, somebody will skip it, and you'll be in Lekki with cold rice, looking for a man who's in Ikeja.

## Suggest, but don't force

What about schools? You can't list all of them. But you can suggest:

```live
<label for="school">Your school</label><br>
<input id="school" name="school" list="schools">

<datalist id="schools">
  <option value="LASU"></option>
  <option value="UNILAG"></option>
  <option value="YABATECH"></option>
</datalist>
```

Type an **L** and see. It offers you some, but if your school isn't there, you can still type it. The input's `list` must match the datalist's `id`. It's the luggage tag again.

<details class="think"><summary>Think about it: "Which state are you from?" There are 36, plus the FCT. Which one do you use?</summary><p>A select. Thirty-seven round buttons would fill three screens. But for "Small, medium or large?", use the round ones, because people can see all three at once without opening anything.</p></details>

<p class="keep"><b>Keep this one</b> Round for one, square for many, a list when there are plenty. A radio team shares one name. And always start a list with an empty choice.</p>
