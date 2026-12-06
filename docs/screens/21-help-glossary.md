# S-21 · Help and Glossary

- **Module** M9
- **Requirements** FR-15 term explanation, FR-36, FR-38
- **Use case** UC-02, UC-07
- **Priority** Must
- **Owner** Accessibility and localization
- **Route** `/#/help`

## The question this screen answers

What does this academic term mean, and where is it used?

## The answer, first

“Terms in plain words”

## Below the answer

Searchable definitions explain MCA, CLO, PLO, credits earned, I, W, N, pending and challan. Each definition includes an example and a Used on link.

## Navigation

| Arrives from | Primary action | Where it can go |
| --- | --- | --- |
| Help on Home, global search, or the MCA link in Marks. | Search for a term or expand its definition. | Marks, Transcript, Degree progress, Finance, or Home. |

## Layout

| Width | Behaviour |
| --- | --- |
| 320 px | Single content column or wrapped cards. Mobile bottom navigation plus labelled parent link on child screens. |
| 768 px | Mobile navigation remains in use on signed-in routes. Rows and forms reflow. |
| 1280 px+ | 264 px sidebar and max-width main content. |

## States

Example screen `/#/help`. Append `?state=` and the state name for the forced variant. Values below use the seeded demo.

| State | What the user sees | Text shown |
| --- | --- | --- |
| Default | Screen content | “Terms in plain words” |
| Empty | Named empty state and a way forward | “No records to show” · “No records are available for Help & Glossary. They come from ReFlex.” |
| Loading | 600 ms first-load skeleton or forced loading | “Loading Help & Glossary…” · “Waiting for records from ReFlex.” |
| Error | Try again | “Couldn’t reach ReFlex” · “We couldn’t load Help & Glossary from ReFlex. Try loading it again.” |
| Offline | Offline banner with loaded records still available | “You are offline. This is the record as it was yesterday.” |
| Success | Generic forced-state acknowledgement | “Help & Glossary is ready.” |
| Disabled | Unavailable control and next step | “The action for Help & Glossary is unavailable. Wait for the record from ReFlex.” |

## Data

| Field | Source | Derived? |
| --- | --- | --- |
| Definitions, examples and visible names | en.json and ur.json | No |
| Term destinations and hash anchors | Glossary route configuration | No |

## Actions

| Action | Result | Reversible? |
| --- | --- | --- |
| English / اردو | Direction and translated entries update | Yes |
| Search terms | Matching entries or No term matches that. | Read-only or view-only action |
| Term heading | Definition, example and Used on link appear | Yes |

## Elements

| Element | Type | What it does | Rules / validation | Feedback to user |
| --- | --- | --- | --- | --- |
| English / اردو | Segmented buttons | Changes all definitions and UI copy | Saved locally | Direction and translated entries update |
| Search terms | Search field | Filters entries by visible name or example | Case-insensitive | Matching entries or No term matches that. |
| Term heading | Disclosure | Opens a definition and closes the previous one | Hash links open the named term | Definition, example and Used on link appear |
| Used on link | Text link | Opens the screen that uses the term | Target depends on the entry | Associated ReFlex screen opens |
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
| `glossary.intro` | Terms in plain words | آسان الفاظ میں اصطلاحات |
| `glossary.query` | Search terms | اصطلاحات تلاش کریں |
| `glossary.empty` | No term matches that. | اس سے ملتی کوئی اصطلاح نہیں ملی۔ |
| `glossary.MCA` | Modified Class Average. The class average after the highest and lowest outliers are set aside, which the university calculates using the interquartile range method. | Modified Class Average، یعنی ترمیم شدہ کلاس اوسط۔ سب سے زیادہ اور سب سے کم غیر معمولی نمبروں کو الگ کرنے کے بعد کی کلاس اوسط، جسے یونیورسٹی انٹرکوارٹائل رینج طریقے سے نکالتی ہے۔ |
| `glossary.CLO` | Course Learning Outcome. What a single course is meant to teach you, stated as something you can do by the end of it. | Course Learning Outcome۔ ایک مضمون آپ کو کیا سکھانے کے لیے ہے، اس صورت میں بیان کیا جاتا ہے کہ اختتام پر آپ کیا کر سکیں گے۔ |
| `glossary.PLO` | Programme Learning Outcome. What your whole degree is meant to teach you. Each CLO feeds into one or more of these. | Programme Learning Outcome۔ آپ کی پوری ڈگری آپ کو کیا سکھانے کے لیے ہے۔ ہر CLO ان میں سے ایک یا زیادہ میں شامل ہوتا ہے۔ |
| `glossary.CrErnd` | Credits Earned. The credit hours you actually passed. A failed course is attempted but not earned. | Credits Earned۔ وہ کریڈٹ گھنٹے جو آپ نے واقعی پاس کیے۔ ناکام مضمون attempted تو ہوتا ہے مگر earned نہیں۔ |
| `glossary.Challan` | A payment voucher. It carries the amount, the due date and a number you quote when paying at a bank or through an app. | ادائیگی کا واؤچر۔ اس پر رقم، آخری تاریخ اور وہ نمبر درج ہوتا ہے جو بینک یا ایپ میں ادائیگی کے وقت بتانا ہوتا ہے۔ |
| `glossary.example.mca` | Example: very high and low outliers can be left out before the class average is calculated. | مثال: جماعتی اوسط نکالنے سے پہلے انتہائی کم اور زیادہ نمبر خارج ہو سکتے ہیں۔ |
| `glossary.example.clo` | Example: explain how a router forwards packets. | مثال: بتائیں کہ راؤٹر پیکٹ کیسے آگے بھیجتا ہے۔ |
| `glossary.example.plo` | Example: design a solution to a computing problem. | مثال: کمپیوٹنگ کے مسئلے کا حل تیار کریں۔ |
| `glossary.example.credits` | Example: passing a three-credit course adds three earned credits. | مثال: تین کریڈٹ کے کورس میں کامیابی پر تین کریڈٹ شامل ہوتے ہیں۔ |
| `glossary.example.i` | Example: an assessment is outstanding and the term grade is still incomplete. | مثال: جب امتحان باقی ہو اور حتمی گریڈ مکمل نہ ہو۔ |
| `glossary.example.w` | Example: a course dropped before the withdrawal deadline can show W. | مثال: مقررہ تاریخ سے پہلے چھوڑا گیا کورس W دکھا سکتا ہے۔ |
| `glossary.example.n` | Example: a planned elective was not attempted this term. | مثال: اس سمسٹر میں ایک اختیاری کورس نہیں لیا گیا۔ |
| `glossary.example.dash` | Example: the transcript is waiting for a grade to be recorded. | مثال: ٹرانسکرپٹ میں گریڈ درج ہونا باقی ہے۔ |
| `glossary.example.challan` | Example: use its reference to match a tuition payment to the right semester. | مثال: فیس کی ادائیگی کو درست سمسٹر سے ملانے کے لیے چالان نمبر دیں۔ |
| `glossary.used.mca` | Used on Marks | نمبر پر استعمال |
| `glossary.used.clo` | Used on Transcript | ٹرانسکرپٹ پر استعمال |
| `glossary.used.plo` | Used on Degree progress | ڈگری کی پیش رفت پر استعمال |
| `glossary.used.credits` | Used on Degree progress | ڈگری کی پیش رفت پر استعمال |
| `glossary.used.i` | Used on Transcript | ٹرانسکرپٹ پر استعمال |
| `glossary.used.w` | Used on Transcript | ٹرانسکرپٹ پر استعمال |
| `glossary.used.n` | Used on Transcript | ٹرانسکرپٹ پر استعمال |
| `glossary.used.dash` | Used on Transcript | ٹرانسکرپٹ پر استعمال |
| `glossary.used.challan` | Used on Fees | فیس پر استعمال |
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
