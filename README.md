# Margulan Zhaskairatuly — Personal Portfolio (TSIS #01)

One-page personal portfolio website for the Software Engineering TSIS #01 assignment (KBTU, SITE). Static site: no build step, no framework, no backend. Deploys as-is to InfinityFree.

- **Public URL:** https://24b031036.freedev.app
- **Stack:** vanilla HTML + CSS + ES5 JavaScript
- **Languages:** Kazakh (KK), Russian (RU), English (EN) — switchable from the header, choice persisted in `localStorage`

## Architecture

```
tsis01/final/
├── index.html      # single page, semantic sections, SVG sprite with the emblem
├── style.css       # all styles; design tokens in :root; breakpoints 835px / 520px
├── script.js       # i18n dictionary (KK/RU/EN) + all behaviour, IIFE, no globals
├── assets/         # favicon, ambient track (optional)
└── docs/           # requirements, design, traceability, privacy, reflection
```

How the pieces fit:

1. **i18n** — `script.js` holds a `I18N` object with `en`, `ru`, `kk` dictionaries. Every translatable node in `index.html` carries `data-i18n="key"` (and optional `data-i18n-attr="aria-label"`). `setLang()` rewrites text, updates `<html lang>`, `aria-pressed` on language buttons and re-renders list sections (`news.items`, `education.items`, `projects.items`).
2. **Intro ("blood rite")** — pure CSS animation (blood fills the SVG emblem via `clipPath`, overflows, floods the screen); JS only places the name letters and ends the sequence after ~3.9 s. Skipped entirely under `prefers-reduced-motion` or when landing on a `#hash` link.
3. **Canvas particles** — "gold dust" in the hero; pauses off-screen (IntersectionObserver) and renders one static frame under reduced motion.
4. **Custom scrollbar** — right-edge rail with a draggable thumb, desktop pointers only (`hover/pointer` media query); native scrollbar remains functional.
5. **Progressive enhancement** — `script.js` adds `class="js"` to `<html>` before first paint; without JS the page is a fully readable static document (news/cards fall back to the markup in `index.html`).

## Open locally

No build or server required.

1. Open `index.html` in any modern browser (double-click it).
2. Expected: intro animation plays, then the hero appears; language buttons KZ / RU / EN in the header work.

Optional sanity check of the JavaScript syntax:

```sh
node --check script.js
```

## Deploy to InfinityFree

1. Create a free InfinityFree account and a free subdomain (e.g. `24B031036.freedev.app`). Do not buy anything.
2. Open the **File Manager** (or use FTP) inside the control panel.
3. Navigate to the `htdocs` folder of the subdomain.
4. Upload `index.html`, `style.css`, `script.js` and the `assets/` folder. Keep the file names and structure exactly as in the repository (the host is case-sensitive on Linux).
5. Open `https://<your-subdomain>/` and verify: HTTPS works, all three languages switch, all sections scroll, no missing assets (browser DevTools console is clean).

Known hosting limitations: no server-side code needed (none used), InfinityFree serves static files fine; assets loaded from Google Fonts require an internet connection.

## i18n dictionary structure

```js
var I18N = {
  en: { "meta.title": "...", "nav.news": "NEWS", "news.items": [[date, title, tag], ...], ... },
  ru: { ... },
  kk: { ... }
};
```

- Flat key naming: `section.element` (`nav.news`, `about.p1`, `footer.mailLabel`).
- Lists are arrays of arrays: `[title, text, tag?]` for cards, `[date, title, tag]` for news; renderers rebuild them on `setLang()` without re-animating.
- Placeholders: `"Slide {n} of {total}"` resolved by `fmt()` (note KK word order differs — handled per language).
- Fallback: a missing key in `ru`/`kk` falls back to `I18N.en` via `t()`.
- The selected language is stored in `localStorage` under `tsis01.lang` and restored on load.

## Documentation

- [docs/01-requirements.md](docs/01-requirements.md) — FR/NFR, user stories, backlog, iterations
- [docs/02-design.md](docs/02-design.md) — sitemap, wireframes, architecture, design decisions, UML
- [docs/03-traceability.md](docs/03-traceability.md) — AC → test → result
- [docs/04-privacy-ethics.md](docs/04-privacy-ethics.md) — risk assessment and content classification
- [docs/05-reflection.md](docs/05-reflection.md) — reflection
