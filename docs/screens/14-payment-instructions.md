# S-14 · Payment How-To

- **Module** M6
- **Requirements** FR-25, FR-38
- **Use case** UC-04
- **Priority** Must
- **Owner** Finance
- **Route** `/#/fees/how-to-pay`

## The question this screen answers

How do I pay my challan?

## The answer, first

“Use the instructions on your official challan. Choose a payment method to see the steps.”

## Below the answer

Bank and online instructions start collapsed and expand independently.

## Navigation

| Arrives from | Primary action | Where it can go |
| --- | --- | --- |
| How do I pay? on the Finance timeline. | Expand the relevant payment method. | Finance or the official student portal. |

## Layout

| Width | Behaviour |
| --- | --- |
| 320 px | Single content column or wrapped cards. Mobile bottom navigation plus labelled parent link on child screens. |
| 768 px | Mobile navigation remains in use on signed-in routes. Rows and forms reflow. |
| 1280 px+ | 264 px sidebar and max-width main content. |

## States

Example screen `/#/fees/how-to-pay`. Append `?state=` and the state name for the forced variant. Values below use the seeded demo.

| State | What the user sees | Text shown |
| --- | --- | --- |
| Default | Screen content | “Use the instructions on your official challan. Choose a payment method to see the steps.” |
| Empty | Named empty state and a way forward | “No records to show” · “No records are available for How do I pay?. They come from the accounts office.” |
| Loading | 600 ms first-load skeleton or forced loading | “Loading How do I pay?…” · “Waiting for records from the accounts office.” |
| Error | Try again | “Couldn’t reach ReFlex” · “We couldn’t load How do I pay? from the accounts office. Try loading it again.” |
| Offline | Offline banner with loaded records still available | “You are offline. This is the record as it was yesterday.” |
| Success | Generic forced-state acknowledgement | “How do I pay? is ready.” |
| Disabled | Unavailable control and next step | “The action for How do I pay? is unavailable. Wait for the record from the accounts office.” |

## Data

| Field | Source | Derived? |
| --- | --- | --- |
| Bank and online procedures | Locale strings and the official challan link | No |

## Actions

| Action | Result | Reversible? |
| --- | --- | --- |
| Pay at a bank | Bank steps expand or collapse | Yes |
| Pay online | Online steps expand or collapse | Yes |

## Elements

| Element | Type | What it does | Rules / validation | Feedback to user |
| --- | --- | --- | --- | --- |
| Pay at a bank | Disclosure | Shows the three bank steps | Collapsed by default | Bank steps expand or collapse |
| Pay online | Disclosure | Shows the three online steps | Collapsed by default | Online steps expand or collapse |
| Open the official portal | Text link | Opens the official service | Payment processing occurs outside ReFlex | Official portal opens |
| Fees | Text link | Returns to the timeline | Always available | Finance opens |
| Skip to content | Keyboard link | Moves focus into the main region | Appears on focus | Main content receives focus |
| Fees | Labelled back link | Opens the parent screen | Starts the parent route rather than relying on browser history | Parent screen opens |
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
| `payment.intro` | Use the instructions on your official challan. Choose a payment method to see the steps. | سرکاری چالان کی ہدایات استعمال کریں۔ طریقہ منتخب کر کے ادائیگی کے مراحل دیکھیں۔ |
| `payment.bank` | Pay at a bank | بینک میں ادائیگی |
| `payment.bank.1` | Open or print the challan from the official portal. | سرکاری پورٹل سے چالان کھولیں یا پرنٹ کریں۔ |
| `payment.bank.2` | Take it to a bank named on the challan and pay the amount shown. | چالان پر درج بینک میں مقررہ رقم ادا کریں۔ |
| `payment.bank.3` | Keep the receipt and check the portal for confirmation before paying again. | رسید محفوظ رکھیں اور دوبارہ ادائیگی سے پہلے پورٹل میں تصدیق دیکھیں۔ |
| `payment.online` | Pay online | آن لائن ادائیگی |
| `payment.online.1` | Open the payment service listed on your official challan. | سرکاری چالان پر درج ادائیگی کی سروس کھولیں۔ |
| `payment.online.2` | Enter the challan reference and check the amount and student details before confirming. | چالان نمبر درج کریں اور تصدیق سے پہلے رقم اور طالب علم کی تفصیل دیکھیں۔ |
| `payment.online.3` | Keep the transaction receipt and check the portal for confirmation. | رسید محفوظ رکھیں اور پورٹل میں تصدیق دیکھیں۔ |
| `payment.official` | Open the official portal | سرکاری پورٹل کھولیں |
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
