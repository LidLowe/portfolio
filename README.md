# Margulan Zhaskairatuly — Personal Portfolio (TSIS #01)

One-page personal portfolio for the Software Engineering TSIS #01 assignment (KBTU, SITE).
Static site: plain HTML/CSS/JS, no build step, no frameworks, no backend. Deployed to InfinityFree.

- **Public URL:** https://24b031036.freedev.app (HTTPS)
- **Languages:** Kazakh (kk), Russian (ru), English (en) — full content in all three, switchable from every section
- **Design:** "Teikoku" — dark coal/burgundy palette, gold hairlines, original SVG sigil emblem, blood-fill intro animation (skippable, once per session), film-grain texture, gold-dust particles

## Structure

```
index.html      # markup: hero → projects → timeline → skills → contact
style.css       # design tokens in :root, BEM-ish classes, 835px/520px breakpoints
script.js       # i18n dictionary (kk/ru/en), renderers, intro, dust canvas, custom scrollbar
assets/         # favicon
docs/           # requirements, design (incl. Mermaid UML), traceability, privacy, reflection, AI evidence
01_Report.pdf   # assembled submission report
04_Demo.txt     # launch evidence: URL, commit, limitations
```

## Run locally

Open `index.html` in a browser — no server needed. Ctrl+Shift+R to bypass cache.
To see the intro again: DevTools → Application → Session Storage → delete `tsis01.intro`.

## Deploy (InfinityFree)

Upload `index.html`, `style.css`, `script.js` and `assets/favicon.png` into `htdocs/`
via File Manager or FTP. Clear the hosting cache if an old version shows (`?i=1` refresh).

## Notes

- The intro is skipped automatically under `prefers-reduced-motion` and is shown once per browser session.
- No cookies, no analytics; the selected language is stored in localStorage only.
- All shared emblem art is an original SVG drawn for this site (inspired by gothic metal aesthetics; no third-party artwork is copied).
