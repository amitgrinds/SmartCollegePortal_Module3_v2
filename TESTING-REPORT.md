# Module 5: Website Testing Report

**Date:** 7 December 2026  
**Environment:** Windows PowerShell, Node.js, local static server  
**Deployment under test:** generated `dist/` staging copy served at `http://127.0.0.1:4173/`

## Executed checks

| Check | Result | Evidence |
| --- | --- | --- |
| Stage website files | Pass | `deploy.ps1` generated `dist/` with 17 files: 9 HTML pages, 1 CSS file, 1 JavaScript file, and 6 image assets. |
| JavaScript syntax | Pass | `node --check search.js` and `node --check server.js` exited successfully. |
| Calculator and search behavior | Pass | `node tests/smoke-check.cjs` passed recovery-class, target reached, future absences, 100% edge cases, invalid input and search-result checks. |
| Local HTML links and section anchors | Pass | Checked relative `href` and `src` paths and in-page anchors across all 9 HTML pages; no broken local references found. |
| Deployed page and asset responses | Pass | 12 requested page/style/script/image routes returned HTTP 200 from the staged server. |
| Missing route handling | Pass | Unknown page returned HTTP 404. |
| Unsupported request method | Pass | POST request returned HTTP 405; the server only serves GET and HEAD. |
| Browser visual and interaction review | Not completed | The browser access host was unavailable during this run. No claim is made about rendered layout, real keyboard interaction, or cross-browser behavior. Capture genuine screenshots and repeat those checks when browser access is available. |

## Result

The local staging package is served successfully, its local page routes and assets resolve, and the JavaScript syntax and pure search/calculation behaviors pass the checks above. This is a smoke-test report, not a full browser, accessibility, security, or production-host assessment. The contact form's browser validation and alert still need an interactive browser pass. No public deployment was performed.

## Repeat the checks

```powershell
node --check .\search.js
node --check .\server.js
node .\tests\smoke-check.cjs
.\deploy.ps1
node .\server.js
```

With the server running, open `http://127.0.0.1:4173/` and test the browser-only features. Stop the server with `Ctrl+C`.

## Additional feature verification

The extended features in `features.js` passed a jsdom DOM simulation covering empty search results, notice bookmark persistence after reload, checklist progress/persistence, combined placement filters, service filtering, timetable day selection, gallery open/next/close handlers, and theme persistence across pages. Native dialog methods were stubbed for this simulation, so native focus trapping and rendered layout are not claimed as tested. JavaScript syntax and the existing seven calculation/search behavior cases also passed. The staging package now contains 18 files, including `features.js`.
