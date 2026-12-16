# Lumen — AI Writing Assistant (HTML / CSS / JS)

A frontend-only landing page for **Lumen**, a fictional AI writing assistant that turns rough notes into clear emails, summaries, and study material — built with a **Neo-Brutalist** design system and zero external frameworks.

## Features

- **Live Hero Typing Workbench:** Streams messy rough notes into clear writing with a manual example switcher (`Next example`).
- **Simulated Chat Demo:** Prompt buttons trigger a user bubble, 3-dot typing indicator, word-by-word response streaming (with async cancellation tokens to prevent overlapping text), and a one-click copy button.
- **4 Tool Cards & 3-Step Workflow:** `Summarize`, `Rewrite`, `Translate`, and `Brainstorm` cards with hover icon animations, plus `Paste → Choose a tone → Get the result`.
- **Interactive Pricing Toggle:** Monthly and Yearly (`-20%`) billing switch updating Free, Pro, and Team plan pricing dynamically.
- **Testimonials Carousel & Single-Open FAQ:** Rotating quote carousel with arrow/dot navigation and a native `<details>` accordion.
- **Light & Dark Themes:** Warm drafting paper light mode and high-contrast dark mode (`localStorage` persisted), plus a UI-only email signup form.

## Structure

- `index.html` — Semantic HTML5 sections and ARIA landmarks
- `styles.css` — Neo-Brutalist design tokens, Light/Dark themes, and responsive Grid layouts
- `app.js` — Modular vanilla JavaScript controllers

## Run Locally

Open `index.html` directly in a browser, or serve the folder with any static server:

```bash
python -m http.server 8080
```

## Deploy

Ready for static hosting on **GitHub Pages**, **Netlify**, or **Vercel** with no build step required.
