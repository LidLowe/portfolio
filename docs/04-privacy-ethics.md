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
