---
version: 1
slug: "src-pages-lang-index-astro"
primary_target: "src/pages/[lang]/index.astro"
related_targets: []
---

## Scope

Portfolio home page, one per locale (`/en/`, `/es/`, `/ca/`), rendered from `src/pages/[lang]/index.astro`. Visitor mode: Experience (portfolio). Audience: AI/ML recruiters screening on a laptop or opening from LinkedIn on a phone. Action: download the CV or email. Proof: two ML internships and the Mars Mission Planner repo. Constraints: three languages with equal care. Replaces the Quiet Column world (2026-11-26): the user asked to "change the interface completely", citing byvova.com and azhassan.com, and chose "a mix of both" with an illustrated avatar (memoji) and light + dark themes. The avatar image is user-supplied; until it arrives a monogram stands in.

## Direction contract

THESIS: A friendly, personal notebook page. Enzo greets the visitor by name, and his work sits in a few soft panels laid on squared paper. It refuses the corporate CV template and the austere text-only column.

OWN-WORLD: Squared notebook paper ground (light #f4f3ef with a faint 28px grid; dark #111214 with a dim grid). Panels are the page's one container: surface #fffefb / #1a1b1e, 1px border, 18px radius, a soft low shadow. Young Serif for the greeting and panel headings, Hanken Grotesk for prose and UI, Courier Prime only for dates, terms and stacks. One accent, ink blue #2747ff / #8ea0ff, for links and the CV button. Emoji mark panel headings and entries, as in the user-chosen sketch.

STORY: The visitor reads "Hi, I'm Enzo", where he is, what he has done, and sees the CV / LinkedIn / GitHub / email row in the first screen. Scrolling gives panels for projects, work, a timeline, education, skills and languages, and closes on a contact panel.

FIRST VIEWPORT: A slim top bar: language switch left, section links and theme toggle right. Below, a 760px column: an avatar disc (112px) beside the greeting in Young Serif (~64px), a mono location line, a short first-person bio, then the action row: filled "Download CV" button plus LinkedIn, GitHub and email links. The Projects panel begins above the fold on desktop.

FORM: seed: none (pinned) — user chose "Mezcla de las dos": squared-grid background, avatar, "Hi, I'm Enzo", bio, "📦 Projects" and "👔 Work" panels with entries and dates.

Signature interaction: hovering the avatar, or tabbing into the greeting, makes the 👋 badge wave once; linked entry titles underline in ink blue on hover. On phones the section links move to a second, horizontally scrollable row under the bar. Motion grammar: no entrance animation; the wave (600ms) and the sticky bar fade (150ms) are the only motion, and reduced motion removes both.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
