# S-01 · Splash / Launch

- **Module** M1
- **Requirements** FR-36, FR-38
- **Use case** UC-07
- **Priority** Must
- **Owner** Navigation
- **Route** `/#/splash`

## The question this screen answers

Where should I start?

## The answer, first

“ReFlex” · “Your FAST student portal”

## Below the answer

The app logo appears for 1.2 seconds after the first-load skeleton. A Continue link is available immediately.

## Navigation

| Arrives from | Primary action | Where it can go |
| --- | --- | --- |
| Open the splash route directly. | Continue, or allow the timer to advance. | Onboarding on a first visit, otherwise Login. |

## Layout

| Width | Behaviour |
| --- | --- |
| 320 px | Single content column or wrapped cards. Public route with labelled controls. |
| 768 px | Mobile navigation remains in use on signed-in routes. Rows and forms reflow. |
| 1280 px+ | Centred public screen without signed-in navigation. |

## States

Example screen `/#/splash`. Append `?state=` and the state name for the forced variant. Values below use the seeded demo.

| State | What the user sees | Text shown |
| --- | --- | --- |
| Default | Screen content | “ReFlex” · “Your FAST student portal” |
| Empty | Named empty state and a way forward | “No records to show” · “No records are available for ReFlex. They come from ReFlex.” |
| Loading | 600 ms first-load skeleton or forced loading | “Loading ReFlex…” · “Waiting for records from ReFlex.” |
| Error | Try again | “Couldn’t reach ReFlex” · “We couldn’t load ReFlex from ReFlex. Try loading it again.” |
| Offline | Offline banner with loaded records still available | “You are offline. This is the record as it was yesterday.” |
| Success | Generic forced-state acknowledgement | “ReFlex is ready.” |
| Disabled | Unavailable control and next step | “The action for ReFlex is unavailable. Wait for the record from ReFlex.” |

## Data

| Field | Source | Derived? |
| --- | --- | --- |
| Logo and tagline | Bundled ReFlex logo and locale strings | No |
| First-use flag | Local preferences: seenOnboarding | No |

## Actions

This screen is read-only. Navigation does not alter a record.

## Elements

| Element | Type | What it does | Rules / validation | Feedback to user |
| --- | --- | --- | --- | --- |
| Continue | Text link | Opens the next route immediately | Same destination as the timer | Onboarding or Login opens |
| Skip to content | Keyboard link | Moves focus into the main region | Appears on focus | Main content receives focus |
| Try again | State action | Retries the current screen | Visible in the error state | Loading skeleton, then content or feedback |
| Try again / Open saved copy | App-wide recovery buttons | Retry the current request or open its offline state | Visible when the server-error state is active | The route reloads or shows the offline banner |
| Sign in | Session recovery dialog button | Opens Login and keeps the return route | Visible when the session-expired state is active | Successful sign-in returns to this screen |

## Copy

| Key | English | Urdu |
| --- | --- | --- |
| `common.appName` | ReFlex | ReFlex |
| `login.tagline` | Your FAST student portal | آپ کا FAST طالب علم پورٹل |
| `welcome.continue` | Continue | آگے بڑھیں |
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
