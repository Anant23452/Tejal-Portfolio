# Tejal — Visual Diary

A cinematic photo-interface prototype built with React and Vite, Three.js/WebGL, GSAP, Locomotive Scroll, and Howler.

## Run locally

Use Node.js 24:

~~~sh
git clone https://github.com/Anant23452/Tejal-Portfolio.git
cd Tejal-Portfolio
npm ci
npm run dev
~~~

Open the URL printed by Vite.

~~~sh
npm run build
npm run preview
~~~

## Content and structure

- [src/App.jsx](src/App.jsx): page composition and copy.
- [src/data/moments.js](src/data/moments.js): gallery-card content.
- [public/images](public/images): supplied photo assets.
- `public/music/favorite.mp3`: optional music file to supply locally.

The visitor must interact with the page before audible playback. If the optional music file is absent, add an appropriately licensed file or keep the music feature disabled.

Sections include the hero, layered photo layouts, a horizontal memory rail, detail/editorial views, a music section, and an ending/replay.

## Privacy and scope

This project was designed as a personal/local photo prototype. Keep the subject's permission for any public use of their images, and retain rights/credit for music and other third-party media. There is no account-based access control in this frontend; a public deployment is not a private photo store.

## Validation and next work

The package includes build/preview scripts but no automated test suite. Check touch/keyboard navigation, audio controls, reduced motion, image loading, and the fallback when WebGL is unavailable before sharing a new version.
