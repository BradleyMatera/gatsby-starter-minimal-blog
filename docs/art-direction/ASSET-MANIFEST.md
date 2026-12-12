# Asset Manifest — Workshop Journal

| ID | File | Format | Source | License | Placement | Purpose | Status |
|---|---|---|---|---|---|---|---|
| ref-diner | docs/art-direction/reference/diner-reference.png | PNG 661×372 | User-supplied original illustration | User-owned | — | Primary artistic reference | reference |
| ref-street | docs/art-direction/reference/street-scene.jpg | JPG | User-supplied (animation still) | reference only | — | Env lighting/palette ref | reference |
| ref-kitchen | docs/art-direction/reference/kitchen.jpg | JPG | User-supplied (The Bad Guys) | reference only | — | Warm interior light ref | reference |
| ref-fishbar | docs/art-direction/reference/fish-bar.jpg | JPG | User-supplied (animation still) | reference only | — | Cool ambient/emissive ref | reference |
| font-fraunces | static/fonts/fraunces-var.woff2 | WOFF2 67KB | @fontsource-variable/fraunces 5.3.1 | OFL 1.1 | global | Display/editorial type | shipped |
| font-atkinson | static/fonts/atkinson-{400,700}.woff2 | WOFF2 ~17KB×2 | @fontsource/atkinson-hyperlegible 5.3.1 | OFL 1.1 | global | Body/UI type | shipped |
| font-plexmono | static/fonts/plexmono-{400,500,700}.woff2 | WOFF2 ~15KB×3 | @fontsource/ibm-plex-mono 5.3.2 | OFL 1.1 | global | Technical/code type | shipped |
| tokens-workshop | src/styles/workshop.css | CSS | authored in-repo | repo | global | Palette/type tokens, ink+paper utilities | shipped |
| scene-workshop | src/features/workshop/workshop3d.ts | TS/Three.js | authored in-repo (procedural) | repo | homepage `.folio-visuals` | Live NPR diorama v2: terminal w/ live screen, server stack, pendant, backdrop wall, books, blueprint rolls, dust motes, mug steam | shipped |
| marks-tier2 | src/features/workshop/marks.tsx | inline SVG | authored in-repo | repo | homepage section labels | Illustrated category symbols: terminal, cloud-stack, journal, badge, switchboard, drafting, gauge | shipped |
| band-routes | src/features/workshop/WorkshopBand.tsx | inline SVG | authored in-repo | repo | /projects, /blog, /demos, /work, /for-business, /404 | Illustrated shelf scenes per route (6 variants), swaying tags | shipped |
| scene-flow | src/features/workshop/flow3d.ts + src/features/home/FlowScene.tsx | TS/Three.js | authored in-repo (procedural) | repo | homepage `.folio-flow` | Live NPR packet-line diorama: S3 bucket → Lambda pylon → DynamoDB drum, amber dead-letter drops to SQS tray; SVG diagram retained as fallback | shipped |
| plate-cards | src/features/workshop/WorkshopPlate.tsx | inline SVG | authored in-repo | repo | sitewide (~142 slots) | Framed painterly card vignettes (22 variants) replacing dark stock package-images/BrandArtwork across services/*, work/*, city pages (LocalIllustration), FAQ, process, contact, demos, blog TopicArtwork | shipped |
| pkg-images-stock | static/package-images/*.svg + static/images/brand/* | SVG/PNG/WebP | pre-existing stock art | repo | (static files only) | Dark #0d1117 / glossy-blue stock illustrations — no longer referenced by any rendered JSX/CSS; files remain in static/ unused | superseded |
| editorial-type | src/styles/workshop.css §Editorial | CSS | authored in-repo | repo | blog posts | Drop cap, marginalia blockquotes, mono meta, framed plates | shipped |
| pre-render-stills | static/art/workbench-still.{png,webp} | PNG/WebP 746×510 | headless Playwright capture of live workshop3d canvas | repo | homepage `.folio-topo` poster/fallback | Pre-rendered still of the diorama for no-WebGL/reduced-data fallback | shipped |
| wordmark | src/features/workshop/Wordmark.tsx | inline SVG | hand-drawn lettering (Fraunces + ink flourish) | repo | footer | Custom "Bradley Matera" lettering | shipped |
| icons-tier1 | src/features/workshop/icons.tsx | inline SVG | hand-authored 24px grid | repo | nav toggle, blog search | Ink-style micro icons: menu, close, arrow, search | shipped |

Legend: "reference only" = never shipped to production bundle.
