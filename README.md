<div align="center">

<img src="public/logo-full.png" alt="ReFlex Student Portal" width="520" />

### A redesigned student portal for university academic management

**Flex shows you rows. ReFlex tells you what they mean.**

<br />

[![Course](https://img.shields.io/badge/Course-CS3014%20Applied%20HCI-0F1E3D?style=for-the-badge)](docs/PROJECT_CHARTER.md)
[![University](https://img.shields.io/badge/FAST--NUCES-Chiniot--Faisalabad-1565E0?style=for-the-badge)](https://www.nu.edu.pk/)
[![Team](https://img.shields.io/badge/Team-Z--BASH-12A5D9?style=for-the-badge)](CONTRIBUTING.md)
[![License](https://img.shields.io/badge/License-MIT-17B98A?style=for-the-badge)](LICENSE)

[![Phase](https://img.shields.io/badge/Phase-4%20of%205-1565E0?style=flat-square)](#-project-phases)
[![Platform](https://img.shields.io/badge/Platform-Responsive%20Web-12A5D9?style=flat-square)](#-tech-stack)
[![Accessibility](https://img.shields.io/badge/Target-WCAG%202.2%20AA-17B98A?style=flat-square)](docs/ACCESSIBILITY.md)
[![Data](https://img.shields.io/badge/Data-Seeded%20only-6B7A99?style=flat-square)](docs/DATA_AND_PRIVACY.md)
[![Locales](https://img.shields.io/badge/Locales-EN%20%7C%20UR-0F1E3D?style=flat-square)](docs/ACCESSIBILITY.md)

**[Open the live app](https://bilal-rauf-dev.github.io/reflex-student-portal/)** ·
**[Watch the 3-minute demo](https://drive.google.com/file/d/1hA0L6eYyem3WRPUO-7BrSa6FHx-l2i7m/view?usp=sharing)** ·
demo login `00F-0001` / `reflex-demo`

</div>

---

## 🎯 What this is

ReFlex is a **responsive web portal** that keeps every record the university's existing portal already holds and adds the interpretation that is missing.

The existing system, Flex, is a read-only record viewer. Every screen is a table and a semester selector. It performs no computation and issues no notification, so a student must do the arithmetic, remember the calendar and poll the site by hand. The consequences are academic and financial: an attendance threshold breached, a fee deadline missed.

ReFlex inverts that relationship. **The derived answer leads. The raw record stays one tap behind.**

<div align="center">

| Flex asks you to work it out | ReFlex tells you |
| :--- | :--- |
| A lecture-by-lecture attendance log and a percentage bar | *"You can miss 2 more classes in CS3001 before dropping below 80%"* |
| A list of published marks | *"You need 33 of 50 in the final to reach a total of 70"* |
| One challan row beside forty lines of bank instructions | *"Rs 194,500 due in 9 days"* |
| A red banner reading "Registration not active yet" | *"Registration opens in 6 days. Build your draft schedule now."* |
| Course status encoded in colour with no legend | A labelled chip, with the legend on the same screen |

</div>

---

## Hi-fi gallery

| Launchpad Home | Computer Networks attendance |
| --- | --- |
| [![Home with the attendance warning and launch tiles](docs/assets/hifi/s-04-home__default.png)](docs/assets/hifi/s-04-home__full-page.png) | [![Computer Networks shows two classes of headroom](docs/assets/hifi/s-06-attendance-detail__default.png)](docs/assets/hifi/s-06-attendance-detail__full-page.png) |
| **Operating Systems marks** | **Registration planner** |
| [![Operating Systems needs 33 of 50 in the final to reach 70](docs/assets/hifi/s-08-marks-projection__default.png)](docs/assets/hifi/s-08-marks-projection__full-page.png) | [![Registration draft schedule and checks](docs/assets/hifi/s-11-registration-planner__default.png)](docs/assets/hifi/s-11-registration-planner__full-page.png) |

The [screenshot index](docs/assets/hifi/INDEX.md) includes screen states, desktop comparisons, the Urdu attendance view, the A/B pairs, and design-system frames.

---

## 🧩 The nine modules

```mermaid
flowchart TD
    T["M1 · Today<br/>What needs attention now"]

    T --> A["M2 · Attendance<br/>Headroom and risk"]
    T --> M["M3 · Marks<br/>Running total and projection"]
    T --> P["M4 · Progress<br/>CGPA trend and degree audit"]
    T --> R["M5 · Registration<br/>Countdown, prerequisites, clashes"]
    T --> F["M6 · Finance<br/>One challan timeline"]
    T --> Q["M7 · Requests<br/>One inbox, explicit states"]
    T --> N["M8 · Notifications<br/>Opt-in, per category"]

    X["M9 · Accessibility, Language, Offline<br/>Runs across every module"]
    X -.-> T
    X -.-> A
    X -.-> M
    X -.-> P
    X -.-> R
    X -.-> F
    X -.-> Q
    X -.-> N

    classDef hub fill:#0F1E3D,stroke:#0F1E3D,color:#ffffff
    classDef mod fill:#E8F1FD,stroke:#1565E0,color:#0F1E3D
    classDef cross fill:#E4F7F1,stroke:#17B98A,color:#0F1E3D
    class T hub
    class A,M,P,R,F,Q,N mod
    class X cross
```

<div align="center">

| Module | What it does |
| :--- | :--- |
| **M1 · Today** | Replaces the profile dump. Next class, attendance risk, unpaid challan with days remaining, open registration window, marks published since the last visit. Identifiers masked by default. |
| **M2 · Attendance** | Leads with the headroom sentence. Per-course risk state, end-of-semester projection, lecture log one tap behind. |
| **M3 · Marks** | Weighted running total, explicit empty states naming who publishes what, and the score still needed for a target total ([ADR 0004](docs/decisions/0004-target-total-not-letter-grade.md)). |
| **M4 · Progress** | CGPA trend across semesters, credits earned against credits required, every status code a labelled chip beside a permanent legend. |
| **M5 · Registration** | Window dates and a countdown even while closed, prerequisite checking, clash detection, a draft schedule built before the window opens. |
| **M6 · Finance** | One chronological challan timeline. Payment instructions on request, not on every visit. |
| **M7 · Requests** | Feedback, retake, grade change and withdrawal in one inbox, each with an explicit state. |
| **M8 · Notifications** | Opt-in per category. This is what turns a viewer into a system. |
| **M9 · Cross-cutting** | WCAG 2.2 AA, no colour-only status, Urdu locale, offline reads labelled with their sync time. |

</div>

---

## 📐 Design principles

Five rules the project holds itself to. Every pull request is reviewed against them.

<div align="center">

| # | Principle | In practice |
| :---: | :--- | :--- |
| **1** | **Answer first, record second** | Every screen opens with the derived figure in one line. The underlying table is reachable, never the landing content. |
| **2** | **No screen stays silent** | Every screen has a designed empty, loading, error and offline state that names what is missing and who supplies it. |
| **3** | **Never colour alone** | Status carries a text label or an icon. Colour reinforces, it never encodes. |
| **4** | **Estimates are labelled** | Every derived figure says it is an estimate, states its assumptions, and links to the official record. |
| **5** | **Nothing is a dead end** | A closed window states when it opens. A failed action states what to do next. |

</div>

Full reasoning, with the Nielsen, Norman and WCAG references behind each rule, is in **[docs/DESIGN_PRINCIPLES.md](docs/DESIGN_PRINCIPLES.md)**.

---

## Tech stack

- React, React Router with hash routing, Vite, and CSS design tokens
- Seeded JSON records, pure JavaScript calculations, and local browser preferences
- Versioned service worker for production offline reads
- Node test runner and Playwright for checks and screen captures
- GitHub Actions for the GitHub Pages build and deployment

## Run it

Use Node 22 and npm, matching the GitHub Pages workflow.

```bash
git clone https://github.com/bilal-rauf-dev/reflex-student-portal.git
cd reflex-student-portal
npm ci
npm run dev
```

Open the URL printed by Vite. Start at `/#/splash` for onboarding. Demo login uses roll number
`00F-0001` and password `reflex-demo`. All student and university records in the demo are invented.

If neither Google Chrome nor Playwright Chromium is installed, run `npx playwright install chromium`.
In another terminal, run the checks and regenerate the indexed PNGs.

```bash
npm test
npm run build
npm run shots
```

`npm run shots` builds and serves the production preview itself. It uses an installed Google Chrome
if Playwright Chromium is unavailable. Run `npm run check:phase4` to exercise the three core flows,
keyboard overlays, persistent navigation, narrow headers, Urdu layout, reduced motion and offline reopening.

After `npm run build`, run `npm run preview:app` and open `/reflex-student-portal/` on the preview
server. For an offline check, load that URL online first and let the service worker finish installing.
A direct link such as `/reflex-student-portal/#/attendance/CS3001` can then reopen offline.

The app is live at **https://bilal-rauf-dev.github.io/reflex-student-portal/**. The
[Pages workflow](.github/workflows/pages.yml) runs the tests, builds and deploys on every push to `main`,
and can also be run manually. Pages uses **GitHub Actions** as its source (Settings → Pages). A fork
needs that setting before its first deploy, otherwise the "Configure Pages" step fails with "Not Found".
The Vercel configuration redirects `/` to `/reflex-student-portal/` and serves the build under that
same prefix, so the base path and offline cache work on either host.

## Try a state

Put the state query inside the hash. These paths start at the application root.

| State | Example path |
| --- | --- |
| Default | `/#/attendance/CS3001?state=default` |
| Loading | `/#/attendance/CS3001?state=loading` |
| Empty | `/#/marks/CS2006?state=empty` |
| Error | `/#/registration?state=error` |
| Offline | `/#/attendance/CS3001?state=offline` |
| Success | `/#/registration?state=success` |
| Disabled | `/#/login?state=disabled` |
| Server error | `/#/?state=server-error` |
| Session expired | `/#/attendance/CS3001?state=session-expired` |
| Permission denied | `/#/settings/notifications?state=permission-denied` |
| First use | `/#/splash` in a clean browser profile |

Under **Demo controls** on Profile, toggle a simulated lost connection or server error. Both controls
reset on reload. The header search groups courses, fees, requests and glossary terms, and the Search
nav item opens `/#/search` with the field focused. Open `/#/alt` for the three A/B pairs or
`/#/design-system` for the component gallery.

## Phase 4 feature status

| Feature | Status | Details |
| --- | --- | --- |
| Navigation, demo onboarding and login | Working | 21 routes, hash deep links, and grouped global search. |
| Launchpad priority summary | Partly | Live tiles and the attendance attention card are implemented. The card only handles attendance. |
| Attendance and course alerts | Working | Computer Networks shows two classes of headroom. The log and alert settings open as accessible overlays. |
| Lecture topics across courses | Partly | Computer Networks has seeded topics. Other course records can show “Topic not recorded”. |
| Marks projection | Working | Operating Systems needs 33 of 50 in the final to reach 70. |
| Transcript and degree progress | Working | Stacked semester records, status legend, CGPA trend, and earned credits. |
| Registration and course search | Working | Local drafts, clash resolution, prerequisite checks, and offline draft saving. |
| Finance and payment instructions | Working | Seeded challans and published guidance. |
| Requests | Partly | Validation, confirmation, and status transitions are simulated. The app stores attachment metadata locally. |
| In-app alerts and opt-in settings | Working | Seeded alerts, local read state, and per-course attendance opt-ins. |
| Profile and privacy | Partly | Field masking and local activity clearing work. Direct links can open bundled demo records. |
| English, Urdu, text size, and reduced motion | Working | Shared labels and layout settings span the app. |
| Offline reopening | Working | A production visit precaches the shell and seeded records before offline use. |
| A/B alternatives and screenshot coverage | Working | Three comparison pairs and the indexed screen captures. |
| University sign-in, payment processing, and live notifications | Not built | The prototype uses seeded records and local state. |
| Hosted publication | Working | Live on GitHub Pages, deployed from `main` by GitHub Actions. A Vercel configuration is also included. |
| Demo video | Working | [3 min 40 s walkthrough](https://drive.google.com/file/d/1hA0L6eYyem3WRPUO-7BrSa6FHx-l2i7m/view?usp=sharing) of T1–T3, error, empty, offline and Urdu states, narrated by all four members. |

---

All 129 unit tests passed. A separate Chromium pass rendered 261 route and state combinations
across the 21 numbered screens and the utility routes, with no page-level horizontal overflow or
browser errors. The browser checks also covered offline reopening. [Browser verification and limits](docs/phase4/PLAN.md#7-implementation-and-browser-verification)

## Critique-driven changes

Five participants preferred version A for Home (4–1), Attendance Detail (3–2) and Marks Projection
(4–1). Version A remains the default for all three.

| Change | Evidence | Screens affected |
| :--- | :--- | :--- |
| Give the selected navigation item a filled tile, bold label, heavier icon and a travelling rail | A/B participant: “The bottom navbar needs better selection design.” | All signed-in screens |
| Keep the header and navigation steady during transitions and retain sidebar scroll | Group review found the chrome remounted during navigation | All signed-in screens |
| Move global search to a sticky header and focus it from the Search tab | Group review found it limited to the desktop sidebar | All signed-in screens, including global search |
| Use an edge-to-edge dark header below 1024 px | Group review found a light strip above Home and inset edges at intermediate widths | All signed-in screens on narrow viewports |
| Place the transparent mark directly on the dark surface | Group review traced the white tile to the brand container | Mobile header and desktop sidebar |

[Before and after captures at 375 and 1280 px](docs/assets/hifi/INDEX.md#critique-comparisons)

## 🔒 Scope

<div align="center">

| ✅ In scope | ❌ Out of scope |
| :--- | :--- |
| All nine modules as an interactive high-fidelity prototype | Live integration with the university's Flex database or any university API |
| Realistic seeded data modelled on the shapes observed in the real portal | Real authentication against university credentials |
| English and Urdu locales with scalable text | Actual payment processing through KuickPay, JazzCash, EasyPaisa or any bank |
| WCAG 2.2 AA design target | Faculty, staff, registrar and administrator portals |
| Offline reads labelled with their synchronisation time | Timetable generation and room allocation |
| Usability testing with real undergraduates in Phase 5 | Any write path back to official university records |

</div>

**Every record in this repository is invented.** No real student data is stored, transmitted or displayed. See **[docs/DATA_AND_PRIVACY.md](docs/DATA_AND_PRIVACY.md)**.

---

## 📅 Project phases

```mermaid
gantt
    title ReFlex delivery schedule (Fall 2026)
    dateFormat YYYY-MM-DD
    axisFormat %d %b
    section Delivery
    P1 Proposal and problem definition  :done,   p1, 2026-08-24, 14d
    P2 User research and personas       :done,   p2, 2026-09-07, 21d
    P3 Sketching and lo-fi wireframes   :done, p3, 2026-10-19, 28d
    P4 High-fidelity prototype          :active, p4, 2026-10-26, 21d
    P5 Usability testing and iteration  :        p5, 2026-11-16, 28d
```

<div align="center">

| Phase | Weeks | Deliverable | Status |
| :---: | :---: | :--- | :---: |
| **1** | 2 to 3 | Proposal and problem definition | ![](https://img.shields.io/badge/complete-17B98A?style=flat-square) |
| **2** | 3 to 5 | Research findings, personas and information architecture | ![](https://img.shields.io/badge/complete-17B98A?style=flat-square) |
| **3** | 10 to 13 | Sketching and lo-fi wireframes | Complete |
| **4** | 10 to 12 | Hi-fi prototype, browser checks and capture set | Ready for group review |
| **5** | 13 to 16 | Usability test report and final submission | ![](https://img.shields.io/badge/planned-6B7A99?style=flat-square) |

</div>

---

## 📊 By the numbers

<div align="center">

| 9 | 21 | 38 | 11 | 8 |
| :---: | :---: | :---: | :---: | :---: |
| modules | screens | functional requirements | non-functional requirements | use cases |

</div>

---

## Who built what

| Member | Phase 4 contribution |
| --- | --- |
| Member 1 · name and roll number to add | Contribution to add |
| Member 2 · name and roll number to add | Contribution to add |
| Member 3 · name and roll number to add | Contribution to add |
| Member 4 · name and roll number to add | Contribution to add |

Branching and ownership rules are in [CONTRIBUTING.md](CONTRIBUTING.md).

## Credits

- Quicksand, Rubik, and Noto Nastaliq Urdu via [Google Fonts](https://fonts.google.com/) under the SIL Open Font License.
- [Lucide](https://lucide.dev/) icons under the ISC license.
- ReFlex logo and Phase 4 design review by Team Z-BASH.

## Generative AI

Code was written with OpenAI Codex under the group’s direction. The group reviewed the Phase 4
prototype and recorded its feedback in the [design system](docs/DESIGN.md).

---

## 📚 Documentation

<div align="center">

| Document | What it covers |
| :--- | :--- |
| [**Working Agreement**](docs/WORKING_AGREEMENT.md) | **Start here.** The calendar, who owns what, the rules, and what is outstanding now |
| [Design Principles](docs/DESIGN_PRINCIPLES.md) | The five rules, the HCI principles behind them, and the review checklist |
| [Architecture](docs/ARCHITECTURE.md) | Folder structure, data model, state, offline strategy |
| [Coding Standards](docs/CODING_STANDARDS.md) | Naming, components, commits, branches, pull requests |
| [Accessibility](docs/ACCESSIBILITY.md) | WCAG 2.2 AA targets and the per-screen audit checklist |
| [Data and Privacy](docs/DATA_AND_PRIVACY.md) | Seeded-data policy, redaction rule, research consent |
| [Project Charter](docs/PROJECT_CHARTER.md) | Problem, objectives, users, scope, success criteria |
| [Personas](docs/research/personas/README.md) | Ayesha, Hamza and the anti-persona, from the Phase 2 research |
| [Wireframes](docs/wireframes/README.md) | Phase 3 core tasks, flows, lo-fi screens, annotations and states |
| [Screens](docs/screens/README.md) | The 21-screen index with stable numbers and build order |
| [Decisions](docs/decisions/README.md) | Why the product is shaped the way it is, one record per decision |
| [Contributing](CONTRIBUTING.md) | How the four of us work on this |
| [Security](SECURITY.md) | Reporting a vulnerability, and what this prototype does not do |
| [Code of Conduct](CODE_OF_CONDUCT.md) | Expected behaviour |

</div>

---

## 🌍 Why it matters

Access to the internet in Pakistan is overwhelmingly mobile: the PTA reports the country has passed 200 million telecom subscribers with roughly 150 million broadband connections and penetration above 60 per cent. The population affected is large: the Pakistan Economic Survey records 2,010,672 enrolments across 269 higher-education institutions in FY2024.

For those students the campus portal is the primary interface to their own academic record. When it withholds an answer it already holds, the cost lands on the student. ReFlex aligns with **SDG 4 (Quality Education)** on access to information the institution already possesses, and with **SDG 10 (Reduced Inequalities)** through the Urdu locale, low-end device support and the removal of colour-only encoding.

---

## 📄 License

Released under the [MIT License](LICENSE). The screenshots of the existing Flex portal reproduced in the Phase 1 proposal are used for academic criticism and comparison, are attributed to `flexstudent.nu.edu.pk`, and were redacted before reproduction. They are not covered by this licence.

---

<div align="center">

**Built for CS3014 Applied Human Computer Interaction · FAST-NUCES · Fall 2026**

<sub>ReFlex is an independent student project. It is not affiliated with, endorsed by, or connected to the operators of the Flex student portal.</sub>

</div>
