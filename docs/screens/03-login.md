# S-03 · Login

- **Module** M1
- **Requirements** FR-36, FR-38
- **Use case** UC-07
- **Priority** Must
- **Owner** Navigation
- **Route** `/#/login`

## The question this screen answers

Can I sign in to my student portal?

## The answer, first

“Sign in”

## Below the answer

The roll number is the underline input. The password field has a visibility toggle. Demo credentials are 00F-0001 and reflex-demo.

## Navigation

| Arrives from | Primary action | Where it can go |
| --- | --- | --- |
| Onboarding, Splash on a later visit, or a session-expired dialog. | Sign in. | Home, the previous screen after reauthentication, the official portal from the reset dialog, or Onboarding. |

## Layout

| Width | Behaviour |
| --- | --- |
| 320 px | Single content column or wrapped cards. Public route with labelled controls. |
| 768 px | Mobile navigation remains in use on signed-in routes. Rows and forms reflow. |
| 1280 px+ | Centred public screen without signed-in navigation. |

## States

Example screen `/#/login`. Append `?state=` and the state name for the forced variant. Values below use the seeded demo.

| State | What the user sees | Text shown |
| --- | --- | --- |
| Default | Screen content | “Sign in” |
| Empty | Named empty state and a way forward | “No records to show” · “No records are available for Sign in. They come from ReFlex.” |
| Loading | 600 ms first-load skeleton or forced loading | “Loading Sign in…” · “Waiting for records from ReFlex.” |
| Error | Try again | “Couldn’t reach ReFlex” · “We couldn’t load Sign in from ReFlex. Try loading it again.” |
| Offline | Offline banner with loaded records still available | “You are offline. This is the record as it was yesterday.” “No internet. Check your connection and try again.” Sign in is disabled. |
| Success | Generic forced-state acknowledgement | “Sign in is ready.” |
| Disabled | Unavailable control and next step | “Sign in” is disabled and field errors show after blur. |

## Data

| Field | Source | Derived? |
| --- | --- | --- |
| Demo roll number | student.json | No |
| Credential validation and remaining attempts | src/lib/prototype.js | validateLogin, remainingLoginAttempts |
| Remembered demo | Local preferences | No |

## Actions

| Action | Result | Reversible? |
| --- | --- | --- |
| Roll number | Enter your roll number like 24F-1234. | Read-only or view-only action |
| Password | Use at least 8 characters. | Read-only or view-only action |
| Show / hide password | The text field is masked or revealed | Read-only or view-only action |
| Keep me signed in on this device | Later visits to Login can reopen Home | Yes |
| Sign in | Home, return route, or a wrong-password message | Read-only or view-only action |
| Forgot password? | Dialog shows the official portal link | Read-only or view-only action |
| Official record / Close | Focus returns to Forgot password | Read-only or view-only action |
| English / اردو | Labels and reading direction update | Yes |

## Elements

| Element | Type | What it does | Rules / validation | Feedback to user |
| --- | --- | --- | --- | --- |
| Roll number | Underline text input | Checks the student identifier | Two digits, uppercase letter, hyphen and four digits | Enter your roll number like 24F-1234. |
| Password | Password input | Accepts the demo password | At least eight characters | Use at least 8 characters. |
| Show / hide password | Icon button | Toggles password visibility | 48 px button with a changing accessible label | The text field is masked or revealed |
| Keep me signed in on this device | Checkbox | Remembers the demo session after successful sign-in | Off until selected | Later visits to Login can reopen Home |
| Sign in | Primary submit | Checks demo credentials after a 600 ms spinner | Disabled while offline, invalid or after attempts are exhausted | Home, return route, or a wrong-password message |
| Forgot password? | Text button | Opens a dialog about official resets | Demo has no reset flow | Dialog shows the official portal link |
| Official record / Close | Link / button inside dialog | Opens the portal or closes the reset information | Escape also closes | Focus returns to Forgot password |
| English / اردو | Segmented control | Switches interface language | Choice is stored locally | Labels and reading direction update |
| Skip to content | Keyboard link | Moves focus into the main region | Appears on focus | Main content receives focus |
| Get started | Labelled back link | Opens the parent screen | Starts the parent route rather than relying on browser history | Parent screen opens |
| Try again | State action | Retries the current screen | Visible in the error state | Loading skeleton, then content or feedback |
| Try again / Open saved copy | App-wide recovery buttons | Retry the current request or open its offline state | Visible when the server-error state is active | The route reloads or shows the offline banner |
| Sign in | Session recovery dialog button | Opens Login and keeps the return route | Visible when the session-expired state is active | Successful sign-in returns to this screen |

## Copy

| Key | English | Urdu |
| --- | --- | --- |
| `login.roll` | Roll number | رول نمبر |
| `login.rollError` | Enter your roll number like 24F-1234. | اپنا رول نمبر 24F-1234 کی طرح درج کریں۔ |
| `design.variant.password` | Password | پاس ورڈ |
| `design.sample.passwordError` | Use at least 8 characters. | کم از کم 8 حروف استعمال کریں۔ |
| `component.input.showPassword` | Show password | پاس ورڈ دکھائیں |
| `component.input.hidePassword` | Hide password | پاس ورڈ چھپائیں |
| `login.remember` | Keep me signed in on this device | اس آلے پر سائن ان برقرار رکھیں |
| `login.wrong` | Wrong password. Check it and try again. {attempts} attempts left. | پاس ورڈ غلط ہے۔ اسے چیک کر کے دوبارہ کوشش کریں۔ {attempts} کوششیں باقی ہیں۔ |
| `login.wrongOne` | Wrong password. Check it and try again. {attempts} attempt left. | پاس ورڈ غلط ہے۔ اسے چیک کر کے دوبارہ کوشش کریں۔ {attempts} کوشش باقی ہے۔ |
| `login.locked` | No attempts left. Reopen the demo or reset your password on the official portal. | کوششیں ختم ہو گئیں۔ ڈیمو دوبارہ کھولیں یا سرکاری پورٹل پر پاس ورڈ تبدیل کریں۔ |
| `login.offline` | No internet. Check your connection and try again. | انٹرنیٹ دستیاب نہیں۔ کنکشن چیک کریں اور دوبارہ کوشش کریں۔ |
| `login.forgot` | Forgot password? | پاس ورڈ بھول گئے؟ |
| `login.reset` | Password resets are handled on the official FAST student portal. | پاس ورڈ صرف FAST کے سرکاری طالب علم پورٹل پر تبدیل ہوتا ہے۔ |
| `login.trouble` | Trouble signing in? Contact the Academic Office. | سائن ان میں مسئلہ ہو تو اکیڈمک آفس سے رابطہ کریں۔ |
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

Sign-in is a demo credential check. The bundled records are synthetic.
