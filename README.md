# Yelvo

Yelvo is a simple website directory for students, job seekers, freelancers, and self-learners. Browse categories, search by name or topic, and open the site you need.

Developed by Muhammad Afaq.

Suggested domain: yelvo.app (availability is not guaranteed).

## Run it on your computer

1. Unzip this folder.
2. Open `index.html` in Chrome, Edge, Firefox, or Safari.

No install, server, or database is required. Search, categories, and links all work from the files in this folder.

If a browser blocks local scripts, open the folder with any simple static server, then visit the address it prints. For example, if you have Python installed:

```bash
python -m http.server 5500
```

Then open http://127.0.0.1:5500

## Add, edit, or remove a website

Open `js/data.js`. Every website is one object inside `websites`.

```js
{
  name: "Example",
  url: "https://example.com/",
  description: "A short sentence about why it is useful.",
  category: "learning",
  tags: ["learning", "example"],
  favicon: "",
  featured: false
}
```

- `category` must match a category `id` in the same file.
- `tags` are extra words search should match.
- `featured: true` places the site in Popular Websites.
- `favicon` can stay `""`. Yelvo will load the site’s official icon. You can paste a direct image URL if you prefer.

Save the file and refresh the page.

## Add or change a category

In `js/data.js`, edit the `categories` array.

```js
{
  id: "writing",
  name: "Writing & Research",
  description: "Tools for essays, citations, and drafts."
}
```

Use the new `id` as the `category` on any websites that belong there. To remove a category, delete it and move or delete its websites.

## Change the design and colors

Open `css/styles.css` and edit the variables at the top:

| Variable | Role |
| --- | --- |
| `--yellow` | Accent, icon tiles, highlight |
| `--ink` | Text, headings, primary buttons |
| `--bg` | Page background |
| `--soft` | Secondary surfaces |
| `--line` | Borders |
| `--muted` | Secondary text |

Fonts are loaded from Google Fonts in `index.html` (Syne for headings, Outfit for text).

## Project files

- `index.html` — page shell
- `css/styles.css` — layout and visual design
- `js/data.js` — categories and websites
- `js/app.js` — search, navigation, and cards
- `assets/favicon.svg` — browser icon and logo mark

External links open in a new tab.
