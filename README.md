# jaredgoldberg.org

Static institutional index and six supporting project pages for
jaredgoldberg.org, built on the verified design system and deployable through
separate, exact-SHA QA and production release workflows.

## Stack and local setup

Static HTML, layered CSS and a small browser JavaScript module. A dependency-free
Node build renders components and fixture data, hashes CSS/JS, and emits only the
public artifact. Playwright and axe are development dependencies. Node 22+ and
Python 3.10+ are required for the full verification/deployment toolchain.

Read the canonical framework and resolve the registered workspace before development:
`/Volumes/Development-QA/DEVELOPMENT-OPERATING-FRAMEWORK.md`.
Reuse the permanent foreground preview guard from the registered TSA repository:
`python3 ops/nas-qa-01/portfolio.py start JGOR`.
Review `http://127.0.0.1:18082/`; serve only `dist/`.

```sh
npm test                 # QA build + artifact/browser/accessibility/release checks
npm run build:qa         # dist/ only; no deployment; refresh guarded local preview
npm run test:production  # local production artifact checks; restore build:qa afterward
npm run test:browser     # browser checks against the existing local build
npm run test:public      # direct HTTPS browser checks of the public QA site
```

On this macOS 12 workspace, current Playwright cannot download a supported browser.
The milestone was tested with the existing Chromium 147 binary:

```sh
export PLAYWRIGHT_CHROMIUM_EXECUTABLE="$HOME/Library/Caches/ms-playwright/chromium-1217/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing"
npm test
```

Other supported environments should use the normally installed Playwright browser.

## Source organization

- `src/styles/fonts.css`, `minimal.css`, `project-template.css`: active style layers.
- `src/components/page.mjs`: shared shell, homepage and project template.
- `src/fixtures/`: development-only integration exercises; never emitted to `dist/`.
- `src/content/homepage.mjs`: approved hero, six work rows and shared routes.
- `src/content/section-pages.mjs`: existing project copy, galleries and destinations.
- `src/content/articles.json`: four Field Guide article cards and image provenance.
- `src/site.js`: carousel controls and in-page keyboard focus.
- `public/`: only allowlisted source assets. Robots and sitemap files are generated
  for the selected build mode; unlisted files are never copied. The index includes four locally copied media assets from JGCA and user-supplied JGOG images; see `docs/index-media-refresh.md` for provenance. The verified source-served Raleway
  webfont and its OFL license are self-hosted under `public/fonts/`. The favicon
  uses the supplied circular artwork while retaining the established
  `/favicon.svg` release and cache-policy contract.
- `scripts/`: build, local server, source captures, isolated QA deployment and
  guarded production deployment/rollback.
- `ops/`: QA and production Nginx templates, immutable release operations and
  the first-QA-deploy baseline.
- `tests/`: artifact, browser/accessibility, font policy and release safety checks.
- `docs/`: inventory, decisions, validation, screenshots and QA runbook.
- `dist/`, `test-results/`, `artifacts/`: generated and ignored.

Change index copy, route labels and shared navigation in `src/content/homepage.mjs`.
Change supporting-page copy and onward destinations in `src/content/section-pages.mjs`.
`src/components/page.mjs` defines the semantic index and long-form compositions;
shared styles and navigation logic remain independent of content. General controls
and headings remain semantic HTML.
Current design rules and acceptance evidence are documented in
[`docs/minimal-index.md`](docs/minimal-index.md). Older design documents remain
historical records. The approved prototype is now the normal homepage; its former
`/prototype/` route is retired.

## Fonts

The exact Raleway 4.026 Latin WOFF2 observed in the source site's network requests
is self-hosted with its SIL OFL license. Its verified variable weight axis covers
100–900; the active skin uses 400 with 600–700 for emphasis and controls. No external font requests or system-installed
Raleway files are required. See [font evidence](docs/font-evidence/README.md) for
URLs, hashes, license, the older installed font discovered on this Mac, and visual
comparison. The initial fallback policy is superseded by this correction.

## QA deployment

Public QA is verified at https://qa.jaredgoldberg.org/. See the
[completion report](docs/public-qa-validation-report.md) and
[QA runbook](docs/qa-runbook.md). The isolated QA DNS record, separate
certificate and virtual host are configured. Public deployment runs HTTP and
browser verification inside the automatic rollback boundary.
QA carries production-origin canonical and identity metadata for release
verification, while its response headers, HTML robots directive and robots file
remain independently noindex/disallow-all. Its sitemap lists only the seven
canonical production URLs and is not advertised by QA robots.
The workflow accepts an exact clean commit only when it is the authoritative tip
of a named pushed branch and still descends from the explicitly recorded
`origin/main` baseline. It runs tests and prepares an artifact before any upload.
The deploy command never pushes Git or changes production.
The one established local exception is the pre-existing untracked `assets/`
directory: release gates tolerate that exact status entry, never read it, and
reject every other tracked or untracked worktree change.

The original root `index.html` and `scripts/deploy.sh` are retained as baseline
files. They are **not** inputs to the new build. The production Nginx template is
now the reviewed allowlisted configuration for the guarded workflow. Do not use
the legacy deploy script for QA: it targets production and copies the repository.
Serve `dist/` through the provided commands, not the repository root.

## Production release

Production builds are explicitly indexable, expose a seven-URL XML sitemap,
advertise it in robots.txt, and carry their exact Git SHA,
environment, build ID and artifact-manifest identity. The production workflow
accepts only the exact clean remote `main` tip for `--apply`, uploads only
manifest-listed files to a new immutable release, verifies public bytes/routes,
and automatically restores the prevalidated prior target on failure. The legacy
production release remains a fingerprinted rollback target; its Git SHA is
unknown and is never inferred. See the production section of the
[operations runbook](docs/qa-runbook.md). Never use `scripts/deploy.sh` for this
artifact.

Current production (inspection only): `root@5.161.223.134`,
`/var/www/jaredgoldberg.org/current`. QA uses the distinct `qa-current` symlink.
