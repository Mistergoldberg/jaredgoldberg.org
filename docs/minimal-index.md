# JGOR minimal index prototype

December 13, 2026. Active local design review.

The owner rejected the first design and explicitly asked to remove its files and start again with a minimal, smart, copy-led approach inspired by Ogilvy. The previous HTML, CSS, build adapter, project record and generated validation files were removed; its Git commit remains historical. Existing owner artwork and the production source remain untouched.

Authority: [/Volumes/Development-QA/DEVELOPMENT-OPERATING-FRAMEWORK.md](/Volumes/Development-QA/DEVELOPMENT-OPERATING-FRAMEWORK.md), the canonical workspace registry and DEV-WORKFLOW-01 procedure. The registered JGOR workspace and foreground NAS-guarded port 18082 are reused. No new runtime, database, media, fonts or dependencies.

Scope: HTML index prototype with embedded CSS and build-time article cards. A Raleway headline presents the central question, supported by a short introduction and six concise project descriptions. The proposed copy is adapted from the current index. Project destinations are retained; no new factual achievements are claimed. Supporting type is at least 18px, project summaries 20px, introduction 22–24px. Six local project thumbnails and four article cards with a small local carousel controller. No tracking or external asset requests.

Source: `prototypes/minimal-index.html`. Build: `node scripts/preview-minimal-index.mjs`. Review: http://127.0.0.1:18082/prototype/. Current composition remains at the QA root. The adapter refuses production mode and updates QA identity/checksums. Standard production builds exclude this prototype.

If the existing preview is stopped, start from the registered TSA repository with `python3 ops/nas-qa-01/portfolio.py start JGOR`; Ctrl-C stops its foreground guard. The preview stays running for owner review.

Production remains `/var/www/jaredgoldberg.org/releases/20261213T192443Z-1ccb2b00d2a9`, with index SHA-256 `d5b57aed32c0b4781d552c3967500acab009229c23fe8ad03af771d5bdabb05b`. Read-only refreshed preflight: `/Users/jaredgoldberg/Development/nas-qa/tsa-runtime/evidence/workflow-preflight-jgor-20261213T222413251795Z.json`. This matches the earlier production/source reconciliation. The design branch contains the local prototype work beyond that release; fetched refs and unrelated owner files were preserved.

Validation evidence is under `test-results/minimal-index/`. Production promotion, supporting-page changes, physical Safari/VoiceOver review and final independent-recovery closeout are outside this active design-review step.

Chromium validation passed at 1440, 1024, 768, 390 and 320px widths: minimum text 18px, zero horizontal overflow, zero automated WCAG A/AA violations, console errors or external requests. All six destination routes return 200; full-row navigation, skip-link focus, visible keyboard focus and doubled default-font reflow passed.

Owner-requested font update: the complete prototype now uses the existing self-hosted Raleway 4.026 variable font. Upright bold emphasis uses its genuine weight axis; synthetic italic is disabled. No new font files or remote requests.

Owner-requested imagery: each project has its existing index image in a square left column, aligned with the top of the text. At the owner’s request, squares are enlarged to 184px on desktop, 144px on tablet and 96px on mobile. Vertical row padding is reduced to 16px so imagery fills more of each section. The same left alignment is maintained throughout; text sizes are unchanged. Existing image descriptions are retained.

Duchamped thumbnail: owner-requested 20% tighter crop uses a centered 1.2× CSS zoom, clipped to the existing square. The source asset and the other five image crops are unchanged.


The “Six ways into the question” line is removed. “The work has context” now contains a four-article carousel using the same square-image-left layout, with two cards visible on desktop and one on smaller screens. Previous/next buttons, a visible position announcement, native swiping/scrolling, keyboard arrows/Home/End, reduced-motion handling, direct article links and an “Explore all writing” link are provided. There is no autoplay; without JavaScript the linked cards remain horizontally scrollable.

Articles are selected from jaredgoldberg.ca: Why the Medium Is the Message; What Real Systems Taught Me About Incentives; If Luck Is Structural, What Do We Teach Our Kids?; The Future of Work Is a Design Problem. Titles, approved image associations, image descriptions and three summaries come from its registered repository; the media essay summary is adapted from its public introduction. Canonical article URLs were checked through public browsing. Four 480px derivatives total 127,732 bytes. Their local SHA-256 hashes match the exact current production assets, verified read-only over the existing SSH connection after direct HTTP asset requests returned 403. Provenance and card data are in `prototypes/articles.json`. No JGCA files were modified.

`prototypes/article-carousel.js` and the four explicitly selected image files are copied only by the local prototype build adapter. Production builds remain unaffected. Carousel acceptance evidence is recorded in `test-results/minimal-index/carousel-validation.json` alongside the general layout evidence.

Carousel and page verification passed at 1440, 1024, 768, 390 and 320px: previous/next boundaries, arrow/Home/End navigation, automatic scrolling to focused article links, image loading, no-JavaScript scrolling, zero automated accessibility violations, no page overflow or external asset requests, minimum text 18px, and doubled-font reflow. Mobile touch scrolling uses native browser overflow; physical-device review remains separate.
