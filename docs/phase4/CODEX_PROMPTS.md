# Codex Prompts: Phase 4

Run these **in order**, one Codex task each, from the repo root (`reflex-student-portal`).
After each one: run `npm test` and `npm run dev`, click through the result, and commit before starting the next.
Prompt 6 is a template for critique-driven fixes. Prompt 7 is the optional back-end bonus.

---

## Prompt 1: Scaffold, seed fix, design system, app shell

```
You are working in the ReFlex repo (CS3014 Applied HCI course project). Read these first:
README.md, docs/WORKING_AGREEMENT.md (sections 5 and 6 are hard rules), docs/ARCHITECTURE.md,
docs/screens/README.md, docs/DESIGN.md (THE design system: every visual decision must trace to it),
docs/phase4/design-preview.html (the visual target: match it closely), docs/phase4/PLAN.md, src/lib/*,
src/hooks/*, src/data/*, src/locales/*.

Git: create branch feat/phase4-app from feat/prototype-core (NOT main; main lacks src/lib).
Conventional Commits, one commit per numbered step below.

1. SEED DATA MUST MATCH THE PHASE 3 STORYLINE. Edit src/data only (never seed derived values):
   - CS3001 Computer Networks: 48 scheduled lectures, 36 held so far, 29 attended, 12 still to
     come, so calculateHeadroom = 29 + 12 - ceil(0.8*48 = 38.4 -> 39) = 2, status "At risk".
     Adjust lectures.json / enrolments.json so calculateHeadroom gives exactly 2 for CS3001.
   - Add an Operating Systems course (code CS2006, "Operating Systems", 3 cr, BCS-5B, realistic
     slots that do not clash with the current timetable), enrol the student, and add assessments
     totalling 100 where published marks sum to 37.0 of 50 and the Final (50) is unpublished, so
     requiredScore for target 70 gives requiredPercent 66, i.e. 33 of 50. Add a pure helper in
     src/lib/marks.js (with tests) that converts requiredPercent into "marks needed out of the
     remaining weight" so screens can show "33 of 50" without doing arithmetic.
   - Keep at least one "Below threshold" course and one course with no marks published (empty state).
   - Update any tests in src/lib/*.test.js and seed.test.js that pin old numbers. Add tests that pin
     CN headroom = 2 and OS required = 33 of 50 at target 70. `npm test` must pass.
   - Check that preview.js output now shows these figures.

2. SCAFFOLD: Vite 5 + React 18.3.1 + react-router-dom 6 (HashRouter, so GitHub Pages deep links
   work) + lucide-react. vite base: './'. Add scripts: dev, build, preview:app (vite preview).
   Keep the existing `test` and `preview` scripts working. index.html loads Quicksand (500,600,700), Rubik (500,700,800) and
   Noto Nastaliq Urdu from Google Fonts. Entry src/main.jsx wraps the app in DataProvider with all
   seed JSON. No backend, no real clock: `now` always comes from meta.json via useNow().

3. DESIGN TOKENS: src/styles/tokens.css with CSS custom properties for EXACTLY the colours, type
   scale, spacing, radius, motion and touch sizes in docs/DESIGN.md sections 2-4 and 8, using its
   token names. No other hex values anywhere in the codebase. No box-shadow anywhere (focus uses
   outline). No pill shapes except the S-18 toggle switch. Copy the CSS approach of
   docs/phase4/design-preview.html where it helps. src/styles/base.css: reset, body Quicksand 500 16px; Rubik for buttons and standalone numbers
   exactly as docs/DESIGN.md section 3 assigns them; :focus-visible
   2px primary ring with 2px offset, [dir=rtl] support, Urdu font and line-height when lang=ur.

4. COMPONENTS in src/components/, one folder each, using tokens only, built EXACTLY to the specs in
   docs/DESIGN.md section 7 (status marks not pills; segmented control with inset accent rule;
   milestone bar with labelled 80% tick; class grid solid/hatched/outlined + glyph; fraction stat;
   dark toast with underlined Undo; underline field for the one key input per form). Also:
   Button (variant primary|secondary|text; states default, pressed via :active, disabled, loading
   with spinner + aria-busy), Input (label above field, never placeholder-only; states default,
   focused, filled, error with icon + message under the field linked by aria-describedby,
   disabled; types text, password with show/hide eye, number 0-100), BottomNav (Home, Search,
   Alerts, Profile on the dark surface; active item white with the travelling 3px cyan rail +
   aria-current; becomes the dark 264px left sidebar at >=1024px per DESIGN.md section 6), TopBar (back link "‹ <Parent>" or root title), Tile, CourseRow, StatusMark (safe,
   at-risk, below, new, draft, not-published: ALWAYS icon + word, colour only reinforces),
   NeedsAttentionCard, Toast (auto-dismiss 5s, optional Undo action, role=status), Dialog (focus
   trapped, Esc closes, confirm and destructive variants), EmptyState (icon, title, text naming
   what is missing and who supplies it, action), Skeleton (with visible "Loading …" text label),
   OfflineBanner, SyncLabel. Touch targets >= 48x48, >= 8px apart. All text from locales via
   useTranslation; add any new keys to BOTH en.json and ur.json in the same commit.

5. DESIGN SYSTEM PAGE: route /design-system renders every colour (swatch, hex, role, contrast
   ratio text), every type style, spacing scale, and every component in every variant/state
   side by side, with headings matching docs/DESIGN.md section 7. This page is used for
   screenshots and for importing into Figma, so lay it out in labelled frames 360px wide.
   Also include the "Never do this" list from DESIGN.md section 10 as a checklist at the bottom.

6. APP SHELL + ROUTES (empty placeholder screens are fine for now; Prompt 2/3 fill them). Use the
   Phase 2 sitemap numbers as route ids:
   /splash S-01, /onboarding S-02, /login S-03, / (Home) S-04, /attendance S-05,
   /attendance/:code S-06, /marks S-07, /marks/:code S-08, /transcript S-09, /progress S-10,
   /registration S-11, /registration/search S-12, /fees S-13, /fees/how-to-pay S-14,
   /requests S-15, /requests/:id S-16, /alerts S-17, /settings/notifications S-18,
   /profile S-19, /settings/display S-20, /help S-21.
   Bottom nav on every screen after login. Back links always labelled with the parent name.
   Language toggle (English / اردو) remembered in localStorage (try/catch), sets lang + dir.

7. FORCED STATES FOR DEMO AND SCREENSHOTS: a hook useScreenState() that returns
   'default' | 'loading' | 'empty' | 'error' | 'offline' | 'success' | 'disabled', read from
   ?state= in the hash URL, else from real data (empty when no records, offline when
   navigator.onLine is false). Each screen's first load shows its skeleton for 600 ms so loading
   is real, not faked. Also add a "Demo controls" section at the bottom of /profile
   that can toggle simulated offline and simulated server error for the video.

Acceptance: npm test passes; npm run build succeeds with no warnings about missing keys;
/design-system shows every component variant; every route renders without console errors;
no horizontal scroll at 320px. Report the new CN and OS figures in your final message.
```

---

## Prompt 2-ALL: Every screen in one pass (replaces Prompts 2, 3 and 4)

Prompt 1 is done: `feat/phase4-app`, 7 commits, 113 tests passing. Paste this next. Prompts 2–4 below stay only as reference.

```
Continue on branch feat/phase4-app in the ReFlex repo. The scaffold, tokens, components, 21 routes,
/design-system, forced states (?state=) and demo controls already exist. This task builds EVERY
screen to hi-fi in one pass.

READ FIRST: docs/DESIGN.md (the design system; section 9 = screen compositions, section 10 =
banned patterns), docs/phase4/design-preview.html (S-04, S-06, S-08 must look like it),
docs/phase4/PLAN.md section 3, docs/WORKING_AGREEMENT.md sections 5-6, the Phase 3 lo-fi SVGs in
docs/assets/wireframes/ and the state boards in docs/assets/wireframes/boards/states-s-06/08/11.svg.
Every hi-fi screen keeps its lo-fi layout, labels and element order: it is the same screen in hi-fi.

STEP 0: commit docs/DESIGN.md and docs/phase4/ (currently untracked) as
"docs(design): add Phase 4 design system and plan".

HOW TO WORK (time is short, so order matters):
- Do the parts IN ORDER: A, then B, then C, then D. Finish and commit each group (Conventional
  Commits, scope = module) before starting the next, so if you are cut off, everything already
  committed works. Run npm test + npm run build before every commit.
- All arithmetic stays in src/lib as pure functions with tests; screens only render selector output.
  Never read the clock (useNow). Missing marks are never zero. Logic returns named states, never colours.
- Every user-facing string goes into BOTH src/locales/en.json and ur.json in the same commit.
- Reuse the existing components; add a new component only if DESIGN.md section 7 lists it.
- Every screen supports ?state= (default, loading, empty, error, offline, success, disabled where it
  applies), shows a 600 ms skeleton with a visible "Loading …" label on first load, shows the
  OfflineBanner when offline, and has a labelled back link and the bottom nav (sidebar on desktop).
- Error messages say what went wrong AND how to fix it (never "Error" or "Invalid input").
  Irreversible actions get a confirm Dialog. Removals get a Toast with Undo.
- Touch targets >= 48 px; no horizontal scroll at 320 px; nothing clipped at 200% text size.

================ PART A: THE THREE CORE TASKS (highest priority) ================
S-03 Login: roll number as the underline field (format 2 digits, 1 uppercase letter, hyphen, 4
  digits; error "Enter your roll number like 24F-1234."), password (min 8; show/hide; error "Use at
  least 8 characters."), Sign in disabled until both valid, loading spinner 600 ms, wrong password
  "Wrong password. Check it and try again. 2 attempts left.", demo login 00F-0001 / reflex-demo
  (invented), "Forgot password?" 48 px text button -> dialog saying resets happen on the official
  portal, offline "No internet. Check your connection and try again." with Sign in disabled.
S-04 Home (version A, Launchpad), per DESIGN.md 9: unframed greeting + sync label; ONE dark
  Needs-attention card with the single most urgent item (CN at risk, hero "2", At-risk mark,
  "Check attendance" -> /attendance/CS3001), or "Nothing needs your attention today." when nothing
  is urgent; the 8 bento tiles with live status lines from buildDashboard (replace any placeholder
  values with real derived ones).
S-05 Attendance List: 80% rule stated in words at the top; one row per course with headroom
  (Rubik), StatusMark, milestone bar with a labelled 80% tick; "0" + "N short of 80%", never negative.
S-06 Attendance Detail (T1): hero headroom "2" + sentence, StatusMark, milestone bar, fraction
  29/36 + "12 classes still to come", "Last 12 classes" class grid (solid present + check, hatched
  absent + cross; tapping a square shows date + topic in a toast), legend, pinned "Full log"
  (primary, bottom sheet with all classes) and "Set alert" (secondary ->
  /settings/notifications#attendance-at-risk). States per states-s-06.svg: empty "No classes logged
  yet", loading "Loading attendance…", error "Couldn't load attendance" + Try again / Go back.
  Desktop >= 1024: answer column beside the full-term grid.
S-07 Marks List: per course "37 of 50 published (74%)" (Rubik figures), New mark until opened,
  unpublished never counted.
S-08 Marks & Grade Projection (T2): fraction 37/50 published; "Aim for a total of (marks out of
  100)" SegmentedControl 60/70/80/Other; dark result card "Target 70", hero "33", "of 50 needed in
  the Final", working "70 − 37.0 = 33", "Updated" label fades in on change; Other opens a 0-100
  number input with error "Enter a total between 0 and 100."; an unreachable target says so in
  plain words; assessment rows with "Not published" marks naming who publishes them (FR-13);
  "Estimate" note + official-record link; "What is the class average (MCA)?" -> /help#mca.
  States per states-s-08.svg (empty "No marks published yet" + Back to Marks / Alert me).
S-11 Registration Planner (T3): hero countdown "Registration opens in N days"; draft rows;
  prerequisite / clash / fee checks re-run on every add/remove; clash card (risk tint, full border)
  naming the other course and shared days/time, with "Other sections" (primary, bottom sheet of
  sections that fit) and Remove (toast with Undo); "Saving a draft does not register you." above
  pinned "Save draft" -> toast "Draft saved · not registered yet"; leaving with unsaved changes asks
  via Dialog; draft persisted in localStorage (try/catch); fee-hold card links to S-13. States per
  states-s-11.svg (empty "Your draft is empty" + Add course; save error keeps changes on device).
S-12 Course Search: underline search field filtering by code or title as you type; "Fits my
  timetable" toggle; locked courses state the reason ("Needs 90 credit hours, you have 68") and link
  to /progress; Add returns to S-11 with the course added; no-results state offers section links.
S-13 Finance Timeline: next unpaid challan as the top card (Rubik amount, "due in N days" mark,
  "How to pay" -> S-14); paid items under History.
S-18 Notification Settings: all categories Off by default (opt-in), 76 px rows with Toggle +
  On/Off word; arriving via #attendance-at-risk scrolls to and highlights that row; Save -> toast
  "Alert settings saved"; if browser notification permission is denied, show the permission-denied
  block (how to allow it; in-app alerts still work).
S-21 Help & Glossary: search; entries with plain definition, short example and "Used on" link; MCA,
  CLO, PLO, Cr. Ernd and grade codes I, W, N, -; #mca opens that entry; text switches with language.
COMMIT after A. Check: T1 Home -> CN "2" in 1 tap; T2 Home -> Marks -> OS -> 70 -> "33 of 50" in
3 taps; T3 Home -> Registration -> + Add course -> Add -> Save draft in 4 taps, at 360 and 1280 px.

================ PART B: REMAINING SCREENS + APP-WIDE STATES ================
S-01 Splash (logo, 1.2 s, then /onboarding on first visit else /login). S-02 Onboarding: 3 short
  cards (Answer first · Never colour alone · Works offline), Skip/Next, language choice on card 1,
  ends at /login, first-use flag in localStorage.
S-09 Transcript: semesters as stacked cards (no horizontal scroll at 360 px, FR-19); every status
  code a labelled mark with a legend on the same screen (FR-18).
S-10 Degree Progress: CGPA trend with the Sparkline (every point labelled), credits earned vs 130
  as a milestone bar, deltas as plain signed text.
S-14 Payment How-To: bank and online steps, shown only on request (FR-25).
S-15 Requests Inbox: one inbox; each request's state from Not open / Open until <date> /
  Submitted / Under review / Decided (FR-28); empty state.
S-16 Request Detail & Submit: attachment validated for type (PDF/JPG/PNG) and size (<= 2 MB)
  before submit, with exact messages (FR-29); Submit opens a confirm Dialog naming what will be
  sent (NFR-05); success toast; Withdraw (confirm) while undecided.
S-17 Notifications (Alerts tab): in-app alerts from notifications.json with a "New" mark; empty
  "No alerts yet. Turn on the ones you want in Alert settings." + link.
S-19 Profile & Privacy: CNIC, date of birth, mobile masked by default with Reveal/Hide each
  (FR-06); Sign out with confirm dialog that clears cached data; keep the demo controls.
S-20 Display & Language: English / اردو (all labels switch at once, dir=rtl, Urdu font), text
  size 100 / 150 / 200% (FR-38).
Search tab: overlay searching courses, fees, requests and glossary terms with grouped results;
  no-results text links to the core sections.
APP-WIDE STATES (each reachable by ?state= for screenshots):
- No internet: OfflineBanner "You are offline. This is the record as it was <sync age>." on every
  data screen; countdowns hidden with the existing locale message; Save draft queues locally.
- Server error: full screen "We couldn't reach ReFlex. Your saved data is safe. Try again in a
  moment." + Try again + Open saved copy.
- Session expired: Dialog "Your session ended for your security. Sign in again. Your draft is
  kept." -> /login, then back to the screen they were on.
- Permission denied: the S-18 block from Part A.
- First use: S-02.
COMMIT after B. Check: every tile, nav item and link leads somewhere real; Urdu renders on S-06
and S-20; 200% text works on S-06 and S-08.

================ PART C: A/B ALTERNATIVES FOR CRITIQUE ================
Separate routes reusing the same components, tokens, data and lib. Do NOT change version A.
/alt/home-b (S-04 B, "Priority feed"): no tile grid; one vertical list of full-width status rows
  sorted by urgency (at-risk attendance, fee due, registration countdown, new marks, then all-clear
  rows), each with mark + one-line answer; a final "Browse all sections" row opens a sheet with the
  8 sections. Still exactly one dark card.
/alt/attendance-b (S-06 B, "Course switcher"): horizontally scrollable segmented tabs for every
  course; the selected course shows a ring (butt caps, Rubik percentage) with the headroom sentence
  under it, then a month calendar of classes using the same solid/hatched/outlined + glyph cells.
/alt/marks-b (S-08 B, "Slider"): a 0-100 slider (keyboard accessible, 48 px thumb, value shown as
  text) replaces the segmented control; live result; per-assessment breakdown under it.
/alt index page listing A vs B links per pair. All support ?state=.
COMMIT after C.

================ PART D: SCREEN SPECS (source for Section 4 of the report) ================
For every screen S-01..S-21 write docs/screens/NN-slug.md from docs/screens/_TEMPLATE.md with REAL
content from what you built: the question it answers, the exact answer string, how the user arrives
and where they can go, primary action, states table with exact copy, data fields + the lib
function behind each derived value, actions (reversible?), FRs covered, accessibility notes
(contrast pair, target sizes, labels, language). Add an ELEMENTS table to each:
Element | Type | What it does | Rules / validation | Feedback to user, listing every interactive
element. Tick the Spec column in docs/screens/README.md. Describe only behaviour the app really has.
COMMIT after D.

FINAL MESSAGE: list per screen (S-01..S-21, alt routes, app-wide states) whether it is Working,
Partly or Not built, with one line on anything partial. This list goes into the report's honest
feature-status table, so do not round up.
```

---

## (Reference only) Prompt 2: The three core tasks (Tier A screens)

```
Continue on feat/phase4-app in the ReFlex repo. Re-read docs/DESIGN.md (especially section 9,
screen compositions), docs/phase4/design-preview.html (S-04, S-06 and S-08 must look like it),
docs/phase4/PLAN.md section 3, and the
Phase 3 lo-fi SVGs in docs/assets/wireframes/ (s-03, s-04, s-05, s-06, s-07, s-08, s-11, s-12,
s-13, s-18, s-21) and state boards in docs/assets/wireframes/boards/states-s-06/08/11.svg. Each
hi-fi screen must keep the lo-fi layout, labels and element order. It is the same screen in hi-fi,
not a redesign. All arithmetic stays in src/lib (add pure functions + tests there if needed);
screens only render selector output. Both locales in the same commit.

Build these screens fully, matching the lo-fi, with every state below working:

S-03 Login: roll number (format like 24F-1234: 2 digits, 1 uppercase letter, hyphen, 4 digits;
  message "Enter your roll number like 24F-1234."), password (min 8; show/hide), Sign in disabled
  until both valid, spinner while "signing in" (600 ms), wrong-password error "Wrong password.
  Check it and try again. 2 attempts left." The demo login is 00F-0001 / reflex-demo
  (invented, documented in README). "Forgot password?" is a 48px text button that opens a
  dialog explaining that the reset is done on the official portal. Offline: "No internet. Check
  your connection and try again." and the button is disabled.
S-04 Home (Launchpad = version A): greeting, sync label, ONE Needs-attention card (most urgent
  item only: CN at risk -> "Check attendance" button to /attendance/CS3001), 2x4 tiles
  (Attendance, Marks, Registration, Fees, Transcript, Degree Progress, Requests, Help) each with
  a live status line from buildDashboard; tiles needing action show a filled status chip.
  If nothing is urgent, the card is replaced by "Nothing needs your attention today."
S-05 Attendance List: 80% rule in words at top; one 92px row per course with headroom number,
  StatusMark, milestone bar with a labelled 80% tick; shows 0 + "N short of 80%" never negative.
S-06 Attendance Detail: H1 answer "You can miss 2 more classes" (Display style), chip, 80% bar,
  attended vs held, last 12 classes as 44px squares with tick/cross icons (tap shows date + topic
  in a toast), pinned "Set alert" (-> /settings/notifications#attendance-at-risk) and "Full log"
  (bottom sheet with all classes). States: empty "No classes logged yet", loading skeleton
  "Loading attendance…", error "Couldn't load attendance" + Try again / Go back, offline banner.
  Desktop >=1024px: answer column beside full-term grid.
S-07 Marks List: per course "37 of 50 published (74%)", New chip until opened, unpublished never
  counted as zero.
S-08 Marks & Grade Projection (version A): running total, assessment rows ("Not published"
  rows excluded and named, with who publishes them, FR-13), "Aim for a total of (marks out of
  100)" segmented control 60/70/80/Other; result updates instantly with heading "Target 70: you need 33 of
  50 in the Final", working line "70 − 37.0 = 33", "Updated" label flashes on change; Other opens
  a number input 0-100 with error "Enter a total between 0 and 100."; unreachable target says so
  plainly; "What is the class average (MCA)?" -> /help#mca. States per states-s-08.svg.
S-11 Registration Planner: window dates + countdown ("Registration opens in N days"), draft
  list with prerequisite / clash / fee checks re-run on every add/remove; clash card names the
  other course + shared days/time and has filled "Other sections" (bottom sheet listing
  sections that fit) and Remove; Remove shows a toast with Undo; line above actions "Saving a
  draft does not register you."; Save draft -> toast "Draft saved · not registered yet";
  leaving with unsaved changes asks via Dialog; draft persisted in localStorage (try/catch).
  If a fee hold exists, a card links to S-13. States per states-s-11.svg (save error keeps
  changes on device).
S-12 Course Search: 52px search field filtering by code or title as you type; "Fits my
  timetable" toggle; locked courses show the reason ("Needs 90 credit hours, you have 68") and
  link to /progress; Add returns to S-11 with the course added. No-results state offers links.
S-13 Finance Timeline: next unpaid challan as the large top card with "Rs X due in N days" and
  a "How to pay" button (-> S-14); paid items in History.
S-18 Notification Settings: every category off by default (opt-in), 76px rows with On/Off word,
  arriving from Set alert scrolls to and highlights "Attendance at risk". Save -> toast
  "Alert settings saved". If browser notification permission is denied, show the
  permission-denied block (PLAN.md section 3, app-wide states) instead of failing.
S-21 Help & Glossary: search, entries with plain definition, short example, "Used on" link; MCA,
  CLO, PLO, Cr. Ernd and the grade codes I, W, N, -; first match opens; definitions switch with
  the language.

Every error message must say what went wrong and how to fix it (never "Error" or
"Invalid input"). Every irreversible action gets a confirm Dialog; every removal gets Undo.
Acceptance: walk T1 (Home -> CN headroom 2 in 1 tap), T2 (Home -> Marks -> OS -> 70 -> "33 of
50" in 3 taps), T3 (Home -> Registration -> + Add course -> Add -> Save draft in 4 taps) at 360px
and 1280px; every ?state= value renders on S-06, S-08, S-11; npm test passes.
```

---

## (Reference only) Prompt 3: Remaining screens, app-wide states, screen specs

```
Continue on feat/phase4-app. Using the same components and rules, build the remaining screens.
Default plus the listed states each, no dead ends:

S-01 Splash (logo docs/assets/logo.png, 1.2s, then /onboarding on first visit or /login).
S-02 Onboarding: 3 short cards (Answer first · Never colour alone · Works offline), Skip and
  Next, language choice on card 1, ends at /login; first-use flag in localStorage.
S-09 Transcript: semesters as stacked cards (no horizontal scroll at 360px, FR-19), every status
  code a labelled chip with a legend ON THE SAME SCREEN (FR-18).
S-10 Degree Progress: CGPA trend chart (inline SVG, each point labelled with its value),
  credits earned vs 130 required.
S-14 Payment How-To: steps for bank and online, shown only on request (FR-25).
S-15 Requests Inbox: one inbox, each request with an explicit state chip from: Not open, Open
  until <date>, Submitted, Under review, Decided (FR-28). Empty state.
S-16 Request Detail & Submit: form with attachment validated for type (PDF/JPG/PNG) and size
  (<=2 MB) BEFORE submit, with exact messages (FR-29); Submit opens a confirm Dialog naming what
  will be sent (NFR-05); success toast; "Withdraw" while not decided.
S-17 Notifications (Alerts tab): list of in-app alerts from notifications.json, unread dot +
  "New" word, empty state "No alerts yet. Turn on the ones you want in Alert settings."
S-19 Profile & Privacy: CNIC, date of birth, mobile masked by default with Reveal/Hide each
  (FR-06); Sign out (confirm dialog, clears cached data); Demo controls from Prompt 1.
S-20 Display & Language: English / اردو toggle (all labels switch at once, dir=rtl), text size
  100/150/200% (FR-38, nothing clipped at 200%).
Search tab: an overlay on Home searching courses, fees, requests and glossary terms with grouped
  results; no-results text offers links to the core sections (P2 navigation spec).

APP-WIDE STATES (one route or overlay each, reachable via ?state= for screenshots):
- No internet: OfflineBanner "You are offline. This is the record as it was <sync age>." on every
  data screen; countdowns hidden with the existing locale message; Save draft queues locally.
- Server error: full-screen "We couldn't reach ReFlex. Your saved data is safe. Try again in a
  moment." + Try again + Open saved copy.
- Session expired: Dialog "Your session ended for your security. Sign in again. Your draft is
  kept." -> /login, then returns to the screen they were on.
- Permission denied (notifications): block on S-18 explaining how to allow it in the browser,
  noting in-app alerts still work.
- First use: S-02.

SCREEN SPECS: for every screen S-01..S-21 write docs/screens/NN-slug.md from
docs/screens/_TEMPLATE.md, filled with REAL content from the built screen: question, answer
string, states table with the exact copy, data fields + the lib function behind each derived
value, actions table (reversible?), FRs, accessibility notes. Then add an ELEMENTS table to each:
Element | Type | What it does | Rules / validation | Feedback to user, listing every
interactive element. Tick the Spec column in docs/screens/README.md. These files are the source
for Section 4 of the report, so be exact and do not invent behaviour the app does not have.

Acceptance: every tile, bottom-nav item and link leads somewhere real; 320px no horizontal
scroll; 200% text size usable; Urdu renders on S-06 and S-20; npm test and npm run build pass.
```

---

## (Reference only) Prompt 4: A/B alternatives for critique

```
Continue on feat/phase4-app. For the design critique we need a second, genuinely different
hi-fi version (B) of three screens. A is what is already built. Build B as separate routes that
reuse the same components, tokens, data and lib functions. Do NOT change version A.

/alt/home-b (S-04 B): "Priority feed". No tile grid. A single vertical list of status rows sorted
  by urgency (at-risk attendance, fee due, registration countdown, new marks, then "All clear"
  rows), each row a full-width tappable item with chip + one-line answer; a final "Browse all
  sections" row opens a sheet with the 8 sections. Same bottom nav.
/alt/attendance-b (S-06 B): "Course switcher". Horizontally scrollable segmented tabs for all
  courses at the top; selected course shows a ring with the percentage and the headroom sentence
  inside/under it, then a month-calendar view of classes (tick/cross icons in cells, not colour
  alone). No separate list screen needed in this version.
/alt/marks-b (S-08 B): "Slider". A 0-100 slider (keyboard accessible, 48px thumb, value shown in
  text) replaces the target chips; result updates live; below it a per-assessment breakdown of
  what the remaining Final needs. Same validation messages.

Add an index page /alt listing A vs B links for each pair. Both versions must support ?state=.
Acceptance: each B is usable end to end at 360px, A routes unchanged, npm run build passes.
```

---

## Prompt 5: Fixes, offline, screenshots, deploy, README

```
Continue on feat/phase4-app. docs/DESIGN.md and docs/phase4/CODEX_PROMPTS.md have uncommitted
updates from the group: commit them first as "docs(design): apply group review to design system".
Then read docs/DESIGN.md again in full before step 0; sections 4, 6, 7, 8 and 9 changed.
This is a long task: do steps 0a-0m, then 1, 2, 3, in that order, committing as you go, so a
cut-off still leaves every finished step committed and working.

0. FIXES FOUND IN REVIEW (commit as fix(...) before anything else; add tests where logic changes):
   a. S-08: src/modules/shell/Marks.jsx renders a stray "0" in the result card on first load,
      because `{updated && …}` renders the number 0. Use `updated > 0 &&`. Check the whole codebase
      for the same `{number && …}` pattern.
   b. S-06 (and anywhere else): the At-risk StatusMark stretches to the full width of the
      column. Status marks are inline, sized to their content (DESIGN.md section 7); fix it in
      StatusMark.css (e.g. align-self:flex-start / inline-flex / width:fit-content), not per screen.
   c. Bottom-nav "Search" currently opens /registration/search (S-12 Course Search). Per the Phase 2
      IA, Search is GLOBAL: add a /search route (no new screen number; it is the global search
      embedded from Home) with one underline search field and grouped results for courses, fees,
      requests and glossary terms, each deep-linking to its screen, plus a no-results state linking
      to the core sections. Point the Search tab there. S-12 stays the registration course search,
      reached from "+ Add course" on S-11. If grouped global results already exist inside S-12,
      move them to /search.
   d. Loading states show "Waiting for records from the course instructor." under
      "Loading attendance…". That sentence is empty-state copy; loading states show only the
      skeleton + "Loading …" label. Check every screen.
   e. OFFLINE (FR-37 is a Must): add a hand-written service worker (public/sw.js, registered in
      main.jsx only in production builds and only when 'serviceWorker' in navigator) that precaches
      the built app shell and assets on install (read the file list from the Vite manifest or a
      generated list) and serves cache-first for same-origin GET requests, so the app reopens offline
      with the last synced data and the OfflineBanner. Bump a cache version on each build. It must
      work under the GitHub Pages sub-path /reflex-student-portal/. Update S-xx status notes.
   GROUP REVIEW CHANGES. docs/DESIGN.md was updated for each of these; follow its exact specs:
   g. SEARCH FIELD (DESIGN.md section 7 "Search field"): every search box (/search, S-12, S-21,
      the sidebar) shows the magnifier icon and the placeholder INSIDE the box, plus a clear (×)
      button once text is typed. Replace the visible label above with a visually hidden <label>.
      Build it once as a SearchField component and reuse it.
   h. SCROLLBARS (DESIGN.md section 4): style every scroll container globally in base.css:
      thin, transparent track, blue thumb (--accent on light, --accent-on-dark inside the dark
      sidebar), Firefox (scrollbar-width/scrollbar-color) and WebKit (::-webkit-scrollbar*) both.
   i. SIDEBAR (DESIGN.md section 6): the desktop sidebar is sticky at full viewport height; the
      brand row stays fixed at the top and ONLY the nav list scrolls (overflow-y:auto). The logo
      must never scroll out of view. Verify at 1280x600.
   j. LOGO (DESIGN.md section 6): copy docs/assets/logo.png (2051x767 RGBA, the group's real
      logo) into public/ as logo-full.png. Make public/logo-mark.png containing ONLY the "R" mark
      (left part, roughly x 150-715, y 120-600; trim to its real bounds, transparent background,
      exported at 512x512 padded) using a small one-off script with sharp as a dev dependency
      (scripts/make-logo-mark.mjs, committed). Look at the result and confirm no wordmark pixels
      remain. Use the full logo on Splash, Onboarding card 1 and Login (light); use the R mark in a
      white 10px-radius tile + "ReFlex" in white Rubik 700 in the sidebar brand row and at the top
      of Home on phone; set the favicon and apple-touch-icon to the mark. Replace every plain-text
      "ReFlex" brand spot. alt="ReFlex".
   k. SET ALERT AND FULL LOG AS OVERLAYS (DESIGN.md sections 7 "Action bar" and "Dialog / sheet",
      and section 9 S-06): the pinned actions on S-06 (and every screen with pinned actions:
      S-11 Save draft, S-16 Submit) sit in an Action bar overlay floating above the content, and
      the screen content gets matching bottom padding so the last card is never hidden behind it.
      "Full log" opens a bottom sheet (phone) or right side panel (desktop) with all classes.
      "Set alert" opens a sheet with the Attendance-at-risk toggle for THIS course, the threshold
      line, Save (toast "Alert set for <course>") and an "All alert settings" link to S-18. It must
      write the same preference S-18 reads, so S-18 shows it On afterwards. Both sheets: focus
      trap, Esc and scrim close, focus returns to the button. Update docs/screens/06-*.md and
      18-*.md to match (arrival paths, elements, states).
   l. SEGMENTED CONTROL (DESIGN.md section 7): change the one SegmentedControl component so the
      active segment is a filled --accent tile with white Rubik 700 text and a check icon, inside a
      bordered track with 4px padding; the fill slides between segments. This applies everywhere
      it is used (S-08 targets, S-20 language and text size, alt routes). Update /design-system.
   m. MOTION (DESIGN.md section 8, the whole table): implement directional route transitions
      (View Transitions API with a CSS fallback; forward slides from +16px, back from -16px, tab
      changes fade), the shared-element headroom number from the Home card to S-06, sheet, dialog
      and toast motion, sliding segmented fill, skeleton cross-fade, milestone bar, ring and
      sparkline grow-in, hero number count-up (final value only for screen readers), and 0.98
      press scale. Put the motion tokens in tokens.css. EVERYTHING must be disabled under
      prefers-reduced-motion. Animate only opacity/transform/filter. No bounce or spring.
      Screenshots in step 1 must be taken AFTER animations finish (or with reduced motion
      emulated), so figures show final values.
   f. Run the full Phase 4 check again: T1, T2, T3 at 360 and 1280 px; Set alert and Full log
      sheets open and close by keyboard; reduced-motion run shows no animation; no console errors.
      Commit each of a-m separately (fix/feat with the right scope).

1. SCREENSHOTS: add Playwright (dev dependency) and scripts/screenshots.mjs (npm run shots) that
   builds, serves the preview, and captures PNGs at 360x800 (deviceScaleFactor 2) into
   docs/assets/hifi/: every route S-01..S-21 in default state, every ?state= variant for S-03,
   S-06, S-08, S-11 and any other screen that implements it, the app-wide states, /search, the
   Urdu version of S-06, the three A/B pairs (/alt/*), /design-system (full page, plus one PNG per
   component group for the report), full-page scrolling shots of S-04, S-06, S-08 and S-11, and
   1280x800 desktop shots of S-04, S-06, S-08 and S-11 (used for Figma vs app). Wait for the
   600 ms skeleton to finish before capturing default states. Filenames: s-06-attendance-detail__error.png etc. Also write
   docs/assets/hifi/INDEX.md listing every file with screen id and state (this becomes the state
   coverage matrix in the report).

2. DEPLOY: GitHub Actions workflow .github/workflows/pages.yml that runs npm ci, npm test,
   npm run build and deploys dist/ to GitHub Pages on push to main, plus workflow_dispatch so it
   can be run by hand. Set Vite base so assets load under /reflex-student-portal/. HashRouter is
   already used so refresh on deep links works. Do NOT push or merge; the group pushes the branch
   and merges it into main through a pull request. Note in the final message the Settings steps a
   human must do (Pages source = GitHub Actions; repo public).

3. README: update for Phase 4. Phase badge 4 of 5; live URL placeholder
   https://bilal-rauf-dev.github.io/reflex-student-portal/; "Run it" section that actually works
   from a fresh clone (Node >= 20, npm install, npm run dev, npm test, npm run build, npm run
   shots); test login 00F-0001 / reflex-demo with a note that all data is invented; "Try a state"
   section listing the ?state= URLs; feature status table (honest: Working / Partly / Not built);
   tech stack; credits (Quicksand, Rubik and Noto Nastaliq Urdu via Google Fonts, OFL; Lucide icons, ISC);
   "Who built what" table with placeholders for the 4 members; a Generative AI section stating that
   code was written with OpenAI Codex under the group's direction and reviewed by the group.
   Replace the Phase 3 wireframe gallery with a hi-fi gallery from docs/assets/hifi.

Acceptance: npm run shots produces the full set without errors; workflow YAML is valid; README
commands all work from a clean clone.
```

---

## Prompt 6: Critique and group-review fixes (persistent chrome, nav selection, header search, logo)

```
Create branch fix/phase4-critique from the tip of feat/phase4-app (whether or not that branch
has been merged into main yet). The only uncommitted change is this prompt in
docs/phase4/CODEX_PROMPTS.md: commit it first as docs(prompts): add Prompt 6.
Do not push, merge or open a PR. All working-agreement rules
still apply: lib stays pure, logic never returns a colour, en and ur change in the same commit,
every state (?state=default|loading|empty|error|offline|success|disabled) keeps working,
WCAG 2.2 AA, 48 px targets, prefers-reduced-motion respected. Update docs/DESIGN.md (§6 nav,
§7 components, §8 motion) in the same commit as each change it describes. Commit after each
numbered step with a conventional message. Run npm test after every step.

Context: an A/B preference test with 5 real users kept version A on all three screens
(Home 4-1, Attendance 3-2, Marks 4-1). One tester said "The bottom navbar needs better
selection design". The group review found the other issues below. Each issue's cause is
already diagnosed; verify it, then fix it.

1. Persistent app chrome (cause of the page-transition problem)
   Cause: App.jsx creates one route per screen with element <ShellScreen key={screen.id}>,
   and ShellScreen renders the whole shell: skip link, <main>, and <BottomNav>. Every
   navigation therefore unmounts and remounts the sidebar/bottom bar, resets the sidebar's
   scroll position and the search text, and the native view transition animates
   ::view-transition-old(root)/new(root), so the whole page, sidebar and bottom bar included,
   fades and slides.
   Fix:
   - Add a persistent signed-in layout route (e.g. src/modules/shell/AppShell.jsx) that renders
     the skip link, the new AppHeader (step 3), BottomNav and <main id="screen-content"> with an
     <Outlet/> inside. All non-public screens, /search and the /alt routes become its children.
     Public screens (S-01 splash, S-02 onboarding, S-03 login) and /design-system keep their own
     layout with no app chrome.
   - ShellScreen keeps its per-screen logic (state, retry, TopBar, ScreenFeedback, content,
     DemoControls) but renders only what goes inside <main>. Keep keying the content per screen so
     screen state still resets; the chrome must not remount. The layout reads the active screen's
     tab/section/public flags from the matched route (useMatches + route handle, or a lookup by
     pathname in screens.js) so BottomNav gets active/section/currentPath without remounting.
   - Motion: only the content that changes animates.
       .shell__main (or an inner .screen-frame wrapper) gets view-transition-name: screen.
       The header gets view-transition-name: app-header, the nav app-nav.
       ::view-transition-old(root), ::view-transition-new(root) { animation: none; }
       ::view-transition-group(app-header), ::view-transition-group(app-nav),
       ::view-transition-old(app-header), ::view-transition-new(app-header),
       ::view-transition-old(app-nav), ::view-transition-new(app-nav) { animation: none; }
       Move the existing route-enter / motion-exit animations from (root) to (screen).
       The CSS fallback engine already animates only .shell__main; keep it that way.
       The headroom shared-element transition must still work (CS3001 Home card -> S-06).
       The nav rail still slides between items (it now does so naturally because the nav
       persists; remove the previousRails Map workaround if it becomes dead code).
   - Acceptance: in Chromium at 1280 px and 375 px, navigate Home -> Marks -> Operating Systems
     -> Back -> Registration. The sidebar/bottom bar/header never blink, fade or move; only the
     content area animates; the sidebar list keeps its scroll position; text typed in the header
     search survives a navigation. Under prefers-reduced-motion nothing animates.

2. Clear navigation selection (user critique)
   Cause: BottomNav.css styles .nav__link--active and .nav__link:hover identically (colour
   only: --text-on-dark-2 -> --text-on-dark), and the only other cue is the thin --accent-on-dark
   rail. Selected and hovered items look the same, and the selection is easy to miss.
   Fix (both the phone bottom bar and the desktop sidebar):
   - Active item: a filled tile behind the icon and label, square-ish corners using
     --radius-btn (NOT a pill, pills are banned in DESIGN.md §10), fill = a token you add,
     --nav-active-fill: #2A4A8A (pre-checked: white text on it 8.59:1, the --accent-on-dark rail
     against it 3.03:1, the fill against --surface-dark only 1.92:1, so the fill is a supporting
     cue and the rail + bold label carry the meaning); label Rubik 700 in --text-on-dark; icon
     strokeWidth 2.5. Keep the cyan rail on top of the tile (phone: top edge; sidebar:
     inline-start edge, mirrored in RTL).
   - Inactive: label weight 500, --text-on-dark-2. Hover/focus-visible: colour change plus a
     faint fill clearly weaker than the active fill. Hover must never look like selected.
   - Child screens keep their parent tab selected (Marks under Home; Display settings under
     Profile), as today, with aria-current="location" vs "page" unchanged.
   - Re-measure those ratios after implementing and put them in DESIGN.md §2 (never colour alone).
   - Acceptance: a screenshot at 375 px on /marks/CS2006 shows Home clearly selected, and at
     1280 px the sidebar shows the section item clearly selected, with hover visibly different.

3. Search always visible, top right (new AppHeader)
   Today: on desktop the search field sits in the sidebar (nav__search, InlineSearch in
   ShellScreen.jsx); on phones there is no field, only the Search tab.
   Fix: a new AppHeader component rendered by the persistent layout on every signed-in screen.
   - >= 1024 px: a sticky header row across the content column (to the right of the sidebar),
     background --bg, the search field at the inline end (top right in LTR, top left in RTL),
     width clamp(16rem, 30vw, 24rem). Remove the search from the sidebar; the sidebar keeps the
     brand row fixed and only its nav list scrolls (keep that behaviour).
   - < 1024 px: a sticky, full-bleed dark header strip (--surface-dark, edge to edge, flush with
     the top of the viewport, padding-top env(safe-area-inset-top)) with the brand at the inline
     start and the search field filling the rest at the inline end. Below 420 px show only the
     logo mark (keep alt="ReFlex"), hiding the "ReFlex" word. The field stays >= 48 px tall.
   - Reuse SearchField and the existing submit logic (navigate to /search?q=...). On /search the
     header field is prefilled with q and the page body must not render a second general search
     field. S-12 course search keeps its own catalogue-scoped field (its label says it searches
     the course catalogue, so the two are not confused).
   - The bottom-bar Search tab stays (the Figma flows use it); it opens /search and moves focus
     into the header field.
   - Offline: the field stays usable and the /search page shows its existing offline handling.
   - Reserve the header's height so no content hides under it (scroll-padding-top too, so
     focused elements and skip-link targets are not covered). TopBar (back link + title) stays
     inside the content, below the header.

4. White bar at the top on narrower widths
   Cause: on Home below 1024 px, .shell__main has padding-top var(--space-16) (16 px) and
   .home-brand (the dark brand strip in Home.jsx) sits inside it with negative inline margins but
   no negative top margin, so a 16 px light strip shows above the dark bar. At 900 px the strip
   also does not reach the viewport's inline edge.
   Fix: delete .home-brand from Home.jsx and Brand.css; the new full-bleed AppHeader replaces
   it on every screen. Then check the top edge at 360, 390, 768, 900 and 1023 px on Home, Marks,
   S-06 and /alt: the dark header must touch the top and both sides with no light gap, including
   on iOS-style safe areas.

5. Transparent logo
   Cause: public/logo-mark.png is already transparent (verified: RGBA, transparent background);
   the white comes from .brand__tile { background: var(--surface) } in Brand.css.
   Fix: remove the tile background (and the tile radius if it no longer means anything) so the
   mark sits directly on --surface-dark in the header and sidebar. Keep width/height attributes
   to avoid layout shift. The logo is exempt from WCAG contrast, but its darkest blue (about
   #0040A0) is only about 1.8:1 on #0F1E3D, so check by eye that the lower strokes stay visible;
   if they disappear, report it rather than recolouring the logo. The full logo (logo-full.png, dark wordmark) is used only on light
   surfaces (login, onboarding), as today. Update DESIGN.md §6, which currently specifies the
   white tile.

6. Re-verify and recapture
   - npm test, npm run build, then npm run preview and check at /reflex-student-portal/ that
     offline reopening still works with the new layout (service worker precache list updated if
     file names changed).
   - Keyboard: skip link still lands in the content; focus order is header search -> content ->
     nav on phones (logical for the layout you build; document it); overlays still restore focus.
   - Urdu: header and nav mirror correctly (search at top left, rail on the right edge).
   - Re-run npm run shots and update docs/assets/hifi/INDEX.md. Add before/after captures for
     steps 2, 3 and 4 at 375 px and 1280 px to docs/assets/hifi/critique/ for the report.
   - Append a "Critique-driven changes" section to the README: change | evidence (A/B test or
     group review) | screens affected.

Report back: commits, test count, the contrast ratios you measured, anything marked Partly,
and the exact before/after screenshot paths.
```

---

## Prompt 7 (OPTIONAL, +10 bonus): Supabase back end

Only start this if Prompts 1–5 are merged, deployed and the Figma prototype is done. One of you must first create a free Supabase project (that's a human step) and put the URL and anon key in GitHub repo secrets `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

```
Continue on feat/phase4-app. Add an optional Supabase back end; the app must still run fully on
seed data when the env vars are absent.

- supabase/migrations/001_init.sql: tables profiles (id uuid = auth.users.id, roll_number with
  CHECK roll_number ~ '^[0-9]{2}[A-Z]-[0-9]{4}$', name), drafts (id, user_id, course_codes text[],
  updated_at, CHECK cardinality(course_codes) <= 7), notification_prefs (user_id, category,
  enabled, CHECK category IN (...)), requests (id, user_id, type CHECK IN (...), state,
  attachment_path, submitted_at). Row Level Security on every table: users can only read and write
  their own rows. A Postgres function save_draft(course_codes) that validates server-side (known
  course codes, no duplicates, max 7, no timetable clash using a courses/slots table seeded from
  src/data/courses.json) and raises plain-language errors; the app shows them.
- src/services/api.js wrapping @supabase/supabase-js: signUp, signIn, signOut, getDraft,
  saveDraft (rpc), getPrefs, savePrefs, submitRequest. Hooks use it when configured, else seed.
- Sign-up screen variant on S-03 (roll number, email, password >= 8) with the same validation
  shown client-side AND enforced by the database.
- .env.example with the two VITE_ variable names only. .env in .gitignore. Never commit keys.
- Pages workflow passes the two secrets as build env.
- docs/BACKEND.md: endpoint/function table (name, method, purpose, screen that uses it) and
  table/collection table (main fields, purpose), for Section 7.6 of the report.
Acceptance: with env vars: sign up, sign in, save a draft, reload and see it; a clashing draft is
rejected by the server with the plain message. Without env vars: the app behaves exactly as before.
```
