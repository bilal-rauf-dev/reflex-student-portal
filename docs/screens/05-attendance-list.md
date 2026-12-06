# S-05 · Attendance List

- **Module** M2
- **Requirements** FR-02, FR-07, FR-09, FR-10, FR-37, FR-38
- **Use case** UC-01
- **Priority** Must
- **Owner** Academic calculations
- **Route** `/#/attendance`

## The question this screen answers

Which of my courses are close to the attendance threshold?

## The answer, first

“You need 80% of all scheduled classes. Select a course.”

## Below the answer

Rows show a course code and name, status icon and text, nonnegative absences allowed, and attendance percentage against the 80% tick. A shortfall appears next to zero.

## Navigation

| Arrives from | Primary action | Where it can go |
| --- | --- | --- |
| The Attendance Home tile, the Attendance detail parent link, or global search. | Select a course row. | A course’s Attendance detail, or Home. |

## Layout

| Width | Behaviour |
| --- | --- |
| 320 px | Single content column or wrapped cards. Mobile bottom navigation plus labelled parent link on child screens. |
| 768 px | Mobile navigation remains in use on signed-in routes. Rows and forms reflow. |
| 1280 px+ | 264 px sidebar and max-width main content. |

## States

Example screen `/#/attendance`. Append `?state=` and the state name for the forced variant. Values below use the seeded demo.

| State | What the user sees | Text shown |
| --- | --- | --- |
| Default | Screen content | “You need 80% of all scheduled classes. Select a course.” |
| Empty | Named empty state and a way forward | “No records to show” · “No records are available for Attendance. They come from the course instructor.” |
| Loading | 600 ms first-load skeleton or forced loading | “Loading Attendance…” · “Waiting for records from the course instructor.” |
| Error | Try again | “Couldn’t reach ReFlex” · “We couldn’t load Attendance from the course instructor. Try loading it again.” |
| Offline | Offline banner with loaded records still available | “You are offline. This is the record as it was yesterday.” |
| Success | Generic forced-state acknowledgement | “Attendance is ready.” |
| Disabled | Unavailable control and next step | “The action for Attendance is unavailable. Wait for the record from the course instructor.” |

## Data

| Field | Source | Derived? |
| --- | --- | --- |
| Course, enrolled semester, attendance events | courses, enrolments, lectures JSON | No |
| Headroom and named risk | Held, attended and scheduled lecture counts | src/lib/attendance.js: calculateHeadroom, classifyRisk |
| List order and display figures | Attendance records | src/lib/selectors.js: buildAttendanceList and src/lib/prototype.js: attendancePresentation |

## Actions

This screen is read-only. Navigation does not alter a record.

## Elements

| Element | Type | What it does | Rules / validation | Feedback to user |
| --- | --- | --- | --- | --- |
| Course row | Full-width link | Opens attendance detail for one course | Sorted by risk. Courses with no attendance record show an unknown state | Destination names the selected course |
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
| `attendance.rule` | You need {threshold}% of all scheduled classes. Select a course. | تمام طے شدہ کلاسوں میں {threshold}% حاضری ضروری ہے۔ کورس منتخب کریں۔ |
| `attendance.shortfall` | {count} short of {threshold}% | {threshold}% تک پہنچنے کے لیے {count} کم |
| `attendance.left` | left to miss | چھوڑنے کی گنجائش |
| `attendance.percentage` | {percent}% of {held} classes held so far | اب تک ہونے والی {held} کلاسوں میں سے {percent}% |
| `attendance.risk.safe` | Safe | محفوظ |
| `attendance.risk.at-risk` | At risk | خطرے میں |
| `attendance.risk.below-threshold` | Below threshold | حد سے نیچے |
| `attendance.risk.unknown` | Not yet known | ابھی معلوم نہیں |
| `component.milestone.value` | {value}%, milestone {milestone}% | {value}%، مقررہ حد {milestone}% |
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
