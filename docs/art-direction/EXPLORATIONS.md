# Creative Explorations — Evaluation

Four directions evaluated against the actual site (homepage portfolio,
recruiter hub, 10 demos, ~40 blog articles, commercial pages, store).

## A. Cinematic Developer Workshop
Fully illustrated environments behind every section — a workshop interior
per page. **Strengths:** richest atmosphere, strongest "larger world" feel.
**Weaknesses:** huge asset count, risks competing with readability on
article/store pages, heavy on mobile.

## B. Retro-Futuristic Systems Laboratory
Software systems rendered as technical installations — clean instrument
rooms, schematic architecture. **Strengths:** maps naturally onto AWS/system
content and technical diagrams. **Weaknesses:** cooler, more sterile;
pushes toward the generic "schematic wallpaper" look the brief bans;
weak fit for warm editorial/blog content.

## C. Illustrated Technical Archive
Editorial/research-journal interpretation — painterly objects, expressive
typography, archive labels, layered paper. **Strengths:** best readability,
perfect fit for the site's article-heavy structure and the existing
"technical notebook" voice; lightest assets; works at every breakpoint.
**Weaknesses:** alone, it's closer to a strong editorial redesign than a
3D-forward experience — underuses the 3D mandate.

## D. Hybrid Interactive 3D
Accessible HTML shell + pre-rendered painterly illustration + selectively
live Three.js props. **Strengths:** satisfies the real-3D mandate where it
adds meaning; performance-safe; honest rendering. **Weaknesses:** needs
discipline — the 3D must stay purposeful, not decorative garnish.

## Selected direction: A∩C∩D — "The Workshop Journal"

Editorial archive as the **structure** (C), workshop props and atmosphere
as the **environmental layer** (A's craft, applied surgically), real NPR
Three.js for **select interactive instruments** and the pre-render pipeline
for heavier artwork (D). Laboratory's systematic thinking informs prop
design but not the sterile aesthetic.

- Homepage = the workshop itself: a composed terminal-array scene with
  real (lazy) 3D instruments, journal-framed sections.
- Blog/articles = the archive: warm parchment reading surfaces, painted
  category marks, minimal decoration — readability wins.
- Recruiter = the credential shelf: dossier/journal framing, badge marks.
- Demos/commercial = showroom side of the workshop: props stay, conversion
  paths untouched.
- Contact = the switchboard: instrument-panel framing for the form.
