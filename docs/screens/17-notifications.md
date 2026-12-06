# S-17 · Notifications

- **Module** M8
- **Requirements** FR-31–FR-35 seeded examples, FR-38
- **Use case** UC-06
- **Priority** Must
- **Owner** Alerts
- **Route** `/#/alerts`

## The question this screen answers

What changed since I last checked?

## The answer, first

“Notifications” with the latest seeded marks update at the top.

## Below the answer

Each row shows the category, date, affected course when relevant, and a New mark for unread alerts.

## Navigation

| Arrives from | Primary action | Where it can go |
| --- | --- | --- |
| The Alerts navigation item. | Open an alert. | The record named in the alert, Alert settings, or Home. |

## Layout

| Width | Behaviour |
| --- | --- |
| 320 px | Single content column or wrapped cards. Mobile bottom navigation plus labelled parent link on child screens. |
| 768 px | Mobile navigation remains in use on signed-in routes. Rows and forms reflow. |
| 1280 px+ | 264 px sidebar and max-width main content. |

## States

Example screen `/#/alerts`. Append `?state=` and the state name for the forced variant. Values below use the seeded demo.

| State | What the user sees | Text shown |
| --- | --- | --- |
| Default | Screen content | “Notifications” with the latest seeded marks update at the top. |
| Empty | Named empty state and a way forward | “No alerts yet.” · “Turn on the ones you want in Alert settings.” |
| Loading | 600 ms first-load skeleton or forced loading | “Loading Notifications…” · “Waiting for records from ReFlex.” |
| Error | Try again | “Couldn’t reach ReFlex” · “We couldn’t load Notifications from ReFlex. Try loading it again.” |
| Offline | Offline banner with loaded records still available | “You are offline. This is the record as it was yesterday.” |
| Success | Generic forced-state acknowledgement | “Notifications is ready.” |
| Disabled | Unavailable control and next step | “The action for Notifications is unavailable. Wait for the record from ReFlex.” |

## Data

| Field | Source | Derived? |
| --- | --- | --- |
| Category, payload, date and initial read state | notifications.json and local readAlerts | No |
| Specific destination | Alert category and payload | src/lib/account.js: alertDestination |

## Actions

This screen is read-only. Navigation does not alter a record.

## Elements

| Element | Type | What it does | Rules / validation | Feedback to user |
| --- | --- | --- | --- | --- |
| Alert row | Full-width link | Marks an alert read and opens its associated record | New is set for unread alerts | Linked course, fee, registration or request view opens |
| Alert settings | Button link | Opens category opt-ins | Also offered when there are no alerts | Alert settings opens |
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
| `notifications.title` | Notifications | اطلاعات |
| `notifications.empty` | No alerts yet. | ابھی کوئی اطلاع نہیں۔ |
| `notifications.emptyDetail` | Turn on the ones you want in Alert settings. | مطلوبہ اطلاعات ترتیبات میں چالو کریں۔ |
| `notifications.settings.screen` | Alert settings | اطلاعات کی ترتیبات |
| `notifications.category.attendance-threshold` | Attendance threshold | حاضری کی حد |
| `notifications.category.marks-published` | Marks published | نمبروں کی اشاعت |
| `notifications.category.fee-due` | Fee due | فیس کی آخری تاریخ |
| `notifications.category.registration-open` | Registration opening | رجسٹریشن کا کھلنا |
| `notifications.category.request-decision` | Request decisions | درخواستوں کے فیصلے |
| `component.status.new` | New | نیا |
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

The inbox displays seeded alerts. It does not generate or deliver notifications.
