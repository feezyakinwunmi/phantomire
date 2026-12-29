---
title: Asking people to choose
summary: Radio buttons, tick boxes, long lists and suggestions. Pick the right one and forms become easy.
order: 17
level: 3
minutes: 11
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
## Which one do I need?

| The question | Use |
|---|---|
| One of a few | Radio buttons |
| Any number of them | Checkboxes |
| One of many | `<select>` |
| Type anything, with suggestions | `<input>` with `<datalist>` |
| Yes or no | One checkbox |

## Radio buttons are a team

```live
<form>
  <fieldset>
    <legend>Payment</legend>
    <label><input type="radio" name="pay" value="transfer" checked> Transfer</label><br>
    <label><input type="radio" name="pay" value="card"> Card</label><br>
    <label><input type="radio" name="pay" value="cash"> Cash</label>
  </fieldset>
</form>
```

Change one `name` to something else, then try to choose. You can now pick two at once. The shared `name` is the whole secret.

`checked` chooses one at the start. `value` is what gets sent.

## Why fieldset and legend?

A label says "Transfer". But transfer for what? `<legend>` asks the question, and `<fieldset>` ties the answers to it. Screen readers say both together: "Payment, Transfer".

## Long lists, grouped

```live
<label for="area">Delivery area</label><br>
<select id="area" name="area">
  <option value="">Choose an area</option>
  <optgroup label="Mainland">
    <option value="yaba">Yaba</option>
    <option value="ikeja">Ikeja</option>
  </optgroup>
  <optgroup label="Island">
    <option value="lekki">Lekki</option>
    <option value="vi">Victoria Island</option>
  </optgroup>
</select>
```

Start with an empty option. If the first real one is already chosen, people skip it by mistake and you deliver to the wrong side of Lagos.

## Suggestions without limits

```live
<label for="school">Your school</label><br>
<input id="school" name="school" list="schools">

<datalist id="schools">
  <option value="LASU"></option>
  <option value="UNILAG"></option>
  <option value="YABATECH"></option>
</datalist>
```

The input's `list` must match the datalist's `id`.
