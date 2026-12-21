# Edmar Beatingo · Portfolio

Live at **https://edmarbeatingo.github.io**

I’m an experienced Industrial Engineer, Microsoft Certified Azure Data Scientist Associate, and DataCamp Certified AI Engineer Associate, actively transitioning into data-driven roles through continuous upskilling in AI, data science, and analytics. Certificates are in [CERTIFICATIONS](CERTIFICATIONS/).

## About this site

A fast, single-page portfolio for recruiters: introduction, projects, CV, credentials, pitch deck, affiliations and contact. Plain HTML, CSS and JavaScript, so it runs free on GitHub Pages with no build step.

## Personalize it (only one file)

Edit **`content.js`**. Every word on the site comes from there.

- Anything marked `[PLACEHOLDER]` or `(guess…)` is sample text. On the site it shows with a dashed orange outline until you replace it, so you can see what is left.
- Set `show: false` on a section to hide it.
- Change the brand color with `site.accent`.

## Add your files

| What | Where | Then set in content.js |
|---|---|---|
| Profile photo (square, ~600px) | `assets/img/profile.jpg` | `profile.photo` |
| CV PDF | `assets/docs/cv.pdf` | `profile.cvPdf` |
| Pitch deck PDF (optional) | `assets/docs/pitch-deck.pdf` | `pitch.pdf` |
| Project images, badges, logos | `assets/img/` | `image`, `badge`, `logo` |

## Preview

Open `index.html` in a browser. No server needed.

## Publishing

This repository is served by GitHub Pages (Settings → Pages → branch `main`, folder `/ (root)`). Edit `content.js` on GitHub (pencil icon) and commit; the site refreshes in about a minute.

## Recruiter-friendly features

- Quick-scan hero: availability, headline, location, work modes and key numbers.
- Projects written as Problem → Action → Result, filterable by area, with links to code.
- Credentials with one-click "Verify" links.
- Built-in pitch deck slides (arrow keys work) plus optional PDF.
- "Print this page" produces a clean CV layout.
- Light and dark theme, mobile menu, keyboard accessible.
