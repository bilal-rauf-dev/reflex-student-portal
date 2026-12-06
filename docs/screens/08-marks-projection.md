# S-08 · Marks Detail and Grade Projection

- **Module** M3
- **Requirements** FR-12, FR-13, FR-14 via target total (ADR 0004), FR-15 definition, FR-37, FR-38
- **Use case** UC-02
- **Priority** Must
- **Owner** Academic calculations
- **Route** `/#/marks/:code`

## The question this screen answers

What do I need in the Operating Systems final to reach 70?

## The answer, first

“Target 70” · “33 of 50 needed in the Final” · “70 − 37.0 = 33”

## Below the answer

The published fraction appears before the target picker. The dark result card precedes the assessment breakdown, publisher labels and estimate note.

## Navigation

| Arrives from | Primary action | Where it can go |
| --- | --- | --- |
| The Marks list, an in-app marks alert, or a direct course link. | Choose a target total. | Marks list, Alert settings on empty, Help at #mca, or the official portal. |

## Layout

| Width | Behaviour |
| --- | --- |
| 320 px | Single content column or wrapped cards. Mobile bottom navigation plus labelled parent link on child screens. |
| 768 px | Mobile navigation remains in use on signed-in routes. Rows and forms reflow. |
| 1280 px+ | 264 px sidebar and max-width main content. |

## States

Example screen `/#/marks/CS2006`. Append `?state=` and the state name for the forced variant. Values below use the seeded demo.

| State | What the user sees | Text shown |
| --- | --- | --- |
| Default | Screen content | “Target 70” · “33 of 50 needed in the Final” · “70 − 37.0 = 33” |
| Empty | Named empty state and a way forward | “No marks published yet” · “The target calculator opens once your instructor publishes the first assessment for this course.” |
| Loading | 600 ms first-load skeleton or forced loading | “Loading marks…” · “Waiting for records from the course instructor.” |
| Error | Try again and Saved marks | “Couldn't load marks” · “We couldn’t load Operating Systems from the course instructor. Try loading it again.” |
| Offline | Offline banner with loaded records still available | “You are offline. This is the record as it was yesterday.” |
| Success | Generic forced-state acknowledgement | “Operating Systems is ready.” |
| Disabled | Unavailable control and next step | “The action for Operating Systems is unavailable. Wait for the record from the course instructor.” |

## Data

| Field | Source | Derived? |
| --- | --- | --- |
| Raw grades, weights, final, publisher roles | assessments.json and courses.json | No |
| Published fraction and target projection | Published data and selected target | src/lib/marks.js: weightedTotal, requiredScore, marksNeeded and src/lib/selectors.js: buildCourseMarks |
| Other-target bounds | User input | src/lib/prototype.js: targetValue |

## Actions

| Action | Result | Reversible? |
| --- | --- | --- |
| 60 / 70 / 80 | Updated label fades in and the result is announced | Yes |
| Other | The custom control opens | Yes |
| Target total | Enter a total between 0 and 100. | Yes |

## Elements

| Element | Type | What it does | Rules / validation | Feedback to user |
| --- | --- | --- | --- | --- |
| 60 / 70 / 80 | Segmented buttons | Recalculates the projection | 70 is initially selected | Updated label fades in and the result is announced |
| Other | Segmented button | Shows a custom number field | Uses the same target rules | The custom control opens |
| Target total | Number input | Calculates live for a valid number | 0–100. A target is required for a projection | Enter a total between 0 and 100. |
| View the official record | Text link | Opens the official student portal | Estimate remains labelled | Official portal opens |
| What is the class average (MCA)? | Text link | Opens Help at the MCA entry | Always available with a published record | MCA definition opens |
| Skip to content | Keyboard link | Moves focus into the main region | Appears on focus | Main content receives focus |
| Marks | Labelled back link | Opens the parent screen | Starts the parent route rather than relying on browser history | Parent screen opens |
| Home | Navigation link | Opens the Launchpad | On mobile bar and desktop sidebar | Active rail moves to Home |
| Search | Navigation link | Opens the grouped search sheet | Searches courses, fees, requests and glossary. Escape closes the sheet | Search input receives focus |
| Alerts | Navigation link | Opens in-app alerts | On mobile bar and desktop sidebar | Active rail moves to Alerts |
| Profile | Navigation link | Opens privacy and preferences | On mobile bar and desktop sidebar | Active rail moves to Profile |
| Sidebar search field / Search button | Search form | Opens the same search sheet with the current query | Available at 1024 px and wider | Matching results render by group |
| My Progress / Registration / Fees / Requests & Alerts / Settings & Help | Desktop sidebar links | Open Degree progress, Planner, Finance, Requests or Display and Language | Available at 1024 px and wider | Active rail follows the selected section |
| Try again | State action | Retries loading the selected record | Visible in the error state | Loading skeleton, then record or feedback |
| Saved marks | State link | Opens the parent list | Visible in the error state | Attendance list or Marks with offline banner |
| Back to Marks / Alert me | State links | Leaves the empty state for a real destination | Alert me appears on Marks only | Parent list or Alert settings |
| Try again / Open saved copy | App-wide recovery buttons | Retry the current request or open its offline state | Visible when the server-error state is active | The route reloads or shows the offline banner |
| Sign in | Session recovery dialog button | Opens Login and keeps the return route | Visible when the session-expired state is active | Successful sign-in returns to this screen |

## Copy

| Key | English | Urdu |
| --- | --- | --- |
| `marks.screen.target` | Target {target} | ہدف {target} |
| `marks.screen.final` | of {weight} needed in the Final | فائنل میں {weight} میں سے درکار |
| `marks.screen.remaining` | of {weight} needed across the remaining assessments | باقی امتحانات کے {weight} نمبروں میں سے درکار |
| `marks.screen.working` | {target} − {earned} = {needed} | {target} − {earned} = {needed} |
| `marks.screen.updated` | Updated | تازہ کیا گیا |
| `marks.screen.aim` | Aim for a total of (marks out of 100) | کل نمبروں کا ہدف منتخب کریں (100 میں سے) |
| `marks.screen.targetError` | Enter a total between 0 and 100. | 0 اور 100 کے درمیان کل نمبر درج کریں۔ |
| `marks.screen.publisher` | Published by the course instructor | کورس کے استاد شائع کرتے ہیں |
| `marks.screen.emptyTitle` | No marks published yet | ابھی نمبر شائع نہیں ہوئے |
| `marks.screen.emptyDetail` | The target calculator opens once your instructor publishes the first assessment for this course. | استاد کی طرف سے پہلا نتیجہ شائع ہونے کے بعد ہدف کا حساب دستیاب ہوگا۔ |
| `marks.screen.loading` | Loading marks… | نمبر لوڈ ہو رہے ہیں… |
| `marks.screen.error` | Couldn't load marks | نمبر لوڈ نہیں ہو سکے |
| `marks.screen.saved` | Saved marks | محفوظ نمبر |
| `marks.screen.alert` | Alert me | مجھے اطلاع دیں |
| `marks.screen.estimate` | Estimate from this course's published weighting. | اس کورس کے شائع شدہ وزن پر مبنی تخمینہ۔ |
| `marks.screen.mca` | What is the class average (MCA)? | کلاس کی اوسط (MCA) کیا ہے؟ |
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
- Browser verification included the 200% text setting.

## Open questions and prototype limits

FR-15 supplies the linked MCA explanation. The course seeds have no institution-published MCA number.
