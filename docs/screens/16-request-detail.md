# S-16 · Request Detail and Submit

- **Module** M7
- **Requirements** FR-28, FR-29, FR-38 and NFR-05
- **Use case** UC-05
- **Priority** Must
- **Owner** Requests
- **Route** `/#/requests/:id`

## The question this screen answers

What will I send with this request, and can I reverse it?

## The answer, first

“Retake exam” · “Open until 10 Nov 2026” for the seeded retake.

## Below the answer

Course and attachment details appear with the current status. Open requests offer an attachment and submit form. Undecided submissions offer withdrawal.

## Navigation

| Arrives from | Primary action | Where it can go |
| --- | --- | --- |
| A Requests inbox row or a request-decision alert. | Submit request after reviewing its contents. | Requests inbox or the local submit and withdraw dialogs. |

## Layout

| Width | Behaviour |
| --- | --- |
| 320 px | Single content column or wrapped cards. Mobile bottom navigation plus labelled parent link on child screens. |
| 768 px | Mobile navigation remains in use on signed-in routes. Rows and forms reflow. |
| 1280 px+ | 264 px sidebar and max-width main content. |

## States

Example screen `/#/requests/rq-02`. Append `?state=` and the state name for the forced variant. Values below use the seeded demo.

| State | What the user sees | Text shown |
| --- | --- | --- |
| Default | Screen content | “Retake exam” · “Open until 10 Nov 2026” for the seeded retake. |
| Empty | Named empty state and a way forward | “No records to show” · “No records are available for Request detail. They come from the student.” |
| Loading | 600 ms first-load skeleton or forced loading | “Loading Request detail…” · “Waiting for records from the student.” |
| Error | Try again | “Couldn’t reach ReFlex” · “We couldn’t load Request detail from the student. Try loading it again.” |
| Offline | Offline banner with loaded records still available | “You are offline. This is the record as it was yesterday.” “Reconnect before submitting or withdrawing a request.” |
| Success | Generic forced-state acknowledgement | “Request detail is ready.” |
| Disabled | Unavailable control and next step | “The action for Request detail is unavailable. Wait for the record from the student.” |

## Data

| Field | Source | Derived? |
| --- | --- | --- |
| Type, window, courses, attachment metadata and workflow state | requests.json and local requestChanges | src/lib/account.js: mergeRequests |
| File validation and workflow transition | Selected file and seeded clock | src/lib/account.js: testAttachment, canSubmitRequest, updateRequest |
| State label and date | Request view model | src/lib/selectors.js: buildRequestsInbox |

## Actions

| Action | Result | Reversible? |
| --- | --- | --- |
| Attach supporting file | Type and size errors appear under the field | Read-only or view-only action |
| Submit request | Dialog displays what will be sent | Yes, cancel the review before submitting |
| Confirm submit / Cancel | Sent. You can withdraw this until a decision is recorded. | Undo or withdrawal where explicitly offered |
| Withdraw this request | The selected request is named | Undo or withdrawal where explicitly offered |
| Withdraw / Cancel | Request withdrawn | Undo or withdrawal where explicitly offered |
| Undo / Dismiss | Status and available actions update | Undo or withdrawal where explicitly offered |

## Elements

| Element | Type | What it does | Rules / validation | Feedback to user |
| --- | --- | --- | --- | --- |
| Attach supporting file | File input | Selects an optional supporting attachment | PDF, JPG or PNG up to 2 MB | Type and size errors appear under the field |
| Submit request | Primary button | Opens a review dialog with type, course and filename | Open in the seeded window, online and valid file if selected | Dialog displays what will be sent |
| Confirm submit / Cancel | Dialog buttons | Saves submitted state locally or returns to the form | Cancel and Escape preserve the form | Sent. You can withdraw this until a decision is recorded. |
| Withdraw this request | Text button | Opens a destructive dialog | Only submitted or under-review requests, online | The selected request is named |
| Withdraw / Cancel | Dialog buttons | Withdraws or leaves the request unchanged | Undo is available in the removal toast | Request withdrawn |
| Undo / Dismiss | Toast buttons | Restores the previous request state or clears feedback | Undo applies to a withdrawal | Status and available actions update |
| Skip to content | Keyboard link | Moves focus into the main region | Appears on focus | Main content receives focus |
| Requests | Labelled back link | Opens the parent screen | Starts the parent route rather than relying on browser history | Parent screen opens |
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
| `requests.forCourses` | Courses: {courses} | کورسز: {courses} |
| `requests.noCourse` | No particular course | کوئی مخصوص کورس نہیں |
| `requests.decisionDate` | Decision recorded on {date}. | فیصلہ {date} کو درج ہوا۔ |
| `requests.savedAttachment` | Attachment: {name} | منسلک فائل: {name} |
| `requests.attachmentLabel` | Attach supporting file | معاون فائل منسلک کریں |
| `requests.attachmentHint` | PDF, JPG or PNG up to 2 MB. | PDF، JPG یا PNG، زیادہ سے زیادہ 2 MB۔ |
| `requests.fileType` | Choose a PDF, JPG or PNG file. Nothing else you entered has been lost. | PDF، JPG یا PNG فائل منتخب کریں۔ باقی اندراج برقرار ہے۔ |
| `requests.attachment.tooLarge` | That file is {size}, over the {limit} limit. Nothing else you entered has been lost. | یہ فائل {size} کی ہے، جو {limit} کی حد سے زیادہ ہے۔ آپ کی درج کردہ باقی معلومات محفوظ ہیں۔ |
| `requests.submit` | Submit request | درخواست بھیجیں |
| `requests.confirm.title` | Check before sending | بھیجنے سے پہلے دیکھ لیں |
| `requests.confirm.body` | This sends a {type} request for {courses}. You can withdraw it until a decision is recorded. | یہ {courses} کے لیے {type} کی درخواست بھیجے گا۔ فیصلہ آنے تک آپ اسے واپس لے سکتے ہیں۔ |
| `requests.withdraw` | Withdraw this request | درخواست واپس لیں |
| `requests.withdrawTitle` | Withdraw this request? | یہ درخواست واپس لیں؟ |
| `requests.withdrawDetail` | This withdraws the {type} request for {courses} before a decision is recorded. | اس سے {courses} کے لیے {type} کی درخواست فیصلہ درج ہونے سے پہلے واپس ہو جائے گی۔ |
| `requests.withdrawAction` | Withdraw | واپس لیں |
| `requests.withdrawn` | Request withdrawn | درخواست واپس لے لی گئی |
| `requests.submitted.success` | Sent. You can withdraw this until a decision is recorded. | بھیج دی گئی۔ فیصلہ آنے تک آپ اسے واپس لے سکتے ہیں۔ |
| `requests.reconnect` | Reconnect before submitting or withdrawing a request. | درخواست بھیجنے یا واپس لینے سے پہلے دوبارہ انٹرنیٹ سے جڑیں۔ |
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
| `common.confirm` | Confirm | تصدیق کریں |
| `component.toast.undo` | Undo | واپس کریں |

## Accessibility notes

- Visible focus and labelled controls follow the main content in reading order. Input errors are associated with their fields. Dialogs trap focus and close with Escape.
- The design tokens specify ink on surface at 16.49:1 and secondary text on surface at 7.10:1. Icons and words carry status together. Interactive targets are at least 48 px by design.
- Labels are available in English and Urdu. Urdu uses right-to-left layout and Noto Nastaliq Urdu. Institutional codes and numeric values remain readable in their original form.

## Open questions and prototype limits

The demo saves attachment metadata and simulated request status locally. It does not upload file contents or send a request to the university.
