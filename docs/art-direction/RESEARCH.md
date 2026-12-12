# Reference Portfolio Research — Findings

Sites probed live via headless Chromium (rendering + source inspection), Nov–Dec 2026.
Additional references: 3 supplied painterly stills (`reference/`) — Midnight Gospel
street, Bad Guys kitchen, fish-bar — confirming the warm/cool painterly NPR direction
extends to environments, not just the diner.

## jesse-zhou.com — "Jesse's Ramen" (primary creative reference)
- Single bundled Three.js scene (`bundle.*.js`, one `canvas.webgl`, bodyText≈0).
- **One hero diorama, not a scrollable world**: a composed ramen-shop scene —
  neon sign, street signpost, lanterns, reflective ground plane.
- **Navigation is environmental**: signpost arrows ARE the nav ("projects",
  "articles", "about me", "credits"). Click props → content.
- Warm lantern key + cyan neon fill, dark surround — the diner reference's
  lighting grammar applied to a built environment.
- Takeaway: a single *composed* 3D diorama reads as intentional craft; a big
  explorable world reads as a game. Choose diorama.

## bruno-simon.com — technical ceiling reference
- Three.js + TSL (WebGPU and WebGL from one codebase), Rapier physics,
  Howler audio. Fonts: Amatic SC + Nunito.
- **Open source, MIT** — `github.com/brunosimon/folio-2025` including Blender
  files. Full drivable world with achievements, whispers, multiplayer hooks.
- Takeaway: ambition ceiling, not our model — his site IS the project. Ours
  must stay a portfolio first. Do steal: dual renderer thinking, physics-lite
  prop behaviors (sway, jiggle), and the "I'm stuck"/quality-toggle honesty.

## sam-bloch.com — THE structural model (content + immersive hybrid)
- Static route = complete professional portfolio (SSR'd HTML: focus areas,
  projects, resume links — everything readable in seconds).
- `/3d` = optional immersive mode: desk diorama (monitors, laptop, printer,
  guitar — props = his work domains) + persistent HTML chrome: real nav,
  "SWITCH TO STATIC SITE", mute control.
- Takeaway: the answer to "immersive vs professional" is *both, layered* —
  3D environment wrapped in honest navigation, static always one click away.
  Our Gatsby architecture supports exactly this: HTML-first pages with a
  mounted scene region, never a canvas-gated site.

## lusion.co — graphical engineering bar
- Heavy WebGL transitions between routes, masked text reveals, scroll-choreo.
- Takeaway: transitions between sections as designed moments (their whole
  site is one continuous scene state). We can't justify route-long scene
  state in Gatsby SSR, but scroll-linked scene camera poses on the homepage
  achieve the same feel locally.

## samsy.ninja
- Pure shader/GLSL signature demo — fullscreen fragment-shader effects.
  Takeaway: fragment-shader artistry is powerful but is a demo, not a
  portfolio structure. Use custom shaders inside props, not as page skin.

## akshay-natuskar.com
- Three.js + Blender GLTF + custom GLSL + GSAP, winter-themed room.
  Credits pattern worth keeping: explicit credits section listing model/
  illustration/music sources — we should ship a credits/manifest too.

## ayushetty.me
- Next.js, "editorial bronze" design system, content-first SSR, separate
  3D dome gallery page. Takeaway: keep the 3D contained to specific
  regions/pages rather than site-wide chrome.

## lgb-co.github.io
- R3F + GSAP "hand-drawn corridor", built on ITom's open-source portfolio,
  customized with procedural hand-drawn textures. Takeaway: hand-drawn
  texture generation (procedural Canvas textures) is proven practice — same
  technique our pipeline uses.

## portfolio.danielpquinn.com — password-gated; skipped.

## Synthesis for bradleymatera.dev ("Workshop Journal")
1. **Content-first, scene-wrapped** (Bloch): every route is complete HTML;
   scenes mount into defined regions. No canvas-gating.
2. **Diorama, not world** (Zhou): one composed workshop scene on the
   homepage; props double as content affordances.
3. **Props as nav affordances** (Zhou/Bloch): signpost/instrument props map
   to real sections — recruiter, projects, articles, contact, store.
4. **NPR painterly pipeline**: toon ramps + painted Canvas textures + ink
   outlines; same scene code renders live AND pre-rendered stills.
5. **Honest chrome**: quality/reduced-motion/static fallbacks; credits
   manifest (`docs/art-direction/ASSET-MANIFEST.md`).
6. **Designed section transitions** (Lusion, scoped): scroll-linked camera
   and emissive behavior on the homepage scene only — never scroll-jacking.
