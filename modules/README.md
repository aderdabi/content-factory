# Course module pipeline

Turn a folder of **slide prompts** + **voiceover scripts** into finished slides,
narrated audio, and a stitched video — with one command.

## 1. Create a module folder

Copy the template:

```bash
cp -r modules/_template modules/m4
```

Then fill it in:

```
modules/m4/
├── config.env          # MODULE=m4  REF=raw/brand-refs/slide1.png  [DATE=YYYY-MM-DD]
├── slides/             # one gpt-image-2 PROMPT per slide: 01-title.txt, 02-....txt, ...
├── voiceovers/         # one voiceover SCRIPT per slide:   01-title.txt, 02-....txt, ...
└── slides-svg.js       # OPTIONAL — overrides data slides with exact SVG (see §4)
```

- Name files with a leading number (`01-`, `02-`, …). Files are paired by sorted order:
  slide `01` ↔ voiceover `01`.
- `slides/` and `voiceovers/` must have the **same number of files**.

## 2. Build it

```bash
./scripts/build-module.sh modules/m4
```

This runs, in order:

1. **Slides** — each `slides/*.txt` prompt → gpt-image-2 → `output/<DATE>-m4-slides/m4-sNN.png`
2. **SVG override** (if `slides-svg.js` exists) — overwrites data slides with exact SVG
3. **Voiceovers** — each `voiceovers/*.txt` script → ElevenLabs → `output/<DATE>-m4-voiceovers/m4-vo-NN.mp3`
4. **Video** — stitched to `output/<DATE>-course-videos/m4-module.mp4`

Flags: `--slides-only`, `--vo-only`, `--no-video`, `--skip-slides`, `--skip-vo`.

Every paid call passes through `budget-check.sh` (Factory §4): gpt-image-2, ElevenLabs,
and Replicate are all tracked in `runs/cost-tracker.json`.

## 3. The gpt-image-2 caveat (important)

gpt-image-2 is excellent for **title slides and illustrations**, but it **fabricates
numbers and drops panels** on data-heavy slides (tables, stat tiles, multi-panel
diagrams). It also tends to revert the brand block to the reference slide's text.

**Rule of thumb:**
- **Illustration / title slides** → let gpt-image-2 do them (the prompt path above).
- **Data / diagram slides** → build them as exact SVG (§4). Numbers can't drift.

Always review gpt slides before shipping. Modules 1–3 needed most data slides rebuilt in SVG.

## 4. Exact SVG slides (data-heavy)

For slides that must be pixel-exact and numerically correct, write an SVG generator
using the shared kit at [`scripts/svg-slides/slide-kit.js`](../scripts/svg-slides/slide-kit.js).

Setup once:

```bash
cd scripts/svg-slides && npm install    # installs @resvg/resvg-js
```

Author `modules/m4/slides-svg.js` (see the worked examples in
`scripts/svg-slides/examples/module2.js` and `module3.js`). Pattern:

```js
const kit = require('../../scripts/svg-slides/slide-kit.js');
kit.cfg.pill = 'MODULE 4 OF 7';
const dir = process.argv[2];            // build-module passes the slides output dir
const MOD = process.env.MODULE || 'm4';

function s3() {                          // one function per data slide
  return kit.frame(
    kit.head('YOUR SECRET SAUCE', 'What can nobody copy in two years?') +
    /* ... tables/tiles/diagrams via kit.panel, kit.ic, kit.banner ... */ ''
  );
}
kit.render(s3(), `${dir}/${MOD}-s3.png`);   // overwrites the gpt slide 3
```

For **composites** (keep a gpt illustration, add a correct SVG panel), read the gpt
PNG, embed it with `kit.image(base64, {id, x, y, w, h})` clipped to the illustration
region, then draw your panel on top — see `module3.js` `s7()`/`s8()`.

`build-module.sh` runs `slides-svg.js` automatically after the gpt pass, so a single
`build-module.sh modules/m4` produces the full hybrid deck.

## 5. Spec-driven courses (Climate Fundamentals, `c2m1`–`c2m5`)

When a course arrives as a **complete build specification** (verbatim narration plus
a slide table per module), you do not hand-author anything. Two pieces do the work.

**Extract** the spec into module folders:

```bash
node scripts/extract-course-spec.js Course2/Climate-Fundamentals.txt c2m
```

For each `# PART n: MODULE m, ...` section this writes:

```
modules/c2mN/
├── config.env          # MODULE + REF
├── slides.json         # slide titles + on-slide text, lifted verbatim
├── slides/01-title.txt # the ONLY gpt-image-2 prompt (the hero illustration)
├── slides-svg.js       # three lines; hands slides.json to the deck renderer
└── voiceovers/*.txt    # one narration file per slide
```

Only slide 1 gets a gpt prompt. `build-module.sh` numbers gpt slides by filename
prefix, so the gpt pass is deliberately sparse and `slides-svg.js` renders the rest.
One paid image per module instead of fourteen.

**Render** with [`scripts/svg-slides/course2-kit.js`](../scripts/svg-slides/course2-kit.js),
which overrides the kit palette with the spec's own colours and picks a layout from
the *shape* of the on-slide text, never its meaning:

| On-slide text | Layout |
|---|---|
| 1 beat | centred statement panel |
| 2–3 beats | one row of numbered panels |
| 4–6 beats | two rows of numbered panels |
| short items, or 7+ | chip grid, every item rendered |

Beats are split on `. ` and `·`, which keeps `1.52°C` and `$220bn` intact. Nothing is
ever truncated: a guard asserts every beat reaches the canvas.

Slide 1 is a composite: the gpt hero full-bleed, title block laid over it on the
**right**, because the spec's hero prompts put their subject left of centre.

### The reference-image trap

`gen-image-gpt.sh` uses the *edits* endpoint, so a reference image is mandatory. Do
not point a new course at `raw/brand-refs/slide1.png` — it is a text-heavy slide from
the Sustainable Business Models course, and gpt-image-2 will reproduce its layout,
its text and its palette. This course uses `raw/brand-refs/course2-style-ref.png`, a
text-free swatch card in the course palette that anchors colour without imposing
composition.

### Re-rendering is free

The SVG pass reads the gpt hero from the `.gpt-src/` backup, so
`MODULE=c2mN node modules/c2mN/slides-svg.js output/<DATE>-c2mN-slides` re-renders a
whole deck with no paid calls. Only the video needs re-stitching afterwards.

## 6. Impact Measurement (`imm1`–`imm8`), The Impact Advantage brand

Third course, built for the Impact Assessment Platform. Same spec format as §5,
rendered in the platform brand instead of the spec's own palette.

```bash
node scripts/extract-course-spec.js Course3/Impact-Measurement.md imm modules \
  --ref=raw/brand-refs/iap-style-ref.png \
  --kit=scripts/svg-slides/iap-kit.js \
  --style-a=Course3/style-a.txt
./scripts/build-module.sh modules/imm1            # one paid hero + 60 s of VO per minute of video
```

- `iap-kit.js`: brand palette, Montserrat and Inter from `scripts/svg-slides/fonts/`
  (SIL OFL), exact text measurement with opentype.js, 12px radius cap, overflow guard.
- `Course3/style-a.txt` replaces the spec's STYLE PREFIX A (slate and teal) with the
  brand palette. `iap-style-ref.png` is the matching text-free swatch card, rebuilt by
  `node scripts/svg-slides/make-style-ref.js raw/brand-refs/iap-style-ref.png`.
- Budget is counted in euros from 2026-12 (`limit_eur`, `spent_eur`).
