# Tejal — Visual Diary

A private, cinematic photo experience built with React + Vite, Three.js/WebGL, GSAP ScrollTrigger, Locomotive Scroll, and Howler.

## Run

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Add her favorite song

Put an audio file at:

```text
public/music/favorite.mp3
```

The browser requires a user interaction before audible playback, so the visitor taps **Enter experience** or the floating music control first.

## Photos included

All current photos supplied in this conversation are copied into `public/images/` and already wired into animated sections.

## Privacy

This project is intended as a private/local prototype. If the photos came from a private social account, get the subject's permission before publishing them on a public URL.

## Main sections

1. Golden Hours hero
2. Quiet Places layered parallax layout
3. Horizontal interactive memory rail
4. Eyes/detail cinematic section
5. Music/vinyl section
6. Traditional/modern editorial section
7. Minimal ending/replay

## Customize text

Edit `src/App.jsx`.

## Customize gallery cards

Edit `src/data/moments.js`.
