# AGENTS.md — instructions for AI agents working on this repository

## Scope

This repository is a **single-page personal portfolio** (TSIS #01, KBTU Software Engineering). It contains exactly:

- `index.html` — the one page, semantic HTML, inline SVG sprite with the emblem (`#sigil-path`).
- `style.css` — all presentation; design tokens in `:root`; breakpoints at **835px** and **520px**.
- `script.js` — i18n dictionary (KK/RU/EN) plus all behaviour, wrapped in one IIFE, ES5-safe, no dependencies, no globals.
- `assets/` — favicon (no audio in Variant C; the music toggle was removed in the audit).

Do **not** introduce frameworks, package managers, build tools, external JS libraries, or additional pages. Do not add a backend. Do not change contact data, project claims (Decentrathon is *participation*, no prize) or the privacy footer text without explicit instruction.

## Conventions

- **CSS**: BEM class names (`block__element--modifier`, e.g. `bar__logo`, `chip-link`). All colors, timings and font stacks live as custom properties in `:root`; no hardcoded magic values outside it. Breakpoints: `min-width: 835px` (2-up slider, desktop layout), `520px` (mobile compaction).
- **JS**: ES5-safe only — `var`, function expressions, no arrow functions, no `const`/`let`, no template literals, no optional chaining. Guard optional APIs (`IntersectionObserver`, `ResizeObserver`, `matchMedia.addEventListener`) with feature checks. Every storage/localStorage access wrapped in `try/catch`.
- **i18n**: all user-visible strings — including `aria-label`s and `<title>` — come from the `I18N` dictionary via `data-i18n` / `data-i18n-attr`. Never hardcode new visible text in HTML beyond the no-JS fallback; add it to all three languages (`en`, `ru`, `kk`) at once.
- **HTML**: semantic landmarks (`header`, `main`, `nav`, `footer`, `section` with `aria-labelledby`). The emblem is reused through `<use href="#sigil-path">`; decorative SVGs get `aria-hidden="true" focusable="false"`.
- **Accessibility invariants**: skip-link to `#main`; `aria-pressed` on toggle buttons (language, music); `aria-expanded`/`aria-controls` on the burger; `prefers-reduced-motion` collapses every animation (CSS) and JS gates (intro, particles, parallax).
- **Content policy**: only truthful, already-approved content from the content inventory. Never publish home address, phone, grades, document scans, or private photo material.

## Commands

```sh
# view the site — just open the file in a browser
start index.html        # Windows (mac: open index.html, linux: xdg-open index.html)

# syntax check the JavaScript
node --check script.js
```

There is no build, no install, no test runner. Verification is manual, per the traceability table in `docs/03-traceability.md`.

## Acceptance criteria

1. **Three languages** — KK, RU, EN fully translated and consistent: navigation, buttons, validation/status strings, `<title>` and meta description; `<html lang>` updates on switch; choice persists in `localStorage`.
2. **Responsive** — usable at desktop, tablet and phone; breakpoints honoured at 835px (slider 2-up → 1-up) and 520px; no horizontal overflow at 320px width.
3. **Accessibility** — skip-link present and functional; language buttons expose `aria-pressed`; burger exposes `aria-expanded`; with `prefers-reduced-motion: reduce` nothing animates (intro skipped, particles static); keyboard navigation reaches all interactive elements; hero name exposed to screen readers as one string, not letters.
4. **No console errors** — clean DevTools console on load, on language switch, and on resize; missing ambient track degrades to a disabled button with a title hint, not an error.
5. **No-JS fallback** — with JavaScript disabled the page remains a readable static document.
6. **Deployability** — the directory uploads unchanged to InfinityFree `htdocs` and works over HTTPS; no external dependencies except Google Fonts.
