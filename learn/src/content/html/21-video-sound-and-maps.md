---
title: Video, sound and maps
summary: '"Where exactly is your shop?" Eleven people asked that in one day.'
order: 21
level: 4
minutes: 6
hook: Alhaji's small phone and Amaka's big laptop are downloading the same giant photo. That's not fair.
challenge:
  task: Prepare the media for a shop page. The files are shop.mp4, shop.webp and jingle.mp3.
  start: |
    <h1>Visit our shop</h1>
  checks:
    - say: A video with controls and a size
      find: video[controls][width][height]
    - say: It shows a photo before playing
      find: video[poster="shop.webp"]
    - say: It does not play by itself
      find: video[autoplay]
      absent: true
    - say: It loads only the basics first
      find: video[preload="metadata"], video[preload="none"]
    - say: Sound with controls
      find: audio[controls]
    - say: A map or video from another site, with a title
      find: iframe[src^="https://"][title]
      title: 5
    - say: It waits until needed
      find: iframe[loading="lazy"]
quiz:
  - q: What does controls do on a video?
    options:
      - Shows play, pause and volume
      - Plays it by itself
      - Makes it load faster
    answer: 0
    why: Without controls, visitors may have no way to play or stop it.
  - q: You have a 10-minute video. What is usually the best choice?
    options:
      - Upload the file to your own site
      - Put it on YouTube and embed it
    answer: 1
    why: YouTube lowers the quality for slow networks and pays for the hosting.
  - q: What does an iframe do?
    options:
      - Speeds up the page
      - Shows another page inside yours
    answer: 1
    why: That is how YouTube videos and Google Maps appear on other websites.
  - q: Why add a title to an iframe?
    options:
      - So screen readers can say what it holds
      - To show a caption
      - It loads faster
    answer: 0
    why: Without a title, people hear only frame, with no idea what is inside.
---
"I'm at the car wash. Where are you?"

"Turn left after the car wash."

"There's no left here."

Bola had this conversation eleven times on Saturday. "We need a **map**," he said, "on the page."

## A window in your wall

You're not going to draw a map of Lagos. Google already has one. What you want is to cut a **window** in your page, so that people can look through it and see Google's map.

The window is called an **`<iframe>`**.

```live
<h2>My page</h2>
<iframe title="A small page inside" width="260" height="110"
  srcdoc="<h3>Hello from inside!</h3>"></iframe>
<p>Back on my page.</p>
```

See it? There's a small page living inside a bigger page. (Here we wrote the small one ourselves. Usually, it's somebody else's.)

Putting someone else's page in your window is called **embedding**. And you don't even have to write it:

- **Google Maps:** find the place, press **Share**, then **Embed a map**, and copy the HTML.
- **YouTube:** press **Share**, then **Embed**, and copy.

Then add two things that people always forget:

```html
<iframe
  src="https://www.youtube.com/embed/VIDEO_ID"
  title="A tour of our kitchen"
  width="560" height="315"
  loading="lazy"
  allowfullscreen>
</iframe>
```

- **`title`** says what's in the window, for the person who's listening and not looking.
- **`loading="lazy"`** says, "Don't open this window until somebody walks close to it." Maps are heavy.

> **One warning.** You're cutting a hole in your wall. Only look into houses you trust. If a stranger sends you some code and says "just paste this on your site", find out what it is first.

## Your own video

Iya Bola wanted a video of the rice bubbling. If it's short, you can put the file there yourself:

```html
<video src="rice.mp4" controls width="640" height="360" poster="rice.webp">
  Your browser can't play this video.
</video>
```

- **`controls`** gives people the play button. If you forget it, the video just sits there like a picture.
- **`poster`** is the photo they see before they press play.

"Can it start by itself?" she asked. "With the sound?"

Have you ever opened a page in a quiet class, and it started *shouting*? Everybody turned to look at you. That's `autoplay`. Don't do that to people. Most browsers will block it anyway.

Keep your own videos under about 20 seconds. If it's longer, put it on YouTube and make a window. YouTube is good at sending the right size to each phone, and it saves you a lot of trouble.

For sound, it's the same idea:

```html
<audio src="jingle.mp3" controls></audio>
```

## Do you really need it?

Bola wanted a map, two videos and a song. Amaka asked him, "What's each one *for*?"

- The map: people can't find the shop. **Needed.**
- The video of the rice: it makes people hungry. **One is enough.**
- The song?

"...I just like it," said Bola.

If one photo and one sentence can do the work, use those. They open faster, and they don't chop anybody's data.

<details class="think"><summary>Think about it: a school wants a 12-minute video of the principal's speech at the top of the home page. What do you suggest?</summary><p>Put it on YouTube, and show it in a window lower down the page, with loading="lazy". At the top, put what parents came for: fees, term dates and the phone number. The principal may not like it, but the parents will.</p></details>

<p class="keep"><b>Keep this one</b> An iframe is a window into another page. Give it a title and let it be lazy. Always add controls. Never shout at people with autoplay.</p>
