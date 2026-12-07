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
