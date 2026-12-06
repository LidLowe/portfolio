> **Revision note (Variant C, post-supervision):** the page was restructured after the audit — News/About/Media sections were merged or removed; the scope below now maps as: FR-02 hero, FR-05 education (Timeline section), FR-06 subjects (Skills chips), FR-07 projects/hobby cards, FR-08 contact; FR-10 (music toggle) and the media slider were cut as low-value/high-risk and are marked withdrawn.

# 01 — Requirements Baseline & Agile Plan

**Document:** TSIS #01, Task 1 · **Owner:** Margulan Zhaskairatuly · **Version:** 1.0, 2026-12-06

## 1. Project scope

- **Product:** one-page personal portfolio website, static, three languages (KK/RU/EN), deployed to InfinityFree (`24b031036.freedev.app`).
- **Audience:** course instructor and TAs (primary); classmates, potential employers and hackathon organisers (secondary).
- **User goals:** quickly assess who the author is, what he studies, what he has built, and how to contact him — on desktop or phone, in any of the three languages.
- **In scope:** hero with intro animation, news, about, education, media slider, projects, future plans, contact footer, language switching, basic a11y and responsiveness.
- **Out of scope (exclusions):** authentication/login, backend or database, comments, analytics, cookies, extra languages beyond KK/RU/EN (encouraged by the brief, deliberately deferred), photo galleries with real photographs (photos not yet available — placeholder frames).

## 2. Functional requirements

| ID | Requirement |
|---|---|
| FR-01 | The site shall present a hero section with the owner's name, a short tagline (major + university) and a decorative emblem. |
| FR-02 | The site shall provide a language switcher (KZ / RU / EN) in the header, reachable at all times; switching shall update all visible text, `aria-label`s, `<title>`, meta description and `<html lang>` without a page reload. |
| FR-03 | The selected language shall be persisted in `localStorage` and restored on the next visit; first visit defaults to English. |
| FR-04 | The site shall contain sections: NEWS (dated, tagged news rows), ABOUT (bio + photo placeholder), EDUCATION (KBTU, RFMS Almaty, completed subjects), MEDIA (slider), PROJECTS (FocusWithAI, Decentrathon 6.0, hardware workshop), FUTURE PLANS, CONTACT. |
| FR-05 | Every section shall be reachable by one-click navigation from the header (anchor links) and the header shall provide a link back to top. |
| FR-06 | The EDUCATION section shall list completed subjects with accurate descriptions: OOP and Design; Applied Cryptography (symmetric/asymmetric/hash algorithms implemented per NIST standards); Algorithms and Data Structures; Linear Algebra for Engineers; Calculus 2; Physics 1. |
| FR-07 | The PROJECTS section shall describe FocusWithAI (AI focus tracker using Gemini Live), Decentrathon 6.0 (Support Copilot by Grand Mobile track, **participant** — no prize claimed) and the hardware workshop (laptop repair/soldering). |
| FR-08 | The CONTACT footer shall provide working links: email (mailto), GitHub (`github.com/LidLowe`), Telegram (`t.me/LidLowe`), each opening safely (`rel="noopener noreferrer"`). |
| FR-09 | The CONTACT footer shall display a short privacy statement. |
| FR-10 (withdrawn) | ~~Music toggle~~ — removed in audit: no licensed track available; a stubbed player was rejected as fake UI. Original line: `assets/ambient.mp3`; if the file is missing, the button shall disable itself with an explanatory hint instead of an error. |

## 3. Non-functional requirements

| ID | Requirement |
|---|---|
| NFR-01 | **Responsiveness:** usable layouts at desktop, tablet and mobile; breakpoints at 835px (slider 2-up → 1-up) and 520px (mobile compaction); no horizontal scrolling at 320px. |
| NFR-02 | **Usability:** a first-time visitor reaches any section in one navigation action; language switching is discoverable from any scroll position. |
| NFR-03 | **Accessibility:** skip-link to `#main`; `aria-pressed` on toggle buttons; `aria-expanded`/`aria-controls` on the menu; full keyboard operability; screen-reader-safe hero name; `prefers-reduced-motion` disables all animation. |
| NFR-04 | **Privacy:** no cookies, no analytics, no tracking; the only stored item is the language preference in `localStorage`; no private identifiers (address, phone, grades, document scans) published. |
| NFR-05 | **Performance:** static assets only; no frameworks; the page renders meaningful content without JS; animations pause when off-screen; total first paint not dominated by scripts (script is ~50 KB, no downloads besides fonts). |
| NFR-06 | **Maintainability:** BEM class naming; design tokens as CSS custom properties in `:root`; ES5-safe, dependency-free JS in one IIFE; all translatable strings centralised in the `I18N` dictionary. |
| NFR-07 | **Portability/deployment:** the site uploads as plain files to InfinityFree `htdocs` and works over HTTPS with no server-side requirements. |
| NFR-08 | **Security:** external links use `rel="noopener noreferrer"`; no secrets, API keys or credentials anywhere in the source; graceful degradation (no-JS fallback, missing audio handled). |

## 4. User stories and acceptance criteria

**US-01 — Read a language-native portfolio.**
As a Kazakh- or Russian-speaking visitor, I want to read the whole site in my language so that I understand every detail without effort.
- AC-01 (Given) the site is open in any language (When) I click "KZ" or "RU" (Then) all visible text, `<title>` and `<html lang>` change to that language without reload.
- AC-02 (Given) I switched to RU (When) I reload the page (Then) the site opens again in RU.

**US-02 — Navigate in one click.**
As a visitor, I want to jump to any section from a fixed header so that I never scroll blindly.
- AC-03 (Given) the page is at any scroll position (When) I click a navigation link (Then) the viewport lands on that section.
- AC-04 (Given) the mobile menu is open (When) I press Escape (Then) the menu closes and focus returns to the burger button.

**US-03 — Use the site on a phone.**
As a mobile visitor, I want a layout fitted to my screen so that nothing is cut off or microscopic.
- AC-05 (Given) viewport ≤ 835px (When) the MEDIA section is visible (Then) the slider shows one slide per view with working prev/next and swipe.
- AC-06 (Given) a 320px-wide viewport (When) the page loads (Then) there is no horizontal overflow.

**US-04 — Verify the author's education and projects.**
As a recruiter or instructor, I want an accurate list of education, subjects and projects so that I can evaluate the author.
- AC-07 (Given) the EDUCATION section (When) I read it (Then) it names KBTU (Computer Systems and Software, SITE, 3rd year, enrolled 2024), RFMS Almaty 2020–2024 and the six completed subjects with accurate descriptions.
- AC-08 (Given) the PROJECTS section (When) I read the Decentrathon 6.0 card (Then) it claims participation in the Support Copilot by Grand Mobile track and no prize or win.

**US-05 — Use the site with keyboard and reduced motion.**
As a keyboard-only user or a user with reduced-motion settings, I want full operability without animation-induced discomfort.
- AC-09 (Given) the page just loaded (When) I press Tab (Then) the skip-link is the first focusable element and jumps to `#main`.
- AC-10 (Given) `prefers-reduced-motion: reduce` is active (When) the page loads (Then) the intro animation is skipped, particles render one static frame, and no scroll parallax runs.

**US-06 — Contact the author safely.**
As a visitor, I want working, safe contact links so that I can reach the author without exposing either of us to extra data collection.
- AC-11 (Given) the CONTACT footer (When) I click MAIL / GITHUB / TELEGRAM (Then) the correct address/profile/channel opens and external links carry `rel="noopener noreferrer"`.
- AC-12 (Given) the CONTACT footer (When) I read the page (Then) a short privacy statement is visible and no analytics or cookies are set.

## 5. Prioritised backlog

| Priority | Item | Related |
|---|---|---|
| P0 | Page skeleton: hero + 6 sections + footer, semantic HTML | FR-01, FR-04 |
| P0 | i18n engine + full KK/RU/EN dictionaries | FR-02, FR-03 |
| P0 | Language switcher with `aria-pressed` + persistence | FR-02, FR-03 |
| P0 | Truthful content: education, subjects, projects, plans, contacts | FR-06–FR-09 |
| P1 | Intro animation (CSS blood rite) with reduced-motion skip | FR-01, NFR-03 |
| P1 | Responsive breakpoints 835px / 520px | NFR-01 |
| P1 | A11y set: skip-link, burger `aria-expanded`, live region for slider | NFR-03 |
| P2 | Canvas particles with IntersectionObserver pause | NFR-05 |
| P2 | Custom scrollbar rail (desktop pointers only) | NFR-01 |
| P2 | Music toggle with graceful missing-file handling | FR-10 |
| P2 | Privacy statement, contact hardening (`rel="noopener"`) | FR-09, NFR-08 |

## 6. Iterations

**Iteration 1 — Skeleton and content (before teacher checkpoint #01–#02).**
Scope: backlog P0. Outcome: static three-language page with all sections and truthful content; language switching working; deployed first version to InfinityFree.
Changes after supervision: scope locked — no extra languages, no authentication (cosmetic login would earn no credit per the brief); SmartCampus/StockSkan removed from content (course assignments, must not be shown).

**Iteration 2 — Polish, a11y, testing, launch (before checkpoints #03–#05).**
Scope: backlog P1 + P2, plus the test plan of `docs/03-traceability.md`. Outcome: intro animation with reduced-motion path, responsive breakpoints, a11y set, particles, custom scrollbar, music toggle; full traceability executed; final deploy verified.
Changes after supervision: placeholder text audit (removed `[...]` fallbacks from rendered sections — they remain only as no-JS fallback and are overwritten by the dictionaries); Decentrathon wording fixed to "participant".

## 7. Assumptions and risks

- Photos are not yet available → MEDIA and ABOUT use branded placeholder frames (risk: section looks unfinished; accepted, documented in the reflection).
- Hosting is free shared hosting → no SLA; only static files, no redirects beyond the host's defaults.
- All content is the owner's own; the emblem is an original SVG (see `docs/04-privacy-ethics.md`).
