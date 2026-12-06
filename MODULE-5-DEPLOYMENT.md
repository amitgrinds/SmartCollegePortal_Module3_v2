# Module 5: Website Deployment and Maintenance

## Deployment type

This deliverable uses the assignment's permitted simulated deployment path. `deploy.ps1` copies the static website into a generated `dist/` staging folder, which stands in for uploading files to a hosting account. `server.js` serves that staged copy at `http://127.0.0.1:4173/` so the staged site can be checked after deployment.

No domain was purchased, no DNS was changed, and no site was published to the public internet. The example domain `smart-college-portal.example` is documentation-only. Do not publish the current institutional-looking sample content until it has been checked and approved by the institution.

## Local simulated deployment

Run these commands from the `portal` folder in PowerShell:

```powershell
.\deploy.ps1
node .\server.js
```

Open `http://127.0.0.1:4173/` in a browser. The server binds only to the local computer and serves only the generated `dist/` files. Stop it with `Ctrl+C`. To use another port, set `$env:PORT` before starting `server.js`.

The deployment script recreates `dist/` from the project HTML, stylesheet, script, and image assets. `dist/` is generated output and is excluded from Git.

## Hosting concepts demonstrated

| Concept | Project explanation |
| --- | --- |
| Domain | A human-readable address that DNS maps to a host. The project uses a reserved example name only; there is no registration. |
| DNS | Records connect a domain or subdomain to the hosting provider. There are no DNS records for this demo. |
| Hosting | A server stores and returns the website's files. `server.js` provides a local static-host simulation. |
| FTP/SFTP | A file-transfer method for copying site files to a remote host. The local `deploy.ps1` copy demonstrates the file-staging step without remote credentials. |
| HTTPS | Encrypted browser-to-host transport. Localhost is for demonstration; any public host should use HTTPS. |
| Static hosting | Returns HTML, CSS, JavaScript, and images without an application server or database. This project is suitable for static hosting. |

## Optional real static hosting

GitHub Pages can publish a static site from a selected branch/folder or a custom GitHub Actions workflow. This repository's Git root is `portal/`, so a project Pages workflow would need to publish that subdirectory or package the contents as its artifact. Follow GitHub's current publishing-source instructions and verify the resulting URL after an authorized deployment: <https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site>.

GitHub documents HTTPS support and enforcement for Pages sites: <https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https>. A custom domain also requires repository settings and correctly configured DNS; do not add one without the domain owner's authorization: <https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site>.

## Deployment checklist

1. Review the page content, links, dates, image rights, and contact information.
2. Run `.deploy.ps1` to create the simulated upload package.
3. Run `node .\server.js` to serve the staged files.
4. Check the home page, every page route, local images, site search, the mobile menu, form validation, and the attendance calculator.
5. Record actual failures and their fixes in `TESTING-REPORT.md`.
6. Stop the local server and retain source files plus the reproducible deployment script.

## Result and limitations

The deployment is a local simulation, not a public website. A real deployment would require an approved hosting account, a verified domain if desired, DNS configuration, an authorized upload/publish action, and a fresh check of the public URL. This static project does not provide server-side form handling or a database.
