# Architecture

ReFlex is a client-only responsive web application over a seeded data set. There is no backend, no
university API and no database. That is a deliberate scope decision, not a limitation to be worked
around: it removes the project's only hard external dependency, so the prototype cannot be blocked by
an access request the university does not grant.

---

## Shape

```mermaid
flowchart LR
    subgraph Browser
        UI["React UI<br/>modules and components"]
        H["Hooks<br/>state and data access"]
        L["lib/<br/>pure calculations"]
        C["Browser storage<br/>local drafts and preferences"]
    end

    D[("Seeded JSON<br/>src/data/")]

    D --> H
    C --> H
    H --> UI
    L --> H

    classDef ui fill:#E8F1FD,stroke:#1565E0,color:#0F1E3D
    classDef core fill:#E4F7F1,stroke:#17B98A,color:#0F1E3D
    classDef data fill:#0F1E3D,stroke:#0F1E3D,color:#ffffff
    class UI,H ui
    class L,C core
    class D data
```

Three layers, one direction of dependency:

1. **`src/data/`** holds seeded JSON shaped like the records the real portal displays.
2. **`src/lib/`** holds pure functions. No React, no side effects, no I/O. Given the same input they
   return the same output. Derived figures such as headroom and required marks are produced here.
3. **`src/modules/` and `src/components/`** render. They call hooks, which call `lib`. They never
   calculate.

The reason for the split is blunt: the calculations are the part of this product that must be correct,
and a pure function is the only kind of code in this repository that is straightforward to test.

---

## Data model

Seeded records mirror the shapes observed in the live portal, so the prototype reads as real to a test
participant. Every value is invented.

```
student        rollNumber, name, section, batch, campus, programme, contact (masked by default)
semester       id, label, startDate, endDate, registrationWindow, isCurrent
course         code, title, section, creditHours, type, instructorRole
enrolment      studentId, courseId, semesterId, status
lecture        courseId, date, durationHours, present
assessment     courseId, name, weight, maxScore, obtainedScore, publishedAt
gradeRecord    courseId, semesterId, grade, points, statusCode
challan        id, semesterId, amount, generatedOn, dueDate, status, paidOn
request        type, courseIds, state, openFrom, openUntil, submittedAt, decidedAt, attachment
studyPlan      semesterNumber, courses, prerequisites
notification   category, payload, deliveredAt, readAt
```

Two fields carry most of the product's value and both are derived, never stored:

- **Attendance headroom** comes from the lecture list, the total scheduled lectures and
  `ATTENDANCE_THRESHOLD`.
- **Required score for a target total** comes from the assessment list, its weights and the target.

Neither is written into the seed data. Seeding a derived value would hide a bug in the function that
produces it.

---

## Offline strategy

- The production service worker caches the app shell and bundled records on the first online visit. A controlled app can reopen offline with the seeded attendance, marks and transcript records. Offline data views show their **sync age**.
- Time-sensitive records show their recorded dates or a message that the countdown is hidden.
- The login form disables sign-in offline. Server recovery can open the loaded record in the offline state.
- The registration planner queues a valid draft in local storage while offline.
- Signing out clears local account activity and draft changes. Language, text size and onboarding choices stay available. The service worker cache holds the public demo build and remains available.
- Each production build has its own precache. Activation removes older caches within the same app scope.

---

## State

- **Server-ish state** (the seeded records) is loaded once and held in a context provider.
- **View state** (selected semester, selected course, expanded rows) is local to the component.
- **Browser preferences and demo activity** live in `localStorage` behind `usePreferences`. This
  includes locale, text size, onboarding state, alert settings, drafts, read state and simulated
  request changes.

No external state management library unless the group agrees the application has outgrown context.

---

## Routing

The 21 numbered screens use the stable Phase 2 identifiers in `src/modules/shell/screens.js`. The hash
router keeps direct links working on static hosting. Launchpad Home links to each primary module.
The signed-in layout keeps the header and navigation mounted while route content changes. Public
splash, onboarding, and login use a separate layout, and the design-system gallery stands alone.

Global search lives at `/#/search` and takes a query in the hash, for example
`/#/search?q=CS3001`. Course results open Attendance Detail, request results open Request Detail,
fee results open Finance, and glossary results open the matching Help entry. Alerts also deep-link
to their relevant records. Demo sign-in controls the walkthrough. Direct hash links can open the
bundled records.

---

## Performance budget

| Metric | Target |
| :--- | :--- |
| First meaningful content | Under 2.5s on simulated 3G, mid-range Android |
| Screens reachable from the dashboard | 2 taps or fewer |
| Offline read availability | At least 7 days after last sync |
| Bundle | Kept small enough to load on metered mobile data; audited before each phase deadline |

Our users are on entry-level and shared Android handsets over intermittent, metered connections. A
heavy bundle is an accessibility problem, not a performance nicety.
