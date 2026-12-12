# Visual Production Bible — bradleymatera.dev

Working title: **The Workshop Journal** — painterly retro-futurism applied to a
professional technology portfolio.

Reference: `reference/diner-reference.png` (Bailey's diner — supplied original
illustration). This document translates its *artistic language* into a reusable
production system for the whole site. Art style ≠ subject matter: we borrow the
craft, not the diner.

---

## 1. Core artistic principles

1. **A moment from a larger world.** Every graphic implies more environment
   than it shows — cropped compositions, off-frame light sources, props that
   look used rather than displayed.
2. **Crafted, not filtered.** Painterliness lives in geometry, linework,
   texture and lighting — not in a post-process grain slapped on flat renders.
3. **Functional first, atmospheric second.** A recruiter must read the page in
   30 seconds. Illustration rewards the next 20 minutes; it never gates it.
4. **Real materials.** Painted steel ≠ plastic. Paper ≠ rubber. Each material
   class below has distinct shading rules. Never apply generic grunge.
5. **Honest 3D.** Interactive geometry is real Three.js. Static artwork is
   pre-rendered from real NPR scenes (same pipeline) — never a screenshot of
   something pretending to be 3D.
6. **HTML is the content.** No essential text, navigation or data baked into
   images. Art is layered around accessible markup.

## 2. Shape language

The reference runs on **soft, weighted forms**: rounded bodies with believable
mass, slightly exaggerated proportions, hand-wobbled contours.

- **Forms:** rounded but not bubbly — think enamel appliances, cast bakelite
  knobs, riveted steel panels. Corner radius is *irregular*: favor 6–12px with
  occasional flattened edges over uniform 16px "card" rounding.
- **Proportion:** ~10–15% exaggeration on hero objects (chunkier than real,
  never cartoon-flat).
- **Detail:** rivets, seams, vents, bezels, hanging tags, folded edges —
  mechanical detail at the silhouette level, painterly detail inside it.
- **Anti-pattern:** perfect circles, uniform border-radius grids, drop-shadow
  card stacks.

## 3. Color system

Sampled from the reference image (quantized) plus the brief's direction.
Roles are split: **environment palette** (artwork) vs **interface palette**
(text/surfaces) — coordinated, not identical.

### Sampled reference palette

| Hex | Role in reference |
|---|---|
| `#0f0b0a` | deepest warm shadow |
| `#2a2420` | dark wood / interior shadow |
| `#393630` | olive-neutral dark |
| `#4f554c` | sage-olive mid shadow |
| `#5d7d7d` | desaturated teal (forms in cool light) |
| `7a795d` | dusty olive |
| `#89b084` | sage green (skin/highlights) |
| `a5965d` | burnished amber-brass (warm counter light) |
| `7acc99`–`7fecb3` | mint-lit surfaces |
| `5cafd3` | mid cyan (neon-lit forms) |
| `3982ba` | petroleum blue (sign shadow side) |
| `77e3d7` | electric cyan (neon core) |

### Interface tokens (light mode, primary)

| Token | Value | Use |
|---|---|---|
| `--color-page-bg` | `#f2ede3` | aged parchment — warmer than current ivory |
| `--color-surface` | `#faf7f0` | warm ivory panel |
| `--color-surface-alt` | `#e8e0d1` | recycled paper |
| `--color-text` | `#1d2430` | midnight graphite ink |
| `--color-text-subtle` | `#4a4f43` | olive-grey secondary ink |
| `--color-border` | `#c9bfa9` | parchment edge |
| `--color-border-strong` | `#6b6249` | pencil-line strong |
| `--color-accent` | `#1e5f6e` | petroleum teal — primary action |
| `--color-accent-secondary` | `#3982ba` | petrol blue |
| `--color-accent-warm` | `#b06a2a` | burnished copper — highlights, CTAs secondary |
| `--color-signal` | `#a8342e` | signal red — errors, rare emphasis |
| `--color-link` | `#1e5f6e` | petroleum teal |
| `--color-focus` | `#b06a2a` | copper focus ring |
| `--color-emissive` | `#77e3d7` | electric cyan — ONLY as literal light (screen glow, neon, LED accents). Never as body text or large fills. |

### Interface tokens (dark mode)

| Token | Value |
|---|---|
| `--color-page-bg` | `#14181f` midnight graphite |
| `--color-surface` | `#1c232e` |
| `--color-surface-alt` | `#232c3a` |
| `--color-text` | `#f0e9db` warm ivory |
| `--color-text-subtle` | `#b8b2a2` |
| `--color-border` | `#3a4556` |
| `--color-accent` | `#7fd4c9` lifted teal |
| `--color-accent-warm` | `#d99a55` |
| `--color-emissive` | `#77e3d7` same rule |

Contrast targets: all body text ≥ 7:1 (AAA) on its surface; interactive
accents ≥ 4.5:1. Verified values must be checked with the repo's
`scripts/contrast-check.js` pattern before shipping.

### Environment/artwork palette

Deeper and moodier than interface: `#0f0b0a`–`#2a2420` shadow bases,
`#5d7d7d`/`#4f554c` mid forms, `#89b084`/`#7acc99` warm-lit greens,
`a5965d`/`#b06a2a` copper-amber lights, `77e3d7` emissive cyan cores,
`#c9bfa9` parchment props, `a8342e` signal accents.

## 4. Lighting model

The reference's signature is **warm key / cool neon fill**:

- Key light: warm amber (`#ffb46b`-ish illumination) from upper-left or
  practical sources (lamps, windows).
- Fill/rim: cool cyan (`#77e3d7`) from signage and screens — always a *source*,
  never ambient wash.
- Deep warm shadow (`#0f0b0a`–`#2a2420`) in occluded areas; shadows stay warm,
  highlights can be cool.
- Atmospheric depth: background layers desaturate and lift toward teal-grey.
- Emissive surfaces: screens/signs get quantized glow bands + subtle bloom —
  controlled, not cyberpunk haze.

## 5. Materials library

| Material | Shading rule |
|---|---|
| Painted metal | 3-band cel shading + painted edge highlights + sparse wear at contact points |
| Copper/brass | warm specular band, selective oxidation (teal tinge in recesses) |
| Glass | mostly opaque-painted reflections, transparent only where it reads |
| Wood | painted grain strokes, warm value range, worn edges |
| Paper | fiber texture, warm ivory base, visible fold/edge darkness |
| Screens | emissive teal/green glyphs on dark glass, slight banded glow, bezel frame |
| Fabric | painted fold bands, stitch linework |
| Rubber/bakelite | broad soft highlight, no sparkle, dark saturated base |

Texture rule: **hand-painted look = directional stroke variation**, produced
by SVG `feTurbulence`+`feDisplacementMap` filters or painted texture maps —
never photographic noise overlays at full opacity.

## 6. Linework

- Contour lines are **hand-drawn dark ink** (`#1d2430` at 60–80% opacity in
  light scenes, lighter in dark scenes), weight 1.5–3px with taper.
- Lines wobble subtly (SVG path jitter or displacement) — never geometrically
  perfect strokes on illustrated objects.
- Interior detail lines lighter than silhouettes.
- UI linework (dividers, frames) uses the same ink hand: `stroke-dasharray`
  sketches, `feTurbulence`-warped straight rules, corner ticks like taped
  journal pages.

## 7. Typography

Current stack: Space Grotesk headings + Inter body — generic SaaS. New stack:

| Role | Typeface | License |
|---|---|---|
| Display / wordmark | **Fraunces** (variable, SOFT axis) | OFL — self-host via @nsource-variable/fraunces |
| Editorial headings | Fraunces normal ops | same |
| Body / UI | **Atkinson Hyperlegible** | OFL — accessibility-designed, humanist, non-generic |
| Technical / code / labels | **IBM Plex Mono** | OFL |
| Environmental signage | hand-lettered SVG (script, engraved caps) | drawn in-repo |

Fraunces carries the retro warmth (its "old style" + SOFT axis echoes the
reference's hand-painted signage); Atkinson keeps body text honest and
maximally legible; Plex Mono anchors the technical-instrument feel for
labels, data, captions and code.

Custom lettering: "Bradley Matera" wordmark drawn as SVG (script-caps hybrid
nodding to the neon sign's hand lettering) — used in the site header and
footer, not as a font glyph.

## 8. Iconography (3 tiers)

- **Tier 1 — micro-icons (16–32px):** hand-authored stroke SVGs in the ink
  style — single weight, squared-with-wobble geometry, shared 24px grid.
  Inventory: nav items, external-link, download, mail, github, calendar,
  tag, check, arrow.
- **Tier 2 — category symbols (48–96px):** small illustrated objects with
  2–3 tone bands + ink contours — a retro terminal (projects), stacked server
  + cloud form (cloud/AWS), a gear-terminal hybrid (automation/AI), a bound
  journal (articles), an enamel badge (certifications), a drafting tool
  (skills), a switchboard (contact).
- **Tier 3 — environmental assets:** larger illustrated props integrated into
  layouts — the hero workshop terminal array, archive shelf, instrument
  panels, hanging tag dividers, taped-paper frames.

All three tiers share: ink contour weight, warm/cool lighting logic, material
library, and the same emissive-cyan rule for lit elements.

## 9. 3D production pipeline

No Blender on this machine. Real 3D is produced with **Three.js procedural
geometry + custom NPR shaders**:

- `GradientMap` toon shading (3-tone ramps per material class, per §5)
- `OutlinePass`-style inverted-hull contours for ink outlines
- Painted texture maps generated procedurally (Canvas2D stroke noise →
  CanvasTexture) — directional strokes, not noise
- Emissive screens: emissive material + quantized glow, point light w/ falloff
- Warm key + cyan rim light rig matching §4

**Two output modes from the same scene code:**
1. **Live** — lazy-loaded, IntersectionObserver-paused, reduced-motion single
   frame, pixel-ratio ≤2, full dispose (existing `FolioScene` pattern).
2. **Pre-rendered** — headless Chromium renders the same scenes at set
   camera angles → WebP/AVIF stills in `static/art/` for hero/environmental
   art where live 3D isn't justified. Documented as pre-rendered, never
   passed off as interactive.

Props to build (each serves a real placement): workshop terminal (hero),
server stack module (cloud sections), switchboard/router (contact), archive
boxes/journal (blog), instrument gauge (performance/demo sections).

## 10. Interface geometry

- **Frames:** taped-journal framing — ink borders with corner "tape" or
  registration marks, occasional paper-torn edges (SVG clip paths).
- **Dividers:** hand-rule ink lines with label tags (like workshop shelf
  labels), not hairline `<hr>`s.
- **Surfaces:** layered paper/parchment panels with painted edge, offset
  ink underlay — depth through layering, not drop shadows.
- **Navigation:** vertical "shelf-label" treatment — labels like workshop
  drawer tags; active item reads as a pulled/punched tag.
- **Asymmetry:** section layouts alternate anchoring (left-weighted editorial,
  right-anchored instrument panels, staggered archive entries).

## 11. Motion

- Environmental: emissive flicker on screens (subtle, 8–12s cycle), hanging
  tag sway on scroll-into-view, parallax ≤ 20px between art layers.
- Interface: mechanical feel — tags *punch in*, drawers slide on their axis,
  ink underline draws on hover, instrument needles nudge on value change.
- `prefers-reduced-motion`: all of the above → static. Verified per page.

## 12. Responsive & performance constraints

- Art recomposes per breakpoint: full environment ≥1440px, cropped vignette
  768–1439px, prop-level accents ≤767px. Decorative layers may drop entirely
  on mobile.
- Budgets: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1; art images ≤ 180KB each (WebP
  q80), total page art ≤ 600KB, 3D chunk lazy-loaded only.
- 3D: pixel-ratio ≤2, scene paused offscreen, static fallback image for
  no-WebGL/context-loss.

## 13. Accessibility rules

- Decorative layers `aria-hidden`, alt text only on meaningful images.
- All text remains real HTML; artwork never contains essential copy.
- Contrast per §3; focus rings use copper `--color-focus`, 3px, offset 2px.
- Reduced-motion fallbacks per §11; no scroll-jacking, no auto-playing
  sequences that gate content.

## 14. What we are NOT doing

- No generic SaaS hero (name-left, image-right, badge row).
- No glassmorphism, neon-purple cyberpunk, particle fields, floating orbs.
- No template timeline for experience; no identical rounded project cards.
- No fictional functionality; props represent real capabilities (AWS
  workflow, SQL reporting, store, contact).
- No Helm Group confidential material — synthetic/demo data only.
