# S-13 · Finance Timeline

- **Module** M6
- **Requirements** FR-03, FR-24, FR-25, FR-26, FR-38
- **Use case** UC-04
- **Priority** Must
- **Owner** Finance
- **Route** `/#/fees`

## The question this screen answers

Which challan is due next and what have I already paid?

## The answer, first

“Next unpaid challan” · “Rs 194,500” · “Due in 9 days”

## Below the answer

The next unpaid challan leads. Other outstanding challans are listed separately, with paid amounts and dates under History.

## Navigation

| Arrives from | Primary action | Where it can go |
| --- | --- | --- |
| Home’s Fees tile, desktop navigation, a fee hold, or a fee alert. | How do I pay? | Payment How-To or Home. |

## Layout

| Width | Behaviour |
| --- | --- |
| 320 px | Single content column or wrapped cards. Mobile bottom navigation plus labelled parent link on child screens. |
| 768 px | Mobile navigation remains in use on signed-in routes. Rows and forms reflow. |
| 1280 px+ | 264 px sidebar and max-width main content. |

## States

Example screen `/#/fees`. Append `?state=` and the state name for the forced variant. Values below use the seeded demo.

| State | What the user sees | Text shown |
| --- | --- | --- |
| Default | Screen content | “Next unpaid challan” · “Rs 194,500” · “Due in 9 days” |
| Empty | Named empty state and a way forward | “No records to show” · “No records are available for Fees. They come from the accounts office.” |
| Loading | 600 ms first-load skeleton or forced loading | “Loading Fees…” · “Waiting for records from the accounts office.” |
| Error | Try again | “Couldn’t reach ReFlex” · “We couldn’t load Fees from the accounts office. Try loading it again.” |
| Offline | Offline banner with loaded records still available | “You are offline. This is the record as it was yesterday.” Recorded dates stay visible and relative due dates are hidden. |
| Success | Generic forced-state acknowledgement | “Fees is ready.” |
| Disabled | Unavailable control and next step | “The action for Fees is unavailable. Wait for the record from the accounts office.” |

## Data

| Field | Source | Derived? |
| --- | --- | --- |
| Amount, due date, paid date, payment status | challans.json | No |
| Outstanding and paid records, day counts | Challans and the seeded clock | src/lib/selectors.js: buildFinanceTimeline, buildChallan and src/lib/dates.js: daysUntil, formatDate |

## Actions

This screen is read-only. Navigation does not alter a record.

## Elements

| Element | Type | What it does | Rules / validation | Feedback to user |
| --- | --- | --- | --- | --- |
| How do I pay? | Primary link | Opens the separate payment steps | Shown with an outstanding next challan | Payment How-To opens |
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
| `fees.next` | Next unpaid challan | اگلا غیر ادا شدہ چالان |
| `fees.dueMark` | Due in {count} days | آخری تاریخ تک {count} دن |
| `fees.amount` | Rs {amount} | {amount} روپے |
| `fees.due.days` | Rs {amount} due in {count} days, on {date}. | {count} دن بعد، {date} کو {amount} روپے واجب الادا ہیں۔ |
| `fees.overdue` | Rs {amount} was due on {date}, {count} days ago. | {amount} روپے {date} کو واجب الادا تھے، یعنی {count} دن پہلے۔ |
| `fees.history.title` | Payment history | ادائیگیوں کی تفصیل |
| `fees.paid` | Rs {amount} paid on {date}. | {amount} روپے {date} کو ادا کیے گئے۔ |
| `fees.other` | Other outstanding challans | دیگر بقایا چالان |
| `fees.howToPay` | How do I pay? | ادائیگی کیسے کریں؟ |
| `fees.status.paid` | Paid | ادا شدہ |
| `fees.status.unpaid` | Unpaid | غیر ادا شدہ |
| `fees.status.overdue` | Overdue | آخری تاریخ گزر چکی |
| `fees.empty.nothingDue` | You have nothing outstanding. Your payment history is below. | آپ کے ذمے کچھ باقی نہیں۔ ادائیگیوں کی تفصیل نیچے ہے۔ |
| `shell.home.recordedDueDate` | Recorded due date: {date}. | ریکارڈ میں آخری تاریخ: {date}۔ |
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

FR-24 is presented as outstanding and paid sections. FR-26 dates are the actual recorded payment dates.
