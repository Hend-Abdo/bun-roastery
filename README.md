# BUNNA Roastery

A responsive, bilingual (Arabic RTL / English LTR) specialty coffee roastery website built with semantic HTML5, modern CSS custom properties, and zero-dependency Vanilla JavaScript. Ready for GitHub Pages and Netlify.

## What Changed in the Editorial Redesign

- Full-viewport cinematic hero reel across four bespoke shots with Ken Burns camera motion, chapter progress bars, pause/play control, and automatic support for dropping in `assets/hero-film.mp4`.
- Transparent overlay header that transitions smoothly to matte chalk on scroll, using a balanced three-column layout.
- Refined typography pairing `IBM Plex Sans Arabic`, `Inter`, and `Cormorant Garamond`.
- Sharp architectural catalog cards with clean origin/process metadata, hairline roast meters, and live EGP pricing.
- Minimal brew lab with underline method tabs, exact ratio calculator, and a live progress bar timer.
- Removed em-dashes, en-dashes, and filler bullet characters across UI copy and documentation.

## Deploy an Optional Real Hero Video

If you want real live-action filmed footage in the hero background, place a compressed H.264 MP4 (under 6 MB, 1080p, muted) at `assets/hero-film.mp4` and set `HERO_VIDEO_URL = "assets/hero-film.mp4"` in `app.js`. Keeping it empty avoids unnecessary 404 requests while using the animated hero reel.

## Structure

```text
bunna-coffee/
├── assets/
│   ├── bar.jpg
│   ├── beans.jpg
│   ├── drinks.jpg
│   ├── espresso.jpg
│   ├── hero.jpg
│   └── roaster.jpg
├── index.html
├── styles.css
├── app.js
├── netlify.toml
└── README.md
```

## Live Deployment

- GitHub Pages: `https://hend-abdo.github.io/bunna-roastery/`
- Netlify: import the repository and `netlify.toml` handles publishing, caching, and security headers automatically.
