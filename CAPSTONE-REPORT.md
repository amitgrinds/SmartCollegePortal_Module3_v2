# Smart College Information Portal

## Capstone Project Report

**Course:** Web Designing  
**Course code:** DCSE0152  
**Programme:** B.Tech, Semester I  
**Project type:** Project-Based Learning capstone  
**Implementation:** Static HTML, CSS and vanilla JavaScript with a local deployment simulation  
**Status:** Educational demonstration; no public deployment or domain registration is claimed.

> Before submission, verify the team details, replace or label unverified institutional content, and add screenshots taken from the final browser run.

## 1. Title Page

**Project title:** Smart College Information Portal  
**Course:** Web Designing (DCSE0152)  
**Institute/course context:** NIET Greater Noida, as named in the supplied assignment brief  
**Project scope:** Modules 1–5  
**Academic year:** Confirm with the course instructor before submission.

## 2. Student Details

The names and role titles below are copied from the existing project README. Confirm these details and each member's actual contribution with the team before submitting.

| S. No. | Student name | Roll number | Existing assignment role |
| ---: | --- | --- | --- |
| 1 | Amit Singh | 0261CSE228 | Team Leader & UI Layout |
| 2 | Aman Kumar Pandey | 0261CSE634 | HTML Webpage Structure |
| 3 | Aman Parwaz | 0261CSE517 | CSS Styling & Design |
| 4 | Amardeep Patel | 0261CSE204 | Forms & Navigation Lead |
| 5 | Aman Patel | 0261CSE527 | Documentation & Future Scope |

The source README assigns these original responsibilities to Modules 1 and 2. It does not prove who completed the later work.

## 3. Executive Summary

The project organizes college-related routes into a multi-page static website. Modules 1–3 provide the plan, page structures, navigation, tables, gallery, forms, shared stylesheet, and responsive layouts. Module 4 adds client-side site search, a small-screen menu, demonstration form validation, and an attendance calculation. Module 5 packages the site into a local staging directory and serves it with a dependency-free Node.js server for a simulated deployment. No form data is transmitted; there is no database or public hosting in this deliverable.

## 4. Introduction

Many college information sites contain separate routes for academics, admission, notices, services, campus life, careers, and contact details. This project practices structuring those routes into one navigable website and applies core HTML, CSS, JavaScript, testing, and hosting concepts from the assignment.

## 5. Organization / Domain Overview

The chosen domain is a college information portal. The site is an independent student demonstration and should not be represented as an official NIET or other institution website. The existing pages contain institutional-looking descriptions and figures; those claims require faculty or institutional verification before public use.

## 6. Problem Statement

When academic resources, events, student services, and contact routes are scattered, users need to search multiple places. The project groups links and example information into a consistent page structure, with a keyword search to help users locate routes and a browser-only attendance planning exercise.

## 7. Module 1: Website Planning & HTML Development

The planning documents identify student, applicant, family, and visitor audiences; define the site's information routes; and set a static-site scope. Nine HTML pages represent the sitemap. Headings, paragraphs, lists, anchors, semantic page regions, and images organize the content. The site has no accounts, backend records, or real enquiry processing.

## 8. Module 2: HTML Components & User Interface

The pages contain shared navigation, local and external hyperlinks, tables for structured information, a campus image gallery, and a contact form. The form is a front-end demonstration only. The tables, schedules, notices, and many institution-specific details must be checked before being treated as current facts.

## 9. Module 3: Responsive Design Using CSS

The external `style.css` supplies a consistent navy, burgundy, and amber visual theme; typography; spacing; cards; navigation; tables; forms; galleries; and responsive layouts. Breakpoints at 900px, 650px, and 420px adapt major grids and navigation. The reduced-motion media query suppresses animated movement for users who request it.

## 10. Module 4: Interactive Website Using JavaScript

The external `search.js` implements the following assignment requirements:

- **Validation:** native required/type/pattern/minimum/maximum/length constraints plus whitespace-only checks for the enquiry form.
- **Events:** input, click, keydown, and submit listeners update the interface without reloading the page.
- **Interactive menu:** a JavaScript-created small-screen menu button tracks its open state and closes on Escape or an outside click.
- **Alerts:** a successful enquiry-form demonstration displays an alert that says no data was sent or saved.
- **Calculation:** attendance percentage, classes needed to reach a target, and maximum future absences are calculated from user-entered numbers.
- **Conditions, loops, and functions:** validation branches reject impossible values, the 100% case has its own result, and reusable functions loop over the site-search index.

The feature-to-function mapping and formulas are in [`MODULE-4-DOCUMENTATION.md`](MODULE-4-DOCUMENTATION.md).

## 11. Module 5: Website Deployment & Maintenance

The permitted simulated path is used: `deploy.ps1` stages the static files in `dist/`, then `server.js` serves the staged copy at `http://127.0.0.1:4173/`. This models packaging/uploading and post-deployment inspection without creating a domain, contacting an FTP host, purchasing hosting, or publishing publicly. GitHub Pages publishing and HTTPS are described as future steps, not completed actions. See [`MODULE-5-DEPLOYMENT.md`](MODULE-5-DEPLOYMENT.md), [`TESTING-REPORT.md`](TESTING-REPORT.md), and [`MAINTENANCE-PLAN.md`](MAINTENANCE-PLAN.md).

## 12. Integrated Website Architecture

```mermaid
flowchart TD
  U[Visitor browser] --> P[HTML pages]
  P --> C[Shared style.css]
  P --> J[search.js]
  J --> S[Client-side search]
  J --> F[Contact form validation demo]
  J --> A[Attendance calculator]
  D[deploy.ps1] --> X[dist staging copy]
  X --> H[Local Node static server]
  H --> U
```

All application data and behavior run in the browser. The static server returns files from `dist/`; it does not process form submissions or access a database.

## 13. Industry Applicability

The same structure can support a small college department, coaching institute, community group, or local organization that needs public information pages. In a production setting, approved content ownership, accessibility review, privacy notice, secure form processing, backups, and content-maintenance responsibilities would need to be defined separately.

## 14. Future Enhancements

- Replace the example institution content with faculty-approved material and sourced, dated references.
- Add a real enquiry service only after server-side validation, privacy, security, and retention requirements are approved.
- Add automated deployment after a repository owner authorizes a hosting provider and public release.
- Conduct usability, keyboard, screen-reader, mobile-device, and cross-browser reviews.
- Add an accessible content update workflow so notices can be maintained without editing multiple pages by hand.

## 15. Conclusion

The project demonstrates a complete learning path from website planning and responsive pages to browser interactions and a repeatable local deployment simulation. Its JavaScript features are useful demonstrations rather than official student services. Any real-world release depends on verified content and an authorized hosting decision.

## 16. References

1. NIET, *Capstone Project: Course Web Designing (DCSE0152)*, assignment brief supplied with this project, sections A–G.
2. MDN Web Docs, [Using HTML form validation and the Constraint Validation API](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation).
3. MDN Web Docs, [`HTMLFormElement.reportValidity()`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/reportValidity).
4. MDN Web Docs, [`EventTarget.addEventListener()`](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener).
5. GitHub Docs, [Configuring a publishing source for GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
6. GitHub Docs, [Securing your GitHub Pages site with HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).

## 17. Appendix

### Run the simulated deployment

```powershell
.\deploy.ps1
node .\server.js
```

Browse to `http://127.0.0.1:4173/`. Stop the server with `Ctrl+C`.

### Suggested final presentation screenshots

Capture the final local run: homepage at desktop width; menu open at mobile width; a site-search result; invalid and accepted demo form states; attendance calculation output; and the browser address showing the local staging URL. Use genuine screenshots from the current run and do not label them as a public deployment.
