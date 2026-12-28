---
name: "Gateway of CIS"
description: "Executive corporate design system for Gateway of CIS, blending institutional Swiss typography, deep emerald-teal and brushed gold brand accents extracted from the Gateway of CIS mark, and neutral editorial surfaces."
---

## Overview

Gateway of CIS is a cross-border business, trade, healthcare, and education bridge connecting India with Uzbekistan, Kyrgyzstan, and the wider CIS corridor. The design system conveys institutional conglomerate authority—calm, precise, and dependable—through disciplined Swiss typographic hierarchy, generous whitespace, crisp 1px structural borders, and realistic editorial photography.

All visual decisions reject generic SaaS tropes: strictly no glowing gradients, no glassmorphism, no backdrop blurs, no neon accents, and no cartoon icons.

## Colors

The palette is anchored by the two brand hues extracted directly from the Gateway of CIS emblem—**Deep Emerald Teal** (`#084A4A`) as the dominant primary action and anchor color, and **Brushed Corridor Gold** (`#C8A260`) used sparingly (5–10%) for subtle accents, active tags, and editorial dividers—paired with timeless neutral surfaces.

- **Primary (`#084A4A`)**: Dominant brand color from the emblem, used for primary CTAs, key highlights, and high-contrast institutional anchor bands.
- **Secondary (`#C8A260`)**: Secondary emblem gold, used sparingly for small accents, eyebrow indicators, active tags, and subtle dividers.
- **Neutral Editorial Surfaces**: Pure White (`#FFFFFF`) primary canvas, Soft Neutral Off-White (`#F7F7F5`) alternate bands, Deep Charcoal Ink (`#141517`) for sharp headings and dark contrast sections, Muted Graphite (`#55585E`) for body copy, and crisp 1px borders (`#E4E4E0`).

```yaml
colors:
  primary: "#084A4A"
  on-primary: "#FFFFFF"
  primary-hover: "#0A5E5E"
  primary-deep: "#063636"
  on-primary-deep: "#FFFFFF"
  primary-container: "#E9F3F2"
  on-primary-container: "#084A4A"
  secondary: "#C8A260"
  on-secondary: "#141517"
  secondary-muted: "#8A6A2E"
  secondary-container: "#FFEED8"
  on-secondary-container: "#422C00"
  surface: "#FFFFFF"
  on-surface: "#141517"
  surface-alt: "#F7F7F5"
  on-surface-alt: "#141517"
  surface-dark: "#141517"
  on-surface-dark: "#FFFFFF"
  surface-dark-elevated: "#1E2024"
  on-surface-dark-elevated: "#FFFFFF"
  on-surface-muted: "#55585E"
  on-dark-muted: "#B8BCC2"
  outline: "#E4E4E0"
  outline-dark: "#2A2D32"
  success: "#1B6B46"
  on-success: "#FFFFFF"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

A clean geometric sans-serif pairing balances executive authority with tabular precision: **Schibsted Grotesk** drives display and section headlines with tight negative tracking, **IBM Plex Sans** handles body copy and UI labels, **JetBrains Mono** anchors tabular numeric indices and HS codes, and **Newsreader** (italic) provides subtle editorial contrast.

```yaml
typography:
  display-xl:
    fontFamily: "Schibsted Grotesk"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 62px
    letterSpacing: -1.4px
  display-xl-mobile:
    fontFamily: "Schibsted Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.6px
  display-lg:
    fontFamily: "Schibsted Grotesk"
    fontSize: 42px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.9px
  display-lg-mobile:
    fontFamily: "Schibsted Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Schibsted Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.6px
  headline-md:
    fontFamily: "Schibsted Grotesk"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.3px
  headline-sm:
    fontFamily: "Schibsted Grotesk"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.1px
  body-lg:
    fontFamily: "IBM Plex Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "IBM Plex Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "IBM Plex Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "IBM Plex Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "IBM Plex Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.8px
  label-sm:
    fontFamily: "IBM Plex Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 1.0px
```

## Layout & Spacing

Designed for a **1440px Desktop** canvas with a centered `1280px` content grid (`80px` outer margins on 1440px, collapsing cleanly on smaller viewports). A strict `8px` spacing scale governs vertical band rhythm (`80px`–`96px` section padding) and component internals.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-md: 72px
  section-lg: 96px
  page-x: 64px
```

## Elevation & Depth

Hierarchy is established through **flat tonal band alternation** (`#FFFFFF` → `#F7F7F5` → `#063636` / `#141517`) and **crisp 1px structural borders** (`#E4E4E0` on light, `#2A2D32` on dark). Avoid drop shadows, frosted glass, and decorative blurs. Overlays on editorial photography use solid charcoal scrims for guaranteed text legibility.

## Shapes

Architectural, disciplined corner radii: sharp-edged buttons and cards (`6px`–`12px`) paired with full pill geometry (`9999px`) reserved strictly for compact quick-action tags.

```yaml
rounded:
  none: 0px
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are crisp, understated, and strictly limited to `transform`, `opacity`, and color properties. Interactive hover states resolve within `150ms`, while accordion disclosures ease smoothly over `220ms`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  accordion-toggle:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone**: Institutional, direct, and verifiable. Avoid hype or buzzwords ("seamlessly", "reimagine", "elevate").
- **Capitalisation**: Uppercase with tight tracking for major editorial display headlines and numbered section eyebrows (`01 / WHO WE ARE`); sentence case for body copy, form labels, and descriptions.
- **Numbers & Metrics**: All KPIs, response SLAs (`2-Hr`, `48-Hr`), and index numbers (`01`–`05`) use `tabular-nums`.
- **Actions**: Clear, outcome-oriented verbs (`Submit Inquiry`, `Explore Verticals`, `Browse Product Shelf`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
