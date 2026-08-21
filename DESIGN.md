---
name: Shlok Ramteke Portfolio
description: Minimalist deep-tech engineering workspace with precision dark mode, muted obsidian surfaces, and sharp cyan luminescence.
colors:
  primary: "#00e6ff"
  primary-glow: "rgba(0, 230, 255, 0.4)"
  secondary: "#0096ff"
  neutral-bg: "#0a0a0a"
  neutral-surface: "#0d0d0d"
  neutral-surface-alt: "#0f0f0f"
  neutral-border: "#1a1a1a"
  neutral-border-subtle: "#1f1f1f"
  neutral-border-active: "#2b2b2b"
  text-primary: "#e8e8e8"
  text-secondary: "#b8b8b8"
  text-muted: "#8f8f8f"
  text-dim: "#666666"
  status-success: "#22c55e"
  status-warning: "#eab308"
  status-error: "#ef4444"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'Courier New', Courier, monospace"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "normal"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "normal"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "'Courier New', Courier, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.05em"
rounded:
  none: "0px"
  sm: "2px"
  md: "4px"
  lg: "8px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  xxl: "48px"
  section: "80px"
components:
  button-primary:
    backgroundColor: "{colors.neutral-surface}"
    textColor: "{colors.primary}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.neutral-surface-alt}"
    textColor: "{colors.primary}"
  card-default:
    backgroundColor: "{colors.neutral-surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.none}"
    padding: "24px"
  badge-status:
    backgroundColor: "{colors.neutral-bg}"
    textColor: "{colors.text-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
---

# Design System: Shlok Ramteke Portfolio

## Overview

**Creative North Star: "The Deep Tech Lab"**

The visual language is an ultra-clean, minimalist engineering environment engineered for extreme signal density and architectural clarity. It replaces generic marketing tropes with a disciplined, low-noise dark canvas where every pixel communicates system health, precision, and verified technical execution.

Surfaces sit on a void obsidian plane (`#0a0a0a`), layered with subtle matte slabs (`#0d0d0d`) and defined by crisp 1px hairline wireframes (`#1a1a1a`). Electric laser cyan (`#00e6ff`) acts as the singular high-energy luminescence vector—reserved strictly for telemetry, live system status, interactive focus, and progress indicators. Monospace typography punctuates technical metadata, timestamps, and section headers, anchoring the aesthetic in serious systems engineering.

**Key Characteristics:**
- **Sleek & Restrained:** Matte dark surfaces with surgical luminescence rather than uncontrolled neon flood.
- **Wireframe Precision:** 1px hairline borders define modular boundaries and spatial structure.
- **Monospace Telemetry:** Technical metadata, headers, and badges use structured code-like typography.
- **Interactive Statefulness:** Hover and focus states trigger instant border luminescence and subtle upward lift.

## Colors

The palette balances a deep obsidian canvas with sharp laser cyan luminescence and neutral slate typography.

### Primary
- **Laser Cyan** (`#00e6ff`): The core accent and luminescent vector. Used for active system indicators, section highlight underlines, primary action borders, progress meters, and key telemetry.
- **Laser Cyan Glow** (`rgba(0, 230, 255, 0.4)`): Ambient glow and radial backdrop mesh beneath primary hero headers.

### Secondary
- **Cyber Cobalt** (`#0096ff`): Secondary depth gradient and subtle multi-agent network node highlight.

### Neutral
- **Void Obsidian** (`#0a0a0a`): The root background canvas plane.
- **Substrate Carbon** (`#0d0d0d`): Primary container and card surface background.
- **Terminal Slate** (`#0f0f0f`): Secondary card background and terminal console backdrop.
- **Wireframe Zinc** (`#1a1a1a`): Default 1px dividing lines and quiet card borders.
- **Subtle Grid Border** (`#1f1f1f`): Active card border at rest.
- **Active Grid Border** (`#2b2b2b`): Metadata badge borders and elevated container outlines.
- **Terminal White** (`#e8e8e8`): Primary text foreground for high legibility.
- **Steel Gray** (`#b8b8b8`): Secondary descriptive text and body copy.
- **Dim Carbon** (`#8f8f8f`): Monospace metadata, labels, and timestamps.
- **Muted Steel** (`#666666`): Footer build labels and quiet system stamps.

### Status
- **Operational Green** (`#22c55e`): Live running service status and healthy process indicators.
- **Warning Amber** (`#eab308`): Initializing service state and warm telemetry.
- **Alert Crimson** (`#ef4444`): Terminal error indicators and critical stop indicators.

### Named Rules
**The Luminescence Rarity Rule.** Laser cyan (`#00e6ff`) must cover ≤8% of any viewport. Its power comes from high contrast against the void obsidian plane; flooding backgrounds in cyan destroys its signal value.
**The Hairline Boundary Rule.** All surface separation occurs through 1px wireframe borders (`#1a1a1a` or `#1f1f1f`) and subtle background shifts (`#0a0a0a` vs `#0d0d0d`), never through heavy drop shadows.

## Typography

**Display Font:** System Sans (`-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif`)
**Body Font:** System Sans (`-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif`)
**Label / Mono Font:** System Monospace (`'Courier New', Courier, ui-monospace, Menlo, Monaco, monospace`)

**Character:** Technical, utilitarian, and scannable. Clean sans-serif handles fast human reading for long descriptions, while monospace delivers crisp telemetry and machine-like precision for headers and metadata.

### Hierarchy
- **Display** (Bold 700, `clamp(2.5rem, 5vw, 3.75rem)`, line-height 1.1): Hero headline introducing identity and engineering focus.
- **Headline** (Medium 500, `1.5rem` / `24px`, line-height 1.3, monospace): Section headers accompanied by an animated 1px cyan indicator line.
- **Title** (Medium 500, `1.125rem` / `18px`, line-height 1.4): Card titles, project names, and module headers.
- **Body** (Regular 400, `0.875rem` / `14px` or `1rem` / `16px`, line-height 1.6, text `#b8b8b8`): Descriptive project details, experience outcomes, and overview copy.
- **Label / Code** (Medium 500, `0.75rem` / `12px`, letter-spacing `0.05em`, monospace, text `#8f8f8f` or `#00e6ff`): Badges, stack pills, timestamps, and terminal telemetry.

### Named Rules
**The Monospace Anchor Rule.** Every major section title and structural metadata label must render in monospace font (`font-mono`) to preserve the engineering console feel.

## Layout

The spatial model relies on a centered 72rem (`1152px` / `max-w-6xl`) structural grid with generous vertical rhythm (`py-20` / `80px`) and distinct section divider borders (`border-b border-[#1a1a1a]`).

- **Grid Architecture:** Multi-column layouts use standard 2-column or 3-column CSS grids (`grid md:grid-cols-2 lg:grid-cols-3 gap-6`).
- **Section Padding:** Consistent horizontal breathing room (`px-6 md:px-12 lg:px-20`) across all standard viewports.
- **Density:** High-density scannability inside cards (`p-6` to `p-8`) paired with spacious separation between thematic sections.

## Elevation & Depth

Depth is established strictly through **tonal layering and border luminescence**, rather than floating drop shadows.

- **At Rest:** Flat surfaces (`#0d0d0d`) sit directly above the base canvas (`#0a0a0a`) with 1px dark borders (`#1f1f1f`).
- **On Hover:** Interactive cards shift their border color toward cyan (`hover:border-[#00e6ff]/60`), elevate subtly (`translateY(-2px)`), and emit a soft ambient cyan glow (`box-shadow: 0 10px 30px rgba(0, 230, 255, 0.1)`).
- **Background Depth:** Subtle, slow-moving blurred radial gradients (`blur(120px)`) create deep ambient atmospheric luminescence behind the hero section.

### Named Rules
**The Flat-By-Default Rule.** Surfaces remain flat and flush at rest. Elevation and luminescence activate exclusively as a response to user interaction or active system state.

## Shapes

- **Form Language:** Sharp geometric architecture with subtle edge softening.
- **Corner Radii:** Rectangular / zero-radius (`0px`) on main section blocks, cards, and primary action buttons; micro-radii (`2px` to `4px`) on badges and input fields; full circular (`9999px`) exclusively for status indicator dots.
- **Borders:** Consistent 1px solid stroke across all containers and dividers.

## Components

### Section Header
- **Structure:** Monospace title in `#e8e8e8` (`text-2xl font-mono`) with a responsive animated underline indicator (`h-[1px] bg-[#00e6ff]`).
- **Motion:** Fade-in from left (`x: -20` to `0`) with underline expanding to `80px`.

### Project & Service Cards
- **Background:** `#0d0d0d` / `#0f0f0f` with 1px border (`#1f1f1f`).
- **Padding:** `24px` (`p-6`) on mobile, `32px` (`p-8`) on desktop.
- **Hover State:** Border shifts to `rgba(0, 230, 255, 0.6)`, surface elevates `-2px`, and an animated cyan hairline accent traces the interaction.
- **Tags & Stack:** Monospace pill chips with `#111` background and `#2b2b2b` border.

### Timeline Experience Log
- **Structure:** Vertical left hairline indicator (`w-[2px] bg-[#00e6ff]/70`) with interactive timeline node dot (`h-3 w-3`).
- **Content:** Monospace timestamp chip, company name, role, and bulleted engineering impact outcomes.

### Interactive Buttons & Action Links
- **Primary:** Dark substrate fill (`#0d0d0d`), 1px cyan-tinted border, monospace uppercase text, hover lift with cyan glow.
- **Secondary / External Link:** Ghost container with icon rotation (`rotate-45` on hover) and text color shift to `#00e6ff`.

### Terminal Console
- **Structure:** Top window controls (red, yellow, green status dots) over `#0f0f0f` container.
- **Text:** Typewriter output in `#00e6ff` with blinking cursor block (`animate-pulse`).

## Do's and Don'ts

### Do:
- **Do** use 1px wireframe borders (`#1a1a1a`, `#1f1f1f`) to structure content and define component boundaries.
- **Do** reserve Laser Cyan (`#00e6ff`) for high-signal elements: active states, live indicators, key badges, and interactive hovers.
- **Do** use monospace typography for technical metadata, timestamps, tech stack tags, and section headers.
- **Do** ensure all interactive elements have responsive hover states (border shift, subtle lift, or indicator expansion).

### Don't:
- **Don't** use generic SaaS purple or blue gradients, bubbly pill cards, or decorative stock illustrations.
- **Don't** apply heavy blurred drop shadows on resting surfaces—rely on tonal contrast and wireframe borders.
- **Don't** use gimmicky retro terminal clutter (green-on-black CRT scanlines or unreadable wall-of-text layouts).
- **Don't** use bright background colors or light mode surfaces that break the dark deep-tech atmosphere.
