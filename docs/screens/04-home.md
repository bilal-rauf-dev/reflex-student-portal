# S-04 · Today / Dashboard

- **Module** M1
- **Requirements** FR-02, FR-03, FR-04, FR-05, FR-36, FR-38
- **Use case** UC-01, UC-02, UC-03, UC-04, UC-07
- **Priority** Must
- **Owner** Navigation
- **Route** `/#/`

## The question this screen answers

What needs my attention today?

## The answer, first

“Hello, Ayesha Kamran” followed by the highest-priority item. In the seeded demo this is Computer Architecture: “3 classes short of 80%; the remaining classes cannot make it up.” and “Urgent”.

## Below the answer

The card is followed by compact links for the other attention items and an estimate label with the official-record link. The first three additional items are shown; Show more reveals the rest and Show less collapses them. Eight unequal tiles provide access to the rest of the portal.

`buildHomeAttention` selects every qualifying record. Urgent items are attendance below threshold, overdue unpaid challans, and registration closing within three days. Soon items are attendance near threshold, unpaid challans due within seven days, and registration opening or closing within seven days. Info items are unread published-marks notifications for courses whose marks have not been opened. Each tier is ordered by attendance, fees, registration, then marks; within a type, lower headroom or the deadline closest to the supplied date comes first, with the record ID breaking ties. Dates and thresholds come from the supplied clock and records. Missing dates do not create a deadline warning.

## Navigation

| Arrives from | Primary action | Where it can go |
| --- | --- | --- |
| Demo sign-in, Home in the navigation, or a direct link. | The main action opens the first item's destination (EE3009 in the demo). | Attendance detail, Attendance list, Marks, Registration, Fees, Transcript, Degree progress, Requests, Help, or the official portal. |

## Layout

| Width | Behaviour |
| --- | --- |
| 320 px | Single content column or wrapped cards. Mobile bottom navigation plus labelled parent link on child screens. |
| 768 px | Mobile navigation remains in use on signed-in routes. Rows and forms reflow. |
| 1024–1199 px | The attention card stacks above the two-column tile grid beside the desktop sidebar. |
| 1200 px+ | The tile grid sits beside the attention card, which occupies the trailing side of the layout. |

## States

Example screen `/#/`. Append `?state=` and the state name for the forced variant. Values below use the seeded demo.

| State | What the user sees | Text shown |
| --- | --- | --- |
| Default | Screen content | “Hello, Ayesha Kamran” followed by Computer Architecture, “3 classes short of 80%; the remaining classes cannot make it up.”, and “Urgent”. |
| No attention items | Positive message and official-record link | “Nothing needs your attention today.” |
| Empty | Named empty state and a way forward | “No records to show” · “No records are available for Home. They come from ReFlex.” |
| Loading | 600 ms first-load skeleton or forced loading | “Loading Home…” |
| Error | Try again | “Couldn’t reach ReFlex” · “We couldn’t load Home from ReFlex. Try loading it again.” |
| Offline | Offline banner with loaded records still available; fee and registration items show recorded dates without day countdowns | “You are offline. This is the record as it was yesterday.” |
| Success | Generic forced-state acknowledgement | “Home is ready.” |
| Disabled | Unavailable control and next step | “The action for Home is unavailable. Wait for the record from ReFlex.” |

## Data

| Field | Source | Derived? |
| --- | --- | --- |
| Greeting and latest statuses | student, enrolments, lectures, notifications, challans, semesters, gradeRecords, requests | src/lib/selectors.js: buildDashboard |
| All attention items | dashboard attendance, challans, semesters, notifications, preferences and seededNow | src/lib/homeAttention.js: buildHomeAttention |
| Registration window | semesters.json and seededNow | src/lib/prototype.js: registrationWindow |
| Time since sync | meta.json | src/lib/selectors.js: buildSyncLabel |

## Actions

This screen is read-only. Navigation does not alter a record.

## Elements

| Element | Type | What it does | Rules / validation | Feedback to user |
| --- | --- | --- | --- | --- |
| Check attendance | Primary link | Opens the highlighted attendance record | Shown when there is a highlighted course | Attendance detail opens |
| View fees / View registration / View marks | Primary link | Opens the first item's destination | Shown when that type leads the list | Relevant screen opens |
| Attention rows | Links | Open each additional item's destination | Each shows a title, reason and text status | Relevant screen opens |
| Show more / Show less | Button | Expands or collapses additional rows | Shown when there are more than three rows; exposes expanded state to assistive technology | Remaining links appear or are hidden |
| View the official record | Text link | Opens the official student portal | Located beside the Estimate label | Official portal opens |
| Attendance | Wide tile link | Opens course attendance and shows risk counts | Status count comes from enrollment records | Attendance list opens |
| Marks | Tile link | Opens course marks and surfaces an unread update | Opened marks suppress the update | Marks list opens |
| Registration | Tile link | Shows the next announced window | Countdown is hidden offline | Planner opens |
| Fees | Wide tile link | Shows the next challan or recorded date offline | Fee due text uses the seeded clock | Finance timeline opens |
| Transcript | Tile link | Shows the recorded CGPA | Uses weighted grades | Transcript opens |
| Degree progress | Tile link | Shows earned versus required credits | Uses graded credit records | Degree progress opens |
| Requests | Tile link | Shows submitted and under-review counts | Local changes are included | Requests inbox opens |
| Help | Tile link | Opens definitions and examples | Always available after launch | Help opens |
| Skip to content | Keyboard link | Moves focus into the main region | Appears on focus | Main content receives focus |
| Home | Navigation link | Opens the Launchpad | On mobile bar and desktop sidebar | Active rail moves to Home |
| Search | Navigation link | Opens /search with grouped global results | Separate from the registration catalog | Global search opens |
| Alerts | Navigation link | Opens in-app alerts | On mobile bar and desktop sidebar | Active rail moves to Alerts |
| Profile | Navigation link | Opens privacy and preferences | On mobile bar and desktop sidebar | Active rail moves to Profile |
| Header search field / Search button | Search form | Opens /search with the current query | Available on every signed-in screen | Matching results render by group |
| My Progress / Registration / Fees / Requests & Alerts / Settings & Help | Desktop sidebar links | Open Degree progress, Planner, Finance, Requests or Display and Language | Available at 1024 px and wider | Active rail follows the selected section |
| Try again | State action | Retries the current screen | Visible in the error state | Loading skeleton, then content or feedback |
| Try again / Open saved copy | App-wide recovery buttons | Retry the current request or open its offline state | Visible when the server-error state is active | The route reloads or shows the offline banner |
| Sign in | Session recovery dialog button | Opens Login and keeps the return route | Visible when the session-expired state is active | Successful sign-in returns to this screen |

## Copy

| Key | English | Urdu |
| --- | --- | --- |
| `home.greeting` | Hello, {name} | السلام علیکم، {name} |
| `shell.home.headroom` | more classes you can miss before dropping below {threshold}% | مزید کلاسیں آپ {threshold}% سے نیچے جانے سے پہلے چھوڑ سکتے ہیں |
| `shell.home.shortfall.one` | class short of {threshold}%; the remaining classes cannot make it up. | کلاس {threshold}% سے کم ہے؛ باقی کلاسیں اس کمی کو پورا نہیں کر سکتیں۔ |
| `shell.home.shortfall.many` | classes short of {threshold}%; the remaining classes cannot make it up. | کلاسیں {threshold}% سے کم ہیں؛ باقی کلاسیں اس کمی کو پورا نہیں کر سکتیں۔ |
| `home.attendanceSummary` | {atRisk} at risk · {below} below threshold | {atRisk} خطرے میں · {below} مقررہ حد سے کم |
| `home.marksSummary` | New marks in {course} | {course} میں نئے نمبر |
| `home.marksQuiet` | View published marks | شائع شدہ نمبر دیکھیں |
| `home.opensIn` | days until it opens | کھلنے تک باقی دن |
| `home.requestsSummary` | {count} awaiting a decision | {count} فیصلے کی منتظر |
| `home.helpSummary` | Terms and FAQs | اصطلاحات اور عام سوالات |
| `home.nothingNeedsAttention` | Nothing needs your attention today. | آج آپ کی توجہ کی کوئی بات نہیں ہے۔ |
| `home.noAttendanceAttention` | No attendance warnings today. Check the sections below for updates. | آج حاضری کی کوئی تنبیہ نہیں۔ تازہ معلومات کے لیے نیچے متعلقہ حصے دیکھیں۔ |
| `design.sample.checkAttendance` | Check attendance | حاضری دیکھیں |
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

FR-02 and FR-05 are represented by the highlighted course, counts, and latest unread marks summary. The dashboard has no next-class venue record or full assessment list.
