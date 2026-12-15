---
name: Structural Industrial B2B System
colors:
  surface: '#0b141d'
  surface-dim: '#0b141d'
  surface-bright: '#313a44'
  surface-container-lowest: '#060f18'
  surface-container-low: '#141c25'
  surface-container: '#18202a'
  surface-container-high: '#222b34'
  surface-container-highest: '#2d363f'
  on-surface: '#dae3f0'
  on-surface-variant: '#d7c3ae'
  inverse-surface: '#dae3f0'
  inverse-on-surface: '#28313b'
  outline: '#9f8e7a'
  outline-variant: '#524534'
  surface-tint: '#ffb955'
  primary: '#ffc880'
  on-primary: '#452b00'
  primary-container: '#f5a623'
  on-primary-container: '#644000'
  inverse-primary: '#835500'
  secondary: '#c4c6cd'
  on-secondary: '#2e3036'
  secondary-container: '#44474d'
  on-secondary-container: '#b3b5bc'
  tertiary: '#a2dfb6'
  on-tertiary: '#00391f'
  tertiary-container: '#87c39c'
  on-tertiary-container: '#145132'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffddb4'
  primary-fixed-dim: '#ffb955'
  on-primary-fixed: '#291800'
  on-primary-fixed-variant: '#633f00'
  secondary-fixed: '#e1e2e9'
  secondary-fixed-dim: '#c4c6cd'
  on-secondary-fixed: '#191c21'
  on-secondary-fixed-variant: '#44474d'
  tertiary-fixed: '#b2f1c7'
  tertiary-fixed-dim: '#97d4ac'
  on-tertiary-fixed: '#002110'
  on-tertiary-fixed-variant: '#135132'
  background: '#0b141d'
  on-background: '#dae3f0'
  surface-variant: '#2d363f'
typography:
  display:
    fontFamily: Plus Jakarta Sans
    fontSize: 56px
    fontWeight: '800'
    lineHeight: 64px
    letterSpacing: -0.03em
  display-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 38px
    fontWeight: '800'
    lineHeight: 44px
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.025em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 30px
    letterSpacing: -0.015em
  title:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: -0.005em
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0.005em
  label-eyebrow:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.12em
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-sm: 1rem
  gutter-lg: 2rem
  margin: 1.5rem
  margin-sm: 1rem
  margin-lg: 3rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

The design system establishes a high-precision, architectural identity tailored for enterprise construction, engineering, and heavy industrial services. It pairs structural strength with modern executive clarity. 

The aesthetic is grounded in modern industrial precision: clean engineered geometry, balanced contrast, strict planar alignments, and utilitarian accents inspired by technical drafting and heavy civil engineering. The experience evokes absolute structural dependability, operational scale, and architectural discipline. High-contrast typography, hairline framing, and deliberate safety amber highlights project institutional authority without sacrificing modern digital ergonomics.

## Colors

The palette balances stark industrial materials with high-visibility hazard cues and architectural drafting tones, now optimized for an immersive dark mode environment:

- **Primary Accent (`#F5A623` - Construction Amber / Safety Gold):** Reserved for primary calls-to-action, key performance metrics, focus rings, progress trackers, and critical alerts. Never used for large passive backgrounds.
- **Secondary / Structural Charcoal (`#171A1F`):** Represents steel frameworks, heavy stone, and industrial carbon. Powers headers, structural toolbars, dark architectural footer blocks, and primary editorial typography.
- **Tertiary / Field Green (`#3C7654`):** Represents environmental engineering, completed site milestones, and system operational health.
- **Neutral Canvas (`#12161C`) & Surface (`#1A2028`):** Immersive dark mode foundation. Dark surfaces raise functional panels and modules against the deep background.
- **Muted Slate (`#626B76`):** Secondary informational copy, metadata, and passive technical labels.
- **Borders (`#2A2F37`):** Precision hairlines that emulate architectural blueprint grids and structural seams in dark mode.

## Typography

The typographic hierarchy establishes clear structural ordering through a dual-type foundation:

- **Headlines & Structural Display (Plus Jakarta Sans):** Geometric, solid, and authoritative. Headings use tight letter-spacing and substantial weights (`600` to `800`) to evoke heavy engineering plates and cast signage.
- **Body & Data Copy (Inter):** Neutral, utilitarian, and optimized for dense technical documentation, material specs, and complex operational dashboards.
- **Eyebrow Badges & Metric Annotations (`label-eyebrow`):** Always rendered in full uppercase with `+0.12em` tracking to recall technical CAD blueprints, steel grade stamps, and site classification codes.

## Layout & Spacing

The layout philosophy follows a strict technical grid inspired by architectural drafting:

- **Grid Model:** Desktop views employ a fluid 12-column layout bounded by a maximum container width of `1440px`. Tablet collapses to an 8-column layout, and mobile reflows into a single or 4-column system.
- **Horizontal & Vertical Rhythm:** Layouts adhere to an 8px modular baseline. Spacing tokens strictly determine spatial offsets, column gutters, and container paddings.
- **Architectural Partitions:** Large modules use 1px solid dividers (`#2A2F37`) running along grid lines to visually organize high-density data, asset fleets, and project timelines.

## Elevation & Depth

Visual hierarchy relies on structural planes and sharp hairline borders rather than heavy ambient blurs in this dark mode environment:

- **Foundation (Canvas):** The base viewport sits on `#12161C`.
- **Level 1 (Cards, Modules, Sidebars):** `#1A2028` surfaces bounded by a crisp `1px solid #2A2F37` border. Elevation is achieved via planar separation rather than shadow, keeping surfaces architectural and grounded.
- **Level 2 (Hover States, Floating Panels, Popovers):** Maintains the `1px solid #2A2F37` boundary with an engineered micro-shadow: `0 4px 12px -2px rgba(0, 0, 0, 0.4), 0 2px 4px -1px rgba(0, 0, 0, 0.2)`.
- **Level 3 (Modals, Overlays, Command Palettes):** Framed with a prominent hairline border and backed by an institutional shadow: `0 16px 32px -8px rgba(0, 0, 0, 0.6), 0 4px 8px -2px rgba(0, 0, 0, 0.4)`. Backdrops use `#12161C` at 70% opacity with a subtle `2px` lens blur.
- **Dark Structural Sections (Navbars, Footers, Telemetry):** Solid `#171A1F` background with `#2A2F37` internal hairline borders.

## Shapes

The system enforces tight, controlled curvature (`roundedness: 1`). Elements have a baseline border-radius of `0.25rem` (4px), scaling to `0.5rem` (8px) on larger container boundaries. 

Circles and pills are strictly prohibited for structural UI elements (such as cards, dialogs, and inputs). The only exception is technical status indicator dots and minimal live telematics pings. Sharp 90-degree internal joints and minimal 4px external radii emphasize architectural masonry, cut steel, and engineered components.

## Components

### Buttons
- **Primary:** Solid Safety Amber (`#F5A623`) with Deep Charcoal text (`#171A1F`), font weight `600`, 4px radius, and an invisible inset border. Hover shifts to `#D98F18`. Active state shifts to `#BF7B0F`. Focus uses a 2px offset ring in `#F5A623`.
- **Secondary (Structural Dark):** `#171A1F` background with `#FFFFFF` text. Hover transitions to `#2A2F37`.
- **Tertiary (Architectural Outline):** `#1A2028` background, 1px border in `#2A2F37`, `#FFFFFF` text. Hover applies `#2A2F37` background and `#FFFFFF` border.

### Badges & Eyebrows
- Compact rectangular chips with 2px radius and 1px border.
- Neutral badges use `#1A2028` background, `#2A2F37` border, and `#9BA3AF` uppercase text.
- Critical badges use a Safety Amber dark tint (`#2E220F`), `#F5A623` border, and `#FCD385` text.
- Operational success badges use `#11241A` background, `#3C7654` border, and `#97D4AC` text.

### Form Inputs & Selects
- Inputs feature `#1A2028` fill, 1px border in `#2A2F37`, 4px radius, and 44px standard height for touch/field accessibility.
- Text uses `#FFFFFF` at 15px. Placeholder text is `#626B76`.
- Focus state switches the border directly to `#FFFFFF` with a 1px outline in `#F5A623`.
- Technical prefix/suffix blocks (e.g., units like `sq ft`, `t`, `kN`) use a `#12161C` background with an internal vertical hairline divider.

### Checkboxes & Radio Buttons
- Checkboxes: 18x18px squares with 2px radius and 1.5px border in `#626B76`. Checked state fills with `#F5A623` and displays a crisp dark checkmark.
- Radio buttons: 18x18px circles with 1.5px border in `#626B76`. Selected state features an interior `#F5A623` dot.

### Cards & Data Panels
- Background `#1A2028` encased in a 1px `#2A2F37` border.
- Header bars within cards can feature an optional bottom hairline divider separating title/action items from data grids.
- Hoverable cards transition the border to `#FFFFFF` with the Level 2 shadow.

### Tables & Specification Lists
- Structural table rows alternate with a subtle hover state (`#1A2028` elevated to `#222831`).
- Headers are sticky, set in `#FFFFFF` on `#12161C` with uppercase `label-eyebrow` typography and a 1px bottom border.
- Numeric columns use tabular font settings (`font-variant-numeric: tabular-nums`).