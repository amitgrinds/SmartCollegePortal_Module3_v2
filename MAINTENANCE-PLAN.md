# Website Maintenance Plan

## Routine schedule

| When | Task | Evidence |
| --- | --- | --- |
| Before each demonstration | Check dates, notice links, phone/email text, images, and labels that identify fictional/example content. | Updated content review notes. |
| After a content or code change | Run `node --check search.js`, recreate `dist/`, and repeat the route and interaction checks in `TESTING-REPORT.md`. | Test report with date and result. |
| Each semester | Ask the institution/team to confirm academic information and replace expired sample items with approved content. | Reviewer and source recorded beside the change. |
| Before any public hosting | Remove private details, verify ownership/approval for names and photos, review outbound links, enable HTTPS, and confirm the host's published URL. | Approved release checklist. |
| When retiring a preview | Stop the local server and remove generated `dist/` output if it is no longer needed. | No server process or generated package retained. |

## Change handling

- Keep a source copy of HTML, CSS, JavaScript, documentation, and licensed assets in version control.
- Make one focused change at a time, then review it in a browser at desktop and narrow widths.
- Update the documentation when a control, script route, deployment step, or hosting assumption changes.
- Do not store credentials, student records, or enquiry submissions in this static project.
- Back up the Git repository before a major restructure; do not treat `dist/` as the only copy.

## Incident response

If a page or link breaks, stop using the affected information, restore the last known source revision, and retest the staging copy. If the project is ever publicly hosted and personal data is accidentally exposed, remove the affected content promptly and follow the hosting provider's and institution's incident process. This demo has no form backend and should not collect personal information.

## Ownership and approvals

The student team maintains the academic demonstration. An authorized institutional reviewer must approve official claims, logos, policies, contact information, and any public release. Domain registration, hosting purchases, and publication require the relevant account owner's approval.
