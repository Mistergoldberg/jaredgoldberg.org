# JGOR-INDEX-REFRESH-01 — HTML index prototype

Started December 13, 2026. Active design review; local QA only.

## Brief and authority

Remix the current JGOR index into a contemporary institutional website, retaining the six current project destinations and substantive summaries. Prioritize legibility: no supporting text below 18 CSS pixels at default settings, body copy 20–22px, generous leading, responsive reflow and visible keyboard focus. The owner authorized a new HTML redesign prototype, including exploration beyond the previous design system’s black highlighted headings and Raleway-only typography. This prototype uses Arial/Helvetica for a neutral, readable institutional voice.

Canonical operating framework: [/Volumes/Development-QA/DEVELOPMENT-OPERATING-FRAMEWORK.md](/Volumes/Development-QA/DEVELOPMENT-OPERATING-FRAMEWORK.md). Discovery and execution follow the existing workspace registry and `ops/dev-workflow-01/README.md` in the registered TSA workspace. No framework or infrastructure policy is duplicated here.

Scope: one static HTML index, its stylesheet, and a QA-only build adapter. Production implementation, supporting-page redesign, publication and infrastructure changes are outside this prototype’s authorization. No new runtime, media copy, database, external font or dependency is needed.

## Baseline and reconciliation

- Existing workspace: `/Users/jaredgoldberg/Desktop/jaredgoldberg.org`.
- Production release: `/var/www/jaredgoldberg.org/releases/20261213T192443Z-1ccb2b00d2a9`.
- Local source, fetched `origin/main` and deployed release agree on `1ccb2b00d2a97144ede98f597ee3e711738f0af6`.
- Immutable preflight receipt: `/Users/jaredgoldberg/Development/nas-qa/tsa-runtime/evidence/workflow-preflight-jgor-20261213T220041375398Z.json`.
- Rendering the unmodified source in production mode reproduces the deployed index SHA-256: `d5b57aed32c0b4781d552c3967500acab009229c23fe8ad03af771d5bdabb05b`.
- All six local project images match the deployed artifact manifest. This is a static application; no WordPress editorial refresh applies.
- Pre-existing untracked artwork, `assets/` and AGENTS.md remain untouched. No stashes were present. The previous local QA build was generated output; the prototype rebuild reuses the established `dist/` destination.
- Dedicated branch: `design/jgor-index-refresh`.

## Review and implementation

Prototype: http://127.0.0.1:18082/prototype/

Current composition for comparison: http://127.0.0.1:18082/

Source: `prototypes/index-refresh/index.html` and `index.css`. The HTML is deliberately standalone and contains no JavaScript. Native anchor navigation, linked project rows, meaningful image descriptions and a skip link provide the interactions. Existing project routes resolve to their current supporting pages. The prototype’s introduction and six summaries come from the current published index; short category labels and the concluding heading are proposed design copy.

Build from the canonical JGOR repository:

```sh
node scripts/build-index-prototype.mjs
```

Start through the existing NAS guard from the canonical TSA repository:

```sh
python3 ops/nas-qa-01/portfolio.py start JGOR
```

The adapter first runs the standard QA build, adds `/prototype/`, and updates the QA artifact identity and hashes. It refuses `BUILD_ENV=production`. Normal production builds do not read `prototypes/`; this candidate is not a production release package. Rebuilding standard QA removes the generated prototype route; rerun the adapter to restore it. Stop the foreground preview with Ctrl-C after design review. No persistent service was installed.

## Validation

Acceptance covers desktop/mobile presentation, all six project links, image loading, keyboard navigation, minimum type size, contrast, no horizontal overflow, reduced motion, and local-only requests. Evidence and review screenshots are under `test-results/index-refresh/`; the verification script there is a local acceptance exercise, not a replacement for the application’s release suite.

Chromium acceptance passed at 1440×1000, 1024×768, 768×1024, 720×450, 390×844 and 320×568: minimum visible font 18px; no horizontal overflow; all images loaded; zero WCAG A/AA axe violations, console errors or external requests. All six destination routes returned 200. Skip-link focus, project-row focus, image-to-project navigation and 200% default-font reflow passed. The prototype requires no JavaScript, and its reduced-motion rule disables image transitions and smooth scrolling.

Physical iOS Safari and VoiceOver review remain outside this Chromium prototype validation. The project remains open for owner design review; production promotion and independent recovery closeout have not been performed.
