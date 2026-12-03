---
name: Shlok Ramteke Portfolio — Latent Vector Cartography
description: Spatial deep-tech engineering portfolio anchored by a live Three.js GLSL shader terrain, 6-station 3D camera flight, volcanic obsidian plates, and solar amber kinetic peaks.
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
  text-secondary: "#c4cde0"
  text-muted: "#9aa4b8"
  text-dim: "#7f8ca6"
  text-placeholder: "#5d6880"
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
    fontWeight: 600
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
  lg: "0.75rem"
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
    padding: "0.78rem 1.25rem"
  button-secondary:
    backgroundColor: "rgba(12, 16, 25, 0.72)"
    textColor: "{colors.text-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0.78rem 1.15rem"
  spatial-plate:
    backgroundColor: "{colors.panel-translucent}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: "1.5rem"
---

# Design System: Shlok Ramteke Portfolio — Latent Vector Cartography

## Overview

**Creative North Star: "Latent Vector Cartography"**

This portfolio frames the browser viewport as an interactive Three.js GLSL topographic observatory. Beneath smoked, translucent slate plates and unboxed editorial typography, a live WebGL FBM shader terrain, depth-reactive particle field, and orbital geodesic core respond continuously to cursor wake physics, station transitions, and optional 6-station spline camera flight.

The visual system rejects generic cyan-on-black terminal tropes, redundant boxes in the hero, and uniform card grids. Hierarchy relies on sculptural grotesque display type, an unobstructed hero canvas anchoring an inline editorial proof strip, frosted depth plates with 1px ghost borders, and warm Solar Amber accents paired with cool Ice Cobalt survey isolines.

**Key Characteristics:**
- Continuous full-bleed Three.js GLSL terrain paired with a 6-station 3D camera flight and compact floating spline minimap on desktop.
- Smoked translucent obsidian plates (`rgba(12, 16, 25, 0.78)`) with `blur(14px)`, `1px` ghost borders, and cursor-tracked 3D perspective tilt.
- Unboxed hero editorial typography and inline **Now & Proof** strip so the live 3D terrain breathes behind the opening viewport.
- Accessible motion controls (`Pause 3D` / `Play 3D`, `Auto-Fly 3D`) and automatic `prefers-reduced-motion` static fallbacks.

## Colors

Volcanic obsidian backgrounds keep contrast high so luminous amber peaks, vector contours, and bone-white typography read effortlessly over real-time 3D geometry.

### Primary
- **Solar Amber** (`#ff7e36`): Kinetic shader peaks, primary action gradients (`#ff7e36` to `#ff631a`), active navigation/tab borders, heading rules, carets, and focus rings.

### Secondary
- **Ice Cobalt** (`#62b6ff`): Topographic wireframe isolines, spline paths on the minimap, hover borders on plates and secondary buttons, and coordinate highlights.

### Tertiary
- **Signal Mint** (`#34d399`): Live deployment badges and online engineering availability dots.

### Neutral
- **Volcanic Void** (`#06070b`): Root canvas fill, preview frame backdrop, and WebGL depth fog.
- **Smoked Observatory Slate** (`#0c1019` / `rgba(12, 16, 25, 0.78)`): Translucent floating plates, navigation dock, and selector cards.
- **Ghost Grid Hairline** (`rgba(232, 238, 250, 0.09)`): Resting 1px plate strokes and section dividers.
- **Bone White** (`#f2f5fa`): Display headings, project titles, and active labels.
- **Moonstone Prose** (`#c4cde0`): Narrative copy, hero bio, and descriptions.
- **Muted Slate** (`#9aa4b8`): Navigation resting text, form labels, and metadata captions.

### Named Rules
**The Ghost Calibration Rule.** Resting UI plates stay anchored with subtle 1px ghost borders (`rgba(232, 238, 250, 0.09)`); Solar Amber (`#ff7e36`) and Ice Cobalt (`#62b6ff`) illuminate only active states, telemetry highlights, and interactive focus.

## Typography

**Display Font:** Bricolage Grotesque (with `system-ui, -apple-system, sans-serif` fallback)
**Body Font:** Manrope (with `system-ui, -apple-system, sans-serif` fallback)
**Label/Mono Font:** JetBrains Mono (with `ui-monospace, SFMono-Regular, monospace` fallback)

**Character:** Sculptural grotesque proportions with tight negative tracking deliver immediate architectural presence above crisp humanist prose and tabular-numeral monospace telemetry.

### Hierarchy
- **Display** (`800`, `clamp(2.85rem, 7vw, 5.6rem)`, `0.94`, `-0.03em`): Hero identity (`SHLOK RAMTEKE`) anchored directly over the 3D terrain.
- **Headline** (`700`, `clamp(1.875rem, 3.2vw, 2.25rem)`, `1.15`, `-0.03em`): Section headings paired with a 72px amber-to-cobalt underline rule.
- **Title** (`700`, `1.25rem`, `1.3`, `-0.02em`): Deployment titles, company cards, and capability cluster titles.
- **Body** (`400`, `1rem`, `1.65`): Descriptions, system narratives, and engineering outcomes.
- **Label** (`500`, `0.75rem`, `1.4`, `0.03em`): Monospace stack pills, station indices, coordinates, and navigation controls using `tabular-nums`.

### Named Rules
**The Zero-Eyebrow Rule.** Section and hero headings carry their own authority through scale and weight—never place small uppercase kicker labels above `h1` or `h2` headings.

## Layout

Content lives inside centered `max-w-6xl` (`72rem`) bands above the fixed WebGL canvas (`z-0`), transitioning between 6 spline-linked flight stations (`Identity` through `Contact`) on desktop (`lg+`) while collapsing cleanly to vertical scroll flow on touch viewports and reduced motion.

- **Hero Split (`SystemHeader`):** Asymmetric `7/5` (`lg:grid-cols-12`) split pairing unboxed editorial headings, primary actions, and a single-row 4-column **Now & Proof** strip (`NOW`, `PREV`, `IIT`, `SHIPPED`) against a right-hand portrait monolith.
- **Skills Constellation (`Capabilities`):** Domain filter pills above an interactive SVG node-and-thread constellation diagram connected by animated dashed vectors, replacing generic static badge grids.
- **Live Systems (`RunningServices`):** `8/4` showcase pairing a tilted, uncropped (`object-contain`) project viewport on the left with a numbered 5-deployment rail (`01`–`05`) on the right.

## Elevation & Depth

Depth layers a live 3D perspective terrain behind frosted DOM plates (`backdrop-filter: blur(14px)`) and pointer-tracked CSS 3D tilt (`perspective: 1100px`) with subtle warm radial sheen on hover.

### Shadow Vocabulary
- **Spatial Plate Rest** (`0 22px 55px -20px rgba(0, 0, 0, 0.72), 0 4px 16px -4px rgba(0, 0, 0, 0.5)`): Anchors frosted containers clearly above the animated wireframe grid.
- **Spatial Plate Hover** (`0 28px 68px -18px rgba(0, 0, 0, 0.85), 0 8px 28px -8px rgba(255, 126, 54, 0.18)`): Adds warm Z-axis depth during interactive hover tilt.

### Named Rules
**The Depth-Legibility Rule.** Text-heavy containers apply smoked obsidian translucent backing (`rgba(12, 16, 25, 0.78)`) and `blur(14px)`, while unboxed hero metadata strips pair hairline dividers with dark text-shadows (`0 2px 14px rgba(6, 7, 11, 0.95)`) so wireframe peaks never compromise contrast.

## Shapes

- **Corner Radii:** Crisp 6px (`0.375rem`) on buttons, inputs, and inner frames; 8px–12px (`0.5rem`–`0.75rem`) on spatial plates and portrait containers; full pills (`9999px`) strictly for live availability badges and the compact `FlightMinimap` dock.
- **Borders:** Uniform `1px` solid hairline strokes everywhere; never use heavy colored side accents or nested double borders.

## Components

Frosted obsidian surfaces keep resting visual weight minimal while amber kinetic gradients and cobalt outline transitions reward direct interaction.

### Buttons
- **Shape:** Architectural `6px` (`0.375rem`) corners with `JetBrains Mono` labels.
- **Primary:** Warm Solar Amber linear gradient (`#ff7e36` to `#ff631a`), `1px` `#ff975c` stroke, dark `#06070b` bold label, `-2px` upward hover lift and warm amber shadow glow.
- **Secondary:** Smoked obsidian fill (`rgba(12, 16, 25, 0.72)`), `1px` subtle border, shifting to Ice Cobalt (`#62b6ff`) border and foreground on hover.

### Spatial Plates & Project Selector Rail
- **Corner Style:** `8px` (`0.5rem`) on `RunningServices` and `Contact` containers; `12px` (`0.75rem`) on hero portrait monolith.
- **Background:** `rgba(12, 16, 25, 0.78)` with `blur(14px)` and cobalt border highlight on hover; active rails shift to soft Solar Amber (`rgba(255, 126, 54, 0.13)`) fill and amber border.

### Navigation Dock & Flight Minimap
- **Navigation Dock:** Fixed top bar frosted on scroll (`rgba(6, 7, 11, 0.84)`), spring-animated active indicator (`activeSpatialNav`), `Pause 3D` toggle, and `Connect` shortcut.
- **Flight Minimap:** Fixed bottom-right compact pill (`lg+` only) visualizing the 6-station spline curve in SVG with live camera position dot, station popover switcher, and step arrows.

### Inputs & Contact Console
- **Style:** Deep void field (`rgba(6, 7, 11, 0.72)`), `1px` border (`rgba(232, 238, 250, 0.12)`), `0.375rem` radius, amber caret (`#ff7e36`).
- **Focus:** Smooth border transition to `#ff7e36` paired with a global `2px solid #ff7e36` focus-visible ring (`3px` offset).

## Do's and Don'ts

### Do:
- **Do** keep continuous Three.js motion paired with the visible `Pause 3D` / `Play 3D` toggle and `prefers-reduced-motion` support.
- **Do** preserve `1px` hairline ghost borders (`rgba(232, 238, 250, 0.09)`) and translucent smoked-slate backing (`blur(14px)`) on content plates.
- **Do** reserve `JetBrains Mono` (`tabular-nums`) for telemetry, indices, dates, tech pills, and controls.
- **Do** frame project screenshots inside uncropped containers (`object-contain` on `#06070b`) so full application previews remain intact.

### Don't:
- **Don't** add gradient text fills, eyebrow kickers above `h1`/`h2` headings, or thick left/right border bars.
- **Don't** place boxed widget clutter inside the open hero whitespace meant for the live 3D terrain.
- **Don't** render custom pixel font-size overrides off the documented Tailwind scale (`0.75rem` / `0.8125rem` / `0.875rem` / `1rem`+).
