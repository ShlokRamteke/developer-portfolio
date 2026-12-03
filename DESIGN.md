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

<!-- impeccable:design-map -->
Name: Shlok Ramteke Portfolio — Latent Vector Cartography
Colors: primary: primary #ff7e36; secondary: secondary #62b6ff; tertiary: status-live #34d399; neutral: void-bg #06070b; neutral: obsidian-surface #0c1019; neutral: text-primary #f2f5fa
Fonts: Bricolage Grotesque (display, headline, title); Manrope (body); JetBrains Mono (button, label)
Spacing: sm 0.75rem, md 1.5rem, lg 3rem, section-y 6rem
Radius: sm 0.375rem, md 0.5rem, lg 0.75rem, full 9999px
North Star: "Latent Vector Cartography"
Rules:
- The Ghost Calibration Rule. Resting UI plates stay anchored with subtle 1px ghost borders (`rgba(232, 238, 250, 0.09)`); Solar Amber (`#ff7e36`) and Ice Cobalt (`#62b6ff`) illuminate only active states, telemetry highlights, and interactive focus.
- The Zero-Eyebrow Rule. Section and hero headings carry their own authority through scale and weight—never place small uppercase kicker labels above `h1` or `h2` headings.
- The Depth-Legibility Rule. Text-heavy containers apply smoked obsidian translucent backing (`rgba(12, 16, 25, 0.78)`) and `blur(14px)`, while unboxed hero metadata strips pair hairline dividers with dark text-shadows (`0 2px 14px rgba(6, 7, 11, 0.95)`) so wireframe peaks nev...
Elevation:
- Spatial Plate Rest: 0 22px 55px -20px rgba(0, 0, 0, 0.72), 0 4px 16px -4px rgba(0, 0, 0, 0.5)
- Spatial Plate Hover: 0 28px 68px -18px rgba(0, 0, 0, 0.85), 0 8px 28px -8px rgba(255, 126, 54, 0.18)
Don't:
- Don't add gradient text fills, eyebrow kickers above `h1`/`h2` headings, or thick left/right border bars.
- Don't place boxed widget clutter inside the open hero whitespace meant for the live 3D terrain.
- Don't render custom pixel font-size overrides off the documented Tailwind scale (`0.75rem` / `0.8125rem` / `0.875rem` / `1rem`+).
Do:
- Do keep continuous Three.js motion paired with the visible `Pause 3D` / `Play 3D` toggle and `prefers-reduced-motion` support.
- Do preserve `1px` hairline ghost borders (`rgba(232, 238, 250, 0.09)`) and translucent smoked-slate backing (`blur(14px)`) on content plates.
- Do reserve `JetBrains Mono` (`tabular-nums`) for telemetry, indices, dates, tech pills, and controls.
- Do frame project screenshots inside uncropped containers (`object-contain` on `#06070b`) so full application previews remain intact.
Full: .impeccable/design-full.md (read a section when you need its detail)
