# TEIKOKU — personal portfolio (TSIS #01)

Single-page portfolio: dark imperial-gothic design, blood-rite intro, trilingual
(Kazakh / Russian / English). Plain HTML + CSS + vanilla JS — no frameworks,
no build step. Deploys as static files to any shared hosting (e.g. InfinityFree):
upload `index.html`, `style.css`, `script.js` and the `assets/` folder as-is.

## Files

```
index.html    markup; every text node carries data-i18n and has static EN fallback content
style.css     design tokens + all styling; intro choreography lives here
script.js     i18n dictionary (I18N), renderers, intro orchestration, canvas dust,
              nav curtain, slider, custom scrollbar, parallax, music toggle
assets/
  favicon.png          site icon (sigil motif)
  ambient.mp3          ← add your own file here (see Music below)
```

## Music

The ♪ button in the header plays `assets/ambient.mp3` (loop, volume .35,
`preload="none"`). Playback starts only on user click — nothing autoplays.

Use a **royalty-free** track and keep its license with the project, for example:

- "Ethereal Vistas" / APM/Monstercat royalty-free catalogue, or
- any track from https://pixabay.com/music/ (Pixabay Content License — free for
  commercial use, no attribution required) or https://freepd.com/ (CC0/public domain).

Recommended: a dark-ambient/symphonic piece ~2–4 MB, MP3 128–192 kbps.
If the file is missing, the button disables itself and shows a tooltip —
the site works fine without it.

## Content

All copy is placeholder (`[...]`) and lives in the `I18N` dictionary at the top
of `script.js` — edit the three language blocks there. Contact links are set in
the `CONTACT` object just below it. The selected language is stored in
`localStorage` under `tsis01.lang`.

## Accessibility notes

- Skip-link, aria-labels on icon buttons, `aria-pressed`/`aria-expanded` state,
  visible gold focus rings, correct `<html lang>` switching.
- Under `prefers-reduced-motion: reduce` the intro, reveals, parallax and dust
  are all disabled; the page opens directly, fully readable.
- Without JavaScript the page is a complete static document in English.

## Browser support

Modern Chromium/Firefox/Safari. Works from `file://` directly; the only network
requests are Google Fonts and the audio file (relative paths otherwise).
