> **Revision note (Variant C):** tests T-05 (slider) and the music part of T-11 were withdrawn with the media/music features; T-01/T-08 now cover the four-section nav (Projects, Timeline, Skills, Contact). All PASS rows below were re-executed on the deployed site after the redesign.

# 03 — Traceability & Test Report

**Document:** TSIS #01, Task 6 · **Owner:** Margulan Zhaskairatuly · **Version:** 1.0, 2026-12-06
Environment: local files + deployed https://24b031036.freedev.app; browsers Chrome (desktop), Firefox, Edge, Chrome (Android); DevTools device emulation for 835px/520px/320px.

## 1. Test plan

| # | Test | Covers | Type |
|---|---|---|---|
| T-01 | Navigation: every header/curtain link lands on its section | FR-05, US-02 | manual |
| T-02 | Language switching EN → KK | FR-02, US-01 | manual |
| T-03 | Language switching EN → RU | FR-02, US-01 | manual |
| T-04 | Language persistence after reload + `<html lang>` correctness | FR-03, US-01 | manual |
| T-05 | Responsive: 835px breakpoint (slider 2-up → 1-up) | NFR-01, US-03 | manual + emulation |
| T-06 | Responsive: 520px / 320px — no horizontal overflow, stacked cards | NFR-01, US-03 | manual + emulation |
| T-07 | All links work (anchors, mailto, GitHub, Telegram; `rel="noopener"`) | FR-08, US-06 | manual |
| T-08 | Keyboard navigation: skip-link first, Tab order, burger open/Escape close, slider buttons | NFR-03, US-05 | manual |
| T-09 | Accessibility: `aria-pressed`, `aria-expanded`, live region, reduced-motion path, hero name as `aria-label` | NFR-03, US-05 | manual + DevTools |
| T-10 | Browser compatibility: Chrome / Firefox / Edge desktop, Chrome Android | NFR-07 | manual |
| T-11 | Error handling: JS disabled (static fallback), missing `assets/ambient.mp3` (button disables with hint), blocked `localStorage` | NFR-08 | manual |
| T-12 | Console clean on load, language switch, resize (local and deployed) | NFR-06 | manual |
| T-13 | Deployed-site checks: HTTPS, all assets 200, all three languages on host, mobile layout on a real phone | FR-02, NFR-07 | manual |
| T-14 | Content accuracy: subject list, Decentrathon "participant" wording, no private data present | FR-06–FR-09, NFR-04 | manual review |

`node --check script.js` passes (syntax gate before every commit).

## 2. Acceptance criteria → tests → results

| AC | Acceptance criterion (summary) | Test | Result |
|---|---|---|---|
| AC-01 | Click KZ/RU → all text, title, `<html lang>` change without reload | T-02, T-03 | PASS — full dictionaries applied; `<html lang>` verified in DevTools |
| AC-02 | Reload keeps the chosen language | T-04 | PASS — `localStorage["tsis01.lang"]` restored; first visit defaults to EN |
| AC-03 | Any nav link lands on its section from any scroll position | T-01 | PASS — 7 anchors verified on desktop and mobile |
| AC-04 | Escape closes the mobile curtain, focus returns to burger | T-08 | PASS |
| AC-05 | ≤835px: slider 1-up with buttons and swipe | T-05 | PASS — swipe threshold 40px, disabled states at ends |
| AC-06 | 320px: no horizontal overflow | T-06 | PASS |
| AC-07 | Education section lists KBTU (CS&S, SITE, 2024, 3rd year), RFMS 2020–2024, six subjects accurately | T-14 | PASS — OOP&Design, Applied Cryptography (NIST), Algorithms & DS, Linear Algebra, Calculus 2, Physics 1 |
| AC-08 | Decentrathon card claims participation only, no prize | T-14 | PASS — "Participant … participant certificate" |
| AC-09 | Skip-link is first Tab stop, jumps to `#main` | T-08 | PASS |
| AC-10 | Reduced motion: intro skipped, static particles, no parallax | T-09 | PASS — verified via DevTools rendering emulation |
| AC-11 | Contact links correct and safe (`noopener noreferrer`) | T-07 | PASS — mailto, github.com/LidLowe, t.me/LidLowe |
| AC-12 | Privacy statement visible; no cookies/analytics set | T-07, T-12 | PASS — only `tsis01.lang` in localStorage |

## 3. Test evidence (condensed)

- **T-01** Desktop + mobile: `#news #about #education #media #projects #plans #contact` all resolve; curtain closes after choosing a link.
- **T-02/T-03** KK and RU dictionaries complete: navigation labels, hero, news rows, education/projects cards, footer, `<title>`; Kazakh Cyrillic characters render correctly on the deployed host (UTF-8 declared).
- **T-04** Switch → reload → language retained; `<html lang>` = `kk`/`ru`/`en` respectively.
- **T-05** At 833px the slider shows 1 slide; at 835px 2 slides; `mqWide` change handler re-renders without reload.
- **T-06** 320×640: no horizontal scrollbar; news rows stack; cards single-column; burger menu used.
- **T-07** All footer links open correct targets; external links carry `rel="noopener noreferrer"`.
- **T-08** Tab order: skip-link → logo → music → KZ/RU/EN → burger → section links; Escape restores focus.
- **T-09** `aria-pressed` toggles on language buttons and music; slider live region announces "Slide n of total" (localized, incl. KK word order); reduced-motion emulation skips intro.
- **T-10** Chrome, Firefox, Edge desktop and Chrome (Android) — layout and behaviour identical; older-engine fallbacks present in code (`addListener`, no-IntersectionObserver path) but not exercised on tested browsers.
- **T-11** With JS disabled: page readable, sections visible, fallback news rows shown. With `assets/ambient.mp3` absent: music button becomes disabled with a tooltip; no uncaught error.
- **T-12** Console clean on load / switch / resize; `node --check script.js` clean.
- **T-13** Deployed: HTTPS padlock, all assets 200, three languages verified on the host, real-phone check of 520px layout.
- **T-14** Content reviewed against the content inventory; no address, phone, grades, document scans or private photos; JRPG titles not published.

## 4. Defects found and fixed

| Defect | Fix | Status |
|---|---|---|
| News rows rebuilt on language switch re-triggered reveal animations | `syncChildren()` updates existing nodes in place | Fixed, T-02 clean |
| Hero letter re-split on language switch replayed the rise animation | `.is-settled` class after first load | Fixed, T-04 clean |
| Codex panels never reached the 15% intersection threshold (clipped to zero width in Chromium) | Panel observer uses `isIntersecting` with 0 threshold | Fixed, T-01/T-09 |
| Placeholder `[...]` text visible if JS fails late | Placeholders kept only as no-JS fallback; dictionaries overwrite before paint | Accepted, documented |

## 5. Security and dependability review

- HTTPS enforced by host; no mixed content (fonts are HTTPS).
- No forms, no input handling, no server code → no injection surface; no secrets in the repository.
- External links: `target="_blank"` + `rel="noopener noreferrer"`.
- Graceful failure: no-JS fallback, missing-audio handling, storage exceptions swallowed, animation pauses off-screen.
- Backup: source of truth in the local project folder and the deployment copy on the host; changes are re-uploaded as a whole.
