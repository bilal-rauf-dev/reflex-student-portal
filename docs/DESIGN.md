# ReFlex Design System

The single source of truth for visual design. Read it before writing or editing any component. If a
change can't be traced to a rule below, don't make it.

**Lineage.** The visual language (editorial bento layout, one dark anchor card, flat surfaces with no
shadows, extreme type-weight contrast, numbers as the hero, flat square-ended charts, restrained
motion) is adapted from the TidyLine design system. The **colours, accessibility rules and behaviour
rules are ReFlex's own**, from Phases 1–3. **Precedence:** when a TidyLine style rule conflicts with a
ReFlex hard rule, the ReFlex rule wins. The conflicts and their resolutions are listed in §11.

---

## 1. Hard rules (never broken, whatever the style says)

1. **WCAG 2.2 AA.** Normal text ≥ 4.5:1. Large text, and any graphic or control boundary that
   carries meaning, ≥ 3:1. Every pair used is listed with its ratio in §2.
2. **Never colour alone.** Every status = line icon + word. Every error = icon + message under its
   field. Attendance squares use fill pattern + glyph, not hue.
3. **Body text ≥ 16 px.** Captions are 14 px and never carry primary content.
4. **Touch targets ≥ 48 × 48 px, ≥ 8 px apart.** The pinned primary action is full width and 52 px tall.
5. **Answer first, record second.** Every screen opens with the derived figure as its hero number.
6. **No screen stays silent.** Every screen has designed empty, loading, error and offline states.
7. **Estimates are labelled.** Derived figures say "Estimate" and link to the official record.
8. **English and Urdu.** All text comes from locales. Urdu uses Noto Nastaliq Urdu and `dir="rtl"`.
9. **Phone first, 360 × 800.** No horizontal scroll from 320 to 1920 px. Text scales to 200%.
10. **Phase 3 traceability.** Every hi-fi screen keeps its lo-fi element order and labels.

---

## 2. Colour (light theme, all ratios computed)

| Token | Hex | Role (TidyLine equivalent) | Text on it | Ratio |
|---|---|---|---|---|
| `--bg` | `#F5F7FB` | Page background (warm off-white) | `--ink` | 15.38:1 |
| `--surface` | `#FFFFFF` | Default card | `--ink` / `--text-2` | 16.49 / 7.10:1 |
| `--surface-dark` | `#0F1E3D` | **The one dark anchor card** per screen, nav bar, sidebar, toasts | `#FFFFFF` | 16.49:1 |
| `--accent` | `#1565E0` | **The one thing per view**: primary CTA, selected segment, focus ring, links | `#FFFFFF` | 5.29:1 |
| `--accent-on-dark` | `#12A5D9` | Active-nav rail, selected marker, chart highlight **on dark surfaces only** | — (vs dark 5.82:1) | ≥ 3:1 |
| `--ink` | `#0F1E3D` | Primary text, headings, hero numbers, present-class squares | — | — |
| `--text-2` | `#4A5878` | Secondary text, sync label, helper text, upcoming-class outline | on bg / surface | 6.62 / 7.10:1 |
| `--text-on-dark` | `#FFFFFF` | Text on dark | — | 16.49:1 |
| `--text-on-dark-2` | `#A9B4CC` | Muted text and inactive nav on dark | vs dark | 7.92:1 |
| `--control-line` | `#6B7A99` | Input, checkbox and segmented-control borders (meaningful boundaries) | vs surface | 4.31:1 |
| `--line` | `#DCE2EE` | Hairline dividers only (structural, never the only cue) | — | decorative |
| `--mist-blue` | `#E8F1FD` | Editorial surface (Home and dashboards only) | `--ink` / `--text-2` | 14.47 / 6.23:1 |
| `--mist-cyan` | `#DFF2F9` | Editorial surface (Home and dashboards only) | `--ink` / `--text-2` | 14.30 / 6.15:1 |
| `--safe` / `--safe-tint` | `#0B7A5A` / `#E4F7F1` | "Safe" status mark | on tint | 4.78:1 |
| `--risk` / `--risk-tint` | `#9A3412` / `#FFF4E5` | "At risk" mark, fee due soon | on tint | 6.72:1 |
| `--error` / `--error-tint` | `#B3261E` / `#FDECEA` | "Below threshold" mark, field errors | on tint | 5.72:1 |
| `--disabled-fg` / `--disabled-bg` | `#8A94A8` / `#EEF1F6` | Disabled controls (exempt, WCAG 1.4.3) plus no border and a `not-allowed` cursor | — | 2.70:1 |

Brand green `#17B98A` is logo-only.

**Discipline (from TidyLine):** each screen has **at most one dark card** (the nav bar is chrome, not
a card) and **one accent use pulled hard** (the primary CTA or the selected target). Editorial mists
are layout tools, never status colours, at most two per page, and only on Home and dashboard-like
screens (S-04, S-10, S-13). Semantic colours (safe, risk, error) appear only inside status marks,
field errors and the Below-threshold row.

**Dark mode:** out of scope for Phase 4. The token names are ready for it in Phase 5.

---

## 3. Typography: Quicksand for words, Rubik for numbers and buttons

Two families, each with one job (`--font-text`, `--font-num`):
- **Quicksand** (Google Fonts, OFL) is the main face: headings, body, labels, captions, nav, status marks.
  Its 400 weight is too thin to read well at 16 px on a phone, so **body text is 500 and nothing
  that people read is set below 500**.
- **Rubik** (Google Fonts, OFL) sets **every number a person reads as a value**: hero numbers,
  fractions, marks, amounts, dates, countdowns, percentages. It also sets **every button label**, and
  the segmented-control and nav labels, since those behave like buttons. Numbers always use
  `font-variant-numeric: tabular-nums`. A number inside a sentence of body text stays in Quicksand,
  so the sentence keeps one rhythm. Rubik is only for numbers that stand on their own.

| Style | Font | Size / weight / line-height | Used for |
|---|---|---|---|
| Hero number | Rubik | 56 / 800 / 1.0, tabular | The answer: headroom "2", required "33", days "6" |
| Display number | Rubik | 40 / 700 / 1.1, tabular | Fraction numerator (`29`/36), amounts on tiles |
| Value | Rubik | 16 / 500 / 1.5, tabular | Marks "8 / 10", amounts, dates in rows |
| H1 | Quicksand | 28 / 700 / 1.2 | Screen titles and greeting: left-aligned, sentence case |
| H2 | Quicksand | 20 / 700 / 1.3 | Card titles, tile labels |
| Body | Quicksand | 16 / 500 / 1.5 | All running text (`--ink`; supporting text `--text-2`) |
| Body strong | Quicksand | 16 / 700 / 1.5 | Row titles, labels above inputs |
| Caption | Quicksand | 14 / 600 / 1.45 | Sync label, legend, helper text, status marks |
| Button | Rubik | 16 / 500 / 1 | All buttons, segmented control, nav labels (13 / 500) |

Quicksand's heaviest weight is 700, so headings rely on size for contrast, and the big
weight contrast comes from Rubik's 800 numbers against Quicksand text. Input text is Quicksand 600.
Urdu: Noto Nastaliq Urdu for all text, same sizes, line-height × 1.6. Numerals stay Rubik in both
locales. **No all-caps eyebrows.**

---

## 4. Shape, elevation, spacing

- Card radius **16 px** (`--radius-card`). Buttons and inputs **10 px** (`--radius-btn`). Status marks
  and squares **6 px**. **No pills**, except the genuine On/Off toggle switch on S-18.
- **No shadows.** Cards separate from the page by background contrast. Dialogs and sheets use a 1 px
  `--line` border on a scrim of `--surface-dark` at 45%.
- Spacing: 4 px base on an 8 px rhythm (4, 8, 12, 16, 24, 32, 48). Whitespace sits **between** cards;
  inside them information can be dense. Card padding is 16 on phone and 24 on desktop. The grid gap is 12 on phone and 16 on desktop.

---

## 5. Layout: editorial bento

- **Phone (< 1024 px):** single column with a 16 px margin. Bento cards span 1 or 2 columns of a 2-column
  grid, so sizes are deliberately unequal. Never a uniform grid of identical cards.
- **Desktop (≥ 1024 px):** dark left sidebar (264 px), with content on a 12-column mosaic, max 1200 px.
- Headlines are large and left-aligned. The greeting on Home is **unframed** (no card behind it).
- Source order = reading order = mobile stacking order.

---

## 6. Navigation shell (ADR 0005 kept; TidyLine material applied)

- **Phone: four-item bottom bar** (Home, Search, Alerts, Profile) on `--surface-dark`. Inactive is
  `--text-on-dark-2`; active is white with a **3 px `--accent-on-dark` rail** across the top of the item.
  The rail **travels** between items (one shared element). Each item is ≥ 48 px tall, icon plus label.
- **Desktop: dark left sidebar**, 264 px. The ReFlex wordmark in bold white, then inline search, then
  the same four destinations plus the five sections (My Progress, Registration, Fees,
  Requests & Alerts, Settings & Help). Active row: slim `--accent-on-dark` rail on the left edge and
  white text, with no filled tile.
- **Top of every child screen:** a labelled back link "‹ Attendance" (48 px target), then an H1. No
  floating action buttons.

---

## 7. Components

| Component | Spec |
|---|---|
| **Button** | Primary: `--accent` fill, white text. Secondary: `--surface` with 1 px `--control-line` border, `--ink` text. Text: underlined `--accent`. All 10 px radius, ≥ 48 px. States: default, pressed (darken 8%), disabled, loading (spinner + `aria-busy`, label kept) |
| **Input** | Label above (Body strong), 1 px `--control-line` border, 10 px radius, 48 px. Focus: 2 px `--accent`. Error: 2 px `--error` border plus icon and message below. **Underline field** for the single most important input on a form (roll number on Login, the search on S-12): no box, 1 px rule thickening to 2 px `--accent` on focus |
| **Status mark** | Flat rectangle, 6 px radius, 1 px semantic border, tint fill, **line icon + word**: Safe (check), At risk (triangle), Below threshold (octagon-x), New (dot), Draft (pencil), Not published (clock). Never a pill |
| **Segmented control** | Target picker 60 / 70 / 80 / Other: one bordered row, each segment ≥ 48 px. Active = **inset 3 px bottom `--accent` rule** plus bold text, not a filled pill |
| **Milestone bar** | Attendance and credits: square-ended flat bar, `--ink` fill on a `--line` track, a **labelled tick at 80%**, 0–100 scale. Never a capsule |
| **Class grid** (TidyLine activity grid) | 44 px squares, 6 px radius. **Present = solid `--ink` + white check**, **Absent = 45° hatched `--ink` + cross**, **Upcoming = 1.5 px `--text-2` outline, empty**. Legend in text below |
| **Fraction stat** | `29`/36 with the numerator bold at Display size. Used for attended/held and earned/published |
| **Sparkline** | CGPA trend: 2 px `--ink` line with **every point labelled** with its value (ReFlex rule) and the latest point marked |
| **Toggle** | Pill switch (allowed exception), with an "On"/"Off" word beside it |
| **Toast** | Dark card bottom-centre above the nav, 16 px radius, message plus underlined action (Undo / View), dismiss glyph, auto-dismiss after 6 s, `role="status"` |
| **Dialog / sheet** | `--surface`, 1 px `--line`, 16 px radius, scrim, sticky title, focus trap, Esc closes. Destructive confirm uses an `--error` text button plus a secondary Cancel |
| **Empty state** | Plain card: line icon (not in a circle), H2, a sentence naming what's missing **and who supplies it**, one action |
| **Skeleton** | Flat `--line` blocks with the visible text "Loading attendance…". No shimmer |
| **Offline banner** | Full-width `--risk-tint` strip, risk border, cloud-off icon, "You are offline. This is the record as it was yesterday." |
| **Countdown** | Plain bold text ("Opens in 6 days"). Never a coloured pill |
| **Tile** (Home) | Whole tile is the link. Bare line icon (24 px, never in a circle), H2 label, status line, optional status mark. Spans 1 or 2 columns |

Icons: **Lucide** line icons, 20–24 px, 2 px stroke, `currentColor`. No emoji, no icon circles.

---

## 8. Motion

`--dur-fast: 160ms` (fades, colour), `--dur-move: 220ms` (nav rail, sheets),
`--ease: cubic-bezier(0.2, 0, 0, 1)`. Route change: fade from `blur(4px)` over `--dur-fast`. The
"Updated" label on S-08 fades in. No bounce, spring or stagger. Everything drops to ~0 ms under
`prefers-reduced-motion`.

---

## 9. Screen compositions (core)

- **S-04 Home:** unframed greeting (H1) and sync caption → **dark Needs-attention card** (course
  name, hero "2", "more classes you can miss in Computer Networks", At-risk mark, primary "Check
  attendance") → bento tiles: Attendance (2-col, `--mist-blue`), Marks and Registration (1-col each;
  Registration on `--mist-cyan` with hero "6" days), Fees (2-col, "Rs 194,500 due in 9 days"), then
  Transcript, Degree Progress, Requests and Help (1-col white). Exactly 8 tiles, as in the lo-fi.
- **S-06 Attendance Detail:** back link → H1 course name → unframed answer: hero "2" + "more
  classes you can miss before dropping below 80%" + At-risk mark → milestone bar with 80% tick →
  fraction `29`/36 attended → white card "Last 12 classes" with the class grid and legend → pinned
  "Full log" (primary) and "Set alert" (secondary).
- **S-08 Marks & Projection:** back link → H1 "Operating Systems" → fraction `37`/50 "published
  so far" → segmented "Aim for a total of (marks out of 100)" → **dark result card**: "Target 70",
  hero "33" "of 50 needed in the Final", working "70 − 37.0 = 33", "Updated" → white card of
  assessment rows (Not-published rows marked and excluded) → "Estimate" note and official-record link.
- **S-11 Registration:** countdown hero "6" days → white draft card rows → clash card (risk tint,
  full border, names the course and Mon/Wed 8:30) with "Other sections" (primary) and Remove →
  "Saving a draft does not register you." → pinned "Save draft".

---

## 10. Never do this

Pill badges · all-caps eyebrow labels · icon-in-a-circle bullets · gradient heroes · emoji icons ·
glassmorphism · drop shadows · uniform grids of identical stat cards · green-check-in-a-circle success
· colour-only status · placeholder-only labels · body text under 16 px · invented data (every figure
comes from `src/lib` over seeded data).

---

## 11. TidyLine → ReFlex conflicts and how they're resolved

| TidyLine rule | ReFlex decision | Why |
|---|---|---|
| Coral accent, warm off-white, lavender | ReFlex blue `#1565E0`, `#F5F7FB`, blue/cyan mists | The group's colours stay |
| Body copy 14–15 px | 16 px minimum | Phase 4 brief, Ayesha persona |
| One sans family only (Inter-like) | Quicksand for words plus Rubik for numbers and buttons, each with a fixed job | Group's choice. Rounded Quicksand suits a friendly student tool; Rubik's sturdier figures keep the hero numbers and tap targets crisp. Quicksand body at 500, not 400, to stay legible |
| No red, no green/red semantic pair | Keep Safe / At risk / Below threshold colours, always with icon + word | FR-09 named risk states; brief §2.1 asks for Error and Success roles |
| Permanent sidebar; drawer on phone | Four-item bottom bar on phone, sidebar on desktop only | ADR 0005 and the P3 lo-fi |
| No uniform card grid vs the Launchpad's 8 tiles | Keep 8 tiles with unequal spans plus one dark card | P3 traceability, and avoids the anti-pattern |
| Selectable accent, density toggle, dark mode | Not built | Not needed by the core tasks or the brief; time |
| Deltas never coloured | Kept: CGPA change is plain signed text | Compatible |
