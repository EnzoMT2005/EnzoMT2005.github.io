---
name: Enzo Miquel Tarragó
description: A trilingual ML portfolio laid out as a friendly notebook page, with soft panels on squared paper and one ink-blue accent.
colors:
  ink-blue: "#2747ff"
  ink-blue-deep: "#1630c9"
  on-ink-blue: "#ffffff"
  paper: "#f4f3ef"
  paper-grid: "rgba(40, 44, 60, 0.06)"
  panel: "#fffefb"
  panel-edge: "#e3e1da"
  chip: "#f0eee8"
  ink: "#1d1e22"
  ink-soft: "#3f4148"
  mute: "#6b6d74"
  rule: "#e9e7e1"
  select: "#d8deff"
  ink-blue-dark: "#8ea0ff"
  ink-blue-deep-dark: "#b3bfff"
  on-ink-blue-dark: "#0d0f1a"
  paper-dark: "#111214"
  paper-grid-dark: "rgba(220, 225, 240, 0.045)"
  panel-dark: "#1a1b1f"
  panel-edge-dark: "#2a2c31"
  chip-dark: "#24262b"
  ink-dark: "#ecedf0"
  ink-soft-dark: "#c4c6cc"
  mute-dark: "#9497a0"
  rule-dark: "#2a2c31"
  select-dark: "#33407a"
typography:
  display:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "clamp(2.5rem, 7vw, 4rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Young Serif, Georgia, serif"
    fontSize: "1.625rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.005em"
  body:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Hanken Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.4
  mono:
    fontFamily: "Courier Prime, ui-monospace, Courier New, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
  mono-sm:
    fontFamily: "Courier Prime, ui-monospace, Courier New, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1
rounded:
  panel: "18px"
  panel-sm: "16px"
  tile: "12px"
  control: "8px"
  chip: "7px"
  pill: "999px"
  round: "50%"
spacing:
  grid: "28px"
  gutter: "20px"
  column: "760px"
  panel-gap: "20px"
  panel-pad: "28px 32px 32px"
  panel-pad-sm: "22px 18px 24px"
  entry-gap: "28px"
components:
  button-primary:
    backgroundColor: "{colors.ink-blue}"
    textColor: "{colors.on-ink-blue}"
    rounded: "{rounded.pill}"
    padding: "11px 18px"
  button-primary-hover:
    backgroundColor: "{colors.ink-blue-deep}"
    textColor: "{colors.on-ink-blue}"
  panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel-pad}"
  entry-mark:
    backgroundColor: "{colors.chip}"
    rounded: "{rounded.tile}"
    size: "40px"
  stack-chip:
    backgroundColor: "{colors.chip}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.mono-sm}"
    rounded: "{rounded.chip}"
    padding: "6px 9px"
  lang-switch-current:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "4px 8px"
  theme-toggle:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.round}"
    size: "36px"
  avatar-monogram:
    backgroundColor: "{colors.ink-blue}"
    textColor: "{colors.on-ink-blue}"
    typography: "{typography.display}"
    rounded: "{rounded.round}"
    size: "112px"
---

# Design System: Enzo Miquel Tarragó

## Overview

**Creative North Star: "The Squared Notebook"**

The page is a personal notebook opened to a friendly spread. A warm off-white ground carries a faint 28px squared grid, and every piece of content sits on one kind of object: a soft cream panel with a hairline edge, generous rounded corners and a low, diffuse shadow. Nothing else floats on the paper except the greeting itself, which is set directly on the grid in a warm, rounded serif.

The voice is first person and approachable, not corporate. Young Serif carries the greeting and panel headings, Hanken Grotesk does all the reading and interface work, and Courier Prime appears only where a typewriter would: dates, places, terms and tech stacks. A single ink-blue accent marks everything you can act on. Emoji marks (user-chosen) give each panel and entry a small, colourful handle in a soft chip tile, which is the system's only decoration beyond the grid.

Density is relaxed: one 760px column, panels separated by 20px of paper, entries inside a panel separated by hairline rules. Motion is nearly absent: no entrance animation, a one-shot wave on the avatar badge and a 150ms fade when the top bar becomes sticky. Light and dark are equal citizens; dark mode swaps the paper for near-black with a dimmer grid and lifts the accent to a soft periwinkle.

**Key Characteristics:**
- Squared-grid paper ground (28px cells), user-pinned.
- One container type: the soft panel (18px radius, 1px edge, low shadow).
- Three faces with strict jobs: serif for greeting and headings, grotesk for prose and UI, mono for dates, terms and stacks.
- One accent, ink blue, for links, the CV button, focus and the timeline's "now".
- Emoji marks on panel headings and entries, set in chip tiles.
- Full light and dark themes driven by the same tokens.

## Colors

A near-neutral warm paper palette with one saturated ink blue doing all the signalling.

### Primary
- **Ink Blue** ({colors.ink-blue}; dark {colors.ink-blue-dark}): links (1px underline at 40% accent, full colour on hover), the filled "Download CV" button, the focus ring, the timeline's "now" marker and hovered timeline bars, and the avatar monogram disc.
- **Ink Blue Deep** ({colors.ink-blue-deep}; dark {colors.ink-blue-deep-dark}): hover state for links and the primary button. In dark mode it is lighter than the base accent, so hover always moves toward more contrast.
- **On Ink Blue** ({colors.on-ink-blue}; dark {colors.on-ink-blue-dark}): text on filled accent surfaces.

### Neutral
- **Notebook Paper** ({colors.paper}; dark {colors.paper-dark}): the page ground; also the browser theme-color.
- **Grid Line** ({colors.paper-grid}; dark {colors.paper-grid-dark}): the 1px lines of the squared background, barely there.
- **Panel Cream** ({colors.panel}; dark {colors.panel-dark}): the surface of every panel, the current-language pill, the theme toggle and the avatar wave badge.
- **Panel Edge** ({colors.panel-edge}; dark {colors.panel-edge-dark}): 1px borders of panels, figures, the theme toggle and the avatar rings.
- **Chip** ({colors.chip}; dark {colors.chip-dark}): fill of stack chips, entry-mark tiles and hovered language links.
- **Ink** ({colors.ink}; dark {colors.ink-dark}): headings, titles, strong text, timeline bars.
- **Ink Soft** ({colors.ink-soft}; dark {colors.ink-soft-dark}): body prose inside panels, the bio, nav links.
- **Mute** ({colors.mute}; dark {colors.mute-dark}): mono meta lines, captions, footer, inactive language links, timeline axis.
- **Rule** ({colors.rule}; dark {colors.rule-dark}): hairlines between entries, facts and timeline groups; the stuck bar's bottom line.
- **Selection** ({colors.select}; dark {colors.select-dark}): text selection background.

### Named Rules
**The One Ink Rule.** Ink blue is the only chromatic colour the system owns. It means "you can act on this" or "now"; it never decorates a surface, heading or divider. Colour beyond it comes only from the emoji marks and the project figure.

**The Same Tokens Rule.** Every colour is a custom property with a dark counterpart defined both under `data-theme="dark"` and under `prefers-color-scheme: dark`. A new colour without a dark value is incomplete.

## Typography

**Display Font:** Young Serif (with Georgia, serif)
**Body Font:** Hanken Grotesk (with ui-sans-serif, system-ui, sans-serif)
**Label/Mono Font:** Courier Prime (with ui-monospace, Courier New, monospace)

**Character:** A soft, slightly old-fashioned serif says hello; a clean grotesk does the work; a typewriter mono files the dates. The pairing reads personal rather than corporate.

### Hierarchy
- **Display** (400, clamp(2.5rem, 7vw, 4rem), 1.04, -0.025em, balanced wrap): the greeting ("Hi, I'm Enzo") only.
- **Headline** (400, 1.625rem / 1.4375rem under 720px, 1.2): panel headings, always preceded by an emoji mark with a 12px gap. The contact email reuses this face at clamp(1.25rem, 3.6vw, 1.75rem).
- **Title** (700, 1.1875rem, 1.3): entry titles (organisation or project name). Linked titles stay ink and turn ink blue with a 2px underline on hover.
- **Lead** (400, 1.0625rem, 1.6, max 62ch): the greeting bio, in Ink Soft.
- **Body** (400, 17px, 1.6, max 66ch in entries): all prose. Strong is weight 650.
- **Label** (500, 0.9375rem): nav links, timeline labels, entry roles (at body size), skill group heads (650).
- **Mono** (400, 0.875rem, tabular figures): dates, places and project context under entry titles; the location line under the greeting (0.9375rem).
- **Mono Small** (400, 0.8125rem): stack chips, the timeline axis, the note inside the CV button.

### Named Rules
**The Typewriter Rule.** Courier Prime is reserved for dates, places, terms and tech stacks. It never sets prose, headings or buttons' main labels.

**The Two Serif Moments Rule.** Young Serif appears only in the greeting, panel headings, the contact email and the avatar monogram. Entry titles and everything inside panels stay in the grotesk.

## Layout

A single centred column of 760px content width plus a 20px gutter each side. The greeting is a two-column grid (112px avatar, then text, 32px gap) with generous viewport-scaled top padding (clamp(40px, 9vh, 88px)). Below it, panels stack with 20px between them. Skills and spoken languages share a row as a 1.35fr / 1fr pair.

Inside a panel, entries are a 40px mark column plus content (16px gap), 28px apart and separated by a 1px rule. The timeline panel uses a 168px label column and a track positioned by percentages of a shared month axis.

The sticky top bar holds the language switch left and section links plus theme toggle right. Anchor scrolling is smooth with a 72px scroll padding to clear it.

**Under 720px:** the bar wraps, and section links move to a second, horizontally scrollable row; the greeting stacks with an 88px avatar; panels tighten to 22px 18px 24px padding and 16px radius; entry marks sit above the entry text; the pair collapses to one column; the timeline label column narrows to 104px and every other year label hides.

## Elevation & Depth

Depth is soft and ambient: panels lift off the paper by a two-layer shadow that is almost invisible at rest, plus a hairline edge that does most of the separation. There is no hover lift and no elevation scale; everything on the paper sits at one height. The top bar gains a translucent paper surface (88% mix, 10px blur) and a 1px rule only once the greeting has scrolled away.

### Shadow Vocabulary
- **Panel** (`0 1px 2px rgba(30,32,40,0.04), 0 8px 24px -12px rgba(30,32,40,0.12)`; dark `0 1px 2px rgba(0,0,0,0.3), 0 10px 28px -14px rgba(0,0,0,0.6)`): panels, the avatar monogram and the wave badge.
- **Accent Glow** (`0 1px 2px rgba(20,30,90,0.18), 0 6px 16px -8px` accent at 70%): the primary button only.
- **Ring** (`0 0 0 6px` panel, `0 0 0 7px` panel edge): the avatar monogram's cream mat and hairline.

### Named Rules
**The One Height Rule.** All panels share the same shadow and none lifts on hover. Interaction is shown with colour and underline, not elevation.

## Shapes

Generously rounded, never sharp. Panels use an 18px radius (16px on phones); entry-mark tiles and figures 12px; stack chips 7px; language pills and the skip link 8px; the primary button is a full pill. The avatar, its wave badge, the theme toggle and timeline dots are perfect circles; timeline bars have 4px ends. Borders are always 1px hairlines in Panel Edge or Rule. List bullets are small 6px dots in Mute.

## Components

### Buttons
Friendly and singular: there is one filled button on the page.
- **Shape:** full pill (999px).
- **Primary:** Ink Blue fill, On Ink Blue text, weight 650, 11px 18px padding, with an optional mono-small note inline ("PDF").
- **Hover / Focus:** fill deepens to Ink Blue Deep over 150ms; focus is the global 2px ink-blue outline at 3px offset.
- **Secondary actions** are plain underlined links (weight 550) in the same action row, with a 22px gap.

### Chips
- **Style:** Chip fill, Ink Soft text, Mono Small, 6px 9px padding, 7px radius, wrapping with 6px gaps. Static labels for tech stacks; never interactive.

### Cards / Containers
- **Corner Style:** 18px (16px under 720px).
- **Background:** Panel Cream.
- **Shadow Strategy:** the Panel shadow (see Elevation & Depth).
- **Border:** 1px Panel Edge.
- **Internal Padding:** 28px 32px 32px (22px 18px 24px on phones).
- **Heading:** Headline serif with a leading emoji mark (1.375rem).

### Navigation
- **Language switch:** three uppercase 0.8125rem/600 codes with 0.04em tracking, Mute; hover fills Chip; current is a Panel Cream pill with an inset 1px Panel Edge ring.
- **Section links:** Label size in Ink Soft, turning ink blue on hover; a scrollable second row on phones.
- **Theme toggle:** a 36px circle with Panel Cream fill, 1px Panel Edge border (Mute on hover), and an 18px line-drawn moon or sun icon.

### Entry
The repeated unit inside a panel: a 40px Chip tile holding an emoji, then title, role, mono meta line, lead and dot-bulleted points (66ch), optionally a figure (12px radius, hairline edge, mute caption) and a row of stack chips.

### Avatar Greeting
A 112px circle: the user's illustrated avatar when supplied, otherwise an Ink Blue disc with an "EM" monogram in Young Serif on a cream mat ring. A 42px cream badge with a 👋 sits on its lower right and waves once (600ms, cubic-bezier(0.22, 1, 0.36, 1)) on pointer enter or when focus enters the greeting. Reduced motion removes the wave.

### Timeline
A shared month axis in Mono Small with 1px year rules. Ranges are 8px Ink bars whose future portion fades to 25% ink; single-date items are 12px hollow dots with a 2.5px ink ring. A 1.5px ink-blue line marks "now" through every row. Hovering a row turns its label, bar and dot ink blue and underlines the label.

## Do's and Don'ts

### Do:
- **Do** put every block of content in a panel on the squared paper; the greeting is the only thing set directly on the grid.
- **Do** reserve ink blue ({colors.ink-blue} / {colors.ink-blue-dark}) for links, the CV button, focus and "now".
- **Do** give every new colour a dark-mode value in both dark selectors.
- **Do** set dates, places and stacks in Courier Prime with tabular figures, and nothing else.
- **Do** separate items inside a panel with 1px Rule hairlines, not extra boxes.
- **Do** keep motion to state feedback (150ms ease-out) and the avatar wave, and drop it under reduced motion.

### Don't:
- **Don't** nest panels or introduce a second container style (no tinted cards, no outlined-only boxes).
- **Don't** add hover lift or a deeper shadow tier; panels all sit at one height.
- **Don't** add a second filled button or a second accent colour.
- **Don't** use Young Serif for entry titles or body copy, or Courier Prime for prose.
- **Don't** add entrance or scroll-triggered animation.
