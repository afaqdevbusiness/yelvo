# Yelvo — Every Website You Need. All in One Place.

**Yelvo** is a hand-curated directory of useful websites built for **every internet user** — students, job seekers, freelancers, remote workers, entrepreneurs, creatives, parents, pet owners, hobbyists, and everyday browsers. Instead of searching across dozens of tabs or bookmark folders, Yelvo brings carefully checked websites together in one clean, fast, organized place.

- **Tagline:** Stop searching. Start discovering.
- **Audience:** Everyone — not just students. Anyone looking for trusted tools, platforms, and resources on the web.
- **Developer:** Muhammad Afaq — Co-founder of **Andro Nexa**
- **Status:** Live static web app (no build step, no accounts, 100% free to browse)

---

## Table of Contents

1. [Highlights & Features](#highlights--features)
2. [Project File Structure](#project-file-structure)
3. [CSS Architecture](#css-architecture)
4. [Getting Started](#getting-started)
5. [Routing & Navigation](#routing--navigation)
6. [Search System](#search-system)
7. [Data Structure & Counts](#data-structure--counts)
8. [All 46 Categories](#all-46-categories)
9. [Adding or Editing Content](#adding-or-editing-content)
10. [Tag Cleanup Rules](#tag-cleanup-rules)
11. [Design System & Typography](#design-system--typography)
12. [Transitions & Motion](#transitions--motion)
13. [Performance & Accessibility](#performance--accessibility)
14. [QA & Testing Checklist](#qa--testing-checklist)
15. [Troubleshooting](#troubleshooting)
16. [Tech Stack & Credits](#tech-stack--credits)
17. [License & Author](#license--author)

---

## Highlights & Features

- **For every user:** Built for students, job seekers, freelancers, professionals, families, hobbyists, and everyday internet users.
- **46 curated categories** covering work, learning, AI, finance, health, home, pets, travel, media, science, gaming, and more.
- **900+ hand-checked websites** (520+ core + up to 400 added via `data-extra.js`; counts update dynamically everywhere).
- **Instant search:**
  - Header search bar and hero search bar stay in sync.
  - Dedicated local search inside every category page.
  - Searches website name, description, category name/description, and hidden tags.
- **Modern glass card UI:**
  - Website cards feature favicon tile, `Popular` badge (when featured), domain pill, category pill, clean title & description, and full-width CTA pill.
  - Cluttered `#tag` pills are hidden from cards visually but still used for search matching.
  - Category cards feature a yellow icon tile, dynamic site count pill, popular site preview chips, and `Explore collection →` footer.
- **Centered category pages:**
  - Giant uppercase poster title, pill back button, category badge, description, meta count pill, and centered search bar.
  - Always opens from the **very top** of the page when switching categories.
- **FAQ / Help Center (`#/faq`):**
  - Giant `Got questions?` poster header.
  - Live FAQ search, topic filter pills (`All questions`, `General`, `Using Yelvo`, `Directory`), animated accordion cards, quick-fact stat tiles, and bottom CTA banner.
- **Modern About section:**
  - Giant `Stop searching. Start discovering.` poster heading.
  - Dynamic highlights (categories count, websites count, 100% free).
  - Dark developer profile card for Muhammad Afaq / Andro Nexa.
- **Smooth, fast transitions:**
  - GPU-only `opacity` + `translate3d` page entrance (no heavy blur or View Transition snapshot lag).
  - Staggered card reveal on page enter only (not while typing in search).
  - Snappy press-scale feedback and pointerdown tap ripples on cards, buttons, FAQ items, and nav links.
  - Full `prefers-reduced-motion` support.
- **No accounts or sign-ups:** Opens sites directly in a new tab.
- **Fully responsive:** Works on desktop, tablet, and mobile down to small screens.
- **Hover dropdown menu:** Minimal sticky header with dropdown navigation on the left and search on the right.

---

## Project File Structure

All files live in a single clean project folder. There are **no separate split READMEs** — this single `README.md` holds all documentation.

```text
yelvo/
├── index.html                  # Single HTML entry point
├── README.md                   # Complete documentation (this file)
├── assets/
│   └── favicon.svg             # Site favicon
├── css/
│   ├── styles.css              # Base design system, layout, variables, responsive rules
│   ├── enhancements.css        # Solid white bg, glass cards, giant headings, category/FAQ/About UI
│   └── transitions.css         # Fast page transitions, staggered reveals, tap ripples, press states
└── js/
    ├── data.js                 # Core window.YELVO data (original categories + websites)
    ├── data-extra.js           # +20 categories, +400 websites, dedupe, banned-tag cleanup
    └── app.js                  # Icons, rendering, hash router, search, events, ripples, fallbacks