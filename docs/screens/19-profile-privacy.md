# S-19 · Profile and Privacy Controls

- **Module** M1
- **Requirements** FR-06, FR-38
- **Use case** UC-07
- **Priority** Must
- **Owner** Privacy and accessibility
- **Route** `/#/profile`

## The question this screen answers

Which profile fields can someone looking at my screen see?

## The answer, first

“Profile & Privacy” with “Hidden” beside CNIC, date of birth and mobile.

## Below the answer

Only the requested field is revealed. Profile links to display and alert settings and contains the two demo switches.

## Navigation

| Arrives from | Primary action | Where it can go |
| --- | --- | --- |
| Profile in the bottom navigation or desktop sidebar. | Reveal one chosen field. | Display & Language, Alert settings, Home or Login after sign-out. |

## Layout

| Width | Behaviour |
| --- | --- |
| 320 px | Single content column or wrapped cards. Mobile bottom navigation plus labelled parent link on child screens. |
| 768 px | Mobile navigation remains in use on signed-in routes. Rows and forms reflow. |
| 1280 px+ | 264 px sidebar and max-width main content. |

## States

Example screen `/#/profile`. Append `?state=` and the state name for the forced variant. Values below use the seeded demo.

| State | What the user sees | Text shown |
| --- | --- | --- |
| Default | Screen content | “Profile & Privacy” with “Hidden” beside CNIC, date of birth and mobile. |
| Empty | Named empty state and a way forward | “No records to show” · “No records are available for Profile & Privacy. They come from ReFlex.” |
| Loading | 600 ms first-load skeleton or forced loading | “Loading Profile & Privacy…” · “Waiting for records from ReFlex.” |
| Error | Try again | “Couldn’t reach ReFlex” · “We couldn’t load Profile & Privacy from ReFlex. Try loading it again.” |
| Offline | Offline banner with loaded records still available | “You are offline. This is the record as it was yesterday.” |
| Success | Generic forced-state acknowledgement | “Profile & Privacy is ready.” |
| Disabled | Unavailable control and next step | “The action for Profile & Privacy is unavailable. Wait for the record from ReFlex.” |

## Data

| Field | Source | Derived? |
| --- | --- | --- |
| Demo identity and contact fields | student.json | No |
| Birth date formatting | Date of birth | src/lib/dates.js: formatDate |
| Reveal state and demo switches | Local screen state and DemoProvider | No |

## Actions

| Action | Result | Reversible? |
| --- | --- | --- |
| Reveal / Hide CNIC | Hidden or the synthetic identifier | Read-only or view-only action |
| Reveal / Hide date of birth | Hidden or the formatted date | Read-only or view-only action |
| Reveal / Hide mobile | Hidden or the synthetic number | Read-only or view-only action |
| Display and language | Settings opens | Read-only or view-only action |
| Alert settings | Alert settings opens | Read-only or view-only action |
| Sign out | Sign-out dialog opens | Yes, cancel before clearing local activity |
| Sign out / Cancel | Login opens or focus returns | The destructive confirmation clears local account activity |
| Simulate offline | Offline banner and saved-copy views appear | Yes |
| Simulate server error | Recovery screen appears and switches remain accessible | Yes |

## Elements

| Element | Type | What it does | Rules / validation | Feedback to user |
| --- | --- | --- | --- | --- |
| Reveal / Hide CNIC | Text button | Toggles only the CNIC field | Initially hidden | Hidden or the synthetic identifier |
| Reveal / Hide date of birth | Text button | Toggles only the birth date | Initially hidden | Hidden or the formatted date |
| Reveal / Hide mobile | Text button | Toggles only the mobile field | Initially hidden | Hidden or the synthetic number |
| Display and language | Button link | Opens display controls | Always available | Settings opens |
| Alert settings | Button link | Opens alert category controls | Always available | Alert settings opens |
| Sign out | Text button | Asks before clearing local account changes | Requires confirmation | Sign-out dialog opens |
| Sign out / Cancel | Dialog buttons | Clears local draft, request changes and alert activity or stays | Language, text scale and first-use preference are retained | Login opens or focus returns |
| Simulate offline | Checkbox switch | Changes connection state in the running app | Does not modify the device connection | Offline banner and saved-copy views appear |
| Simulate server error | Checkbox switch | Changes server state in the running app | Overrides simulated offline unless a URL state is forced | Recovery screen appears and switches remain accessible |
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
| `profile.title` | Profile & Privacy | پروفائل اور رازداری |
| `profile.field.cnic` | CNIC | شناختی کارڈ نمبر |
| `profile.field.birth` | Date of birth | تاریخ پیدائش |
| `profile.field.mobile` | Mobile | موبائل |
| `profile.masked` | Hidden | چھپا ہوا |
| `profile.revealHint` | Tap to show. Anyone looking at your screen will see it too. | دکھانے کے لیے ٹیپ کریں۔ آپ کی اسکرین دیکھنے والے کو بھی نظر آئے گا۔ |
| `profile.revealField` | Reveal {field} | {field} دکھائیں |
| `profile.hideField` | Hide {field} | {field} چھپائیں |
| `profile.signOut` | Sign out | سائن آؤٹ |
| `profile.signOutTitle` | Sign out of this device? | اس آلے سے سائن آؤٹ کریں؟ |
| `profile.signOutDetail` | Signing out clears the saved draft, request changes, and alert history on this device. | سائن آؤٹ کرنے سے اس آلے پر محفوظ مسودہ، درخواستوں کی تبدیلیاں اور اطلاعات کی تاریخ مٹ جائے گی۔ |
| `shell.demo.title` | Demo controls | ڈیمو کنٹرولز |
| `shell.demo.offline` | Simulate offline | آف لائن حالت دکھائیں |
| `shell.demo.error` | Simulate server error | سرور کی خرابی دکھائیں |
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

Sign-out clears local demo activity. The build still includes synthetic seed records and supports direct screen URLs.
