# Smart College Information Portal

This student capstone is a static multi-page college information website. It demonstrates Modules 1–5 from the Web Designing assignment using HTML, CSS, vanilla JavaScript, and a local deployment simulation. It is an educational project, not an official college website. Check institutional facts, notices, fees, contact details, and policies with an authorized source before relying on them or publishing the site.

## Run the project

For a quick view, open `index.html` in a browser. To exercise the local storage-free features and deployment simulation consistently:

```powershell
.\deploy.ps1
node .\server.js
```

Then open <http://127.0.0.1:4173/>. Stop the server with `Ctrl+C`. The server only listens on the local computer. `dist/` is generated output and is not committed.

## Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Portal home and page navigation |
| `academics.html` | Academic information, course links, and sample timetable |
| `admissions.html` | Admission guidance and related links |
| `notices.html` | Sample notices and events |
| `student-services.html` | Service directory and attendance planning calculator |
| `campus-life.html` | Campus facilities and image gallery |
| `placements.html` | Placement and career information |
| `about.html` | Project and institution overview |
| `contact.html` | Contact information and front-end enquiry form demonstration |

## Files

- `style.css` contains the shared theme, layouts, forms, navigation and responsive rules.
- `search.js` provides the site search, small-screen menu, form validation and attendance calculator.
- `deploy.ps1` prepares a local staging copy; `server.js` serves that staged copy for the Module 5 simulation.
- `tests/smoke-check.cjs` runs small dependency-free checks for the JavaScript calculation and search index.
- `PROJECT-PLAN.md` records requirements and the sitemap.
- `MODULE-4-DOCUMENTATION.md` maps the JavaScript to the syllabus.
- `MODULE-5-DEPLOYMENT.md` explains staging and hosting concepts.
- `TESTING-REPORT.md` records checks made against the staged site.
- `MAINTENANCE-PLAN.md` lists content, code, and release tasks.
- `CAPSTONE-REPORT.md` organizes the integrated project report using the assignment's requested structure.

## Demo data and privacy

Notices, schedules, institutional details, staff names, statistics, and contact entries in the existing pages may be samples and have not all been independently verified. The enquiry form does not transmit or store entered details. The attendance calculator does not connect to student records. There is no login, database, payment feature, or official ERP connection.

## Team information on the existing project plan

The following assignment roles are copied from the original project documentation. Confirm names, roll numbers, and contributions with the team before submitting a report.

| Student | Roll number | Original Modules 1–2 role |
| --- | --- | --- |
| Amit Singh | 0261CSE228 | Team Leader & UI Layout |
| Aman Kumar Pandey | 0261CSE634 | HTML Webpage Structure |
| Aman Parwaz | 0261CSE517 | CSS Styling & Design |
| Amardeep Patel | 0261CSE204 | Forms & Navigation Lead |
| Aman Patel | 0261CSE527 | Documentation & Future Scope |

## References

- Assignment: `CP_Web Designing (1).pdf`, supplied with the project.
- MDN Web Docs, [HTML form validation](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation) and [`reportValidity()`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/reportValidity).
- MDN Web Docs, [`addEventListener()`](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener).
- GitHub Docs, [configuring a Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) and [securing Pages with HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).

## Additional interactive features

`features.js` adds notice filters and bookmarks, timetable day/branch controls, document checklist progress, an enlarged gallery viewer, sample opportunity filters, service search and persistent appearance selection. See MODULE-4-DOCUMENTATION.md for storage behavior and TESTING-REPORT.md for verification limits.
