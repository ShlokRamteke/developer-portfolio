---
name: Shlok Ramteke Portfolio — Latent Vector Cartography
description: Spatial deep-tech engineering portfolio anchored by a live Three.js GLSL shader terrain, volcanic obsidian surfaces, solar amber kinetic peaks, and ice cobalt vector contours.
colors:
  primary: "#ff7e36"
  primary-bright: "#ff975c"
  primary-deep: "#ff631a"
  primary-soft: "rgba(255, 126, 54, 0.14)"
  secondary: "#62b6ff"
  secondary-soft: "rgba(98, 182, 255, 0.12)"
  status-live: "#34d399"
  void-bg: "#06070b"
  obsidian-surface: "#0c1019"
  panel-translucent: "rgba(12, 16, 25, 0.78)"
  border-ghost: "rgba(232, 238, 250, 0.09)"
  border-subtle: "rgba(232, 238, 250, 0.14)"
  text-primary: "#f2f5fa"
  text-prose: "#c4cde0"
  text-secondary: "#b4bfd4"
  text-slate: "#9aa4b8"
  text-muted: "#7f8ca6"
  text-dim: "#5d6880"
typography:
  display:
    fontFamily: "'Bricolage Grotesque', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.85rem, 7vw, 5.6rem)"
    fontWeight: 800
    lineHeight: 0.94
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "'Bricolage Grotesque', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.875rem, 3.2vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  title:
    fontFamily: "'Bricolage Grotesque', system-ui, -apple-system, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  body:
    fontFamily: "'Manrope', system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "normal"
  button:
    fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.03em"
  label:
    fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.03em"
rounded:
  sm: "0.375rem"
  md: "0.5rem"
  full: "9999px"
spacing:
  sm: "0.75rem"
  md: "1.5rem"
  lg: "3rem"
  section-y: "6rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.void-bg}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0.82rem 1.5rem"
  button-secondary:
    backgroundColor: "rgba(12, 16, 25, 0.72)"
    textColor: "{colors.text-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.8rem 1.35rem"
  spatial-plate:
    backgroundColor: "{colors.panel-translucent}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: "1.5rem"
---

# Design System: Shlok Ramteke Portfolio — Latent Vector Cartography

## Overview

**Creative North Star: "Latent Vector Cartography"**

This portfolio treats the browser viewport as an active Three.js GLSL topographic observatory. Beneath smoked, translucent slate plates, a continuous FBM shader terrain, 2,200 depth-reactive particles, and a geodesic orbital core respond in real time to pointer forces, scroll velocity, and active section focus.

The aesthetic rejects generic neon-cyan terminal clichés and identical icon-card grids. Hierarchy is driven by bold sculptural display typography, asymmetric spatial splits, calibrated ghost borders, and warm Solar Amber accents paired with cool Ice Cobalt vector isolines.

**Key Characteristics:**
- Continuous full-bleed Three.js WebGL shader terrain with anti-aliased vector contour lines and pointer wake physics.
- Smoked translucent obsidian plates (`rgba(12, 16, 25, 0.78)`) framed by 1px ghost borders.
- Warm Solar Amber primary kinetic focus balanced against Ice Cobalt telemetry and Signal Mint live status.
- Strict WCAG 2.2.2 motion pause/play control and automatic `prefers-reduced-motion` static framing.

## Colors

Dark volcanic obsidian establishes high-contrast depth so luminous WebGL contours and bone-white typography stay crisp without glare.

### Primary
- **Solar Amber** (`#ff7e36`): Kinetic peaks, cursor ripple energy, primary action borders, active section highlights, and deployment CTA links.

### Secondary
- **Ice Cobalt** (`#62b6ff`): Topographic survey grid lines, vector coordinate readouts, domain icons, and repository links.

### Tertiary
- **Signal Mint** (`#34d399`): Live deployment status pills and production availability indicators.

### Neutral
- **Volcanic Void** (`#06070b`): Root canvas background and WebGL horizon fog.
- **Smoked Observatory Slate** (`#0c1019` / `rgba(12, 16, 25, 0.78)`): Translucent spatial plates and navigation containers.
- **Ghost Grid Hairline** (`rgba(232, 238, 250, 0.09)`): Resting architectural 1px plate borders and section dividers.
- **Bone White** (`#f2f5fa`): Primary display headings and high-contrast titles.
- **Mist Slate** (`#b4bfd4`): Primary body copy and descriptions.
- **Horizon Muted** (`#7f8ca6`): Telemetry labels, stack version tags, and secondary captions.

### Named Rules
**The Ghost Calibration Rule.** Resting UI plates stay anchored with subtle 1px ghost borders (`rgba(232, 238, 250, 0.09)`); Solar Amber (`#ff7e36`) and Ice Cobalt (`#62b6ff`) illuminate only active states, telemetry peaks, and interactive focus.

## Typography

**Display Font:** Bricolage Grotesque (with `system-ui, -apple-system, sans-serif` fallback)
**Body Font:** Manrope (with `system-ui, -apple-system, sans-serif` fallback)
**Label/Mono Font:** JetBrains Mono (with `ui-monospace, SFMono-Regular, monospace` fallback)

**Character:** Sculptural grotesque display proportions with tight negative tracking create unmistakable architectural authority above clean humanist body prose and tabular-numeral telemetry.

### Hierarchy
- **Display** (`800`, `clamp(2.75rem, 6.8vw, 5.4rem)`, `0.96`): Hero identity (`SHLOK RAMTEKE`) anchored directly above the 3D terrain.
- **Headline** (`700`, `clamp(1.875rem, 3.2vw, 2.25rem)`, `1.15`): Section headings (`h2`) paired with a 72px amber-to-cobalt hairline rule, never preceded by eyebrow kickers.
- **Title** (`700`, `1.25rem`, `1.3`): Card, project, and domain headings.
- **Body** (`400`, `1rem`, `1.65`): Descriptions, engineering outcomes, and project narratives.
- **Label** (`500`, `0.75rem`, `1.4`, `0.03em` tracking): Telemetry readouts, timestamps, tech stack tags, and action controls using `tabular-nums`.

### Named Rules
**The Zero-Eyebrow Rule.** Section and hero headings carry their own authority through scale and weight—never place small uppercase kicker labels above `h1` or `h2` headings.

## Layout

Content sits inside a centered `max-w-6xl` (`72rem`) container floating above the fixed Three.js WebGL stage (`z-0`), with generous vertical rhythm (`py-24` / `96px`) and horizontal breathing room (`px-6 md:px-12 lg:px-16`).

- **Asymmetric Composition:** Hero splits 8/4 columns (editorial stack + shader preset deck on the left, spatial operator plate on the right); flagship project `CipherForm` spans a 12-column split (7/5) above a 2-column grid for remaining deployments.
- **Interactive Filtering:** Capabilities provide an instant domain tab switcher (`All Domains`, `Agentic AI`, `RAG`, `Full-Stack`, `Cloud`) above a 2-column matrix.

## Elevation & Depth

Depth combines real-time 3D WebGL perspective behind the DOM with translucent backdrop-blurred plates (`backdrop-filter: blur(14px)`) and pointer-tracked CSS 3D tilt (`perspective: 1100px`).

### Shadow Vocabulary
- **Spatial Plate Rest** (`0 22px 55px -20px rgba(0, 0, 0, 0.72), 0 4px 16px -4px rgba(0, 0, 0, 0.5)`): Separates translucent plates from the moving terrain below.
- **Spatial Plate Hover** (`0 28px 68px -18px rgba(0, 0, 0, 0.85), 0 8px 28px -8px rgba(255, 126, 54, 0.18)`): Reinforces forward Z-axis lift during pointer tilt.

### Named Rules
**The Depth-Legibility Rule.** Text-bearing plates always apply translucent slate backing (`rgba(12, 16, 25, 0.78)`) and `blur(14px)` so moving Three.js particles never compromise body contrast.

## Shapes

- **Corner Radii:** Crisp 6px (`0.375rem`) on buttons, inputs, and inner tiles; 8px (`0.5rem`) on primary spatial plates; full pills (`9999px`) strictly for live status indicators.
- **Borders:** Uniform 1px solid strokes everywhere; never use multi-pixel colored left/right accent bars.

## Components

### Buttons
- **Shape:** Subtle architectural rounding (`0.375rem`).
- **Primary:** Solid Solar Amber gradient (`#ff7e36` to `#ff631a`), `1px` `#ff975c` border, `#06070b` bold JetBrains Mono label, `-2px` vertical lift and warm shadow glow on hover.
- **Secondary:** Smoked slate fill (`rgba(12, 16, 25, 0.72)`), `1px` subtle border, transitions to `#62b6ff` border and text on hover.

### Spatial Plates & 3D Tilt Cards
- **Corner Style:** `0.5rem` radius.
- **Background:** `rgba(12, 16, 25, 0.78)` with `blur(14px)`.
- **Behavior:** Tracks cursor position (`--pointer-x`, `--pointer-y`) for subtle `rotateX`/`rotateY` perspective tilt and radial amber specular sheen; disabled automatically when 3D motion is paused or reduced-motion is preferred.

### Navigation Dock
- **Structure:** Fixed top bar transitioning from transparent at `y=0` to frosted obsidian (`rgba(6, 7, 11, 0.84)`) on scroll, featuring active spring indicator, `Pause 3D` / `Play 3D` motion control, `Top` shortcut, and `Connect` action.

### Inputs & Transmission Console
- **Style:** `rgba(6, 7, 11, 0.72)` fill, `1px` subtle border, `0.375rem` radius, `caret-color: #ff7e36`.
- **Focus:** Border shifts to `#ff7e36` with `2px solid #ff7e36` focus-visible ring (`3px` offset).

## Do's and Don'ts

### Do:
- **Do** keep continuous Three.js motion paired with the visible `Pause 3D` / `Play 3D` toggle and `prefers-reduced-motion` support.
- **Do** preserve `1px` hairline ghost borders (`rgba(232, 238, 250, 0.09)`) and translucent plate backing above the WebGL stage.
- **Do** reserve `JetBrains Mono` (`tabular-nums`) for telemetry, coordinates, timestamps, stack tags, and code-level controls.

### Don't:
- **Don't** add gradient text fills, eyebrow kickers above headings, or multi-pixel left/right card borders.
- **Don't** revert to flat `#00e6ff` cyan-on-black terminal tropes or identical uniform card grids.
- **Don't** render full-page motion without an accessible static state or reduced-motion override.
