# S-06 · Attendance Detail

- **Module** M2
- **Requirements** FR-07, FR-08, FR-09, FR-10, FR-11, FR-37, FR-38
- **Use case** UC-01
- **Priority** Must
- **Owner** Academic calculations
- **Route** `/#/attendance/:code`

## The question this screen answers

How many more Computer Networks classes can I miss?

## The answer, first

“2 more classes you can miss before dropping below 80%”

## Below the answer

The milestone has an 80% tick. The fraction is 29/36 with “12 classes still to come”. The mobile grid shows the last 12 classes. At desktop width, the full-term grid sits beside the answer.

## Navigation

| Arrives from | Primary action | Where it can go |
| --- | --- | --- |
| Home’s Check attendance action, an Attendance row, an in-app alert, or search. | Full log opens the lecture-level record. | Full log and Set alert overlays, All alert settings, Attendance list, and the official portal. |

## Layout

| Width | Behaviour |
| --- | --- |
| 320 px | Single content column or wrapped cards. Mobile bottom navigation plus labelled parent link on child screens. |
| 768 px | Mobile navigation remains in use on signed-in routes. Rows and forms reflow. |
| 1280 px+ | The answer and full-term grid sit side by side next to the 264 px sidebar. |

## States

Example screen `/#/attendance/CS3001`. Append `?state=` and the state name for the forced variant. Values below use the seeded demo.

| State | What the user sees | Text shown |
| --- | --- | --- |
| Default | Screen content | “2 more classes you can miss before dropping below 80%” |
| Empty | Named empty state and a way forward | “No classes logged yet” · “Your instructor has not marked attendance for this course. It appears here after the first class is logged.” |
| Loading | 600 ms first-load skeleton or forced loading | “Loading attendance…” |
| Error | Try again and Go back | “Couldn't load attendance” · “We couldn’t load Computer Networks from the course instructor. Try loading it again.” |
| Offline | Offline banner with records available after reopening a precached production build | “You are offline. This is the record as it was yesterday.” |
| Success | Generic forced-state acknowledgement | “Computer Networks is ready.” |
| Disabled | Unavailable control and next step | “The action for Computer Networks is unavailable. Wait for the record from the course instructor.” |
| Full log overlay | Bottom sheet or desktop side panel with all 36 held classes | “Full log” with a date, topic, and presence label on each row. |
| Set alert overlay | Course-level switch, threshold and Save | “Alert me when 2 or fewer classes are left.” Saving an opt-in shows “Alert set for Computer Networks”. |

## Data

| Field | Source | Derived? |
| --- | --- | --- |
| Lecture date, topic, present flag and term schedule | lectures.json, enrolments.json, courses.json | No |
| Absences allowed, status, current percentage and best case | Attendance inputs | src/lib/attendance.js: calculateHeadroom, classifyRisk, attendancePercentage, projectIfAllRemainingAttended |
| Remaining classes and presentation | Course view model | src/lib/prototype.js: attendancePresentation |

## Actions

| Action | Result | Reversible? |
| --- | --- | --- |
| Held-class square | Date and topic or Topic not recorded | Read-only or view-only action |
| Full log | All held dates, topics, and statuses appear | Yes, close the sheet |
| Close | Previous view resumes | Read-only or view-only action |
| Toast dismiss | Grid remains in view | Read-only or view-only action |

## Elements

| Element | Type | What it does | Rules / validation | Feedback to user |
| --- | --- | --- | --- | --- |
| Held-class square | Icon button | Shows the date and topic in a toast | The accessible name gives the class number and presence state. Upcoming squares are static | Date and topic or Topic not recorded |
| Full log | Pinned primary button | Opens the complete held-class sheet | Escape or Close dismisses it | All held dates, topics, and statuses appear |
| Close | Sheet button | Dismisses the open sheet | Restores focus to Full log or Set alert | Previous view resumes |
| Set alert | Action-bar button | Opens a per-course attendance alert sheet | The initial switch value comes from saved preferences | Course and alert threshold are visible |
| Attendance at risk | Switch | Changes the selected course’s alert preference | Save persists the change | On or Off is visible |
| Save | Primary button in sheet | Persists the selected course’s setting | Reads the same preferences as S-18 | Alert set for Computer Networks |
| All alert settings | Text link in sheet | Opens /settings/notifications#attendance-at-risk | The attendance category aggregates saved course opt-ins | The attendance row is highlighted |
| View the official record | Text link | Opens the official student portal | Next to the Estimate label | Official portal opens |
| Toast dismiss | Icon button | Dismisses the selected class details | The toast also dismisses after six seconds | Grid remains in view |
| Skip to content | Keyboard link | Moves focus into the main region | Appears on focus | Main content receives focus |
| Attendance | Labelled back link | Opens the parent screen | Starts the parent route rather than relying on browser history | Parent screen opens |
| Home | Navigation link | Opens the Launchpad | On mobile bar and desktop sidebar | Active rail moves to Home |
| Search | Navigation link | Opens /search with grouped global results | Separate from the registration catalog | Global search opens |
| Alerts | Navigation link | Opens in-app alerts | On mobile bar and desktop sidebar | Active rail moves to Alerts |
| Profile | Navigation link | Opens privacy and preferences | On mobile bar and desktop sidebar | Active rail moves to Profile |
| Header search field / Search button | Search form | Opens /search with the current query | Available on every signed-in screen | Matching results render by group |
| My Progress / Registration / Fees / Requests & Alerts / Settings & Help | Desktop sidebar links | Open Degree progress, Planner, Finance, Requests or Display and Language | Available at 1024 px and wider | Active rail follows the selected section |
| Try again | State action | Retries loading the selected record | Visible in the error state | Loading skeleton, then record or feedback |
| Go back | State link | Opens the parent list | Visible in the error state | Attendance list or Marks with offline banner |
| Back to Attendance | State links | Leaves the empty state for a real destination | Alert me appears on Marks only | Parent list or Alert settings |
| Try again / Open saved copy | App-wide recovery buttons | Retry the current request or open its offline state | Visible when the server-error state is active | The route reloads or shows the offline banner |
| Sign in | Session recovery dialog button | Opens Login and keeps the return route | Visible when the session-expired state is active | Successful sign-in returns to this screen |

## Copy

| Key | English | Urdu |
| --- | --- | --- |
| `shell.home.headroom` | more classes you can miss before dropping below {threshold}% | مزید کلاسیں آپ {threshold}% سے نیچے جانے سے پہلے چھوڑ سکتے ہیں |
| `attendance.attended` | attended | حاضر |
| `attendance.remaining` | {count} classes still to come | ابھی {count} کلاسیں باقی ہیں |
| `attendance.recent` | Last 12 classes | آخری 12 کلاسیں |
| `attendance.term` | Class by class | کلاس وار ریکارڈ |
| `attendance.tapClass` | Tap a square for its date and topic. | تاریخ اور موضوع کے لیے خانے پر دبائیں۔ |
| `attendance.setAlert` | Set alert | اطلاع مقرر کریں |
| `attendance.alertThreshold` | Alert me when {count} or fewer classes are left | جب {count} یا کم کلاسیں باقی ہوں تو مجھے اطلاع دیں |
| `attendance.alertSet` | Alert set for {course} | {course} کی اطلاع مقرر ہو گئی |
| `attendance.alertCleared` | Alert turned off for {course} | {course} کی اطلاع بند ہے |
| `attendance.allAlertSettings` | All alert settings | اطلاعات کی تمام ترتیبات |
| `attendance.fullLog` | Full log | مکمل ریکارڈ |
| `attendance.noTopic` | Topic not recorded | موضوع درج نہیں |
| `attendance.classToast` | {date} · {topic} | {date} · {topic} |
| `attendance.projection.bestCase` | Attending every remaining class ends the semester at {percent}%. | باقی تمام کلاسیں لینے پر سمسٹر {percent}% پر ختم ہوگا۔ |
| `attendance.screen.emptyTitle` | No classes logged yet | ابھی کوئی کلاس درج نہیں |
| `attendance.screen.emptyDetail` | Your instructor has not marked attendance for this course. It appears here after the first class is logged. | استاد نے اس کورس کی حاضری درج نہیں کی۔ پہلی کلاس کا اندراج یہاں دکھے گا۔ |
| `attendance.screen.loading` | Loading attendance… | حاضری لوڈ ہو رہی ہے… |
| `attendance.screen.error` | Couldn't load attendance | حاضری لوڈ نہیں ہو سکی |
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

- Both overlays trap focus and return it to the opening button when closed with Escape, the close button, or the scrim. On desktop each opens as a 420 px side panel.
- The action bar reserves space below the content so the final card can scroll clear of the overlay.
- Visible focus and labelled controls follow the main content in reading order. Input errors are associated with their fields. Dialogs trap focus and close with Escape.
- The design tokens specify ink on surface at 16.49:1 and secondary text on surface at 7.10:1. Icons and words carry status together. Interactive targets are at least 48 px by design.
- Labels are available in English and Urdu. Urdu uses right-to-left layout and Noto Nastaliq Urdu. Institutional codes and numeric values remain readable in their original form.
- Browser verification included the 200% text setting.

## Open questions and prototype limits

The Computer Networks fixture supplies topics. Other seeded courses can show “Topic not recorded”.
