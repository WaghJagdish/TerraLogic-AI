---
name: Deep-Tech Naturalism
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#bbcabf'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#86948a'
  outline-variant: '#3c4a42'
  surface-tint: '#4edea3'
  primary: '#4edea3'
  on-primary: '#003824'
  primary-container: '#10b981'
  on-primary-container: '#00422b'
  inverse-primary: '#006c49'
  secondary: '#7bd0ff'
  on-secondary: '#00354a'
  secondary-container: '#00a6e0'
  on-secondary-container: '#00374d'
  tertiary: '#ffb95f'
  on-tertiary: '#472a00'
  tertiary-container: '#e29100'
  on-tertiary-container: '#523200'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#6ffbbe'
  primary-fixed-dim: '#4edea3'
  on-primary-fixed: '#002113'
  on-primary-fixed-variant: '#005236'
  secondary-fixed: '#c4e7ff'
  secondary-fixed-dim: '#7bd0ff'
  on-secondary-fixed: '#001e2c'
  on-secondary-fixed-variant: '#004c69'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  hero-metric:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  data-label:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.05em
  hero-metric-mobile:
    fontFamily: Space Grotesk
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  container-max: 1440px
---

## Brand & Style

This design system merges the precision of high-performance computing with the organic resilience of the natural world. It is tailored for advanced ecological monitoring, climate tech, and data-heavy geospatial platforms. The aesthetic, "Deep-Tech Naturalism," evokes a sense of "digital forest bathing"—calm, authoritative, and profoundly technical.

The visual style is characterized by **Glassmorphism**, using multi-layered translucency to suggest depth and atmospheric perspective. Surfaces are not solid blocks but filtered portals. The "Pulse" animation serves as the system's heartbeat, providing a soft, rhythmic glow to verified data points to indicate live, healthy system states. Minimalist borders define structure without clutter, ensuring the focus remains on high-fidelity data visualization.

## Colors

The palette is anchored by **Dark Slate**, providing a deep, nocturnal foundation that reduces eye strain and allows accents to vibrate. **Forest Green** is the primary driver for action, representing growth, ecological health, and success. 

- **Primary (Forest Green):** Used for primary CTAs, active toggles, and positive data trends.
- **Secondary (Sky Blue):** Used for informational overlays and secondary data sets.
- **Tertiary (Amber):** Reserved for warnings or biological alerts.
- **Neutral (Slate):** Various opacities of slate are used to build the glass layers.

## Typography

The typography system balances technical rigor with editorial elegance. 

- **Hero Metrics:** Utilize **Space Grotesk** at heavy weights. The geometric, futuristic apertures of the glyphs emphasize a cutting-edge technological feel.
- **Data-Heavy Displays:** **Geist** is used for body copy and complex data tables for its extreme clarity and "developer-grade" precision.
- **System Labels:** **JetBrains Mono** is employed for labels, coordinates, and status codes, reinforcing the "Deep-Tech" narrative through a monospaced, technical aesthetic.

## Layout & Spacing

This design system uses a **Fluid Grid** model based on an 8px spacing scale, ensuring harmony between geometric components.

- **Desktop:** 12-column grid with 24px gutters. Content is housed in "Glass" containers that span 4, 6, or 8 columns depending on data density.
- **Map Overlays:** Control panels use fixed-width (320px) glass sidebars or floating clusters with 12px internal padding.
- **Mobile:** 4-column grid with 16px margins. Overlays transition to bottom-sheets to maintain thumb-reachability in field environments.

## Elevation & Depth

Depth is conveyed through **Backdrop Blurs** rather than traditional heavy shadows.

1. **Level 0 (Base):** Dark Slate (#0F172A).
2. **Level 1 (Cards/Panels):** 70% opacity Slate with a 12px backdrop blur and a 1px border of `rgba(255,255,255,0.05)`.
3. **Level 2 (Modals/Popovers):** 85% opacity Slate with a 20px backdrop blur and a subtle outer glow of `rgba(16, 185, 129, 0.1)` when related to primary actions.

**Pulse Animation:** Verified data points use a CSS keyframe animation that scales a low-opacity Forest Green ring (0% to 150%) to indicate active data streams.

## Shapes

The shape language is **Soft** but structured. Standard components use a 0.25rem (4px) radius to maintain a professional, high-tech edge. Larger card containers and map overlays use `rounded-lg` (8px) to feel more integrated with organic data visualizations. Buttons and chips are never fully rounded (pills); they maintain a disciplined, architectural silhouette.

## Components

### Buttons & Inputs
- **Primary Action:** Solid Forest Green (#10B981) with white text. On hover, a subtle inner glow intensifies.
- **Dark Mode Inputs:** Backgrounds are set to `rgba(15, 23, 42, 0.5)` with a 1px border. Focus states use a 1px Forest Green border and a soft outer glow.

### Sleek Cards
- Cards feature a "Glass" effect. The background is a semi-transparent slate. Shadows are extremely diffused (0px 4px 20px) with a 5% opacity black tint to ground them against the dark background.

### Map-Specific Control Overlays
- Floating control units for maps are styled as "Atmospheric Pods." They use high backdrop blur (16px+) and monospaced typography for coordinates and zoom levels. Controls are separated by hair-line dividers (1px, 5% white).

### Data Points
- **Verified Markers:** Circular points with a constant "Pulse" ring. The color of the pulse reflects the status (Forest Green for healthy/verified).