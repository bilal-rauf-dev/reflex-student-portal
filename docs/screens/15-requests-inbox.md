# S-15 · Requests Inbox

- **Module** M7
- **Requirements** FR-27, FR-28, FR-38
- **Use case** UC-05
- **Priority** Must
- **Owner** Requests
- **Route** `/#/requests`

## The question this screen answers

Where do I see the status of my requests?

## The answer, first

“Requests” with the current state on each row, such as “Open until 10 Nov 2026”.

## Below the answer

Course feedback, retake, grade change and withdrawal share one inbox. The local request changes appear on the corresponding row.

## Navigation

| Arrives from | Primary action | Where it can go |
| --- | --- | --- |
| Home, desktop Requests & Alerts, or a request detail’s parent link. | Open the request row. | Any request detail, or Home. |

## Layout

| Width | Behaviour |
| --- | --- |
| 320 px | Single content column or wrapped cards. Mobile bottom navigation plus labelled parent link on child screens. |
| 768 px | Mobile navigation remains in use on signed-in routes. Rows and forms reflow. |
| 1280 px+ | 264 px sidebar and max-width main content. |

## States

Example screen `/#/requests`. Append `?state=` and the state name for the forced variant. Values below use the seeded demo.

| State | What the user sees | Text shown |
| --- | --- | --- |
| Default | Screen content | “Requests” with the current state on each row, such as “Open until 10 Nov 2026”. |
| Empty | Named empty state and a way forward | “You have not opened any requests.” · “You haven’t started a request. Available request windows are posted by the Academic Office.” |
| Loading | 600 ms first-load skeleton or forced loading | “Loading Requests…” · “Waiting for records from the student.” |
| Error | Try again | “Couldn’t reach ReFlex” · “We couldn’t load Requests from the student. Try loading it again.” |
| Offline | Offline banner with loaded records still available | “You are offline. This is the record as it was yesterday.” |
| Success | Generic forced-state acknowledgement | “Requests is ready.” |
| Disabled | Unavailable control and next step | “The action for Requests is unavailable. Wait for the record from the student.” |

## Data

| Field | Source | Derived? |
| --- | --- | --- |
| Request type, workflow state and dates | requests.json and local requestChanges | src/lib/account.js: mergeRequests |
| Status labels and open dates | Request records | src/lib/selectors.js: buildRequestsInbox and src/lib/dates.js: formatDate |

## Actions

This screen is read-only. Navigation does not alter a record.

## Elements

| Element | Type | What it does | Rules / validation | Feedback to user |
| --- | --- | --- | --- | --- |
| Request row | Full-width link | Opens the selected request | Every state includes visible text and an icon | Request detail opens |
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
| `requests.title` | Requests | درخواستیں |
| `requests.state.not-open` | Not open | ابھی نہیں کھلی |
| `requests.state.open` | Open until {date} | {date} تک کھلی ہے |
| `requests.state.submitted` | Submitted on {date} | {date} کو بھیجی گئی |
| `requests.state.under-review` | Under review since {date} | {date} سے زیرِ غور |
| `requests.state.decided` | Decided on {date} | {date} کو فیصلہ ہوا |
| `requests.state.not-open.detail` | This opens on {date}. We can tell you when it does. | یہ {date} کو کھلے گی۔ کھلنے پر ہم آپ کو بتا سکتے ہیں۔ |
| `requests.empty` | You have not opened any requests. | آپ نے کوئی درخواست نہیں دی۔ |
| `requests.emptyDetail` | You haven’t started a request. Available request windows are posted by the Academic Office. | آپ نے درخواست شروع نہیں کی۔ اکیڈمک آفس درخواستوں کی مدت جاری کرتا ہے۔ |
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
