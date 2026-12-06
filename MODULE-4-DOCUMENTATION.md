# Module 4: Interactive Website Using JavaScript

## Syllabus mapping

| Brief requirement | Project implementation | Example to demonstrate |
| --- | --- | --- |
| Validate forms | `setupEnquiryForm()` checks required values, whitespace-only text, email format, ten-digit mobile number, and message length. | Submit the contact form empty, then with an invalid email/mobile, then with valid demo values. |
| Implement JavaScript events | Search, menu, form, and calculator controls use `addEventListener()` for input, click, keydown, and submit events. | Type in the site search; submit the calculator; open and close the mobile menu. |
| Create interactive menus | `setupMobileMenu()` adds a small-screen menu button, maintains `aria-expanded`, and closes on Escape or an outside click. | Resize to a narrow screen and operate the button using mouse and keyboard. |
| Display alerts | A valid contact form shows a browser alert explaining that no enquiry is transmitted. | Submit a valid demonstration enquiry. |
| Perform calculations | `calculateAttendance(total, attended, target)` calculates percentage, recovery classes, and the number of future classes that can be missed. | Try 80 attended out of 100 at an 85% target. |
| Use conditional statements | Validation rejects impossible class counts; the calculator handles an already reached target and the special 100% case. | Try attended greater than total, and compare 75% with 100% targets. |
| Implement loops and functions | `searchPortal()` loops through the page index; named setup and calculation functions separate reusable behavior. | Search a term shared by multiple pages. |

## Functional behaviour and boundaries

- Site search is a small keyword index over the existing page routes. It is deterministic client-side search, not an AI search service.
- Contact form values remain in the current page only. After the success demonstration, the form resets. No server, email, database, or local storage receives those values.
- The attendance tool is a planning example. It is not connected to an institutional attendance system and its results are not official advice.
- JavaScript is kept in the existing root `search.js` route so all nine pages can use one external script without changing their script references.
- The implementation uses ordinary DOM APIs and `textContent` for generated result text; no framework or runtime package is required.

## Attendance calculation

Let `T` be the number of classes conducted, `A` the number attended, and `r` the target fraction.

- Current percentage: `(A / T) * 100`.
- If below target, the minimum consecutive classes to attend is `ceil((r*T - A) / (1-r))`.
- The maximum future classes that can be missed while retaining the target is `floor(A/r - T)`, with negative results shown as zero.
- At a 100% target, a student with a previous absence cannot reach 100% by attending any finite number of future classes. The interface explains this case instead of displaying an infinite number.

For example, 80 attended out of 100 classes is 80%. At an 85% target, `(0.85*100 - 80)/(1-0.85) = 33.34`, so the student must attend 34 consecutive classes to reach the target.

## Technical research

The form uses native HTML constraints and the browser's `reportValidity()` interface to display invalid-field messages. MDN documents `reportValidity()` as interactive validation that returns whether constraints pass and displays uncancelled validation failures: <https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/reportValidity>.

Interaction handlers use `addEventListener()` so behavior stays separate from markup; MDN documents it as the standard method for registering event listeners: <https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener>.

## Extended JavaScript features

`features.js` progressively enhances all nine pages. Notices support text/category filters, date sorting and persistent bookmarks. Academics filters the existing CSE sample by day and highlights today in India time; selecting ECE shows that no schedule has been supplied. Admissions has a persistent document checklist and progress indicator. Campus Life has an accessible native gallery dialog with previous/next, arrow keys, Escape and focus return. Placements contains explicitly fictional opportunities with keyword, type and branch filters. Student Services searches the existing directory. Appearance selection persists across pages on the same origin.

Only theme, notice reference IDs and checklist item IDs are stored under `scp.*` localStorage keys. Storage errors show a visible message; enquiry details are not stored. Existing content remains available if JavaScript is disabled.
