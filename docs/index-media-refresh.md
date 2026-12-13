# Index media refresh

Design refresh requested December 7, 2026 and approved for direct production release after image replacement.

The index retains the four practice routes, approved summaries, highlighted Raleway wordmark and shared navigation. A staggered contact sheet introduces the work; image-led practice records replace the boxed text grid. This refresh supersedes the homepage-only no-image and boxed-index assumptions. Supporting pages are unchanged.

## Media provenance

Images in `public/images/` are copied without modification. The Duchamped and Picarty replacements were supplied in the JGOG repository root; the other two images come from `/Users/jaredgoldberg/Desktop/jaredgoldberg.ca/assets/landing-prototype/`.

| Public file | Source / use |
| --- | --- |
| index-duchamped.jpg | `merde-dartiste.jpg` — supplied photograph of the Piero Manzoni can, 1920 × 1080 |
| index-the-money-club.webp | Existing project promotional image; not asserted to document actual participants |
| index-photography.webp | Commercial photography from the China years; no specific client attribution |
| index-picarty.jpg | `picarty-hero-26.jpg` — supplied Picarty Mashup hero, 1920 × 1080 |

The contact sheet also reuses this repository’s `media-archives-and-memory.png` camera collage. Alt text describes the visible media. Explicit dimensions prevent layout shifts; practice records load lazily. The three opening images load eagerly. Assets are explicitly included in the build allowlist.

TSA is awaiting a site name or URL from the user; no TSA source attribution is claimed.

Desktop contact-sheet crops use square shared media frames. Mobile gives the lead artwork a wide frame and pairs the remaining images. Practice records retain the standard shared banner crops. This is an index-specific composition, not a change to the shared design primitives.

Each practice card uses its existing native destination link across the complete card, including the image, heading, summary and padding. This keeps one keyboard tab stop per card, native open-in-new-tab behavior, and a visible focus outline around the full card.

## 640×480 addition — December 12, 2026

Scope: add a fifth index entry and `/640x480/` using the existing index and supporting-page renderers, the unchanged supplied body copy, and existing `/images/pretec.jpg` for both card and banner. Headings and the index summary are adapted to the shared template; “Explore the Gallery” links to `https://pixilation.org/`. Navigation, generated sitemap and local release/route allowlists include the new page. No shared styling changes.

Authority: `/Volumes/Development-QA/DEVELOPMENT-OPERATING-FRAMEWORK.md`. Read-only preflight found production and fetched Git at `9579f0488e2d2a47a1960415772699bb9c099547`, release `20261212T175204Z-9579f0488e2d`. Production index SHA-256: `def846caec90e3cdeeec41977266c4b33761fa26f24d3a2787cbbcb6b6be046e`. The production, tracked and supplied Pretec files share SHA-256 `26e438b843e988e46111c52a670837f43539d28c51dc0715828530b8b4483c10`. Pre-existing untracked owner assets remain untouched.

Acceptance scope: the fifth card opens the new standard page, supplied body wording is retained, and the onward link opens Pixilation. Production artifact generated successfully. QA and tests skipped at the owner's request. No deployment performed; publishing requires separate authorization and application of the updated existing Nginx route configuration.

## Independent project identities — December 12, 2026

The owner's supplied “The two projects should have independent identities…” brief supersedes the earlier 640×480 copy. `/640x480/` and `/picarty/` now use the supplied independent project text, emphasis, period/discipline lines, card copy and SEO metadata. The six-entry index distinguishes both projects from the shared research area. Media, Archives and Memory is shortened to their intellectual relationship, with links to both independent pages; its existing Narcissus anchor remains available. Existing portrait and historical interface images move into Picarty's relevant sections. Pretec remains the 640 × 480 card/banner; Picarty reuses its existing project image. Shared renderers and styles remain unchanged.

Preflight confirmed production remains at `9579f0488e2d2a47a1960415772699bb9c099547`; existing unfinished local changes were retained. This remains local work under the canonical NAS framework cited above. The existing preview artifact was rebuilt; no QA suite or deployment was run. Publishing will need the updated route configuration and normal separate production authorization.

## Media, Archives and Memory sunset — December 12, 2026

Owner-requested sunset removes the research project from the index, navigation, sibling links and sitemap. Its former URL redirects to `/640x480/` through the existing Nginx configuration, with a minimal static redirect fallback for the permanent local preview. The two independent projects now link directly to one another. `/images/media-archives-and-memory.png` becomes the 640 × 480 card, banner and homepage contact-sheet image, using its existing dimensions and alt text. Homepage contact-sheet selections now use route identities so removal of a card cannot mismatch images and captions. No source image is deleted.

Read-only preflight still found production at `9579f0488e2d2a47a1960415772699bb9c099547`; the reused production image SHA-256 is `1b2b13d23867ac37734217aea0a5df62fd399f0b8c8d45c83ba1617a6c1a7cb1`. Local preview rebuilt; QA testing remains skipped and production remains unchanged.

## Insert Catchy Title Here — December 12, 2026

Added `/insert-catchy-title-here/` and a sixth project card using the owner's supplied card/body copy, emphasis, SEO title/description, Open Graph metadata and CreativeWorkSeries main entity within the existing WebPage graph. Existing shared composition remains in use. Cross-links connect the three independent projects; the superseded research-page instructions do not revive Media, Archives and Memory. Preview remains noindex; production metadata is index/follow. Release route and asset allowlists include the new page/still; route verification order now follows the generated sitemap.

The 1920×1080 image is the existing Part 1 Factory Tour still from `https://assets.insertcatchytitlehere.com/wp-content/uploads/2022/01/PART-ONE.00_01_12_07.Still007.jpg`, copied unchanged to `public/images/insert-catchy-title-here.jpg` for card, banner and social metadata. No video library was copied. The supplied `https://insertcatchytitlehere.com/` link was retained, but a live request currently redirects to `https://pixilation.org/`; that external configuration was not altered. `https://jaredgoldberg.ca/` was reachable.

Preflight fetched refs and reconfirmed production at `9579f0488e2d2a47a1960415772699bb9c099547`. Local artifact rebuilt successfully. QA suite skipped per the owner's ongoing instruction; no production deployment performed. Authority remains the canonical NAS framework cited above.

## Authorized production release — December 13, 2026

Owner instruction: “submit to git and deploy.” Release scope is the three independent project pages, six-card index, revised image assignments, latest documentary Continue links, research-page retirement/redirect, metadata and required route configuration. Original untracked artwork and local AGENTS.md remain untouched. Production baseline is `20261212T175204Z-9579f0488e2d`; deployed vhost matches the baseline Git template (SHA-256 `bfee59627ac23e2de1a882fd844b93eecb9a44ba06aa1778b6b60911620ff1f9`).

The owner's earlier no-QA instruction remains applicable. This release omits the browser/test suite, using an exact committed artifact, the existing production release lock/manifest/seal/switch operations, production artifact and public-byte verification, and a preserved prior release plus vhost rollback. Deployment uses the established `tsa-prod` administrative SSH alias. The new routes require the scoped vhost update included in this deployment authorization; no other application's configuration changes. Actual outcome and release identity are recorded in the existing ignored `artifacts/` release evidence and production ledger.
