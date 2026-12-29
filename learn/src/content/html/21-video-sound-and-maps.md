---
title: Video, sound and maps
summary: Show a video or a map on your page without eating up all your visitor's data.
order: 21
level: 4
minutes: 12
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
## Your own video file

```html
<video src="shop-tour.mp4" controls width="640" height="360" poster="shop.webp">
  Your browser cannot play this video.
</video>
```

- `controls` shows the play and volume buttons.
- `poster` is the picture people see before they press play.
- The words inside appear only on browsers that can't play video.

Avoid `autoplay` with sound. It wastes data and embarrasses people in class. Most browsers block it anyway.

Keep your own files short, about 20 seconds or less. For anything longer, use YouTube.

## Sound

```html
<audio src="jingle.mp3" controls></audio>
```

## A page inside your page

An `<iframe>` is a window that shows another page. That's how you **embed** a YouTube video or a map:

```html
<iframe
  src="https://www.youtube.com/embed/VIDEO_ID"
  title="A tour of our shop"
  width="560" height="315"
  loading="lazy"
  allowfullscreen>
</iframe>
```

You don't need to write this yourself:

- **YouTube:** press Share, then Embed, and copy the code.
- **Google Maps:** search for the place, press Share, then Embed a map, and copy the HTML.

Then add two things yourself: a `title`, so screen readers can say what it is, and `loading="lazy"`, so it loads only when someone scrolls near it.

## Try an iframe

An iframe can also hold a page you write yourself, using `srcdoc`:

```live
<h2>My page</h2>
<iframe title="A small page inside" width="260" height="110"
  srcdoc="<h3>Hello from inside!</h3>"></iframe>
<p>Back on my page.</p>
```

> **Stay safe:** only embed pages you trust. If a stranger sends you code to paste into your site, find out what it does first.

## Do you need it?

A map helps when people must find your shop. A video helps when people must see how something works. If a photo and one sentence do the job, use those. They load faster.

## Your turn

Change the title, the size and the message inside this frame.

```live
<iframe title="Welcome" width="200" height="90"
  srcdoc="<p>Welcome to my shop</p>"></iframe>
```
