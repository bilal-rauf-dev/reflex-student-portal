# S-10 · Progress and Degree Audit

- **Module** M4
- **Requirements** FR-16, FR-17, FR-38
- **Use case** UC-08
- **Priority** Must
- **Owner** Academic records
- **Route** `/#/progress`

## The question this screen answers

How close am I to finishing my degree?

## The answer, first

“Cumulative grade point average” with 3.53, and 68/130 credits earned.

## Below the answer

A labelled CGPA sparkline precedes signed semester deltas. The credits card shows earned and required credits, the milestone track and 62 credits remaining.

## Navigation

| Arrives from | Primary action | Where it can go |
| --- | --- | --- |
| Home, the desktop My Progress row, or a locked course’s Degree progress link. | Read the trend and credit total. | Transcript or Home. |

## Layout

| Width | Behaviour |
| --- | --- |
| 320 px | Single content column or wrapped cards. Mobile bottom navigation plus labelled parent link on child screens. |
| 768 px | Mobile navigation remains in use on signed-in routes. Rows and forms reflow. |
| 1280 px+ | 264 px sidebar and max-width main content. |

## States

Example screen `/#/progress`. Append `?state=` and the state name for the forced variant. Values below use the seeded demo.

| State | What the user sees | Text shown |
| --- | --- | --- |
| Default | Screen content | “Cumulative grade point average” with 3.53, and 68/130 credits earned. |
| Empty | Named empty state and a way forward | “No records to show” · “No records are available for Degree progress. They come from the academic office.” |
| Loading | 600 ms first-load skeleton or forced loading | “Loading Degree progress…” · “Waiting for records from the academic office.” |
| Error | Try again | “Couldn’t reach ReFlex” · “We couldn’t load Degree progress from the academic office. Try loading it again.” |
| Offline | Offline banner with loaded records still available | “You are offline. This is the record as it was yesterday.” |
| Success | Generic forced-state acknowledgement | “Degree progress is ready.” |
| Disabled | Unavailable control and next step | “The action for Degree progress is unavailable. Wait for the record from the academic office.” |

## Data

| Field | Source | Derived? |
| --- | --- | --- |
| Semester grades and degree requirement | gradeRecords.json, student.json, semesters.json | No |
| Trend, CGPA and earned/required credits | Dated terms and valid grades | src/lib/account.js: buildAcademicRecords and src/lib/progress.js: calculateCGPA, creditsRemaining |
| Sparkline coordinates | CGPA point series | src/lib/chart.js: sparklinePoints |

## Actions

This screen is read-only. Navigation does not alter a record.

## Elements

| Element | Type | What it does | Rules / validation | Feedback to user |
| --- | --- | --- | --- | --- |
| Transcript | Text link | Opens grades behind the degree totals | Always available | Transcript opens |
| Skip to content | Keyboard link | Moves focus into the main region | Appears on focus | Main content receives focus |
| Home | Labelled back link | Opens the parent screen | Starts the parent route rather than relying on browser history | Parent screen opens |
| Home | Navigation link | Opens the Launchpad | On mobile bar and desktop sidebar | Active rail moves to Home |
| Search | Navigation link | Opens the grouped search sheet | Searches courses, fees, requests and glossary. Escape closes the sheet | Search input receives focus |
| Alerts | Navigation link | Opens in-app alerts | On mobile bar and desktop sidebar | Active rail moves to Alerts |
| Profile | Navigation link | Opens privacy and preferences | On mobile bar and desktop sidebar | Active rail moves to Profile |
| Sidebar search field / Search button | Search form | Opens the same search sheet with the current query | Available at 1024 px and wider | Matching results render by group |
| My Progress / Registration / Fees / Requests & Alerts / Settings & Help | Desktop sidebar links | Open Degree progress, Planner, Finance, Requests or Display and Language | Available at 1024 px and wider | Active rail follows the selected section |
| Try again | State action | Retries the current screen | Visible in the error state | Loading skeleton, then content or feedback |
| Try again / Open saved copy | App-wide recovery buttons | Retry the current request or open its offline state | Visible when the server-error state is active | The route reloads or shows the offline banner |
| Sign in | Session recovery dialog button | Opens Login and keeps the return route | Visible when the session-expired state is active | Successful sign-in returns to this screen |

## Copy

| Key | English | Urdu |
| --- | --- | --- |
| `shell.degreeProgress` | Degree progress | ڈگری کی پیش رفت |
| `progress.cgpaTitle` | Cumulative grade point average | مجموعی گریڈ پوائنٹ اوسط |
| `design.sample.cgpa` | CGPA trend | CGPA کا رجحان |
| `progress.creditTitle` | Degree credits | ڈگری کے کریڈٹس |
| `progress.creditEarned` | credits earned | کریڈٹ حاصل ہوئے |
| `progress.creditsRemaining` | {remaining} credits remaining | {remaining} کریڈٹ باقی ہیں |
| `shell.transcript` | Transcript | ٹرانسکرپٹ |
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
