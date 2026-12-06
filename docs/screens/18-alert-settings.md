# S-18 · Notification Settings

- **Module** M8
- **Requirements** FR-30, FR-31–FR-35 category settings, FR-38
- **Use case** UC-06
- **Priority** Must
- **Owner** Alerts
- **Route** `/#/settings/notifications`

## The question this screen answers

Which changes should ReFlex alert me about?

## The answer, first

“Nothing is sent until you turn it on.”

## Below the answer

Five opt-in rows have On/Off words. The All alert settings link from S-06 highlights Attendance at risk and shows whether any course-specific opt-in is saved. Browser permission denial adds an explanation without hiding the toggles.

## Navigation

| Arrives from | Primary action | Where it can go |
| --- | --- | --- |
| Alerts, Profile, the Marks empty-state action, or All alert settings inside the Attendance detail’s Set alert sheet. | Save the selected categories. | Alerts via the labelled back link. |

## Layout

| Width | Behaviour |
| --- | --- |
| 320 px | Single content column or wrapped cards. Mobile bottom navigation plus labelled parent link on child screens. |
| 768 px | Mobile navigation remains in use on signed-in routes. Rows and forms reflow. |
| 1280 px+ | 264 px sidebar and max-width main content. |

## States

Example screen `/#/settings/notifications`. Append `?state=` and the state name for the forced variant. Values below use the seeded demo.

| State | What the user sees | Text shown |
| --- | --- | --- |
| Default | Screen content | “Nothing is sent until you turn it on.” |
| Empty | Named empty state and a way forward | “No records to show” · “No records are available for Alert settings. They come from ReFlex.” |
| Loading | 600 ms first-load skeleton or forced loading | “Loading Alert settings…” |
| Error | Try again | “Couldn’t reach ReFlex” · “We couldn’t load Alert settings from ReFlex. Try loading it again.” |
| Offline | Offline banner with loaded records still available | “You are offline. This is the record as it was yesterday.” |
| Success | Generic forced-state acknowledgement | “Alert settings is ready.” |
| Disabled | Unavailable control and next step | “The action for Alert settings is unavailable. Wait for the record from ReFlex.” |

## Data

| Field | Source | Derived? |
| --- | --- | --- |
| Categories, stored switches, current browser permission | Local preferences and the Notification permission API | No |
| Attendance trigger and fee lead labels | AT_RISK_HEADROOM constant and feeNoticeDays preference | No |

## Actions

| Action | Result | Reversible? |
| --- | --- | --- |
| Attendance at risk | On or Off word updates | Yes |
| Marks published | On or Off word updates | Yes |
| Fee due | On or Off word updates | Yes |
| Registration opening | On or Off word updates | Yes |
| Request decisions | On or Off word updates | Yes |
| Save | Alert settings saved | Read-only or view-only action |
| Dismiss | Settings remain visible | Read-only or view-only action |

## Elements

| Element | Type | What it does | Rules / validation | Feedback to user |
| --- | --- | --- | --- | --- |
| Attendance at risk | Switch | Controls the attendance category and reflects saved per-course opt-ins | Changing this switch explicitly replaces course overrides. Reachable at #attendance-at-risk | On or Off word updates |
| Marks published | Switch | Enables marks alerts | Off by default | On or Off word updates |
| Fee due | Switch | Enables fee alerts | Off by default | On or Off word updates |
| Registration opening | Switch | Enables window alerts | Off by default | On or Off word updates |
| Request decisions | Switch | Enables decision alerts | Off by default | On or Off word updates |
| Save | Pinned button | Persists the five preferences | Storage failure reports recovery instructions | Alert settings saved |
| Dismiss | Toast button | Closes feedback | Toast also times out | Settings remain visible |
| Skip to content | Keyboard link | Moves focus into the main region | Appears on focus | Main content receives focus |
| Notifications | Labelled back link | Opens the parent screen | Starts the parent route rather than relying on browser history | Parent screen opens |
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
| `notifications.optIn` | Nothing is sent until you turn it on. | آپ کی اجازت کے بغیر اطلاع نہیں بھیجی جاتی۔ |
| `notifications.attendanceRisk` | Attendance at risk | حاضری خطرے میں |
| `notifications.category.marks-published` | Marks published | نمبروں کی اشاعت |
| `notifications.category.fee-due` | Fee due | فیس کی آخری تاریخ |
| `notifications.category.registration-open` | Registration opening | رجسٹریشن کا کھلنا |
| `notifications.category.request-decision` | Request decisions | درخواستوں کے فیصلے |
| `notifications.row.attendance-threshold` | When you can miss {threshold} or fewer classes | جب {threshold} یا اس سے کم کلاسیں چھوڑ سکتے ہوں |
| `notifications.row.marks-published` | Any course | کوئی بھی کورس |
| `notifications.row.fee-due` | {days} days and 1 day before | {days} دن اور 1 دن پہلے |
| `notifications.row.registration-open` | On the day the window opens | رجسٹریشن کھلنے کے دن |
| `notifications.row.request-decision` | Retake, withdrawal and grade change | دوبارہ امتحان، دستبرداری اور گریڈ کی تبدیلی |
| `notifications.deniedTitle` | Notifications are blocked | اطلاعات مسدود ہیں |
| `notifications.permission.denied` | Your browser is blocking alerts. You can change this in your browser settings. Until then, alerts appear on your dashboard. | آپ کا براؤزر اطلاعات روک رہا ہے۔ آپ اسے براؤزر کی سیٹنگز میں تبدیل کر سکتے ہیں۔ تب تک اطلاعات آپ کے ڈیش بورڈ پر نظر آئیں گی۔ |
| `notifications.saved` | Alert settings saved | اطلاعات کی ترتیبات محفوظ ہیں |
| `notifications.saveIssue` | Browser storage is unavailable. Keep this tab open and try again. | براؤزر اسٹوریج دستیاب نہیں۔ ٹیب کھلا رکھیں اور دوبارہ کوشش کریں۔ |
| `component.toggle.on` | On | چالو |
| `component.toggle.off` | Off | بند |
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

This screen sets the local opt-in preferences and shows browser permission state. It does not deliver notifications or expose controls for changing the seeded thresholds.
