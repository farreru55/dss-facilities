---
version: alpha
name: Apple Minimal
description: A restrained, high-clarity consumer system with crisp typography, generous whitespace, and one vivid blue action color.
colors:
  primary: "#0071E3"
  secondary: "#1D1D1F"
  tertiary: "#0066CC"
  neutral: "#FFFFFF"
  surface: "#F5F5F7"
  on-surface: "#1D1D1F"
  muted: "#656565"
  border: "#D2D2D7"
  accent-1: "#ACACAC"
  accent-2: "#B62B3E"
  accent-3: "#F5796C"
  error: "#D92D20"
typography:
  headline-display:
    fontFamily: "SF Pro Display"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 60px
    letterSpacing: -0.28px
  headline-lg:
    fontFamily: "SF Pro Display"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 60px
    letterSpacing: -0.28px
  headline-md:
    fontFamily: "SF Pro Display"
    fontSize: 34px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "SF Pro Display"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: 0px
  body-lg:
    fontFamily: "SF Pro Display"
    fontSize: 21px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 0.231px
  body-md:
    fontFamily: "SF Pro Display"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-sm:
    fontFamily: "SF Pro Display"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "SF Pro Text"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-md:
    fontFamily: "SF Pro Text"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-sm:
    fontFamily: "SF Pro Text"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.01em
  nav-sm:
    fontFamily: "SF Pro Text"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 16px
  xl: 24px
  full: 9999px
spacing:
  xs: 4px
  sm: 12px
  md: 20px
  lg: 54px
  xl: 64px
  gutter: 24px
  section: 80px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: "11px 21px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.neutral}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: "11px 21px"
    height: "44px"
  button-secondary:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: "11px 21px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: "11px 21px"
    height: "44px"
  button-link:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.none}"
    padding: "0px"
  card:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: "24px"
  input:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
---

# Apple Minimal

## Overview
This system is clean, editorial, and highly restrained, with a premium consumer-tech feel. It relies on large, confident typography, expansive whitespace, and a single bright blue action color to keep the interface calm and easy to scan. The tone is professional but approachable, with just enough warmth from subtle neutrals and occasional seasonal accents.

## Colors
- **Primary (#0071E3):** The signature Apple blue used for primary calls to action, active links, and emphasis. It should feel crisp, energetic, and unmistakably interactive.
- **Secondary (#1D1D1F):** The main ink color for headlines, navigation, and body copy. It creates strong contrast without looking harsh black.
- **Tertiary (#0066CC):** A slightly deeper link/action blue used for hover states and text links when a more subdued interaction is needed.
- **Neutral (#FFFFFF):** The dominant base used for page backgrounds, cards, and button fills in outline treatments.
- **Surface (#F5F5F7):** A soft off-white layer for section backgrounds, subtle panels, and low-emphasis UI framing.
- **On-surface (#1D1D1F):** The default readable text color on light backgrounds; functionally aligned with the secondary ink.
- **Muted (#656565):** Supporting gray for secondary messaging, fine print, and less prominent navigation or metadata.
- **Border (#D2D2D7):** A light divider color for hairline strokes, outlined buttons, and input boundaries.
- **Accent-1 (#ACACAC):** A neutral supporting tone for chrome, subdued product details, or less dominant illustration elements.
- **Accent-2 (#B62B3E):** A rich warm accent that can support seasonal or promotional imagery without overtaking the palette.
- **Accent-3 (#F5796C):** A soft warm accent for playful product art, decorative highlights, or holiday-themed visuals.
- **Error (#D92D20):** Reserved for validation and destructive actions; it should remain rare to preserve the system’s calm tone.

## Typography
The system uses SF Pro Display for most editorial content, giving headings and paragraphs a unified, refined look. SF Pro Text is reserved for buttons and compact interface labels where slightly denser, utility-oriented shaping improves legibility.

Headlines use medium-bold weight rather than heavy black, which keeps the page elegant instead of loud. `headline-display`, `headline-lg`, and `headline-md` should feel spacious and highly legible, with a subtle negative letter spacing on larger sizes to tighten optical balance.

Body text stays regular weight with generous line height for smooth reading. `body-lg` is used for hero subtitles and promotional statements, while `body-md` and `body-sm` support secondary content and denser product details.

Labels and navigation copy should remain understated, with no forced uppercase treatment. If small utility text appears, prefer modest tracking rather than dramatic letter-spacing so the interface stays soft and premium.

## Layout
The layout is centered, fluid, and strongly hierarchical, with broad horizontal whitespace and vertically stacked content blocks. Major sections are allowed to breathe; there is no sense of dense dashboard-style packing.

Use a generous section rhythm built around `section` spacing, with smaller internal gaps using `xs`, `sm`, and `md`. Hero areas should feel especially open, with text centered under imagery and clear separation between action rows.

Navigation and promotional bars are thin and content-first, while primary marketing sections sit in large full-width bands with soft surface changes. Cards and smaller modules should keep consistent interior padding rather than relying on heavy outer framing.

## Elevation & Depth
The interface is mostly flat and relies on contrast, spacing, and tonal shifts instead of pronounced shadows. Depth is created by section background changes, crisp typography hierarchy, and thin borders rather than layered elevation.

Shadows should be minimal or absent in standard UI. When depth is needed, use subtle tonal separation and the `border` color before introducing any noticeable shadow treatment.

## Shapes
The shape language is very rounded for interactive elements, especially pills and buttons. Rounded corners should feel friendly and polished rather than geometric or sharp.

Use `rounded.full` for primary and secondary buttons, and `rounded.md` to `rounded.lg` for cards, inputs, and utility surfaces. The overall feel is soft, modern, and approachable, with circle-like radii on controls and restrained rounding elsewhere.

## Components
Buttons are highly polished pills with comfortable horizontal padding and a 44px target height. Primary buttons use `button-primary` with a filled blue background, white text, and no visible shadow; they should read as the main action on the page. Secondary buttons use `button-secondary` with a white fill and blue text, paired with a light border or outline feel. Link-style actions should use `button-link`, remaining text-only and visually lightweight.

Button hover states should be subtle rather than dramatic. Prefer slight tonal changes like `button-primary-hover` and `button-secondary-hover` instead of scale, shadow, or heavy color shifts. Keep button labels clear and concise, matching the site’s minimal call-to-action style.

Cards should remain clean, white, and low-noise. Use `card` for product tiles or content panels with generous padding, soft rounding, and minimal decoration. Avoid strong borders unless needed for separation against a similarly light background.

Inputs should feel understated and accessible, with a simple white field, soft border, and rounded corners. Use `input` for search, form, or sign-up fields; it should never dominate the page or introduce heavy chrome.

Chips and tags should be compact and neutral. Use `chip` with a soft surface background and small text for filters, categories, or supplemental metadata. Keep them visually quieter than buttons so they do not compete with primary actions.

## Do's and Don'ts
- Do keep typography large, clean, and highly legible, especially for hero headlines.
- Do use one primary blue for major actions and links to preserve brand consistency.
- Do preserve generous whitespace between stacked sections and around centered hero content.
- Do prefer flat, tonal separation over heavy shadows or decorative containers.
- Don't introduce multiple competing accent colors in the UI chrome.
- Don't use sharp corners on core actions or inputs when the system clearly favors pills and soft rounding.
- Don't crowd sections with dense grids or tight line lengths; the experience should feel open.
- Don't make buttons visually loud with gradients, shadows, or oversized borders.