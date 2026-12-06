# S-11 · Registration Planner

- **Module** M5
- **Requirements** FR-04, FR-20, FR-21, FR-22, FR-23, FR-38
- **Use case** UC-03
- **Priority** Must
- **Owner** Registration
- **Route** `/#/registration`

## The question this screen answers

When does registration open, and does my draft fit?

## The answer, first

“Spring 2027 draft” · “6 days until registration opens on 01 Nov 2026”

## Below the answer

The draft lists each section, slots and credit hours. The checks name clashes, credit/prerequisite restrictions and a fee hold when one is present.

## Navigation

| Arrives from | Primary action | Where it can go |
| --- | --- | --- |
| Home, the desktop Registration link, or Course Search after adding a course. | Save draft. | Course Search, alternate sections sheet, Fees for a hold, or Home after saving or discarding changes. |

## Layout

| Width | Behaviour |
| --- | --- |
| 320 px | Single content column or wrapped cards. Mobile bottom navigation plus labelled parent link on child screens. |
| 768 px | Mobile navigation remains in use on signed-in routes. Rows and forms reflow. |
| 1280 px+ | 264 px sidebar and max-width main content. |

## States

Example screen `/#/registration`. Append `?state=` and the state name for the forced variant. Values below use the seeded demo.

| State | What the user sees | Text shown |
| --- | --- | --- |
| Default | Screen content | “Spring 2027 draft” · “6 days until registration opens on 01 Nov 2026” |
| Empty | Named empty state and a way forward | “Your draft is empty” · “Add courses to check prerequisites, timetable clashes and fee status before registration opens.” |
| Loading | 600 ms first-load skeleton or forced loading | “Checking prerequisites and clashes…” · “Waiting for records from the academic office.” |
| Error | Try again | “Couldn't save draft” · “Your changes are kept on this device. Try again to save them.” |
| Offline | Offline banner with loaded records still available | “You are offline. This is the record as it was yesterday.” “Countdowns are hidden while offline, because a stale one could be wrong.” A valid draft can be queued on this device. |
| Success | Generic forced-state acknowledgement | “Registration is ready.” |
| Disabled | Unavailable control and next step | “Save draft” is disabled when the checks fail or the disabled state is forced. |

## Data

| Field | Source | Derived? |
| --- | --- | --- |
| Candidate courses, sections, prerequisites, schedule and tuition holds | registrationCatalog, semesters, gradeRecords, challans, meta JSON | No |
| Draft checks and totals | Draft and trusted raw records | src/lib/prototype.js: resolveDraft, registrationWindow and src/lib/registration.js: detectClashes, checkPrerequisites |
| Saved and working drafts | Local preferences | No |

## Actions

| Action | Result | Reversible? |
| --- | --- | --- |
| Remove / course remove icon | Course removed | Undo or withdrawal where explicitly offered |
| Undo / Dismiss | Rows and checks update | Undo or withdrawal where explicitly offered |
| Other sections | Section selection sheet opens | Yes, close the sheet without choosing |
| Use section / Close | Checks recalculate | Yes, reselect the earlier section if it still fits |
| Save draft | Draft saved · not registered yet | Yes, edit and save again |
| Try again | Save or recovery feedback appears | Read-only retry |
| Keep editing / Discard changes | Focus returns or navigation completes | Read-only or view-only action |

## Elements

| Element | Type | What it does | Rules / validation | Feedback to user |
| --- | --- | --- | --- | --- |
| + Add course | Secondary link | Opens the searchable catalog | A clean or empty draft can add courses before registration opens | Course Search opens |
| Remove / course remove icon | Text button | Removes an entry and reruns checks | Reversible through the toast | Course removed |
| Undo / Dismiss | Toast buttons | Restores the removed entry or closes the toast | Undo available while the toast is shown | Rows and checks update |
| Other sections | Primary button | Shows sections that fit against the remaining draft | Shown for a clashing course | Section selection sheet opens |
| Use section / Close | Sheet buttons | Replaces the current section or closes the sheet | Conflicting alternatives are excluded | Checks recalculate |
| Save draft | Pinned button | Saves a local draft or queues it locally while offline | Disabled for an empty draft, clashes, unmet prerequisites or fee hold | Draft saved · not registered yet |
| Try again | Button | Retries a save or reloads the planner state | Keeps the working draft | Save or recovery feedback appears |
| Fees | Conditional link | Opens the fee record behind a hold | Shown when the draft has a fee hold | Finance opens after unsaved-change handling |
| Keep editing / Discard changes | Dialog buttons | Stay on the planner or discard and leave | Appears when leaving registration with unsaved changes | Focus returns or navigation completes |
| Skip to content | Keyboard link | Moves focus into the main region | Appears on focus | Main content receives focus |
| Home | Labelled back link | Opens the parent screen | Starts the parent route rather than relying on browser history | Parent screen opens |
| Home | Navigation link | Opens the Launchpad | On mobile bar and desktop sidebar | Active rail moves to Home |
| Search | Navigation link | Opens the grouped search sheet | Searches courses, fees, requests and glossary. Escape closes the sheet | Search input receives focus |
| Alerts | Navigation link | Opens in-app alerts | On mobile bar and desktop sidebar | Active rail moves to Alerts |
| Profile | Navigation link | Opens privacy and preferences | On mobile bar and desktop sidebar | Active rail moves to Profile |
| Sidebar search field / Search button | Search form | Opens the same search sheet with the current query | Available at 1024 px and wider | Matching results render by group |
| My Progress / Registration / Fees / Requests & Alerts / Settings & Help | Desktop sidebar links | Open Degree progress, Planner, Finance, Requests or Display and Language | Available at 1024 px and wider | Active rail follows the selected section |
| Try again / Open saved copy | App-wide recovery buttons | Retry the current request or open its offline state | Visible when the server-error state is active | The route reloads or shows the offline banner |
| Sign in | Session recovery dialog button | Opens Login and keeps the return route | Visible when the session-expired state is active | Successful sign-in returns to this screen |

## Copy

| Key | English | Urdu |
| --- | --- | --- |
| `registration.term` | {semester} draft | {semester} کا مسودہ |
| `registration.daysUntil` | days until registration opens on {date} | {date} کو رجسٹریشن کھلنے تک باقی دن |
| `registration.draftCount` | {count} courses · {credits} credit hours | {count} کورسز · {credits} کریڈٹ گھنٹے |
| `registration.draftChecks` | {prerequisites} · {clashes} timetable conflicts · {fee} | {prerequisites} · اوقات کے {clashes} ٹکراؤ · {fee} |
| `registration.add` | + Add course | + کورس شامل کریں |
| `registration.loading` | Checking prerequisites and clashes… | شرائط اور اوقات کا ٹکراؤ چیک ہو رہا ہے… |
| `registration.emptyTitle` | Your draft is empty | آپ کا مسودہ خالی ہے |
| `registration.emptyDetail` | Add courses to check prerequisites, timetable clashes and fee status before registration opens. | رجسٹریشن سے پہلے شرائط، اوقات کے ٹکراؤ اور فیس کی حالت دیکھنے کے لیے کورس شامل کریں۔ |
| `registration.clashTitle` | Timetable clash | اوقات کا ٹکراؤ |
| `registration.clash.detected` | {courseA} and {courseB} are scheduled at the same time. | {courseA} اور {courseB} کا وقت آپس میں ٹکرا رہا ہے۔ |
| `registration.otherSections` | Other sections | دوسرے سیکشن |
| `registration.remove` | Remove | ہٹائیں |
| `registration.removed` | Course removed | کورس ہٹا دیا گیا |
| `registration.save.queued` | Draft saved on this device while offline · not registered yet | آف لائن مسودہ اس آلے پر محفوظ ہے · ابھی رجسٹریشن نہیں ہوئی |
| `registration.save.error` | Couldn't save draft | مسودہ محفوظ نہیں ہو سکا |
| `registration.save.kept` | Your changes are kept on this device. Try again to save them. | تبدیلیاں اس آلے پر محفوظ ہیں۔ مسودہ محفوظ کرنے کے لیے دوبارہ کوشش کریں۔ |
| `registration.save.memory` | Browser storage is unavailable. Keep this tab open and try saving again. | براؤزر اسٹوریج دستیاب نہیں۔ یہ ٹیب کھلا رکھیں اور دوبارہ محفوظ کریں۔ |
| `registration.save.done` | Draft saved · not registered yet | مسودہ محفوظ ہو گیا · ابھی رجسٹریشن نہیں ہوئی |
| `registration.save.hint` | Saving a draft does not register you. | مسودہ محفوظ کرنے سے رجسٹریشن نہیں ہوتی۔ |
| `registration.leave.title` | Leave without saving? | محفوظ کیے بغیر جائیں؟ |
| `registration.leave.text` | Changes since your last save will be cleared from the draft. | آخری بار محفوظ کرنے کے بعد کی تبدیلیاں مسودے سے مٹ جائیں گی۔ |
| `registration.leave.stay` | Keep editing | ترمیم جاری رکھیں |
| `registration.leave.discard` | Discard changes | تبدیلیاں ختم کریں |
| `shell.skip` | Skip to content | مواد پر جائیں |
| `component.backTo` | Back to {parent} | {parent} پر واپس جائیں |
| `common.retry` | Try again | دوبارہ کوشش کریں |
| `common.cancel` | Cancel | منسوخ کریں |
| `common.close` | Close | بند کریں |
| `component.nav.label` | Main navigation | مرکزی نیویگیشن |
| `nav.home` | Home | ہوم |
| `search.title` | Search | تلاش |
| `component.nav.alerts` | Alerts | اطلاعات |
| `component.nav.profile` | Profile | پروفائل |
| `shell.state.loading` | Loading {title}… | {title} لوڈ ہو رہا ہے… |
| `shell.state.loadingDetail` | Waiting for records from {source}. | ریکارڈ کے لیے {source} کا انتظار ہے۔ |
| `shell.state.emptyTitle` | No records to show | دکھانے کے لیے ریکارڈ موجود نہیں |
| `shell.state.empty` | No records are available for {title}. They come from {source}. | {title} کے لیے کوئی ریکارڈ موجود نہیں۔ یہ ریکارڈ {source} سے آتا ہے۔ |
| `shell.state.errorTitle` | Couldn’t reach ReFlex | ری فلیکس سے رابطہ نہیں ہو سکا |
| `shell.state.error` | We couldn’t load {title} from {source}. Try loading it again. | {title} کا ریکارڈ {source} سے لوڈ نہیں ہو سکا۔ دوبارہ کوشش کریں۔ |
| `shell.state.success` | {title} is ready. | {title} تیار ہے۔ |
| `shell.state.disabledDetail` | The action for {title} is unavailable. Wait for the record from {source}. | {title} کا عمل دستیاب نہیں۔ {source} سے ریکارڈ آنے کا انتظار کریں۔ |
| `shell.state.disabledAction` | Continue | آگے بڑھیں |
| `common.offline.banner` | You are offline. This is the record as it was {age}. | آپ آف لائن ہیں۔ یہ ریکارڈ {age} کی حالت میں ہے۔ |
| `common.lastSynced.yesterday` | Synced yesterday | کل اپ ڈیٹ ہوا |

## Accessibility notes

- Visible focus and labelled controls follow the main content in reading order. Input errors are associated with their fields. Dialogs trap focus and close with Escape.
- The design tokens specify ink on surface at 16.49:1 and secondary text on surface at 7.10:1. Icons and words carry status together. Interactive targets are at least 48 px by design.
- Labels are available in English and Urdu. Urdu uses right-to-left layout and Noto Nastaliq Urdu. Institutional codes and numeric values remain readable in their original form.

## Open questions and prototype limits

The draft stays local. Saved and queued status never implies registrar submission.
