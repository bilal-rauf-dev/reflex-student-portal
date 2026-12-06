# S-02 · Onboarding

- **Module** M1
- **Requirements** FR-36, FR-38
- **Use case** UC-07
- **Priority** Must
- **Owner** Navigation
- **Route** `/#/onboarding`

## The question this screen answers

How does ReFlex show information, and can I choose my language?

## The answer, first

“Answer first”

## Below the answer

Three cards explain the answer-first design, redundant status cues, and loaded records offline.

## Navigation

| Arrives from | Primary action | Where it can go |
| --- | --- | --- |
| Splash on a first visit, or direct link. | Next through the cards. | Login when onboarding is skipped or completed. The parent link returns to Splash. |

## Layout

| Width | Behaviour |
| --- | --- |
| 320 px | Single content column or wrapped cards. Public route with labelled controls. |
| 768 px | Mobile navigation remains in use on signed-in routes. Rows and forms reflow. |
| 1280 px+ | Centred public screen without signed-in navigation. |

## States

Example screen `/#/onboarding`. Append `?state=` and the state name for the forced variant. Values below use the seeded demo.

| State | What the user sees | Text shown |
| --- | --- | --- |
| Default | Screen content | “Answer first” |
| Empty | Named empty state and a way forward | “No records to show” · “No records are available for Get started. They come from ReFlex.” |
| Loading | 600 ms first-load skeleton or forced loading | “Loading Get started…” · “Waiting for records from ReFlex.” |
| Error | Try again | “Couldn’t reach ReFlex” · “We couldn’t load Get started from ReFlex. Try loading it again.” |
| Offline | Offline banner with loaded records still available | “You are offline. This is the record as it was yesterday.” |
| Success | Generic forced-state acknowledgement | “Get started is ready.” |
| Disabled | Unavailable control and next step | “The action for Get started is unavailable. Wait for the record from ReFlex.” |

## Data

| Field | Source | Derived? |
| --- | --- | --- |
| Card order | Local screen state and locale dictionaries | No |
| Language and first-use flag | Local preferences | No |

## Actions

| Action | Result | Reversible? |
| --- | --- | --- |
| English / اردو | Selected language is saved locally | Yes |
| Next / Sign in | Card changes or Login opens | Read-only or view-only action |
| Back | Previous card appears | Read-only or view-only action |
| Skip | Login opens | Read-only or view-only action |

## Elements

| Element | Type | What it does | Rules / validation | Feedback to user |
| --- | --- | --- | --- | --- |
| English / اردو | Segmented control | Switches all interface labels and layout direction | Visible on the first card | Selected language is saved locally |
| Next / Sign in | Button | Advances a card or finishes onboarding | Sign in appears on the last card | Card changes or Login opens |
| Back | Secondary button | Returns to the previous card | Available after card one | Previous card appears |
| Skip | Text button | Marks first use complete and opens Login | Available on any card | Login opens |
| Skip to content | Keyboard link | Moves focus into the main region | Appears on focus | Main content receives focus |
| ReFlex | Labelled back link | Opens the parent screen | Starts the parent route rather than relying on browser history | Parent screen opens |
| Try again | State action | Retries the current screen | Visible in the error state | Loading skeleton, then content or feedback |
| Try again / Open saved copy | App-wide recovery buttons | Retry the current request or open its offline state | Visible when the server-error state is active | The route reloads or shows the offline banner |
| Sign in | Session recovery dialog button | Opens Login and keeps the return route | Visible when the session-expired state is active | Successful sign-in returns to this screen |

## Copy

| Key | English | Urdu |
| --- | --- | --- |
| `welcome.answer.title` | Answer first | پہلے جواب |
| `welcome.answer.text` | See the attendance or marks figure you came for, then open the full record. | پہلے مطلوبہ حاضری یا نمبر دیکھیں، پھر مکمل ریکارڈ کھولیں۔ |
| `welcome.symbols.title` | Never colour alone | صرف رنگ سے نہیں |
| `welcome.symbols.text` | Words and symbols carry the status together. | حالت بتانے کے لیے الفاظ اور نشان دونوں ساتھ ہیں۔ |
| `welcome.offline.title` | Works offline | آف لائن بھی دستیاب |
| `welcome.offline.text` | Read the loaded records and see when they were last synced. | لوڈ شدہ ریکارڈ پڑھیں اور دیکھیں کہ آخری بار کب ہم آہنگ ہوا۔ |
| `welcome.next` | Next | اگلا |
| `welcome.skip` | Skip | چھوڑیں |
| `shell.login` | Sign in | سائن ان کریں |
| `settings.language.en` | English | English |
| `settings.language.ur` | اردو | اردو |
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
