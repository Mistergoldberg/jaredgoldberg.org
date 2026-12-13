# JGOR homepage and shared project template

December 13, 2026. **Version 12-13-2026 is deployed and verified.** Owner QA clearance and production authorization are recorded in the release record. See [release record](releases/version-12-13-2026.md).

## Authority and scope

This project inherits [/Volumes/Development-QA/DEVELOPMENT-OPERATING-FRAMEWORK.md](/Volumes/Development-QA/DEVELOPMENT-OPERATING-FRAMEWORK.md), the canonical workspace registry and DEV-WORKFLOW-01 procedure. The existing registered workspace and NAS-guarded preview at http://127.0.0.1:18082/ are reused. Infrastructure policies remain in the canonical framework.

The owner requested the minimal prototype become the homepage and its skin extend to the project pages. This implementation covers the homepage and all six existing project routes. Production deployment, production writes and infrastructure changes are outside this step. Existing owner assets and unfinished unrelated work are preserved.

Preflight: `/Users/jaredgoldberg/Development/nas-qa/tsa-runtime/evidence/workflow-preflight-jgor-20261213T225044670849Z.json`. Production was still `/var/www/jaredgoldberg.org/releases/20261213T192443Z-1ccb2b00d2a9`; the homepage and six project HTML hashes matched the inspected baseline. The unchanged project content module was also compared with the saved pre-change content snapshot.

## Active design

The homepage retains the approved “Who decides what has value?” hero, six concise work rows and “The work has context” article carousel. The six square work images align with the text at the top and measure 184px on desktop, 144px on tablet and full width above the text on mobile (up to 620px). The Duchamped thumbnail retains its 1.2× crop. “Six ways into the question” remains removed.

Use self-hosted Raleway 4.026 throughout: normal 400, emphasis and interface weights 600–700. No synthetic italic. Paper is `#faf9f6`, ink `#22211f`, secondary text `#56534d`, accent `#92291e`, and rules `#d3d0c9`. The shared shell is 1160px. Supporting text and captions are at least 18px; long-form body text is 22px on desktop and 20px on mobile. Headings have no black highlight backgrounds. The masthead provides direct work and writing links.

The shared project template uses a return link, large project title, existing banner, contents navigation, readable article column, existing galleries and captions, onward links, and six-project navigation. Contents navigation sticks on desktop and becomes an inline grid on smaller screens. Every existing section, rich-text paragraph, caption, image, anchor ID, project URL and onward destination is retained. Existing canonical, social and structured metadata is retained.

The four article cards use image-left layouts on desktop and tablet, with full-width square images above the text on mobile. Two cards are visible on desktop and one on smaller screens. Native scrolling/swiping, previous/next controls, keyboard arrows/Home/End, position announcements and reduced-motion support are included. No autoplay. Cards remain linked and scrollable without JavaScript. In-page links move keyboard focus to their targets.

Article titles, image associations and descriptions come from the registered jaredgoldberg.ca source and verified public pages. The medium essay summary is adapted from its public introduction. Four 480px image derivatives total 127,732 bytes; hashes were verified against production read-only. Provenance is in `src/content/articles.json`.

## Source and review

- `src/components/page.mjs`: shared shell, homepage and project template.
- `src/content/homepage.mjs`: approved hero, six work rows and route data.
- `src/content/section-pages.mjs`: existing project content, unchanged.
- `src/content/articles.json`: article cards and image provenance.
- `src/styles/fonts.css`, `minimal.css`, `project-template.css`: active style layers.
- `src/site.js`: carousel and in-page focus behavior.
- `public/images/article-*.webp`: four explicit article images.

Build with `npm run build:qa`. Review the homepage at http://127.0.0.1:18082/ and a project at http://127.0.0.1:18082/art/. The former prototype source has moved into the standard renderer and assets; `/prototype/` is retired. `node scripts/preview-minimal-index.mjs` remains a compatibility command for the normal QA build. No new runtime, dependency or font is introduced. QA excludes analytics; production builds retain the existing Google tag. Exact local artifact allowlists include the four selected article images; no server configuration was installed.

If the preview stops, use the existing foreground guard from the registered TSA repository: `python3 ops/nas-qa-01/portfolio.py start JGOR`.

## Acceptance evidence

`npm test` passes 44 Node checks and 28 Python operations checks. Chromium exercised the homepage and six projects at 1440, 768, 390 and 320px: all images decode, Raleway loads, minimum visible text is 18px, no horizontal overflow, and zero automated WCAG A/AA violations. Navigation, project content, galleries, captions, carousel boundaries and keyboard controls pass. All seven pages pass enlarged-text reflow and skip-navigation checks. The carousel also works without JavaScript.

Both production artifact tests and `python3 scripts/verify-production.py --local dist` pass locally; the preview is restored to QA mode afterward. Production has not been deployed. Screenshots and browser results are under `test-results/skin/`. Physical Safari/VoiceOver review remains outside this Chromium validation.

Owner-requested sticky header: the shared masthead stays at the viewport top on the homepage and all project pages, with an opaque paper background. Its measured height sets anchor clearance and the desktop contents offset, including when text size changes. The skip link stays above the header. Focused Chromium checks pass on both layouts at 1440, 768, 390 and 320px, plus doubled text at 720px; section targets and the desktop contents remain unobscured. Evidence: `test-results/skin/sticky-header-validation.json`. Narrow mobile viewports with doubled text retain the earlier layout's overflow limitation. Read-only preflight receipt: `/Users/jaredgoldberg/Development/nas-qa/tsa-runtime/evidence/workflow-preflight-jgor-20261213T230704476017Z.json`; production baseline remains unchanged. No deployment.

ICTH copy revision: replaced the JGOR documentary project page with the owner's supplied “Same workplace. Different worlds.” text, including the subtitle, all ten sections and 56 paragraphs, the emphasized editorial statement, and the trailer/subscription link. Metadata now reflects cultural exchange and life abroad; the existing image and other project content are preserved. Added optional project subtitles and escaped inline strong/HTTPS-link support to the shared renderer. Exact text comparison against the supplied attachment passed. Preflight: `/Users/jaredgoldberg/Development/nas-qa/tsa-runtime/evidence/workflow-preflight-jgor-20261213T232517197374Z.json`. This updates local JGOR QA only.
