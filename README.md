# Kwaku Twimasi (KT) | Portfolio

My personal portfolio website, made for my first-year web design capstone.
It is built with plain **HTML, CSS and JavaScript** (no frameworks).

## Pages

| Page | What is on it |
|---|---|
| `index.html` | Hero intro with a typing effect, what I'm up to, featured projects |
| `about.html` | Bio, skills, education and leadership timeline, hobbies |
| `projects.html` | ARSRC website, alien game, robotics, ESP32 Peekaboo and more, with filter buttons |
| `contact.html` | Contact details and a message form with validation |

## Features

- Same navigation bar on every page, with the current page highlighted
- Responsive layout using Flexbox and CSS Grid, with a hamburger menu on phones
- Dark mode that is remembered with `localStorage`
- Project filter (All / Web / Robotics / Games)
- Contact form validation with error messages
- Typing effect in the hero, back-to-top button, footer year set by JavaScript
- Accessibility: alt text, labelled inputs, skip link, focus outlines and ARIA attributes

## Folder structure

```
.
├── index.html
├── about.html
├── projects.html
├── contact.html
├── style.css
├── script.js
└── images/
    ├── profile.jpg
    ├── favicon.svg
    └── projects/
```

## How to run it

No installs needed. Open `index.html` in a browser, or use the
Live Server extension in VS Code.

## Colours

| Name | Hex |
|---|---|
| Navy | `#0b1f3a` |
| Blue | `#1d4ed8` |
| Mid blue | `#3b82f6` |
| Sky | `#38bdf8` |
| Pale blue | `#eff6ff` |

Font: [Poppins](https://fonts.google.com/specimen/Poppins) from Google Fonts.

## Deploying

The site can be hosted for free on Vercel or Netlify: sign in with GitHub,
import this repository and press Deploy. No build settings are needed.

## What I learned

- Planning a site across several pages and keeping the nav the same everywhere
- Using CSS variables so dark mode only needs a few lines
- Flexbox for rows of things and Grid for cards
- Selecting elements and handling events in JavaScript
