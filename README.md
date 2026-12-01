# Northlight Studio: a static site template with four real pages

[![checks](https://github.com/volex960/northlight-studio/actions/workflows/checks.yml/badge.svg)](https://github.com/volex960/northlight-studio/actions/workflows/checks.yml) [![license](https://img.shields.io/badge/license-MIT-blue.svg)](#licence)

A complete small-business website: home, work, studio and contact, plus a 404. No build step, no framework, no dependencies. Open `index.html` and it works; push it to GitHub Pages and it is live.

![Home page](screenshot.png)

## What is here

| File | Page |
| --- | --- |
| `index.html` | Home: positioning, three services, proof, testimonial, call to action |
| `work.html` | Three case studies with the problem, the work and the result |
| `about.html` | How the studio works, what it costs, four principles |
| `contact.html` | Enquiry form that hands off to the visitor's mail client |
| `404.html` | Not-found page, wired for GitHub Pages |
| `assets/style.css` | The whole design: tokens, layout, dark mode, print |
| `assets/main.js` | 27 lines: mobile menu, current year, contact hand-off |

## Why it is built this way

- **No build step.** What you edit is what the browser runs. There is nothing to install, nothing to update, and nothing to explain to whoever inherits the site.
- **One stylesheet.** Design tokens live in `:root`, so the palette, radius and type scale change in one place. Dark mode is `prefers-color-scheme`, not a toggle that has to be stored.
- **Real copy, not lorem ipsum.** The pages are written as a working example: a studio that explains its prices. Replace the words, keep the structure.
- **Accessible by construction.** One `h1` per page, labelled navigation, visible focus rings, a skip link in the markup pattern, form labels tied to inputs, and colour pairs that pass contrast in both themes.
- **Prints properly.** The print stylesheet drops the header and footer so a case study prints as a document.

## Deploy

**GitHub Pages:** push the repository, then Settings → Pages → Source: *Deploy from a branch* → `main` / `root`. The included `.nojekyll` keeps asset paths as they are.

**Any static host:** upload the folder. Netlify, Cloudflare Pages and S3 all work with no configuration.

**Locally:** open `index.html`, or serve it if you want clean 404 behaviour:

```bash
python3 -m http.server 8000
```

## Making it yours

1. Replace the name, logo mark and copy.
2. Set the accent in `assets/style.css` (`--accent` and `--accent-ink`).
3. Point the contact form at your own endpoint. By default it opens a `mailto:`; swap the handler in `assets/main.js` for a `fetch` to your form service if you prefer.
4. Update the `mailto:` and phone number in `contact.html` and the footer.

## Licence

MIT © 2026 Ahmed El Ghazaly. See [LICENSE](LICENSE). The copy is original and yours to replace.

## Checks

`node scripts/check-links.mjs` walks every page and reports what a visitor or a crawler would trip on: an internal link to a file that is not there, a `#fragment` with no target, an image without `alt`, a page missing its title, description or single `h1`, an `<html>` without `lang`. It runs in CI on every push. No dependencies, about 120 lines.

```bash
node scripts/check-links.mjs        # "5 pages checked, no problems."
```
