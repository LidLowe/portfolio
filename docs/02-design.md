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
