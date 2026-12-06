# S-12 · Course Search

- **Module** M5
- **Requirements** FR-21, FR-22, FR-23, FR-38
- **Use case** UC-03
- **Priority** Must
- **Owner** Registration
- **Route** `/#/registration/search`

## The question this screen answers

Which course can I add to this draft?

## The answer, first

“Add a course”

## Below the answer

Rows show code, title, course type, credits and slots. Final Year Project I states “Needs 90 credit hours, you have 68.”

## Navigation

| Arrives from | Primary action | Where it can go |
| --- | --- | --- |
| The planner’s + Add course link, or the planner’s parent navigation. | Add an eligible course. | Planner with a course added, Degree progress from a credit lock, or Help. |

## Layout

| Width | Behaviour |
| --- | --- |
| 320 px | Single content column or wrapped cards. Mobile bottom navigation plus labelled parent link on child screens. |
| 768 px | Mobile navigation remains in use on signed-in routes. Rows and forms reflow. |
| 1280 px+ | 264 px sidebar and max-width main content. |

## States

Example screen `/#/registration/search`. Append `?state=` and the state name for the forced variant. Values below use the seeded demo.

| State | What the user sees | Text shown |
| --- | --- | --- |
| Default | Screen content | “Add a course” |
| Empty | Named empty state and a way forward | “No records to show” · “No records are available for Add a course. They come from the academic office.” |
| Loading | 600 ms first-load skeleton or forced loading | “Loading Add a course…” · “Waiting for records from the academic office.” |
| Error | Try again | “Couldn’t reach ReFlex” · “We couldn’t load Add a course from the academic office. Try loading it again.” |
| Offline | Offline banner with loaded records still available | “You are offline. This is the record as it was yesterday.” |
| Success | Generic forced-state acknowledgement | “Add a course is ready.” |
| Disabled | Unavailable control and next step | “The action for Add a course is unavailable. Wait for the record from the academic office.” |

## Data

| Field | Source | Derived? |
| --- | --- | --- |
| Codes, sections, timetable and minimum credits | registrationCatalog.json | No |
| Eligibility, matching section and filtering | Current draft and academic records | src/lib/prototype.js: matchCatalog, resolveDraft |

## Actions

| Action | Result | Reversible? |
| --- | --- | --- |
| Course name or code | A visible result count updates | Read-only or view-only action |
| All / Electives | Results update | Yes |
| Fits my timetable | Results and slot labels update | Yes |
| Add / Added / Locked | Planner shows the change or the row gives its lock reason | Read-only or view-only action |
| Degree progress | Degree progress opens | Read-only or view-only action |
| Registration / Help | Selected destination opens | Read-only or view-only action |

## Elements

| Element | Type | What it does | Rules / validation | Feedback to user |
| --- | --- | --- | --- | --- |
| Course name or code | Underline search input | Filters by title or code as you type | Case-insensitive. An empty query shows the catalog | A visible result count updates |
| All / Electives | Segmented buttons | Filters course type | All is the default | Results update |
| Fits my timetable | Checkbox | Keeps courses with a fitting section | The fitting section is used when adding | Results and slot labels update |
| Add / Added / Locked | Button | Adds the course and returns to the planner | Disabled for an already-added or ineligible course | Planner shows the change or the row gives its lock reason |
| Degree progress | Text link | Opens the credits record | Offered when the minimum credits are unmet | Degree progress opens |
| Registration / Help | Links in the no-results card | Leaves search for a recovery destination | Visible when filters produce no matches | Selected destination opens |
| Skip to content | Keyboard link | Moves focus into the main region | Appears on focus | Main content receives focus |
| Registration | Labelled back link | Opens the parent screen | Starts the parent route rather than relying on browser history | Parent screen opens |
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
| `registration.addTitle` | Add a course | کورس شامل کریں |
| `registration.query` | Course name or code | کورس کا نام یا کوڈ |
| `registration.all` | All | تمام |
| `registration.electives` | Electives | اختیاری |
| `registration.fits` | Fits my timetable | میرے ٹائم ٹیبل میں شامل ہو سکتا ہے |
| `registration.results` | {count} results | {count} نتائج |
| `registration.addShort` | Add | شامل کریں |
| `registration.added` | Added | شامل ہے |
| `registration.locked` | Locked | مقفل |
| `registration.creditLock` | Needs {required} credit hours, you have {earned}. | {required} کریڈٹ گھنٹے درکار ہیں، آپ کے پاس {earned} ہیں۔ |
| `registration.noResults` | No courses match | کوئی کورس نہیں ملا |
| `registration.searchHelp` | Try a different course code or turn off a filter. You can also return to Registration or open Help. | دوسرا کوڈ آزمائیں یا فلٹر بند کریں۔ آپ رجسٹریشن پر واپس جا سکتے ہیں یا مدد کھول سکتے ہیں۔ |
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
