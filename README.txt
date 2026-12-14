RESEARCHDESK — COMPLETE FREE-FIRST PROJECT
===========================================

WHAT THIS PROJECT DOES
- Responsive Android-friendly web app / installable PWA.
- Searches Crossref and OpenAlex scholarly metadata.
- Saves paper records in this browser.
- Imports PDFs and extracts selectable text in the browser (PDF.js is loaded from a CDN).
- Creates structured extraction prompts using the paper's metadata and extracted text.
- Provides an editable evidence matrix and CSV export.
- Builds a research-gap analysis prompt from your saved papers and evidence.
- Thesis drafting workspace with author-year citation insertion and APA-style reference-list draft.
- Local phrase-overlap review between your draft and imported PDF text.
- Stores papers, evidence, gap hypotheses and draft in localStorage on the current browser/device.

IMPORTANT LIMITATIONS — PLEASE READ
This is a free static web app that can be hosted on GitHub Pages. It does NOT contain a private AI model or a server-side autonomous research agent. The analysis prompts are designed to be copied into an AI assistant you already use. This avoids API keys, subscriptions and unexpected billing, but means AI synthesis is not performed automatically inside this app.
The app does not bypass paywalls. It can search metadata and read PDFs you lawfully have access to and upload yourself.
The similarity checker is a basic local exact-phrase overlap aid. It is NOT Turnitin, iThenticate or a plagiarism certificate, and it does not search the web.
APA references are drafts; verify details against the publisher record and the required APA edition.
Crossref/OpenAlex availability, abstracts, full-text links and metadata quality vary.
PDF extraction needs an internet connection to load PDF.js the first time. The app shell can be cached after first visit, but external database search needs internet.
Your local browser storage can be cleared by browser settings. Export your library JSON regularly. The data is not automatically synced to another phone or browser.

INSTALL / DEPLOY ON GITHUB PAGES
1. Download and unzip ResearchDesk_Complete_Project.zip.
2. Open your existing GitHub repository for the research assistant.
3. Choose Add file > Upload files.
4. Upload the CONTENTS of this folder (not the containing folder) into the repository root.
5. If GitHub asks, confirm replacing the existing files. Keep the repository name and branch.
6. Open Settings > Pages. Select Deploy from a branch, branch main, folder /(root), then Save.
7. Wait for the Pages deployment to finish. Open your existing Pages address.
8. On Android Chrome: open the site > browser menu ⋮ > Add to Home screen (or Install app, if shown).

USE
- Discover papers: search a topic. Save relevant records.
- My library: import PDFs. Give the imported PDF its real author/year/title details when you use it in a thesis; the imported filename is only a placeholder.
- Details: generate a structured extraction prompt and copy it into your chosen AI assistant along with the source text.
- Evidence matrix: record what the source actually says, including page numbers.
- Research gaps: build a prompt from your actual saved corpus and evidence; verify proposed gaps with further searches.
- Thesis workspace: draft, insert author-year citations and create a reference list draft.
- Similarity review: check possible exact phrase overlaps with imported PDFs only.

PRIVACY
This is a static client-side app. It does not send your notes, draft or imported PDF text to a ResearchDesk server. Search terms are sent to Crossref/OpenAlex when you search. If you copy prompts to a third-party AI service, that service receives the content you paste. Do not put confidential or sensitive research material into services unless permitted.
