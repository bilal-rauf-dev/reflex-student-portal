# Phase 4 Plan: Hi-Fi Figma + Working App

**Due:** Sun 6 Dec 2026, 11:59 PM (confirmed by the group). Late penalty is 10% per day, and nothing is accepted after 3 days.
**Marks:** 100, with a +10 bonus for a back end. The total is capped at 100 before scaling. Front end first; back end only if time allows.
**Repo:** https://github.com/bilal-rauf-dev/reflex-student-portal (same as the local `origin`).

---

## 0. Starting point before the Phase 4 build

| What exists | Where | State |
|---|---|---|
| 38 FRs and 11 NFRs (usability targets NFR-01/02/05/06/09) | P1 doc §5, §6 | Done. Section 8 copies them |
| Personas Ayesha and Hamza, US-01…US-08, 21-screen sitemap (S-01…S-21) | P2 doc | Done |
| Core tasks T1 (CN headroom), T2 (OS final score for 70), T3 (clash-free draft) | P3 doc §2 | Done |
| 11 lo-fi screens, 3 state boards, peer critique (8 notes) | P3 doc + Figma `Reflex_P3` | Done. Every hi-fi screen must trace to one |
| `src/lib` (pure calcs + selectors, tested), `src/hooks` (React), `src/data` seeds, `src/locales` en/ur | branch `feat/prototype-core` (not merged to `main`) | Done, **but no UI, no Vite, no React dependency yet** |
| ADRs 0001–0005 (responsive web, seeded data, IA, target total, Launchpad) | `docs/decisions` | Done |

**Gaps identified before the build:**
1. **Seed data contradicts Phase 3.** CS3001 Computer Networks headroom is currently 4 (P3 says 2: 29 + 12 − 39). There is no Operating Systems course (P3 T2 says 37 of 50 published, need 33 in the final for 70). Codex Prompt 1 fixes this.
2. **Brand colours fail contrast.** Cyan `#12A5D9` is 2.83:1 and green `#17B98A` is 2.52:1 on white. They become decoration only (see §2).
3. **P3 user check was illustrative data.** Phase 4 critique (§3.3) must use **real people**. Don't repeat the illustrative approach unless the instructor explicitly allows it again, and if so, label it.

---

## 1. Strategy: code first, Figma from code

There are about 7 hours, so we can't hand-draw 21 hi-fi screens in Figma and then build them again.

1. Lock the design system (§2 below) **once**, in tokens.
2. Codex builds the React app from those tokens, plus a `/#/design-system` gallery page and a `?state=` switch that forces every state (loading, empty, error, offline…).
3. A Playwright script screenshots every screen and state at 360 × 800. Those PNGs feed the **document figures**, the **A/B critique** and the **Figma vs app** section.
4. In Figma: import the live pages with the **html.to.design** plugin (declare it), then build the **Design System page by hand** (styles + components with variants, which earns marks and can't be imported), swap the core screens' parts to component instances, and wire the prototype.

Risk to declare: html.to.design is a code-to-Figma plugin, so name it in the AI declaration with Codex and Claude.

---

## 2. Design system (locked)

**Source of truth: [`docs/DESIGN.md`](../DESIGN.md)**, with a visual reference in [`docs/phase4/design-preview.html`](design-preview.html).
It applies TidyLine's editorial shape (bento layout, one dark anchor card, flat surfaces, no shadows or pills, numbers as the hero) to ReFlex's colours and hard rules.
Every colour pair is listed there with its WCAG ratio. Section 11 of DESIGN.md records each TidyLine-vs-ReFlex conflict and how it was resolved; that table goes straight into report §3 as design rationale.

Key changes from the first draft: status chips became flat **status marks** (6 px radius, icon + word); the target picker is a **segmented control**; attendance squares use **solid / hatched / outlined** patterns; desktop nav is a **dark sidebar** (phone keeps the four-item bottom bar from ADR 0005); type is Quicksand for words with Rubik for numbers and buttons (H1 28/700, hero numbers Rubik 56/800).

---

## 3. Screens: scope and build tiers

Section 4 needs **both tables for every sitemap screen**. That's 6 marks, so all 21 get built, at two depths.

| Tier | Screens | Depth |
|---|---|---|
| **A: core tasks** (full hi-fi, all states, A/B where marked) | S-03 Login, **S-04 Home (A/B)**, S-05 Attendance List, **S-06 Attendance Detail (A/B)**, S-07 Marks List, **S-08 Marks & Projection (A/B)**, S-11 Registration Planner, S-12 Course Search, S-13 Finance Timeline, S-18 Notification Settings, S-21 Help & Glossary | Every state from the P3 state boards, plus validation |
| **B: shell + nav targets** | S-01 Splash, S-02 Onboarding (first use), S-17 Notifications (Alerts tab), S-19 Profile & Privacy (masked CNIC/DOB/mobile), S-20 Display & Language (Urdu toggle) | Default + 1–2 states |
| **C: remaining tiles** | S-09 Transcript, S-10 Degree Progress, S-14 Payment How-To, S-15 Requests Inbox, S-16 Request Detail & Submit (file validation + confirm dialog) | Default + empty/error |

**App-wide states (5.2):** onboarding (S-02), no internet (offline banner + cached data + sync age), server error (full-screen "Couldn't reach ReFlex…" + Try again), session expired (dialog → Login, draft kept), permission denied (notifications blocked: S-18 shows how to allow, in-app alerts still work).

**A/B alternatives (§3.2): each differs in a real decision.**

| Screen | A (P3 direction) | B (alternative) | Decision tested |
|---|---|---|---|
| S-04 Home | Launchpad: Needs-attention card + 2 × 4 labelled tiles | Priority feed: one list of status rows sorted by urgency, sections behind a "Browse" row | Layout and navigation: grid vs ranked list |
| S-06 Attendance Detail | One course: big headroom number, 80% bar, last-12 squares | Course switcher: segmented tabs for all courses, ring + month calendar | One-course page vs all-courses switcher |
| S-08 Marks & Projection | Segmented target 60 / 70 / 80 / Other, instant result | Slider 0–100 with a live result and per-assessment breakdown | Input method: segmented presets vs slider |

**Prototype flows (§6):**

| Flow | Start | End | Taps | Error / empty path | Interactions |
|---|---|---|---|---|---|
| T1 Check CN headroom | S-04 | S-06 | 1 (card) / 2 | Error: "Couldn't load attendance" → Try again. Empty: no classes logged | On tap, Navigate, Back, Smart animate |
| T2 Score needed in OS final | S-04 | S-08 result | 3 | Error: "Other" = 120 → "Enter a total between 0 and 100". Empty: no marks published | On tap, While typing (number pad overlay), Smart animate |
| T3 Save clash-free draft | S-04 | S-11 "Draft saved · not registered yet" toast | 4 | Error: clash card → Other sections. Empty: empty draft. Undo on remove | Overlay (toast, dialog, bottom sheet), Back |
| F0 First use (bonus) | S-01 | S-04 | 4 | Login validation error | On tap, After delay (splash) |

---

## 4. Who does what (tonight)

Codex writes code. Humans do Figma, real critique, video and viva prep. **Every member must read the code for "their" task before the viva.**

| Member | Owns tonight | Viva: must explain |
|---|---|---|
| **Bilal (lead)** | Drives Codex prompts 1→5, reviews each in the browser, deploys, merges | T3 code + architecture (`lib` → hooks → screens) |
| **M. Hassaan** | Figma **Design System page**: colour + text styles, all `docs/DESIGN.md` §7 components with variants, copying the preview page (from 17:30, no app needed) | T2 code (`marks.js`, S-08) + design system |
| **M. Zain Tahir** | Figma screens: import via html.to.design once deployed (~19:30), swap to component instances on core screens, A/B frames, **prototype flows T1–T3 + F0** | T1 code (`attendance.js`, S-06), navigation |
| **M. Saad Ur Rehman** | **Real critique:** line up 3 target users + 1 peer group now; at ~19:45 run the A/B preference test (Google Form with A/B images, "which would you use to … and why?"); record verbatim reasons. Urdu check of S-06 | Accessibility, Urdu, critique evidence |
| **Everyone** | Demo video 22:00 (each person narrates one task + one state) | Any screen |

---

## 5. Timeline (Sun 6 Dec)

| Time | Codex / Bilal | Figma (Hassaan, Zain) | Saad | Doc |
|---|---|---|---|---|
| 17:00–17:20 | Read plan, start **Prompt 1** | Hassaan starts DS page | Recruit users + peer group | — |
| 17:20–19:00 | Prompts 1 → 2 → 3, check each in browser | Components + variants | Build A/B form shell | Start §1, §2 text |
| 19:00–19:40 | **Prompt 4** (A/B) + **Prompt 5** (screenshots + deploy) | Zain: html.to.design import from live URL | — | §8 FR coverage |
| 19:40–20:40 | **Prompt 6** fixes from critique (if any) | A/B frames, instance swap | **Run critique**, log quotes | §4 tables from `docs/screens/` specs |
| 20:40–21:40 | (Optional back-end bonus only if everything is green) | **Prototype flows**, view-only links | Feed critique into §3.3/3.4 | §3, §5, §6, §7 |
| 21:40–22:20 | — | Demo video | Demo video | — |
| 22:20–23:20 | — | Figma vs app (5 screens) | Contrast check screenshots | Assemble, number figures/tables, references, PDF |
| 23:20–23:50 | Incognito link check (Figma ×2, GitHub, app, video), zip `…_P4.zip`, upload | | | |

**Cut list if behind (in this order):** back-end bonus → Tier C depth (default state only) → desktop frames → F0 flow. **Never cut:** real critique, 3 core flows working, state coverage, links that open.

---

## 6. Document map (Cambria 11, justified, numbered figures/tables)

| Section | Marks | Comes from |
|---|---|---|
| 1 Group + links + AI declaration | 5 | §4 above; links; declare Codex, Claude, html.to.design |
| 2 Design system | 10 | `docs/DESIGN.md` §2–7 + Figma DS page exports + `/#/design-system` screenshot |
| 3 Exploration, critique, selection | 15 | 3.1: P3 peer notes + instructor feedback → hi-fi change. 3.2: A/B screenshots. 3.3–3.4: Saad's real critique log, each choice tied to evidence + one principle |
| 4 Screen-by-screen | 25 | `docs/screens/NN-*.md` specs (Codex Prompt 3 writes them) → profile + elements tables for all 21 |
| 5 States | 10 | Screenshot set `docs/assets/hifi/` → state matrix; app-wide state figures; confirm/undo examples |
| 6 Prototype | 10 | Flow table in §3 above + Figma prototype link + flow screenshots |
| 7 App | 20 | Stack table, feature status (honest), Figma vs app ×5, README, video |
| 8 Coverage + Phase 5 targets | 5 | FR-01…FR-38 table; NFR-01/02/05/06/09 → design decision → Phase 5 measure |
| References (IEEE) | — | Shneiderman 6th ed., Nielsen heuristics, WCAG 2.2, Quicksand/Rubik/Noto Nastaliq Urdu (Google Fonts), Lucide |

---

## 7. Implementation and browser verification

The local production build reviewed on December 6, 2026, was based on `fix/phase4-critique` at
`1a3a28f`. Launchpad, single-course attendance and segmented marks targets remain the default
after the A/B preference test. The three alternatives are available at `/#/alt`.
[Critique evidence and changes](../../README.md#critique-driven-changes)

| Check | Result |
| --- | --- |
| Seeded core flows | Computer Networks shows 2 classes of headroom. Operating Systems needs 33 of 50 in the final to reach 70. The planner saves a valid draft on the device. |
| Build and unit tests | The production build succeeded and all 129 tests passed. |
| Routes and states | 261 Chromium renders produced no page-level horizontal overflow or browser errors. Coverage included the seven standard forced states on all 21 numbered screens at 320 px and the six unnumbered routes at default. The 27 defaults were also checked at 768 and 1920 px and at 320 px with 200% app text size in English and Urdu. |
| Navigation and keyboard | Verified persistent chrome and search text at 375 and 1280 px, skip-link and search focus, overlay focus restoration, Urdu mirroring, and reduced motion. Browser and CSS fallback route motion affect the screen area. |
| Recovery and offline | Verified server error → Open saved copy, session expiry → Login → return to the interrupted marks screen, and sign-out clearing the saved draft. An offline tab could still reopen the public attendance fixture under `/reflex-student-portal/`. |
| Visual scope | Reviewed representative phone and desktop screens and greyscale Attendance Detail. The 200% Urdu mobile view wraps some navigation labels and clips the search placeholder. See the accessibility checklist for unverified criteria. |
| Deployment and report assets | The review used Vite’s local production preview. GitHub Pages is live at https://bilal-rauf-dev.github.io/reflex-student-portal/ and redeploys on every merge to `main`. The indexed gallery contains the Phase 4 captures, including the before and after critique pairs. |

[Screen and state inventory](../screens/README.md) · [Accessibility checklist](../ACCESSIBILITY.md) ·
[Phase 4 capture index](../assets/hifi/INDEX.md)
