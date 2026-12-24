---
name: KEKAMA
description: Enterprise AI & IoT. Look More, Know More.
colors:
  primary: "#2459CF"
  primary-strong: "#1A46AD"
  signal-sky: "#8FB0F2"
  event-amber: "#F5A623"
  canvas: "#F7F8FA"
  surface: "#FFFFFF"
  soft-blue: "#DCE8FA"
  soft-blue-2: "#EDF3FD"
  ink: "#101318"
  ink-2: "#525B69"
  ink-3: "#6B7480"
  hairline: "#E2E6EC"
  night: "#101318"
  night-2: "#171B22"
  night-3: "#1F2530"
  night-line: "#2A313D"
  night-ink: "#E9EDF3"
  night-ink-2: "#A3ACBA"
typography:
  display:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, min(0.9rem + 4.1vw + 240 * var(--g), 11.5svh), 8rem)"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.045em"
  hero-lead:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, min(0.7rem + 0.85vw, 2.55svh), 2rem)"
    fontWeight: 500
    letterSpacing: "-0.025em"
  hero-body:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "clamp(0.97rem, min(0.5rem + 0.55vw, 1.85svh), 1.3rem)"
    fontWeight: 400
    lineHeight: 1.6
  hero-button:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "clamp(15px, 1.04vw, 18.5px)"
    fontWeight: 600
  headline:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.45rem + 1.75vw, 3rem)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 1.15rem + 0.6vw, 1.75rem)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.01em"
  readout:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
rounded:
  label: "4px"
  inner: "10px"
  frame: "14px"
  card: "20px"
  hero: "24px"
  pill: "999px"
spacing:
  unit: "8px"
  card-gap: "16px"
  card-padding: "32px"
  outer-desktop: "48px"
  outer-mobile: "20px"
  section: "120px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    height: "48px"
    padding: "0 22px"
  button-primary-hover:
    backgroundColor: "{colors.primary-strong}"
  button-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    height: "44px"
  button-ghost:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "48px"
  chip:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "30px"
    padding: "0 12px"
  card-light:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
  card-night:
    backgroundColor: "{colors.night}"
    textColor: "{colors.night-ink}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
  card-soft:
    backgroundColor: "{colors.soft-blue}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
---

# Design System: KEKAMA

## Overview

**Creative North Star: "The Optical Instrument"**

KEKAMA's system behaves like a precision optical instrument laid on a clean editorial desk: a calm, light canvas, and wherever the product appears, it is seen *through a lens*, framed, measured and annotated. The brand promise "Look More, Know More" is expressed literally: imagery is presented with viewfinder brackets, detection labels and live readouts rather than decorative effects.

Density is low and deliberate. Sections breathe (96–136px vertical rhythm), headlines are set large in medium-weight Manrope with tight tracking, and the page alternates light canvas chapters with midnight chapters to pace the scroll. Depth comes from imagery and tonal contrast, not from shadows, glass or gradients.

**Key Characteristics:**
- Light editorial canvas with occasional midnight chapters.
- One saturated blue for action and detection; amber reserved for flagged events.
- Viewfinder corner brackets as the recurring signature atom.
- Pill controls, 20px cards, 24px feature containers.
- Every product UI is a labeled illustrative demonstration.

## Colors

A cool, low-chroma neutral system carrying a single confident blue, with amber used only as a warning signal.

### Primary
- **Optical Blue** (primary): primary actions, active nav dot, detection tags, chart lines, icon accents on light surfaces.
- **Deep Optical Blue** (primary-strong): hover state of primary buttons only.
- **Signal Sky** (signal-sky): the primary's role on midnight surfaces: detection brackets, icons, label dots and focus rings on dark.

### Secondary
- **Event Amber** (event-amber): flagged events only: restricted-zone outlines, event brackets, "for review" chips. Always paired with an icon and text.

### Neutral
- **Cool Canvas** (canvas): page ground for most sections, inner panels inside white cards.
- **Surface White** (surface): navigation, hero/intro ground, light cards.
- **Mist Blue** (soft-blue) / **Pale Mist** (soft-blue-2): tonal card ground (KChat) and placeholder frames; AI message bubbles.
- **Graphite Ink** (ink): headlines, body, dark buttons. **Slate** (ink-2): secondary text. **Fog Slate** (ink-3): meta labels.
- **Hairline** (hairline): 1px dividers and outlines.
- **Midnight** family (night, night-2, night-3, night-line, night-ink, night-ink-2): dark chapters, nested dark panels, their dividers and text.

### Named Rules
**The Amber Means Attention Rule.** Amber never decorates. It appears only where something needs a human's review, and never without an icon and words.

**The One Blue Rule.** Optical Blue is the only saturated hue in the UI chrome. Photography may carry other colours; components do not.

## Typography

**Display Font:** Manrope Variable (with system-ui fallback)
**Body Font:** Manrope Variable
**Label/Mono Font:** none; readouts use Manrope with tabular numerals.

**Character:** One geometric-humanist family across every role. Hierarchy comes from size and tracking, not from mixing faces; medium weight (500) keeps display type calm rather than shouting.

### Hierarchy
- **Display** (500, fluid, 1.08, -0.045em): the hero headline only. 40px on mobile, about 73px at 1440px; past 1440px it grows faster (+240 × --g), reaching about 109px on a 1920×950 screen and 124px at 1920×1080, capped at 128px and at 11.5svh so tall copy never pushes the visual out.
- **Hero lead / hero body / hero button**: the hero's supporting line, description and buttons scale on the same curve (22px / 16px / 15px at 1440px). Everywhere else, the fixed ramp below holds up to 1440px; past that every fixed size grows by var(--g) (size + size × --g, where --g = clamp(0px, (100vw − 1440px) / 3200, 0.3px)), so text is about 15% larger at 1920px and at most 30% larger.
- **Headline** (500, 48px → 32px, 1.15, -0.04em): section headings, often split across two balanced lines.
- **Title** (500, 28px, 1.2, -0.03em): product names, card and item titles (22–44px depending on card scale).
- **Body** (400, 16px, 1.6): paragraphs at 44–52ch measure; lead paragraphs at 17–20px.
- **Label** (500–600, 12px, +0.01em, sentence case): meta labels, section labels, captions.
- **Readout** (600, tabular numerals): sensor values, timestamps, counts inside product demos.

### Named Rules
**The Sentence Case Rule.** No uppercase tracking-heavy labels. Labels stay sentence case at 12px.

**The Tabular Data Rule.** Any number that updates or aligns (time, sensor value, count) uses tabular numerals.

## Layout

12-column grid, gutters clamp(16px, 1.1vw, 28px), max width 2560px. Outer padding is 20px mobile / 32px tablet / calc(clamp(12px, 1.6vw, 40px) + 24px) desktop (about 48px at 1440, 55px at 1920), so every section edge lines up with the nav and the hero copy at any width. Headings (h2/h3/lead), section spacing and the Industries gallery height keep scaling with the viewport past 1440px. The hero is the one exception: a fluid full-width canvas (margins clamp(12px, 1.6vw, 40px), no max-width below 2560px), 760–1120px tall on desktop (fitted to the viewport below the nav), with copy in the upper half and the live landscape owning the lower half. The 3D camera reads where the copy ends and frames the core just below it. On wide screens the nav aligns 24px inside the hero edge. Section openers use an asymmetric split: heading across columns 1–7, a short supporting paragraph aligned to the bottom in columns 9–12. Bento grids are deliberately unequal (7/5 with a two-row lead card). Sections are spaced 96px (mobile) to clamp(120px, 8.33vw, 176px) on desktop, with more space above a heading than below it. On mobile every grid collapses to one column; product previews keep their aspect ratio and hide secondary labels via container queries rather than shrinking text.

## Elevation & Depth

Mostly flat. Depth is created by tonal layering (canvas → white → mist, midnight → night-2 → night-3) and by photography. Shadows are rare, soft and offset.

### Shadow Vocabulary
- **Primary lift** (`0 1px 2px rgb(16 19 24 / .12), 0 6px 16px -6px rgb(36 89 207 / .55)`): primary button only.
- **Card hover** (`0 24px 48px -28px rgb(16 19 24 / .35)`): bento cards on hover, with a 4px rise.
- **Floating panel** (`0 1px 2px rgb(16 19 24 / .06), 0 12px 32px -16px rgb(36 89 207 / .35)`): a white demo panel set on a tonal card.

### Named Rules
**The Flat-At-Rest Rule.** Surfaces carry no shadow at rest; elevation is either a hairline or a tonal step, never both plus a shadow.

## Shapes

Soft geometric corners on a strict ladder: 4px for detection labels, 10px for inner tiles, 14px for media frames inside cards, 20px for cards, 24px for feature containers (hero, demo shell, final CTA), full pills for every control and chip. The **viewfinder bracket**, four 1.5px corner strokes (10–22px long), frames detections, featured imagery and placeholders. Circles appear as icon wells and as thin concentric lens rings in dark sections.

## Components

### Buttons
- **Shape:** full pill (999px), 48px tall (44px compact).
- **Primary:** Optical Blue fill, white 15px/600 text, optional 32px "orb" holding an arrow-up-right icon.
- **Hover / Focus:** fill deepens; the orb's arrow exits top-right and re-enters (0.55s expo-out). Focus: 2px blue outline, 3px offset.
- **Dark:** Graphite Ink fill (nav "Contact Us"). **Ghost:** translucent white with a 1px inner ink line. **Light:** white on midnight, orb turns blue.

### Arrow Links
- 15px/600 text plus a 28px outlined circle; on hover the underline draws in from left and the circle fills blue. Used for "Learn More", "Discover KEKAMA".

### Chips
- **Style:** 30px pills, 5% ink tint (white tint on dark), 15px blue icon + 13px label. Purely descriptive, not interactive.

### Cards / Containers
- **Corner Style:** 20px cards, 24px feature containers.
- **Background:** one tone per card (white, mist blue, or midnight) to differentiate siblings without borders.
- **Shadow Strategy:** flat at rest; Card hover lift on pointer devices.
- **Internal Padding:** 32px desktop, 20px mobile.

### Navigation
- White sticky bar, 76px; logo left, five centred 14.5px links in Slate, active link in Ink with a 4px blue dot beneath; a hairline appears once scrolled. Mobile: 44px outlined menu button opening a full-screen white sheet with 28px links on hairline rows.

### Detection Overlay (signature)
- Viewfinder brackets (white on light photos, Signal Sky on CCTV, Event Amber for events) with a two-part label: white or sky ID block + blue or dark tag block, 10–10.5px/650. Zones are dashed polygons with a 14–16% tint. HUD chips are 26px dark pills. Always accompanied by an "Illustrative" demo tag.

### Demo Tag
- 24px pill, 11px/600, white (or 8% white on dark) reading "Illustrative interface" / "Illustrative product demonstration". Mandatory on every simulated product UI.

### Expanding Gallery
- Desktop: five photo panels in a row; the active one grows (flex 3.4) with an 0.9s expo ease, reveals its description, tags and viewfinder bracket; inactive panels desaturate. Mobile: stacked, all expanded.

## Do's and Don'ts

### Do:
- **Do** frame product imagery and demos with viewfinder brackets and real annotations.
- **Do** label every simulated interface as illustrative.
- **Do** alternate light and midnight chapters to pace long pages.
- **Do** use exponential ease-out (cubic-bezier(0.16, 1, 0.3, 1)) from visible defaults; respect prefers-reduced-motion.
- **Do** leave honest, designed placeholders ("To be confirmed", "Partner logo", "Case study in preparation") where real content is pending.

### Don't:
- **Don't** invent metrics, customer or partner logos, testimonials or contact details.
- **Don't** use gradient text, decorative glassmorphism or stock "handshake" imagery.
- **Don't** use amber for anything that is not a flagged event.
- **Don't** add uppercase tracked kickers above headings; the brief's three section labels are the only labels.
- **Don't** box every feature in a card; use hairline-divided lists for feature sets.
