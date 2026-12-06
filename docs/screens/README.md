# Screen Specifications

One file per screen, named `NN-slug.md`. Copy `_TEMPLATE.md` to start one.

**Screen numbers are stable identifiers.** They come from the Phase 1 proposal's screen inventory and
are used by the requirements traceability matrix in Table 8 of that document, which is submitted and
marked. A number is never reassigned, and a retired number is never reused. The sections below were
regrouped after Phase 2 research; the numbers did not move. See
[ADR 0003](../decisions/0003-ia-restructure-after-research.md).

---

## Structure

Five sections under one root, from the Activity 4 card sort.

```
Home (root)
├─ My Progress ──────── Attendance · Marks · Transcript & Degree Progress
├─ Registration
├─ Fees ─────────────── Payment Instructions
├─ Requests & Alerts ── Notification Settings
└─ Settings & Help ──── Profile & Privacy · Display & Language · Help & Glossary
```

The mobile bar has four destinations. At 1024 px and wider the sidebar adds five section shortcuts.
The header search field is shared across signed-in routes. Search results and alerts can link directly
to a record, and numbered detail screens keep a labelled parent link.

---

## Index

| # | Screen | Section | Module | Lo-fi (Phase 3) | Spec |
| :---: | :--- | :--- | :---: | :---: | :---: |
| 1 | Splash / Launch | *(shell)* | M1 | — | [✓](01-splash.md) |
| 2 | Onboarding | *(shell)* | M1 | — | [✓](02-onboarding.md) |
| 3 | Login | *(shell)* | M1 | [✓](../assets/wireframes/s-03-login.svg) | [✓](03-login.md) |
| 4 | Today / Dashboard | **Home** | M1 | [✓](../assets/wireframes/s-04-home.svg) [desktop](../assets/wireframes/d-04-home-desktop.svg) | [✓](04-home.md) |
| 5 | Attendance List | My Progress | M2 | [✓](../assets/wireframes/s-05-attendance-list.svg) | [✓](05-attendance-list.md) |
| 6 | Attendance Detail | My Progress | M2 | [✓](../assets/wireframes/s-06-attendance-detail.svg) [desktop](../assets/wireframes/d-06-attendance-detail-desktop.svg) [states](../assets/wireframes/boards/states-s-06.svg) | [✓](06-attendance-detail.md) |
| 7 | Marks List | My Progress | M3 | [✓](../assets/wireframes/s-07-marks-list.svg) | [✓](07-marks-list.md) |
| 8 | Marks Detail and Grade Projection | My Progress | M3 | [✓](../assets/wireframes/s-08-marks-projection.svg) [states](../assets/wireframes/boards/states-s-08.svg) | [✓](08-marks-projection.md) |
| 9 | Transcript | My Progress | M4 | — | [✓](09-transcript.md) |
| 10 | Progress and Degree Audit | My Progress | M4 | — | [✓](10-degree-progress.md) |
| 11 | Registration Planner | Registration | M5 | [✓](../assets/wireframes/s-11-registration-planner.svg) [states](../assets/wireframes/boards/states-s-11.svg) | [✓](11-registration-planner.md) |
| 12 | Course Search | Registration | M5 | [✓](../assets/wireframes/s-12-course-search.svg) | [✓](12-course-search.md) |
| 13 | Finance Timeline | Fees | M6 | [✓](../assets/wireframes/s-13-finance-timeline.svg) | [✓](13-finance-timeline.md) |
| 14 | Payment How-To | Fees | M6 | — | [✓](14-payment-instructions.md) |
| 15 | Requests Inbox | Requests & Alerts | M7 | — | [✓](15-requests-inbox.md) |
| 16 | Request Detail and Submit | Requests & Alerts | M7 | — | [✓](16-request-detail.md) |
| 17 | Notifications | Requests & Alerts | M8 | — | [✓](17-notifications.md) |
| 18 | Notification Settings | Requests & Alerts | M8 | [✓](../assets/wireframes/s-18-notification-settings.svg) | [✓](18-alert-settings.md) |
| 19 | Profile and Privacy Controls | Settings & Help | M1 | — | [✓](19-profile-privacy.md) |
| 20 | Settings *(Display & Language)* | Settings & Help | M9 | — | [✓](20-display-language.md) |
| 21 | Help and Glossary | Settings & Help | M9 | [✓](../assets/wireframes/s-21-help-glossary.svg) | [✓](21-help-glossary.md) |
| ~~22~~ | ~~Search~~ | **Retired** | ~~M9~~ | — | — |

## Global search, demo routes and app-wide states

The Search navigation item opens `/#/search` and focuses the shared header field. On the results
page, typing filters courses, fees, requests and glossary entries. Submitting writes the query into
a shareable URL such as `/#/search?q=systems`. The search field stays usable with the offline copy.
S-12's catalogue search filters courses for registration.

The browser walkthrough uses `/#/` for the Launchpad and `/#/alt` for the
three A/B comparisons. The alternatives are the priority feed, attendance course switcher, and
marks slider. Each keeps the same records and screen-state controls.

| App-wide case | Example | Message and recovery |
| --- | --- | --- |
| Offline | `/#/attendance/CS3001?state=offline` | “You are offline. This is the record as it was yesterday.” Loaded records remain available and countdowns are hidden. Saving a valid registration draft queues it locally. |
| Server error | `/#/attendance/CS3001?state=server-error` | “We couldn't reach ReFlex. Your saved data is safe. Try again in a moment.” Try again or Open saved copy. |
| Session expired | `/#/attendance/CS3001?state=session-expired` | “Your session ended for your security. Sign in again. Your draft is kept.” Login returns to the interrupted screen. |
| Permission denied | `/#/settings/notifications?state=permission-denied` | “Notifications are blocked.” The message points to browser settings and explains access to in-app alerts. |
| First use | `/#/splash` in a fresh browser profile | Splash advances to Onboarding. Next or Skip leads to Login. |

**21 active screens.** Phase 3 wireframed the eleven that the three core tasks need; see
[docs/wireframes](../wireframes/README.md). The index above links to the implemented Phase 4 specifications for all 21 screens.

The original S-22 was retired in ADR 0003. The Phase 4 global search route is an unnumbered
utility in the shared shell. S-12 and S-21 also have scope-specific search fields.

**Consequence for the proposal:** FR-38 (text scalable to 200%) is traced to "screens 1 to 22" in
Table 8. It now applies to screens 1 to 21. The requirement itself is unchanged.

**NEW-01** from Activity 3, surfacing short cross-links between related sections, gets no screen of
its own. It is satisfied inside the Registration Planner (11) and the Finance Timeline (13), which is
where Persona 2's decision actually happens. **FR-39 is reserved** for it if the proposal is revised.

---

## Build order

Not screen 1 first. Build the spine that proves the product idea, then fill outward.

| Order | Screens | Why |
| :---: | :--- | :--- |
| 1 | **4, 5, 6** | Dashboard and attendance. If the headroom sentence does not land, nothing else matters. This is Persona 1's whole journey. |
| 2 | **7, 8** | Marks and projection. The second derived figure, and User 2's stated pain point. |
| 3 | **13, 14** | Fees. Simplest module, fastest win, and the one a parent reads. |
| 4 | **9, 10** | Transcript and progress. Hardest layout problem, so do it while there is still time. |
| 5 | **11, 12** | Registration planner. Most logic, and Persona 2's journey. |
| 6 | **15, 16, 17, 18** | Requests and notifications. |
| 7 | **1, 2, 3, 19, 20, 21** | Shell, settings and reference. |

---

## Rules

- Modal dialogs and empty, loading, error, no-connectivity and success states are recorded in the
  **States** section of a screen spec. They are not separate screens and they do not get numbers.
- A spec is not done until every state in its table has real copy written, not a description of copy.
- Every spec names the pure function in `src/lib/` behind each derived value.
