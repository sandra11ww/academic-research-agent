RESEARCHDESK — CLOUD-ASSISTED RESEARCH WORKSPACE
=================================================

WHAT IS NOW CONNECTED
- Responsive Android-friendly web app / installable PWA.
- Cloudflare Worker API with D1 project database and Gemini API.
- Search OpenAlex scholarly metadata and abstracts, saving records to the cloud project.
- Import a PDF in the browser, extract selectable text with PDF.js, and upload it to a linked cloud paper record.
- Ask Gemini to analyze collected papers into themes, agreements, disagreements, methods, limitations, evidence entries and candidate research gaps.
- Generate a working literature-review draft from the stored sources and evidence.
- Run an ethical citation/originality audit against the papers stored in this project.
- Local library, evidence matrix, gap hypotheses and draft editor remain available.

CONNECT THE CLOUD ENGINE
1. Open the published ResearchDesk site and go to Overview.
2. In “Cloud research engine”, leave the API address as https://researchdesk-api.allienkhan12345.workers.dev and the project ID as default-research-project unless you have been given another project ID.
3. Paste the private ResearchDesk access token into the password field and select “Connect & verify”.
4. Select “Sync workspace” to load cloud records into this browser.
5. In Discover papers, search a topic. With the cloud connected, records are saved to the cloud project.
6. Import a legally obtained, text-readable PDF. Choose the matching cloud paper when prompted so the extracted text is attached to the correct source.
7. In Research gaps, select “Analyze collected literature with Gemini”.
8. In Thesis workspace, select “Generate cloud draft”.
9. In Similarity review, paste a draft and run the cloud citation/originality audit.

SECURITY
- The Gemini API key remains a server-side Cloudflare secret; never paste it into the website.
- The ResearchDesk access token is kept in sessionStorage for the current browser tab/session. Disconnect when finished and do not share it.
- Do not put confidential or restricted research material into an external AI service unless the research owner/institution permits it.
- The cloud service receives the paper text you upload and the draft text you submit for analysis.

IMPORTANT LIMITATIONS
- OpenAlex search returns scholarly metadata and abstracts, not guaranteed full-text PDFs. The app does not bypass paywalls.
- Full-text analysis requires a PDF you lawfully obtained and uploaded. Scanned/image-only PDFs may not yield usable selectable text.
- Gemini analysis is limited by the papers and text supplied. The app labels abstract-only evidence; it cannot claim to have read a full paper when only an abstract was available.
- The draft is a working synthesis, not a completed PhD chapter. Check each claim, author, year, DOI, quotation and page reference against the original publication.
- The originality review compares only against the project's stored abstracts/full text. It is NOT Turnitin or iThenticate and does not search the global web. It cannot certify that work is plagiarism-free.
- AI-generated gap hypotheses are candidates to verify through further searching, not established research gaps.
- Publisher terms, copyright and institutional rules still apply. Upload only material you are authorized to use.

LOCAL WORKSPACE
The browser still stores the local library, draft and evidence matrix on this device. Export or back up important local work regularly. Cloud records are stored in the connected ResearchDesk D1 project database.
