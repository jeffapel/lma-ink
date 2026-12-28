# Laura Maurice-Apel

[Portfolio](https://lma.ink/) · [Résumé](https://lma.ink/resume.html) · [Deployments](https://github.com/jeffapel/lma-ink/deployments)

This repository contains the complete public website. Keep application records, private contact details, source documents, account information and credentials out of it.

## Make a change on GitHub

1. Open a file on the **main** branch. Use the pencil to edit text. To replace a PDF, use **Add file → Upload files** from the folder containing it and keep the exact filename, including capitalization.
2. Select **Commit changes**. Write a short summary. Commit directly to **main** to publish. For a draft, create a branch, then merge the changes into **main** when ready.
3. Check the Vercel deployment status next to the commit on GitHub. Once it succeeds, open the live page and test the download. Refresh if an old version is cached. A failed deployment leaves the last successful version live.

## What to edit

| What visitors see | File |
| --- | --- |
| Home page, profile, project descriptions and share text | [index.html](index.html) |
| Résumé page, experience, skills and education | [resume.html](resume.html) |
| Main download and single-column résumé | [Laura-Maurice-Apel-Editorial-Design.pdf](Laura-Maurice-Apel-Editorial-Design.pdf) |
| Illustrated résumé with the QR code | [Laura-Maurice-Apel-Resume.pdf](Laura-Maurice-Apel-Resume.pdf) |
| Portfolio booklets | Laura-Maurice-Apel-Portfolio-Overview.pdf and Laura-Maurice-Apel-Portfolio.pdf |
| Page layouts | [site.css](site.css) and [resume.css](resume.css) |
| Project gallery | [portfolio.js](portfolio.js) and the [work](work/) folder |
| Signature animation | [intro.js](intro.js) and the [assets](assets/) folder |

The résumé page and both PDFs are separate files. When experience changes, update all three and check the home page summary. Replacing just one PDF changes only its own download.

## Local preview and recovery

Run `python3 -m http.server 8000 --bind 127.0.0.1` from this folder, then open [the local preview](http://127.0.0.1:8000/). The site uses static HTML, CSS and JavaScript. No build command or account keys are needed.

For a small correction, restore the previous text or PDF in a new commit. With Git, run `git pull --ff-only`, then `git revert <commit-id>` and `git push origin main` to undo a published change while retaining history.
