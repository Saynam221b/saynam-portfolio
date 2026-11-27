---
name: Saynam Sharma, Data Engineer
description: A data engineer's work drawn as a transit network, on white map paper by day and a night map after dark.
colors:
  paper: "#ffffff"
  panel: "#f3f4f5"
  ink: "#161616"
  muted: "#565a60"
  rule: "#dadcdf"
  line-s: "#d52b1e"
  line-l: "#0a5cc2"
  line-m: "#f0a500"
  line-c: "#007f45"
  line-d: "#7a3f9d"
  bullet-text: "#ffffff"
  fixed-ink: "#161616"
  board: "#161616"
  board-ink: "#ffffff"
  night-board-edge: "#2b3139"
  night-paper: "#0f1318"
  night-panel: "#171c22"
  night-ink: "#f1f2f4"
  night-muted: "#a6acb4"
  night-rule: "#2b3139"
  night-line-s: "#ff5a4e"
  night-line-l: "#5aa2ff"
  night-line-m: "#ffc23d"
  night-line-c: "#33c47f"
  night-line-d: "#b685e3"
  night-bullet-text: "#0f1318"
typography:
  display:
    fontFamily: "Overpass Variable, Overpass, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "5.25rem"
    fontWeight: 900
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Overpass Variable, Overpass, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "2.9rem"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline-terminus:
    fontFamily: "Overpass Variable, Overpass, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "4.25rem"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Overpass Variable, Overpass, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.55rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  title-board:
    fontFamily: "Overpass Variable, Overpass, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Overpass Variable, Overpass, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: "Overpass Variable, Overpass, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  figure:
    fontFamily: "Overpass Variable, Overpass, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.03em"
  board:
    fontFamily: "Overpass Variable, Overpass, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.06rem"
    fontWeight: 800
    lineHeight: 1
  label:
    fontFamily: "Overpass Variable, Overpass, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 700
    lineHeight: 1.2
  caption:
    fontFamily: "Overpass Variable, Overpass, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.55
  bullet:
    fontFamily: "Overpass Variable, Overpass, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 800
    lineHeight: 1
  mono:
    fontFamily: "ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "15px"
    fontWeight: 400
rounded:
  flap: "2px"
  label: "4px"
  focus: "6px"
  board: "10px"
  pill: "999px"
  circle: "50%"
spacing:
  wrap: "1200px"
  gutter-min: "1rem"
  gutter-max: "2.5rem"
  action-gap: "0.75rem"
  header: "3.75rem"
  section-max: "6rem"
components:
  button-pill-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "0.7rem 1.3rem 0.6rem"
    height: "2.9rem"
  button-pill:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "0.7rem 1.3rem 0.6rem"
    height: "2.9rem"
  button-pill-hover:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
  bullet-sm:
    typography: "{typography.bullet}"
    rounded: "{rounded.circle}"
    size: "1.35rem"
  bullet-md:
    typography: "{typography.bullet}"
    rounded: "{rounded.circle}"
    size: "1.9rem"
  bullet-lg:
    typography: "{typography.bullet}"
    rounded: "{rounded.circle}"
    size: "2.75rem"
  bullet-s:
    backgroundColor: "{colors.line-s}"
    textColor: "{colors.bullet-text}"
  bullet-l:
    backgroundColor: "{colors.line-l}"
    textColor: "{colors.bullet-text}"
  bullet-m:
    backgroundColor: "{colors.line-m}"
    textColor: "{colors.fixed-ink}"
  bullet-c:
    backgroundColor: "{colors.line-c}"
    textColor: "{colors.bullet-text}"
  bullet-d:
    backgroundColor: "{colors.line-d}"
    textColor: "{colors.bullet-text}"
  nameboard:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.board}"
    padding: "0.9rem 1rem 1rem"
  nameboard-band:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.title-board}"
    padding: "0.8rem 1rem 0.65rem"
  stop-label:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.label}"
    padding: "0.15rem 0.4rem 0.05rem"
  stop-label-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  theme-toggle:
    textColor: "{colors.ink}"
    rounded: "{rounded.circle}"
    size: "2.5rem"
  site-header:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    height: "3.75rem"
  departure-board:
    backgroundColor: "{colors.board}"
    textColor: "{colors.board-ink}"
    typography: "{typography.board}"
    rounded: "{rounded.board}"
    padding: "0.9rem 1.5rem 1rem"
  flap-tile:
    rounded: "{rounded.flap}"
    width: "0.94em"
    height: "1.42em"
  board-button:
    backgroundColor: "transparent"
    textColor: "{colors.board-ink}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1rem 0.4rem"
    height: "2.5rem"
  figure-line:
    textColor: "{colors.ink}"
    typography: "{typography.figure}"
  phone-bar:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
---

# Design System: Saynam Sharma, Data Engineer

## Overview

**Creative North Star: "The Network Map"**

The site is a transit map of one engineer's work. Each body of work is a coloured line, each system it touched is a station, and the career runs underneath as its own line that the others connect to. The visitor reads it the way they read a metro map: name and line first, then a station, then the panel that says what happens there. Everything is drawn in the map's own grammar: thick round-capped tracks, short ticks for ordinary stops, bars across the line at each end, black-ringed white circles where lines meet, and coloured letter bullets that name each line wherever it is mentioned.

The material is printed map paper. By day it is white paper with near-black ink. After dark it becomes a night map: deep blue-black paper, off-white ink, and each line colour lifted so it holds its identity at the same job. There are no shadows, no gradients on surfaces and no texture; depth comes from heavy ink borders, a solid ink band on the station nameboard, and paper knockouts that sit behind labels where they cross a track. Density is moderate: generous section padding, a single 1200px column, and the map given the full width under the hero.

The world refuses two things by construction: the developer-portfolio split hero over a grid of project cards, and the dark terminal look. The night map is a map at night, not a console: body text never goes monospace and there is no green-on-black.

**Key Characteristics:**
- Five line colours, each tied to one body of work, named by a letter bullet (S, L, M, C, D).
- One typeface, Overpass (road-signage lineage), with weight doing all the hierarchy.
- Tracks run at 0, 45 and 90 degrees only, on a 1200 x 500 coordinate grid.
- Station grammar: tick for a stop, bar for a line end, black-ringed white circle for an interchange.
- Flat paper and ink; no shadows anywhere.
- A split-flap departure board under the map: one row per line with its terminus, its confirmed numbers flipping in turn, a live countdown, and a Rerun that sends an express down the line and lands "no duplicates".
- Motion: the tracks draw themselves in once, in line order, on load; then the network runs: train cars loop along each line, stations flash as they pass, and the board flips. A Pause on the board stops all of it.
- Day map and night map, following the system setting with a manual toggle.

## Colors

A white-paper map with one near-black ink and five saturated line colours, each lifted for the night map so it keeps its job after dark.

### Primary
- **Map Ink** (`ink`; night `night-ink`): all text, every border on buttons and the nameboard, the nameboard band, the ring on every interchange, the selected-station halo, the filled pill. The interface is ink; colour is reserved for the lines.

### Secondary (the lines)
Each line colour has exactly one job. Day and night values are paired tokens.
- **Snowflake Red** (`line-s` / `night-line-s`): the S line, the Oracle Fusion to Snowflake ETL platform. Also the text caret.
- **Lakehouse Blue** (`line-l` / `night-line-l`): the L line, the Databricks lakehouse pipelines. Also the keyboard focus ring.
- **Migration Amber** (`line-m` / `night-line-m`): the M line, the SSIS to Databricks clinical-trials migration. Also the text-selection highlight.
- **Career Green** (`line-c` / `night-line-c`): the C line, education to current role to "next stop". Also the career strip in Work, the ringed fact markers in the hero, and the line that runs down into the contact terminus.
- **DexFlow Purple** (`line-d` / `night-line-d`): the D branch, which leaves the Career line at the Data Engineer II interchange; also the DexFlow lineage figure.

### Neutral
- **Map Paper** (`paper` / `night-paper`): page background, the knockout behind station labels and SVG labels, the inside of every interchange circle, the nameboard body.
- **Panel Grey** (`panel` / `night-panel`): the outline pill's hover fill. Nothing else.
- **Legend Grey** (`muted` / `night-muted`): secondary text, nav links at rest, station sub-lines, dates, the legend, the footer, list markers.
- **Hairline** (`rule` / `night-rule`): 1px section dividers and the header bottom edge, the 2px theme-toggle ring at rest, the dotted leaders in the skills index, the scrollbar.
- **Bullet Letter** (`bullet-text` / `night-bullet-text`): the letter on a line bullet. White on the day map, night paper on the night map, so bullets read as cut-outs in both.
- **Fixed Ink** (`fixed-ink`): the literal near-black that sits on amber in both maps (the M bullet letter and selected text), because amber never takes a light letter.

### The board
- **Board Black** (`board`) and **Board White** (`board-ink`): the departure board is a physical object, a black board with white flaps by day and by night. Its tiles are Board White mixed 11% into Board Black, its rules 16%, its footer text 72% (well over 4.5:1). On the night map it gets a 1px `night-board-edge` so it doesn't sink into the night paper. Bullets on the board keep their line colours.

### Named Rules
**The One Line, One Job Rule.** A line colour stands for one body of work, everywhere it appears: on the map, in its bullet, in the phone strip, beside skills in the index, at the head of its work entry and its figure line, on its board row. Never use a line colour as decoration or for a different subject. The only interface uses are three system affordances, each fixed to one colour: focus ring in Lakehouse Blue, selection in Migration Amber, caret in Snowflake Red. Two places override the focus colour so the ring can't vanish: map stations take an ink ring (blue disappeared on blue-line stations) and the board takes a Board White ring.

**The Ink Is The Interface Rule.** Buttons, the nameboard, the theme toggle, interchange rings and the selection halo are ink on paper. A control is never filled with a line colour. The departure board is the one fixed object: it stays Board Black with white flaps and white outline buttons on both maps.

**The Amber Takes Dark Ink Rule.** Anything set on Migration Amber uses Fixed Ink (#161616) in both day and night maps.

## Typography

**Display Font:** Overpass Variable (self-hosted via `@fontsource-variable/overpass`), falling back to Overpass, then system-ui, -apple-system, Segoe UI, sans-serif
**Body Font:** the same family
**Label/Mono Font:** ui-monospace, SF Mono, Menlo, Consolas, monospace, for SQL identifiers inside the DexFlow figure only

**Character:** Overpass descends from US highway signage, so heavy weights read like station names on a platform board and regular weights stay plain and legible for reading. One family with a wide weight range gives the whole hierarchy.

### Hierarchy
- **Display** (900, fluid `clamp(2.6rem, 6.4vw, 5.25rem)`, line-height 0.92, -0.035em): the name in the hero, once per page.
- **Headline** (900, fluid `clamp(1.9rem, 4vw, 2.9rem)`, 1.05, -0.03em): section titles; may carry a large line bullet inline before the words. The contact section's "Next stop" headline steps up to `clamp(2.4rem, 6vw, 4.25rem)` as the terminus.
- **Title** (800, fluid `clamp(1.25rem, 2.2vw, 1.55rem)`, 1.2, -0.015em): the name of each work line. Smaller 800-weight titles carry the company name (1.4rem), side headings in the index (1.05rem) and phone strip names (1.15rem).
- **Title, nameboard** (900, 1.35rem, 1.1, -0.01em): the station name in the ink band.
- **Lead** (600, 1.35): the role line in the hero (`clamp(1.05rem, 2vw, 1.3rem)`) and the DexFlow summary (`clamp(1.2rem, 2.2vw, 1.5rem)`, max 34ch). Hero facts and nav links also sit at 600.
- **Body** (400, 1.0625rem, 1.55): all running text. Lines are held to 52ch in the hero intro and contact lead, 60–70ch in work and DexFlow lists.
- **Figure** (900, fluid `clamp(1.45rem, 3.2vw, 2.5rem)`, line-height 1, -0.03em, tabular, never wraps): the result values on each Work line (15+, 45–60%, <30 min), with a 0.95rem Legend Grey caption under each.
- **Label** (700, fluid `clamp(0.8rem, 1.05vw, 0.95rem)`, 1.2): station names on the map. Their sub-line drops to 500 weight at `max(0.82em, 0.7rem)` in Legend Grey, so it never falls under ~11px. Buttons are 700 at body size; board buttons 700 at 0.95rem.
- **Board** (800, uppercase, one character per tile): `clamp(0.8rem, 1.12vw, 1.06rem)` on desktop, `clamp(10.5px, 4.9vw - 7.2px, 12.5px)` up to 860px and `clamp(9.9px, 3.9vw - 2.4px, 12.5px)` up to 560px, sized so a 22-character highlight always fits its row.
- **Caption** (600, 0.875rem): the board footer; plain `small` captions sit at 0.875rem regular in Legend Grey.
- **Departure readout** (Caption, tabular numerals): the live "Next batch in N s" countdown in the nameboard band, updated by the traffic clock; "Paused" while paused.
- **Bullet** (800, line-height 1, 0.75 / 1 / 1.4rem for sm / md / lg): the line letter, nudged down 0.12em because Overpass sits high in its box.
- **Mono** (15px in the 420 x 300 figure grid): table and CTE names on the DexFlow figure, haloed in paper.

### Named Rules
**The One Family Rule.** Overpass carries every word on the page; hierarchy is weight (900 names, 800 titles and bullets, 700 labels and buttons, 600 lead and nav, 400–500 text), never a second display face. Monospace appears only where the content is literally SQL.

**The Tabular Times Rule.** Dates, station sub-lines and the career strip use tabular figures so years and months line up.

## Layout

A single centred column, `min(1200px, 100% - 2 x gutter)`, with a fluid gutter of `clamp(1rem, 4vw, 2.5rem)`. A sticky 3.75rem header sits on 92% paper with a 10px backdrop blur and a 1px hairline beneath. Sections are separated by a 1px hairline and padded `clamp(3.5rem, 8vw, 6rem)` top and bottom; anchors scroll with a 4.5rem offset.

The hero is a legend block: name, role, three facts (years, the Databricks Professional, the 45–60% Spark runtime cut), intro and two pill actions on the left, the headshot in a column capped at 21rem on the right, aligned to the bottom. The network map spans the full column beneath it, with the station nameboard and hint in an 18rem side column. The departure board spans the full column directly under the map and replaces the old legend: each row carries its line's bullet.

The map is drawn in a 1200 x 500 SVG coordinate space held at that aspect ratio; station buttons are positioned as percentages of it, so labels track the drawing at any width. Labels sit above, below, left, right or below-right of their stop, chosen per station.

Interior sections use asymmetric two-column grids: a 15rem sticky career strip beside the work lines (each line opens with its figure line, then its points); 1.1fr copy beside a 0.9fr DexFlow figure; a 1.6fr two-column skills index with dotted leaders beside a 1fr side list; and, in contact, a narrow terminus column beside the copy.

Responsive behaviour, from wide to narrow:
- **1100px:** the side column drops below the map; the nameboard takes the left 1.6fr and the hint sits on the right. Board rows go to two lines (destination and status, then the highlight) with the action spanning both.
- **860px:** the network map and its side column are hidden and replaced by phone strips: one vertical line diagram per line, like the strip maps above train doors. Each stop is a full-width button that expands its note in place; interchanges show the other lines' bullets as "change for". The board now follows the hero, above the strips.
- **800px:** work, DexFlow and skills grids collapse to one column; the career strip stops being sticky.
- **760px:** the hero goes single-column with the headshot first, capped at 17rem and overlapping the name by 2.5rem.
- **720px:** header section links are hidden, leaving name and theme toggle. The phone action bar takes over (Resume and Email at the bottom), and each Work line shows its figures and first point, with the rest behind "Show all N points".
- **560px:** hero pills stretch to share the row and the facts stack vertically. Board rows become one line (bullet and flipping text; the destination joins the highlights as "To …"), and the Rerun buttons move under the board.

Touch targets: pills and strip stop buttons are at least 2.9rem tall; text buttons, skill rows and phone board buttons at least 2.75rem; map station buttons have a 46px hit circle.

## Elevation & Depth

The system is flat. There is no `box-shadow` anywhere. Depth is conveyed the way a printed map does it: weight of ink (a 3px ink border and solid ink band on the nameboard, 2.5px ink borders on pills, the solid black departure board), paper knockouts (station labels on a paper chip; SVG labels haloed with a 6px paper stroke painted under the text) so text reads cleanly over track, and the stacking of interchange circles over tracks and ticks. The one translucent layer is the sticky header (92% paper, 10px blur), so the map shows faintly as it passes under.

### Named Rules
**The Flat Paper Rule.** No shadows, no glows, no lifted cards. If something needs to stand forward, give it ink: a heavier border, an ink band, or an ink fill.

## Shapes

The geometry is the metro diagram's.

- **Tracks:** 14-unit strokes with round caps and joins on the network map (12 on the DexFlow figure, 9–10px solid bars in strips and the contact terminus, 7px in the career strip). Tracks run horizontally, vertically or at 45 degrees, nothing else.
- **Stops:** ordinary stops on the map are 9-unit ticks on the label side; line ends are 12-unit bars across the line (diagonal for a diagonal end). On phone strips the same grammar is a 0.75rem tick to the right of the line and a 1.6rem bar across it at each end.
- **Interchanges:** white circles with a heavy ink ring (r15 with a 6-unit ring on the map, 5px ring on strips). The ink ring also marks "you are here": the selected station's open halo, the current role at the top of the career strip, and the terminus at the contact section.
- **Corners:** pills are fully rounded (999px). Bullets, the theme toggle, fact markers and stops are circles. The nameboard and the departure board have a 10px corner; station label chips 4px; flap tiles 2px; the focus ring 6px. Nothing else is rounded.
- **Flap tiles:** 0.94em wide by 1.42em tall, 0.12em apart, with a 1px hinge line across the middle in Board Black that the letters fold on.
- **Express:** two coupled cars (42 x 18 units each, 5-unit ink outline) on the map; on a strip, a 54px pill with a 3px coupling line across its middle.
- **Headshot:** a transparent background-removed cut-out (WebP with alpha, 760px square), shown square with `object-fit: cover` and a bottom-only fade into the paper (solid to 72%, transparent by 99%). No frame, ring or circle crop.

### Named Rules
**The 0/45/90 Rule.** Every track segment is horizontal, vertical or diagonal at 45 degrees. A curve or any other angle breaks the map.

**The Station Grammar Rule.** On the network map and phone strips, an ordinary stop is a tick, a line end is a bar, and only an interchange is a ringed circle. The career strip and the DexFlow figure draw their stops as line-coloured ringed circles, and keep the ink ring for the current or joining point.

## Components

### Buttons
Pill buttons, confident and plain, like the destination plates on a platform.
- **Shape:** fully rounded pill (999px), at least 2.9rem tall, padding 0.7rem 1.3rem 0.6rem (extra top padding because Overpass sits high), 2.5px ink border, 700 weight, optional leading 1em line icon.
- **Primary (filled):** ink fill, paper text. Used once per action group for the main action: Download resume in the hero, Try DexFlow, Email me in contact.
- **Secondary (outline):** paper with ink border and ink text, for the other actions in the group.
- **Hover / Focus:** outline pills fill with Panel Grey; the filled pill lightens to 82% ink mixed with paper. Background and colour transition in 0.15s. Focus is the global 3px Lakehouse Blue ring with a 3px offset. Groups wrap with a 0.75rem gap.

### Line Bullets
Coloured circles carrying the line letter in 800 weight, in three sizes (1.35, 1.9 and 2.75rem). They label lines in the legend, nameboard, strip headings, work entries, section headlines, the skills index (one bullet per line a tool runs on) and phone "change for" markers. Each carries the line's name as its accessible label. Letters are white on the day map and night paper on the night map; the amber M bullet always takes Fixed Ink.

### Station Nameboard
The signature panel beside the map, modelled on a platform name sign. A paper board with a 3px ink border and 10px corner; a solid ink band across the top holds the station's line bullets and its name in 900 weight; the body below holds the note (min-height 8.5rem so the board does not jump) and any station links in 700 weight. It announces changes politely to assistive technology.

### Network Map
The full-width map under the hero. Tracks in their line colours, ticks, bars and interchanges drawn in SVG; each station is a transparent 46px circular button with its name on a paper chip beside it. Hover underlines the name (2px); the selected station gets an inverted ink chip and an ink halo around its stop; keyboard focus is a 3px ink ring. The Databricks station is selected on load so the nameboard is never empty and opens on the 45–60% runtime figure.

**Picking out a line.** Hovering or focusing a board row, a running express, a skill in the index or "See it on the map" in Work picks out its line(s): every track, tick, interchange and car not on them drops to 16% (labels 40%, other cars hidden) until the hover ends, the express lands, or 4 seconds pass.

### Departure Board
The black board under the map (above the strips on phones), modelled on a split-flap station board. Header: `DEPARTURES`, a live `PUNE HH:MM` clock (Asia/Kolkata, so remote recruiters see local time; `PAUSED` while paused) and a Pause / Resume trains button. One row per line: bullet, destination (the line's terminus: Snowflake, Fact tables, Databricks, Your team, DexFlow), a 22-character highlight that flips to the next every 7 seconds (rows offset by 1.4 s, so the board turns in a slow wave), a status, and an action:
- Snowflake and Lakehouse: status counts down to the next car pulling out ("In 4 sec", "Now" as a car appears on the map); action **Rerun**.
- Migration: countdown only (no "arrived": the resume doesn't say the migration finished).
- Career: status `BOARDING`; action **Get in touch** (to #contact).
- DexFlow: status `LIVE`; action **Open DexFlow** (a share link that opens straight onto a drawn lineage graph).

**Rerun** sends an express down the line: the row's status reads `EXPRESS` and its text steps through the stations (`AT AIRFLOW (MWAA)` …) as they flash, then `LANDED` and `NO DUPLICATES` (Lakehouse: `MERGED, NO DUPLICATES`) for 3.5 seconds; a polite live region says the same in words, and the button is disabled while the express runs. Every highlight is a confirmed number from `profile.js`; screen readers get each row as one sentence with all its highlights, and the tiles are hidden from them. A footer line explains Rerun.

### Figure Line
Each Work line opens with three results hanging off a 7px line-coloured track like stops: a 7px tick down from the track, the value in Figure type, a short caption beneath. Below it the points (all on desktop; the first, plus "Show all N points", up to 720px) and two text buttons: "Show all N points" and "See it on the map".

### Copy Email, Phone Action Bar, Skill Rows
- Every "Email me" keeps its mail link and also copies the address, then says "Copied saynam1101@gmail.com" under the buttons for 4 seconds (or shows the address if copying is blocked), so a computer without a mail app is never a dead end. Contact adds an explicit Copy text button after the address.
- Up to 720px, a paper bar with a hairline top edge slides up from the bottom once the hero buttons scroll away (Resume as the filled pill, Email me as the outline) and slides away at Contact.
- Skill index rows are buttons: a click scrolls to the map (or the phone strip stop), selects the tool's station and picks out its lines.
- Text buttons read like links: 700 weight, 2px underline at 0.2em offset, 3px on hover.

### Phone Strip Diagrams
Below 860px, each line becomes a vertical strip: the line bullet and name as a heading, then a 9px coloured bar down the left with ticks, end bars and ringed interchanges drawn per stop. Each stop is a full-width button (name in 700, sub-line in 500 Legend Grey); the open stop is underlined 3px and its note opens directly beneath it. Interchanges list the other lines' small bullets after the name.

### Career Strip and Terminus
In Work, a sticky column with a 7px green line and green-ringed stops for each role, the current role ringed in ink. In Contact, the Career line comes down as a 10px bar into a 2.6rem terminus circle with a 7px ink ring beside "Next stop: your team."

### Navigation
A sticky header: the name in 800 weight at left, section links in 600 Legend Grey at 0.95rem turning ink on hover, and a 2.5rem circular theme toggle (2px hairline ring, ink on hover) that switches between day and night map. Below 720px only the name and toggle remain.

### DexFlow Figure
A small purple branch diagram: two source stops merging at an ink-ringed interchange (the CTE) and running on to the output, with table names in monospace on a paper halo and a muted caption saying it is an illustration.

### Motion
Load: each track draws itself in over 0.9s on `cubic-bezier(0.16, 1, 0.3, 1)`, staggered 0.15s per line in line order (S, L, M, C, D).

Running network (`src/components/useTraffic.js`): after 1.3s one shared requestAnimationFrame clock moves train cars along every line. Data lines carry paper cars with an ink outline (S 3 cars, L 3, M 2, D 1) at constant speed, fading in and out at the line ends and turning smoothly through 45-degree bends (positions come from the path data in `track.js`, not from the DOM). The Career line carries one solid-ink car that stops at each milestone and starts over. A station's tick (or interchange fill) turns ink for 0.42s as a car passes. The nameboard band shows a live "Next batch in N s" readout for the selected station. Phone strips run one car per line on the same clock. The clock holds when the map is off-screen or the tab is hidden.

Departure board (`src/components/flap.js`): the board boots blank and flips in the first time it scrolls into view (title, then destinations row by row, then the rest). A changing tile folds through up to five drum letters (rotateX, 76ms a step, 16ms stagger left to right); countdown digits take a single quick flip. An express runs 1.9 times the line's speed with an ease-in-out, so it pulls away and brakes into the terminus.

Pause: the board's Pause button freezes the whole clock (cars, flips, countdowns, the nameboard readout) and is remembered for the visit. An express still runs while paused, because the visitor asked for it.

Under `prefers-reduced-motion: reduce` the draw-in, the trains and the flips are removed: the board is filled once with still text, Rerun shows its result at once, the Pause button is hidden, all transitions are disabled and smooth scrolling is turned off.

## Do's and Don'ts

### Do:
- **Do** give every new body of work its own line, colour pair (day and night) and letter bullet, and use that colour only for it.
- **Do** draw tracks at 0, 45 or 90 degrees with round caps, and mark stops with ticks, ends with bars and interchanges with ink-ringed white circles.
- **Do** set every word in Overpass and make hierarchy with weight; keep monospace for literal SQL identifiers.
- **Do** put text that crosses a track on a paper knockout (a paper chip or a paper stroke halo).
- **Do** define every colour on both maps: `:root` for day, and the night values under `prefers-color-scheme: dark` and `[data-theme='dark']`.
- **Do** keep the one filled ink pill per action group, with outline pills beside it.
- **Do** keep all motion (draw-in, running trains, board flips, expresses) on one shared clock, stop it with Pause, and remove it under reduced motion.
- **Do** keep the headshot a cut-out on paper with a bottom-only fade.
- **Do** keep every board highlight and figure to a confirmed number in PRODUCT.md, at most 22 characters for the board.

### Don't:
- **Don't** add box-shadows, glows or lifted cards; give emphasis with ink instead.
- **Don't** use a line colour as decoration, as a button fill, or for a subject that is not its line.
- **Don't** put a light letter on Migration Amber.
- **Don't** draw curved tracks or tracks at any angle other than 0, 45 or 90 degrees.
- **Don't** lay out work as a grid of project cards under a split hero; work belongs on lines.
- **Don't** turn the night map into a terminal: no monospace body text, no green-on-black.
- **Don't** frame or circle-crop the headshot, or fade it at the sides.
- **Don't** let the board claim what the work doesn't: no "arrived" for unfinished projects, no simulated metric presented as a real one.
