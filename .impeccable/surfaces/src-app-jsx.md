---
version: 1
slug: "src-app-jsx"
primary_target: "src/App.jsx"
related_targets: []
---

# Surface brief: portfolio home (src/App.jsx)

Scope: the single-page portfolio. Visitor mode: Persuade. Audience: HR/recruiters and DE hiring managers, equally. Action: download resume or email. Proof: confirmed pipeline numbers, promotion, Databricks Professional, DexFlow live. Constraints: content from src/data/profile.js only; JS under ~200 KB; no 3D.

## Direction contract

THESIS: Saynam's work is a transit network: each pipeline is a coloured line, each system a station, and his career is the line that runs under them all. It refuses the developer-portfolio split hero with a card grid below, and the dark terminal look.

OWN-WORLD: White map paper, near-black ink, four line colours with named jobs (red Snowflake line, blue Lakehouse line, amber Migration line, green Career line, purple DexFlow branch). Strokes at 0/45/90 degrees only, ticks for stations, black-ringed white capsules for interchanges, coloured letter bullets for lines. One family, Overpass (road-signage lineage), heavy for names, regular for text. Night map variant for dark mode.

STORY: In seconds the visitor reads name, role, 4+ years, Databricks Professional and sees two clear actions. Then they explore the map, tap stations, and read what was built and what it changed. Then they act: resume or email.

FIRST VIEWPORT: Top-left map legend block: ringed headshot, name at display size, role line. Top-right: Download resume (filled pill) and Email me (outline pill). Below, full width: the network map, lines drawn in on load, with a station-information panel that answers the selected station. On phones the map becomes vertical line diagrams, as printed inside train cars.

FORM: Metro map, Impeccable's pick (my rank 1 of 7), seed:34b6bad2c5715a6f. Signature interaction: select a station to read what was built there. Motion: lines draw once on load, in line order.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
