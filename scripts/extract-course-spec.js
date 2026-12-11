#!/usr/bin/env node
// extract-course-spec.js — turn a course build specification into module folders.
//
// Usage: node scripts/extract-course-spec.js <spec.txt> <module-prefix> [outRoot]
//          [--ref=<image>] [--kit=<kit.js>] [--style-a=<file>]
//   e.g. node scripts/extract-course-spec.js Course2/Climate-Fundamentals.txt c2m
//
//   --ref      reference image written to config.env (default raw/brand-refs/slide1.png,
//              which is the wrong choice for a new course: see modules/README.md §5)
//   --kit      deck renderer; when given, writes a slides-svg.js that hands slides.json to it
//   --style-a  file whose text replaces the spec's STYLE PREFIX A (e.g. a brand palette)
//
// For every "# PART n: MODULE m, ..." section it writes:
//   modules/<prefix><m>/config.env
//   modules/<prefix><m>/voiceovers/NN-slug.txt   narration, one file per slide
//   modules/<prefix><m>/slides/01-title.txt      the ONLY gpt-image-2 prompt
//   modules/<prefix><m>/slides.json              titles + on-slide text for the SVG pass
//
// Slides 2..N are rendered as exact SVG by the module's slides-svg.js, so no
// gpt prompt files are emitted for them. build-module.sh numbers gpt slides by
// filename prefix, which lets the gpt pass stay sparse.

const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const flags = Object.fromEntries(args.filter(a => a.startsWith('--'))
  .map(a => { const [k, ...v] = a.slice(2).split('='); return [k, v.join('=')]; }));
const [specPath, prefix = 'c2m', outRoot = 'modules'] = args.filter(a => !a.startsWith('--'));
if (!specPath) {
  console.error('Usage: extract-course-spec.js <spec.txt> [module-prefix] [outRoot] [--ref=] [--kit=] [--style-a=]');
  process.exit(1);
}
const REF = flags.ref || 'raw/brand-refs/slide1.png';

const src = fs.readFileSync(specPath, 'utf8');
const lines = src.split('\n');

// --- Style prefix A (needed to build the title-slide gpt prompt) -------------
const prefixA = flags['style-a']
  ? fs.readFileSync(flags['style-a'], 'utf8').trim()
  : (src.match(/\*\*STYLE PREFIX A:\*\*\s*"([\s\S]*?)"\s*\n/) || [])[1];
if (!prefixA) { console.error('Could not find STYLE PREFIX A in the spec.'); process.exit(1); }

// --- Course title, from the first line: "# Title: Subtitle" ------------------
const courseLine = (lines.find(l => /^# /.test(l)) || '').replace(/^# /, '').trim();
const [courseTitle, ...rest] = courseLine.split(':');
const course = { title: courseTitle.trim(), subtitle: rest.join(':').trim() };

// --- Split into module parts -------------------------------------------------
const parts = [];
lines.forEach((line, i) => {
  const m = line.match(/^# PART \d+: MODULE (\d+), (.+)$/);
  if (m) parts.push({ num: +m[1], title: m[2].trim(), start: i });
});
parts.forEach((p, i) => { p.end = i + 1 < parts.length ? parts[i + 1].start : lines.length; });
course.moduleCount = parts.length;

const slug = s => s.toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').split('-').slice(0, 4).join('-');

// Strip the wrapping quotes the spec uses around narration and image prompts.
const unquote = s => s.trim().replace(/^"/, '').replace(/"$/, '').trim();

for (const part of parts) {
  const body = lines.slice(part.start, part.end);
  const dir = path.join(outRoot, `${prefix}${part.num}`);

  // --- Narration: **[Slide N, t-t]** followed by the quoted script -----------
  const narration = new Map();
  body.forEach((line, i) => {
    const m = line.match(/^\*\*\[Slide (\d+), [\d:]+-[\d:]+\]\*\*$/);
    if (!m) return;
    // The script is the next non-empty line.
    let j = i + 1;
    while (j < body.length && body[j].trim() === '') j++;
    narration.set(+m[1], unquote(body[j]));
  });

  // --- Slide deck table: | # | title | on-slide text | "image prompt" | ------
  const slides = [];
  let inTable = false;
  for (const line of body) {
    if (/^### Slide Deck Specification: Module/.test(line)) { inTable = true; continue; }
    if (!inTable) continue;
    if (/^#{1,3} /.test(line)) break;              // next heading ends the table
    if (/^---\s*$/.test(line)) break;              // so does a horizontal rule
    const cells = line.match(/^\|(.+)\|\s*$/);
    if (!cells) continue;
    const cols = cells[1].split('|').map(c => c.trim());
    if (cols.length < 4 || !/^\d+$/.test(cols[0])) continue;
    slides.push({ n: +cols[0], title: cols[1], text: cols[2], image: unquote(cols[3]) });
  }

  if (!slides.length) { console.error(`Module ${part.num}: no slide table found, skipping.`); continue; }
  if (narration.size !== slides.length) {
    console.error(`Module ${part.num}: ${narration.size} narration blocks vs ${slides.length} slides — check the spec.`);
  }

  // --- Write ----------------------------------------------------------------
  fs.mkdirSync(path.join(dir, 'voiceovers'), { recursive: true });
  fs.mkdirSync(path.join(dir, 'slides'), { recursive: true });

  for (const s of slides) {
    const nn = String(s.n).padStart(2, '0');
    const script = narration.get(s.n);
    if (!script) { console.error(`Module ${part.num} slide ${s.n}: no narration.`); continue; }
    fs.writeFileSync(path.join(dir, 'voiceovers', `${nn}-${slug(s.title)}.txt`), script + '\n');
  }

  // Only slide 1 goes to gpt-image-2, as a text-free hero illustration that
  // slides-svg.js then composites the title block onto.
  fs.writeFileSync(path.join(dir, 'slides', '01-title.txt'), `${prefixA} ${slides[0].image}\n`);

  fs.writeFileSync(path.join(dir, 'slides.json'), JSON.stringify({
    course,
    module: part.num,
    moduleTitle: part.title,
    slides: slides.map(({ n, title, text }) => ({ n, title, text })),
  }, null, 2) + '\n');

  fs.writeFileSync(path.join(dir, 'config.env'),
    `MODULE=${prefix}${part.num}\n` +
    `REF=${REF}\n`);

  if (flags.kit) {
    const kitRel = path.relative(dir, path.resolve(flags.kit));
    fs.writeFileSync(path.join(dir, 'slides-svg.js'),
      `// Renders slides 2..N as exact SVG, and composites the gpt hero into slide 1.\n` +
      `// Driven entirely by slides.json (copy lifted from the course specification).\n` +
      `const { renderDeck } = require(${JSON.stringify(kitRel.startsWith('.') ? kitRel : './' + kitRel)});\n` +
      `renderDeck(process.argv[2], require('./slides.json'));\n`);
  }

  console.log(`${dir}: ${slides.length} slides, ${narration.size} voiceovers`);
}
