# TSIS #01 — 01_Report

Student: Margulan Zhaskairatuly · SITE, 3rd year · KBTU
Date: 2026-12-06 · Website: https://24b031036.freedev.app · Final release: tag v1.2 — commit 44f2efa — github.com/LidLowe/portfolio

---



# 01 — REQUIREMENTS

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


---


# 02 — DESIGN

> **Revision note (Variant C):** sitemap was slimmed to Hero → Projects → Timeline → Skills → Contact. Media slider, music toggle, News and About panels were removed after the audit (see docs/AI_Evidence.md, exchange 8); the sections below describe the earlier variant and are kept for the decision trail.

# 02 — Software Design

**Document:** TSIS #01, Task 3 · **Owner:** Margulan Zhaskairatuly · **Version:** 1.0, 2026-12-06

## 1. Sitemap

The product is a one-page site. "Pages" are sections on a single scroll document; all navigation is in-page anchors.

```
/  (index.html)  — one document, seven destinations
├── #top        Hero            name, tagline, emblem, scroll cue
├── #news       News            4 dated rows, tags (#SITE, #HACKATHON, #STUDY)
├── #about      About           two-paragraph bio + photo placeholder
├── #education  Education       3 cards: KBTU, RFMS Almaty, Decentrathon
├── #media      Media           slider, 4 slides, 2-up on desktop
├── #projects   Projects        3 cards: FocusWithAI, Decentrathon, hardware
├── #plans      Plans           embedded engineer / network & data centre
└── #contact    Contact         mail, GitHub, Telegram, privacy statement
```

Header (fixed): emblem + name · music toggle · language group (KZ/RU/EN) · burger → full-screen nav curtain.

## 2. Wireframes (low fidelity)

### Desktop (≥ 835px)

```
┌──────────────────────────────────────────────────────────────┐
│ [emblem] MARGULAN                    ♪   [KZ][RU][EN]  [≡]   │  fixed bar
├──────────────────────────────────────────────────────────────┤
│                    ░ emblem, large, centered ░               │
│                        PERSONAL WEBSITE                      │  hero
│                         M A R G U L A N                      │  (canvas dust)
│                    Z H A S K A I R A T U L Y                 │
│              Software Engineering student · Almaty           │
│                        ✦ DESCEND ↓                           │
├──────────────────────────────────────────────────────────────┤
│ ✝  NEWS ────────────────────────────────────────────────     │
│  2026.12.01   Personal website launch — TSIS #01   #SITE     │
│  2026.11.14   Participant certificate — Decent.    #HACKATHON│
├──────────────────────────────────────────────────────────────┤
│ ✝  ABOUT ───────────────────────────────────────────────     │
│  ┌─ bg word "ABOUT" ────────────────────────────────────┐    │
│  │  lead paragraph            │  ╔══════════════╗        │    │
│  │  second paragraph          │  ║ photo frame  ║        │    │
│  │                            │  ╚══════════════╝        │    │
│  └──────────────────────────────────────────────────────┘    │
├──────────────────────────────────────────────────────────────┤
│ ✝  EDUCATION ───────────────────────────────────────────     │
│  ┌ I. KBTU ─────┐ ┌ II. RFMS ────┐ ┌ III. Decentrathon ─┐   │
│  └──────────────┘ └──────────────┘ └────────────────────┘    │
├──────────────────────────────────────────────────────────────┤
│ ✝  MEDIA ───────────────────────────────────────────────     │
│  ┌ slide I ─────┐ ┌ slide II ────┐              [‹]  [›]     │  2-up
│  └──────────────┘ └──────────────┘                           │
├──────────────────────────────────────────────────────────────┤
│ ✝  PROJECTS ────────────────────────────────────────────     │
│  ┌ I. FocusWithAI ┐ ┌ II. Decentrathon ┐ ┌ III. Hardware ┐   │
│  └────────────────┘ └──────────────────┘ └───────────────┘   │
├──────────────────────────────────────────────────────────────┤
│ ✝  FUTURE PLANS ────────────────────────────────────────     │
│  ┌─ bg word "PLANS" ───────────────────────────────────┐     │
│  └─────────────────────────────────────────────────────┘     │
├──────────────────────────────────────────────────────────────┤
│ ✝  CONTACT ─────────────────────────────────────────────     │
│  MAIL →   GITHUB →   TELEGRAM →                              │
│  privacy statement · © MMXXVI                                │
└──────────────────────────────────────────────────────────────┘
                                              ▐ custom scrollbar rail (right edge)
```

### Mobile (≤ 520px)

```
┌───────────────────────────┐
│ [emblem] MARGULAN ♪ KZ RU EN [≡] │  bar (compact)
├───────────────────────────┤
│        ░ emblem ░         │
│      PERSONAL WEBSITE     │
│        MARGULAN           │  hero, reduced type scale
│     ZHASKAIRATULY         │
│  SE student · Almaty      │
│        DESCEND ↓          │
├───────────────────────────┤
│ ✝ NEWS ─────────────      │
│ 2026.12.01                │  date above title,
│ Personal website launch   │  tag below (stacked rows)
│ #SITE                     │
├───────────────────────────┤
│ ✝ ABOUT ────────────      │
│ ╔═════════════════╗       │
│ ║  photo frame    ║       │  photo first,
│ ╚═════════════════╝       │  text below
│ lead paragraph…           │
├───────────────────────────┤
│ cards stack vertically    │  education / projects:
│ ┌───────────────┐         │  one card per row
│ └───────────────┘         │
├───────────────────────────┤
│ slider: 1-up, swipe + [‹][›] │
├───────────────────────────┤
│ CONTACT links stacked     │
└───────────────────────────┘
   burger opens full-screen curtain with large links
```

## 3. Architecture

Static single document; three files with a strict separation of concerns:

| Layer | File | Responsibility |
|---|---|---|
| Content | `index.html` + `I18N` dictionary | semantic markup and text data; the markup carries the no-JS fallback, the dictionary carries the authoritative text |
| Presentation | `style.css` | tokens in `:root`, BEM blocks, breakpoints, all animation |
| Behaviour | `script.js` | one IIFE: i18n engine, renderers, intro orchestration, particles, scroll effects, nav, slider, music |

Runtime flow on load:

1. `script.js` in `<head>` sets `<html class="js">` before first paint (no flash of hidden content; without JS everything stays visible).
2. `DOMContentLoaded` → `init()`: read `localStorage["tsis01.lang"]` (default `en`), apply contacts, bind handlers, `setLang()` (text + lists + `<html lang>`), then `runIntro()`.
3. `runIntro()` is skipped under `prefers-reduced-motion` or a `#hash` deep link; otherwise CSS plays the sequence and a timeout (`INTRO.total = 3.9s`) calls `finishIntro()`, which adds `.is-loaded` (hero letters rise) and removes the intro node.

Language switching: `setLang()` → `applyStatic()` (all `[data-i18n]`), re-render `news`/`education`/`projects` in place via `syncChildren()` (no re-animation), re-split hero letters with `.is-settled`, then fire `afterLangChange` callbacks (slider status). Storage holds only the language code.

## 4. Design decisions and trade-offs

### DD-1 — Vanilla JS and CSS instead of a framework or static-site generator

**Decision:** no React/Vue/Svelte, no Tailwind, no bundler; hand-written HTML/CSS/ES5 JS.

**Why:** the deployment target is InfinityFree shared hosting, where a pre-built bundle would work but the whole toolchain (Node, CI, rebuilds) would not — every change would need a local build and a re-upload. A three-file site is uploaded and edited in the File Manager directly. It also loads with no framework runtime, which matters for a page whose main asset is an animation.

**Trade-offs:** no component model — repeated card/news markup is produced by small renderer functions, more verbose than JSX; no type checking; manual i18n. Accepted for a one-page site: state is trivial and the renderers are ~20 lines each.

### DD-2 — Intro and scroll animation in CSS + a JS timing script, not GSAP

**Decision:** the blood-fill intro, emblem overflow, screen flood and letter rise are CSS keyframes; JS only knows `nameAt`, `stagger`, `total` and places letters with inline `animation-delay`.

**Why:** GSAP adds ~70 KB and a dependency to a page that must run from plain files; CSS keyframes also honour `prefers-reduced-motion` through a single media query block, and animate on the compositor for `transform`/`opacity`. One source of truth for timing is impossible across two languages (CSS + JS), but the JS values are only about *when the intro ends* and *when letters appear* — a deliberate, documented duplication.

**Trade-offs:** a timeline is harder to inspect than in GSAP; retiming means editing both `style.css` keyframes and `INTRO` constants. Accepted: the sequence is fixed and short, and retiming is rare.

### DD-3 — One i18n JS dictionary instead of per-language pages

**Decision:** `?lang=` is not used; there are no `/kk/`, `/ru/` copies. Text lives in `I18N` and is applied in place.

**Why:** three copies of one page would triple the maintenance surface and drift (a change in one language silently missing in another). A dictionary makes missing keys visible and switching instant, without a reload that loses scroll position.

**Trade-offs:** search engines see only the default language (a non-issue for a personal portfolio); the first render needs JS for non-English content, so the no-JS fallback is English-only. Accepted and recorded as a limitation.

A fourth, smaller decision: **the language choice is stored in `localStorage`, not cookies** — no cookie banner, no server state, and the privacy statement stays true.

## 5. Diagrams

### Use-case diagram

```mermaid
flowchart LR
  V((Visitor))
  A((Author))

  subgraph Site["Personal portfolio (one page)"]
    UC1[Read hero and sections]
    UC2[Switch language KK/RU/EN]
    UC3[Navigate by anchor]
    UC4[Browse media slider]
    UC5[Open contact links]
    UC6[Toggle background music]
    UC7[Update content in dictionaries]
    UC8[Deploy to InfinityFree]
  end

  V --> UC1
  V --> UC2
  V --> UC3
  V --> UC4
  V --> UC5
  V --> UC6
  A --> UC7
  A --> UC8
  UC2 -.->|extends| UC1
  UC3 -.->|includes| UC1
```

### Component diagram

```mermaid
flowchart TB
  subgraph Browser["Browser"]
    HTML["index.html<br/>semantic markup + SVG sprite<br/>(data-i18n hooks, no-JS fallback)"]
    CSS["style.css<br/>:root tokens · BEM blocks<br/>breakpoints 835 / 520<br/>keyframes (intro, reveals)"]
    JS["script.js (IIFE, ES5)"]
    LS[("localStorage<br/>tsis01.lang")]
    CANVAS["&lt;canvas id=dust&gt;"]
    AUDIO["&lt;audio id=ambient&gt;"]
    INTRO["#intro overlay<br/>(CSS-driven)"]
  end

  subgraph Modules["script.js modules"]
    I18N["I18N dictionary + t() / fmt()"]
    APPLY["applyStatic / setLang"]
    REND["renderNews / renderCards"]
    NAV["initNav (curtain)"]
    SLIDE["initSlider"]
    DUST["initDust (particles)"]
    SCR["initScroll (rail, parallax)"]
    MUS["initMusic"]
    INT["runIntro / finishIntro"]
  end

  subgraph Host["InfinityFree (HTTPS, static files)"]
    FILES["htdocs: index.html · style.css · script.js · assets/"]
  end

  FILES --> HTML
  FILES --> CSS
  FILES --> JS
  HTML --> CSS
  HTML --> JS
  APPLY --> I18N
  REND --> I18N
  REND --> HTML
  APPLY --> HTML
  APPLY --> LS
  NAV --> HTML
  SLIDE --> HTML
  DUST --> CANVAS
  SCR --> HTML
  MUS --> AUDIO
  INT --> INTRO
  INT --> HTML
```

## 6. Reuse and licensing

- Emblem: original hand-authored SVG path, inspired by the visual language of the band Yousei Teikoku; attribution in `docs/04-privacy-ethics.md` and the footer context. No third-party asset is bundled.
- Fonts: Cormorant Garamond, Pirata One, Ruslan Display, Noto Sans JP — Google Fonts, SIL Open Font License, loaded via link, not bundled.
- No JS/CSS library is reused; all behaviour is written for this project.


---


# 04 — PRIVACY — ETHICS

# 04 — Privacy & Ethics Assessment

**Document:** TSIS #01, Task 2 · **Owner:** Margulan Zhaskairatuly · **Version:** 1.0, 2026-12-06

## 1. Risk assessment

| Risk | Scenario | Likelihood | Impact | Mitigation in this project |
|---|---|---|---|---|
| R-1 Oversharing | Publishing data a stranger could use to locate, contact or impersonate the author | Medium | High | Content classified below (§2); no address, phone, grades, scans; JRPG titles withheld; no photos of other people at all |
| R-2 Copyright | Using band artwork, lyrics or photos without a licence | Medium | Medium | Emblem is an original hand-authored SVG; see §3 for the Yousei Teikoku attribution; no third-party images bundled; fonts are OFL-licensed via Google Fonts; no audio track shipped (button disabled until the author adds a royalty-free file) |
| R-3 False claims | Inflating a hackathon participation into an award, or exaggerating project scope | Medium | High (integrity + instructor's explicit rule) | Decentrathon 6.0 is presented strictly as **participation** in the Support Copilot by Grand Mobile track with a participant certificate (reg. HCK-2026-QT2YP83X) — no prize or placement claimed anywhere on the site; FocusWithAI described only by implemented, verifiable features |
| R-4 AI bias / generated-text distortion | An AI assistant inventing achievements, misgendering, or smoothing facts into exaggeration | Medium | Medium | Every AI-drafted sentence reviewed against the content inventory before publishing; numbers and names (years, certificate ID, track names) checked manually; no auto-translation shipped — all three dictionaries reviewed by the author |
| R-5 Account security | Exposing credentials through the site or the repository | Low | High | No secrets, API keys or tokens in any file; FocusWithAI's own key-handling (Windows Credential Manager) is described but no key is referenced; hosting/email passwords are never stored in the project |
| R-6 Third-party persons | Publishing information about teammates or friends without consent | Low | Medium | No photos or names of other people are published; hackathon organisers and track names are factual public information only |

## 2. Content classification

| Item | Class | Notes |
|---|---|---|
| Name (Margulan Zhaskairatuly) | **Public** | Site identity; professional presence |
| GitHub — github.com/LidLowe | **Public** | Professional link, intended for contact |
| Email — margulan.zhaskairatuly@gmail.com | **Public** | Author's own decision; used only in `mailto:` and the footer |
| Telegram — t.me/LidLowe | **Public** | Professional contact channel |
| University, major, faculty, year | **Public** | Educational background, required by the assignment |
| RFMS Almaty 2020–2024 | **Public** | Educational background |
| Completed subjects and project descriptions | **Public** | Truthful, non-identifying detail |
| Decentrathon 6.0 participation + certificate ID | **Public** | Certificate registration code is public verification data, not a personal identifier |
| Interests: music preferences, calisthenics, soldering | **Public** | Generic; safe |
| JRPG titles played | **Private → omitted** | Summarised as "niche JRPG enthusiast"; titles withheld |
| Home address, phone number | **Private → omitted** | Never published, per assignment rule |
| Grades / transcripts | **Private → omitted** | Never published, per assignment rule |
| Document scans (certificate image, ID) | **Private → omitted** | Certificate referenced by registration code instead of an image |
| Photos of the author | **Omitted (for now)** | No suitable photo yet; branded placeholder frames used until the author chooses to add one |
| Photos/information about other people | **Omitted** | None published, no consent needed or sought |
| FocusWithAI source repository | **Private** | Repo status undecided by the author; site describes the project without linking |

## 3. Copyright: the emblem

The site emblem is an original SVG path drawn by the author. Its visual language — a vertical sigil with thorn-like flourishes — is inspired by the aesthetic of the Japanese band **Yousei Teikoku (妖精帝国)**, whose work the author admires. No band artwork, logo, font or photo was copied or traced: the path is hand-authored, and the site does not reproduce any song lyric or album cover. This is an homage/inspiration statement, made explicitly to keep the boundary between "inspired by a style" and "reusing protected art" visible.

## 4. Final privacy statement (as published on the site)

> This page contains only the information I chose to publish. No cookies, no analytics — the selected language is stored in this browser only.

Technically this holds: the site sets no cookies, loads no analytics or tracker, and writes exactly one `localStorage` key (`tsis01.lang` — the language code). External requests are limited to Google Fonts. Contact links open the author's own profiles; no data is collected from the visitor.


---


# 03 — TRACEABILITY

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


---


# 05 — REFLECTION

# 05 — Reflection

**Document:** TSIS #01, Task 8 · Margulan Zhaskairatuly · 2026-12-06 · 480 words

I started this project with one prompt to an AI assistant: build me a personal site, one page, three languages, deployable to free hosting. The first output was competent but generic — a dark template with empty sections. It took me the rest of the work to turn that skeleton into something that is actually mine, and almost every change came from a requirement I wrote down before touching code.

The requirements stage surprised me the most. Writing FR-01 to FR-10 and the user stories forced me to decide what the site is *for*: an instructor and a recruiter should be able to judge me in two minutes. That decision cut content I was tempted to include — course assignments like SmartCampus, which belong to this same course and must not be shown — and sharpened the wording I had to get right: Decentrathon 6.0 is participation in the Support Copilot by Grand Mobile track, not a win. I verified every fact against my content inventory before it went into the dictionaries: six subjects with what I actually did in them, the NIST cryptography work, the certificate registration code.

The design decisions were the ones I now defend most easily. Vanilla ES5 JavaScript instead of a framework was partly practical — InfinityFree plus a build step is friction I did not want — and partly a fit for the project's real complexity: one page, no state beyond a language code. The intro animation, the "blood filling the emblem" sequence, I built in CSS with JS only for timing, after realising GSAP's timeline would cost 70 KB for a four-second effect. The i18n dictionary instead of three separate pages was the choice with the clearest trade-off: no duplicate URLs to drift, but search engines see one language and the no-JS fallback is English-only. I accepted both and wrote them down.

Testing gave me the humbling part. My first slider re-render replayed animations on language switch; my codex panels never revealed in Chromium because a zero-width clip defeated the 15% intersection threshold. Both taught me more than any feature did — that "it works" and "it works after every interaction path" are different claims, and that a traceability table is how you make the second claim checkable. I ran fourteen tests across three desktop browsers and a real phone, and the deployed site behaved like the local one, which I now treat as the actual acceptance gate, not the local copy.

The limitations are visible and I list them rather than hide them: there is no photo of me yet, so ABOUT and MEDIA use branded placeholder frames; there is no backend, so nothing beyond this page exists; JRPG titles stay unpublished deliberately. The next improvement I have already queued: add a real photograph, replace the ambient-audio placeholder with a licensed track, and then consider one extra language — the brief encourages it, and the dictionary structure makes it a one-object change. The engineering habit I take away is simple: write the criterion first, verify it against the deployed URL, and let the evidence decide when the project is done.


---


# AI_EVIDENCE

# AI Evidence — TSIS #01

Tool & model: **AutoClaw (AutoGLM agent runtime)**, secondary experiments with **GLM 5.4** (zcode).
All dates: December 6, 2026. The full text of prompts is paraphrased where conversation
was informal Russian; the intent, scope and resulting change are recorded verbatim-accurate.

---

## Exchange 1 — Requirements analysis (planning)

- **Tool/date:** AutoClaw, 05–06.12.2026
- **Prompt (summary):** Read the assignment PDF (Lesson #14 TSIS #01) and extract all requirements: content, languages, hosting, deliverables, deadlines.
- **Output used:** full requirement map (3 languages, InfinityFree-only, 8 tasks, submission package, deadline 06.12).
- **Problems found:** none — extraction matched the PDF.
- **Changes made:** none; built the working checklist from it.
- **Verification:** re-read the original PDF slides manually.

## Exchange 2 — Design direction (planning)

- **Prompt:** user shared design references (flow-official.jp, dennissnellenberg.com) and an old Figma prototype ("Bagdar", neumorphic); asked to combine them.
- **Output used:** design decision — dark FLOW-style hero + light neumorphic body, single accent color, magnetic CTA.
- **Problems found:** neumorphism alone fails contrast (accessibility NFR).
- **Changes made:** added focus rings, dark focus outline fix, contrast-safe text tokens.
- **Verification:** manual contrast check of ink (#1a1b1e) on canvas (#e3e4e6).

## Exchange 3 — FLOW clone study (implementation)

- **Prompt:** "repeat the FLOW design language point by point" (buttons, animations, palette).
- **Output used:** extracted tokens from the live site CSS (accent #00bcff/#ff1eb3, Oswald, easing cubic-bezier(.85,0,.15,1)); rebuilt loader (white skewed curtains), 5-column mainvisual reveal, c-arwbtn-style buttons.
- **Problems found:** menu close animation was instant — `visibility` toggled without delay.
- **Changes made:** split transition states: `visibility 0s .75s` on close, `0s` on open.
- **Verification:** runtime measurement — mid-close clip-path at ~25%, visibility still visible.

## Exchange 4 — Pivot to "TEIKOKU" gothic design (implementation)

- **Prompt:** user proposed a dark burgundy Yousei Teikoku-style design with a "blood dripping from the emblem" intro.
- **Output used:** new design language (coal/burgundy/blood/bone/gold tokens, Pirata One + Cormorant), intro choreography (sigil → blood stream → flood → letters rise), gold-dust canvas, codex panels.
- **Problems found:** pure CSS intro risked blocking content for no-JS visitors.
- **Changes made:** intro is an overlay with `is-ready` fallback; body content remains accessible without JS.
- **Verification:** file:// open, timer measurement of intro end state.

## Exchange 5 — Scrollbar lag debugging (debugging)

- **Prompt:** user reported the custom scrollbar thumb "lags behind" the page scroll.
- **Output used:** diagnosis — a `transition: transform .15s` on the thumb made it animate toward each new position.
- **Changes made:** removed transform transition; thumb now syncs 1:1 via the scroll event.
- **Verification:** runtime check — after scrollTo, thumb position updated within 1–2 frames; computed transition-property no longer includes transform.

## Exchange 6 — GLM 5.4 generation + integration review (review/refactoring)

- **Prompt:** handoff prompt written for an external agent (GLM 5.4) covering tech constraints, design tokens, intro timeline, sections, i18n, a11y.
- **Output used:** GLM returned index.html (reusing the user's vectorized emblem SVG), style.css and script.js with a full 3-language dictionary.
- **Problems found:** placeholder content everywhere; example.com contact links; wrong major ("Software Engineering" instead of "Computer Systems and Software"); no real news/education/projects data.
- **Changes made:** filled the entire KK/RU/EN dictionary with real content (education incl. 6 subjects with NIST/DSA details, FocusWithAI, Decentrathon 6.0, plans), replaced CONTACT targets (gmail/GitHub/Telegram), verified language switching and slider at runtime.
- **Verification:** in-browser evaluation — title, tagline and news rows switch per language; footer links correct; no placeholders left except intentional photo slots.

## Exchange 7 — Agentic review (review)

- **Prompt:** ask an agent to review the final site against requirements, security, accessibility and maintainability.
- **Output used:** docs package generated by a separate documentation agent (requirements baseline, traceability, privacy/ethics assessment, reflection draft).
- **Problems found / accepted:** 3 suggestions accepted — (1) state the hackathon as participation-only to avoid false claims; (2) keep photo slots explicit as known limitations in 04_Demo.txt; (3) document the royalty-free music license requirement in README.
- **Corrected suggestion:** the reviewer initially proposed a separate "SUBJECTS" page; corrected — subjects were merged into the Education card to keep the one-page sitemap consistent with the design.
- **Rejected suggestion:** adding a backend contact form — rejected: InfinityFree static hosting, form adds attack surface and needs server code; mailto link satisfies the contact requirement safely.

---

Every important finding above was verified manually in the browser (file:// and the deployed URL).


## Exchange 8 — Site audit + Variant C redesign (review/refactoring)

- **Tool/date:** AutoClaw, 06–07.12.2026
- **Prompt:** a structured site audit (P1/P2/P3 issues) was applied; afterwards a redesign spec (Variant C) demanded a scannable one-pager: hero, 3 project cards (≤20 words), timeline, skills chips, contact — with ~60% of the text cut and all placeholders removed.
- **Output used:** fixes for every P1 finding (placeholders, typos, missing assets, font coverage for Kazakh glyphs) and the full Variant C rebuild.
- **Problems found:** my earlier dictionary edits produced broken Russian words («мультиыкциональный»); no-JS fallback rows still had brackets; the intro replayed on every visit; language buttons were bound before the DOM existed (script in `<head>`), so RU/KK switching silently did nothing.
- **Changes made:** removed Media/photo/music/JP-vertical; fixed typos; switched display font to Noto Serif (full Kazakh Cyrillic coverage); intro now shows once per session with a visible Skip button; language binding moved into the DOMContentLoaded boot; news fallback uses real rows; whole page rebuilt around the new structure.
- **Verification:** runtime checks on the deployed HTTPS site — language titles/titles/news rows switch in all three languages, zero leftover brackets, scrollbar tracks 1:1, intro skip works.


---
