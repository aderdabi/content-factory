// iap-kit.js — deck renderer in The Impact Advantage brand system.
//
// Same contract as course2-kit.js: renderDeck(dir, slides.json). Slide 1 is a
// composite (gpt-image-2 hero full-bleed, exact title panel on the right);
// slides 2..N are pure SVG built from the on-slide text, laid out by the shape
// of the text, never its meaning. Nothing here writes copy.
//
// What differs from course2-kit:
//   - Brand palette: Deep Forest Green #0B2E26, Impact Green #7A8F2B,
//     Warm Off-White #F6F4EE, Graphite #2E2E2E.
//   - Brand type: Montserrat (headings) and Inter (body), loaded from ./fonts
//     (SIL OFL), measured exactly with opentype.js, so wrapping is not guessed.
//   - Course title, subtitle and module count come from slides.json, so the
//     same kit serves any course.
//   - Hero titles are set in sentence case; slide headlines in capitals.

const kit = require('./slide-kit.js');
const opentype = require('opentype.js');
const { Resvg } = require('@resvg/resvg-js');
const fs = require('fs');
const path = require('path');

const { W, H, esc } = kit;

// --- Palette -------------------------------------------------------------------
// Mutates the shared kit palette so panel() and kit.ic() draw in brand colours.
Object.assign(kit.C, {
  cream: '#F6F4EE',  // Warm Off-White, background
  dark: '#0B2E26',   // Deep Forest Green, headings and icons
  med: '#7A8F2B',    // Impact Green, accents and rules (large elements only)
  ink: '#2E2E2E',    // Graphite, body text
  grey: '#66665E',   // secondary text, 5.3:1 on the background
  panel: '#FFFFFF',
  sage: '#DCD8CA',   // panel borders
  pale: '#E7EBD8',   // icon discs
  div: '#E2DFD3',
  banner: '#EFEDE4',
  terra: '#A8432D',
});
const C = kit.C;

// --- Fonts ---------------------------------------------------------------------
const FONT_DIR = path.join(__dirname, 'fonts');
const FACES = {
  head: { family: 'Montserrat', files: { 600: 'Montserrat-SemiBold.ttf', 700: 'Montserrat-Bold.ttf', 800: 'Montserrat-ExtraBold.ttf' } },
  body: { family: 'Inter', files: { 400: 'Inter-Regular.ttf', 500: 'Inter-Medium.ttf', 600: 'Inter-SemiBold.ttf', 700: 'Inter-Bold.ttf' } },
};
const HEAD = FACES.head.family, BODY = FACES.body.family;
const FONT_FILES = Object.values(FACES).flatMap(f => Object.values(f.files).map(n => path.join(FONT_DIR, n)));

const loaded = {};
function font(face, weight) {
  const files = FACES[face].files;
  const w = Object.keys(files).map(Number).reduce((a, b) => (Math.abs(b - weight) < Math.abs(a - weight) ? b : a));
  const key = `${face}${w}`;
  if (!loaded[key]) loaded[key] = opentype.loadSync(path.join(FONT_DIR, files[w]));
  return loaded[key];
}

// Exact advance width of a string, including letter-spacing.
function textWidth(s, size, face = 'body', weight = 400, ls = 0) {
  const str = String(s);
  return font(face, weight).getAdvanceWidth(str, size, { kerning: true }) + Math.max(0, str.length - 1) * ls;
}

function wrap(text, maxW, size, face = 'body', weight = 400) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const out = [];
  let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (textWidth(next, size, face, weight) > maxW && line) { out.push(line); line = word; }
    else line = next;
  }
  if (line) out.push(line);
  return out;
}

function txt(x, y, s, o = {}) {
  const fam = o.face === 'head' ? HEAD : BODY;
  return `<text x="${x}" y="${(+y).toFixed(1)}" font-family="${fam}" font-size="${o.size || 26}" font-weight="${o.weight || 400}"`
    + ` fill="${o.fill || C.ink}" text-anchor="${o.anchor || 'start'}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}>${esc(s)}</text>`;
}

// Wrapped paragraph. Returns { svg, height, lines }.
function para(text, x, y, maxW, o = {}) {
  const size = o.size || 26, face = o.face || 'body', weight = o.weight || 400;
  const lh = o.lh || size * 1.4;
  const lines = wrap(text, maxW, size, face, weight);
  const svg = lines.map((l, i) => txt(x, y + i * lh, l, { ...o, size, face, weight })).join('');
  return { svg, height: lines.length * lh, lines: lines.length };
}

// --- Copy helpers --------------------------------------------------------------
// On-slide text is written as beats separated by full stops or middle dots.
// Split only where a stop is followed by whitespace: "2.5 tonnes" stays whole.
function beats(text) {
  return String(text)
    .split(/\.\s+|\s*[·•]\s*/)
    .map(s => s.trim().replace(/\.$/, ''))
    .filter(Boolean);
}

// "What Is Impact?" -> "What is impact?". Acronyms (two or more capitals) are kept.
function sentenceCase(s) {
  return String(s).split(' ').map((w, i) => {
    if (i === 0) return w;
    if (/^[A-Z0-9&]{2,}[a-z]?\W*$/.test(w)) return w;
    return w.toLowerCase();
  }).join(' ');
}

// --- Icons ---------------------------------------------------------------------
// Chosen from the beat's wording; purely decorative. Money maps to 'coins'
// rather than 'coin', which draws a dollar sign.
const ICON_RULES = [
  [/carbon|emission|co2|ghg|scope|footprint|fuel|diesel|gas/i, 'fuel'],
  [/water|catchment|drought|rain/i, 'drop'],
  [/storm|flood|hazard|cyclone/i, 'storm'],
  [/heat|temperature|warm|sun/i, 'sun'],
  [/cost|price|capital|budget|spend|money|financ|discount|€|value/i, 'coins'],
  [/risk|gap|wrong|fail|maladapt|trap|downside|harm/i, 'bang'],
  [/not |never|no |avoid|without/i, 'cross'],
  [/standard|iso|criteri|check|verif|assur|audit/i, 'check'],
  [/target|goal|threshold|aim/i, 'target'],
  [/decision|board|sponsor|governance|approve/i, 'flag'],
  [/measure|data|indicator|metric|number|evidence|report|figure|claim/i, 'clipboard'],
  [/customer|retail|tender|procurement|market/i, 'tag'],
  [/supplier|value chain|grower|sourc/i, 'hands'],
  [/people|worker|staff|employee|human|community|stakeholder/i, 'people'],
  [/team|function|colleague|owner/i, 'group'],
  [/product|meal|sauce|recipe|food/i, 'sauce'],
  [/factory|site|operation|building|office|plant/i, 'building'],
  [/nature|tree|forest|biodivers|ecosystem|soil|fish/i, 'tree'],
  [/year|time|horizon|duration|renewal|date|lagging|leading/i, 'cal'],
  [/energy|electric|grid|power/i, 'battery'],
  [/waste|circular|recycl|reuse|loop/i, 'trash'],
  [/balance|versus|compare|both|two |either|or /i, 'scale'],
  [/framework|canvas|column|model|matrix|map|web|system/i, 'canvas'],
  [/path|route|step|stage|chain|pathway|cycle|direction/i, 'path'],
];
const FALLBACK = ['pentagon', 'target', 'canvas', 'path', 'clipboard', 'flag'];
function iconFor(text, i) {
  for (const [re, name] of ICON_RULES) if (re.test(text)) return name;
  return FALLBACK[i % FALLBACK.length];
}

// --- Frame: brand block, pill, decoration --------------------------------------
const cfg = { brand: 'THE IMPACT ADVANTAGE', course: 'COURSE', pill: 'MODULE 1' };

function brandMark(cx, cy, r) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.med}" stroke-width="3"/>`
    + `<path d="M${cx} ${cy - r * 0.56} C ${cx - r * 0.34} ${cy - r * 0.28},${cx - r * 0.34} ${cy + r * 0.34},${cx} ${cy + r * 0.62} C ${cx + r * 0.34} ${cy + r * 0.34},${cx + r * 0.34} ${cy - r * 0.28},${cx} ${cy - r * 0.56} Z" fill="none" stroke="${C.dark}" stroke-width="2.4"/>`
    + `<line x1="${cx}" y1="${cy - r * 0.56}" x2="${cx}" y2="${cy + r * 0.72}" stroke="${C.dark}" stroke-width="2.4"/>`;
}

function header() {
  const pillW = Math.ceil(textWidth(cfg.pill, 17, 'head', 700, 1.5)) + 48;
  return brandMark(112, 92, 34)
    + `<line x1="164" y1="62" x2="164" y2="122" stroke="${C.sage}" stroke-width="2"/>`
    + txt(184, 85, cfg.brand, { face: 'head', size: 16, weight: 700, fill: C.grey, ls: 2 })
    + txt(184, 112, cfg.course, { face: 'head', size: 19, weight: 800, fill: C.dark, ls: 1.2 })
    + `<rect x="${W - 80 - pillW}" y="66" width="${pillW}" height="44" rx="22" fill="${C.dark}"/>`
    + txt(W - 80 - pillW / 2, 94, cfg.pill, { face: 'head', size: 17, weight: 700, fill: C.cream, anchor: 'middle', ls: 1.5 });
}

function decor() {
  // Quiet brand element on the right edge: a sage disc and an olive leaf stem.
  return `<circle cx="1760" cy="520" r="240" fill="${C.pale}" opacity="0.7"/>`
    + `<path d="M1630 330 C 1642 480,1630 650,1598 800" fill="none" stroke="${C.med}" stroke-width="3" stroke-linecap="round"/>`
    + `<g fill="${C.med}" opacity="0.85">`
    + `<path d="M1630 390 C 1596 380,1574 402,1578 432 C 1612 440,1634 420,1630 390 Z"/>`
    + `<path d="M1627 480 C 1661 470,1684 494,1678 524 C 1644 530,1623 510,1627 480 Z"/>`
    + `<path d="M1620 574 C 1586 566,1564 590,1570 620 C 1604 626,1624 604,1620 574 Z"/>`
    + `<path d="M1611 668 C 1645 660,1668 684,1660 714 C 1626 720,1607 698,1611 668 Z"/></g>`;
}

function frame(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`
    + `<rect width="${W}" height="${H}" fill="${C.cream}"/>${decor()}${header()}${inner}</svg>`;
}

// --- Content area --------------------------------------------------------------
const L = 80, CW = 1400, BOT = 880;
const PAD = 34, ICON_R = 30;
const overflow = [];

function headline(main) {
  let size = 52;
  while (size > 38 && textWidth(main, size, 'head', 800, 1) > CW) size -= 2;
  let lines = [main];
  if (textWidth(main, size, 'head', 800, 1) > CW) lines = wrap(main, CW, size, 'head', 800).slice(0, 2);
  const svg = lines.map((l, i) => txt(L, 214 + i * (size + 12), l, { face: 'head', size, weight: 800, fill: C.dark, ls: 1 })).join('');
  const bottom = 214 + (lines.length - 1) * (size + 12);
  return { svg: svg + `<rect x="${L}" y="${bottom + 26}" width="104" height="5" rx="2.5" fill="${C.med}"/>`, top: bottom + 76 };
}

// Brand caps border radius at 12px (slide-kit's panel uses 18).
function panel(x, y, w, h) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${C.panel}" stroke="${C.sage}" stroke-width="2"/>`;
}

function iconDisc(cx, cy, t, i, r = ICON_R) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.pale}"/>` + kit.ic(iconFor(t, i), cx, cy, C.dark);
}

function beatHeight(t, w, size) {
  return PAD + ICON_R * 2 + 30 + wrap(t, w - PAD * 2, size, 'body', 500).length * size * 1.4 + PAD;
}

function beatPanel(x, y, w, h, t, i, size) {
  const cy = y + PAD + ICON_R;
  return panel(x, y, w, h)
    + iconDisc(x + PAD + ICON_R, cy, t, i)
    + txt(x + PAD + ICON_R * 2 + 18, cy + 10, String(i + 1).padStart(2, '0'), { face: 'head', size: 26, weight: 800, fill: C.med })
    + para(t, x + PAD, cy + ICON_R + 44, w - PAD * 2, { size, weight: 500, fill: C.ink }).svg;
}

function row(bs, offset, w, y, size, gap) {
  const h = Math.max(...bs.map(t => beatHeight(t, w, size)));
  return { h, svg: bs.map((t, i) => beatPanel(L + i * (w + gap), y, w, h, t, offset + i, size)).join('') };
}

function chips(bs, top) {
  const n = bs.length;
  const cols = n <= 4 ? n : (n <= 6 ? 3 : 4);
  const rows = Math.ceil(n / cols);
  const gap = 26;
  const w = (CW - gap * (cols - 1)) / cols;
  const size = cols >= 4 ? 27 : 30;
  const textW = w - 124;
  const h = Math.max(132, Math.max(...bs.map(t => wrap(t, textW, size, 'body', 600).length)) * size * 1.32 + 76);
  const total = rows * h + (rows - 1) * gap;
  const y0 = top + Math.max(0, (BOT - top - total) / 2);
  if (y0 + total > BOT) overflow.push(`chips end at ${Math.round(y0 + total)}`);
  return bs.map((t, i) => {
    const r = Math.floor(i / cols), c = i % cols;
    const inRow = Math.min(cols, n - r * cols);
    const x = L + (CW - (inRow * w + (inRow - 1) * gap)) / 2 + c * (w + gap);
    const y = y0 + r * (h + gap);
    const lines = wrap(t, textW, size, 'body', 600);
    const ty = y + h / 2 - ((lines.length - 1) * size * 1.32) / 2 + size * 0.36;
    return panel(x, y, w, h) + iconDisc(x + 58, y + h / 2, t, i, 28)
      + lines.map((l, k) => txt(x + 104, ty + k * size * 1.32, l, { size, weight: 600, fill: C.ink })).join('');
  }).join('');
}

function statement(t, top) {
  const avail = BOT - top;
  const body = para(t, 0, 0, CW - 240, { size: 42, weight: 700, lh: 58 });
  const h = ICON_R * 2 + 60 + body.height + 56;
  const y = top + Math.max(0, (avail - h) / 2);
  if (y + h > BOT) overflow.push(`statement ends at ${Math.round(y + h)}`);
  return panel(L, y, CW, h) + iconDisc(L + CW / 2, y + 60, t, 0)
    + para(t, L + CW / 2, y + 60 + ICON_R + 56, CW - 240, { size: 42, weight: 700, lh: 58, fill: C.dark, anchor: 'middle' }).svg;
}

function layout(bs, top) {
  const n = bs.length;
  const longest = Math.max(...bs.map(t => t.length));
  if (n > 6 || (n >= 4 && longest <= 28)) return chips(bs, top);
  if (n <= 1) return statement(bs[0] || '', top);

  const cols = n <= 3 ? n : (n === 4 ? 2 : 3);
  const size = cols === 2 ? 30 : 26;
  const gap = 30;
  const w = (CW - gap * (cols - 1)) / cols;
  const avail = BOT - top;
  if (n <= 3) {
    const h = Math.max(...bs.map(t => beatHeight(t, w, size)));
    if (top + h > BOT) overflow.push(`row ends at ${Math.round(top + h)}`);
    return row(bs, 0, w, top + Math.max(0, (avail - h) / 2), size, gap).svg;
  }
  const a = bs.slice(0, cols), b = bs.slice(cols);
  const ha = Math.max(...a.map(t => beatHeight(t, w, size)));
  const hb = Math.max(...b.map(t => beatHeight(t, w, size)));
  const y = top + Math.max(0, (avail - (ha + hb + 26)) / 2);
  if (y + ha + hb + 26 > BOT) overflow.push(`rows end at ${Math.round(y + ha + hb + 26)}`);
  return row(a, 0, w, y, size, gap).svg + row(b, cols, w, y + ha + 26, size, gap).svg;
}

// --- Slide 1: gpt hero with an exact title panel -------------------------------
function heroSlide(b64, course, num, title, text) {
  const pw = 800, ip = 56, px = W - pw - 90, inner = pw - ip * 2;
  const pill = `MODULE ${num} OF ${course.moduleCount}`;
  const pillW = Math.ceil(textWidth(pill, 18, 'head', 700, 1.5)) + 48;
  const head = sentenceCase(title.replace(/^Module \d+:\s*/i, ''));
  const t = para(head, 0, 0, inner, { face: 'head', size: 58, weight: 800, lh: 68 });
  const bs = beats(text);
  const bodyLines = bs.map(b => wrap(b, inner - 34, 26, 'body', 400));

  // Flow the block top to bottom, then size the panel to it.
  let y = ip + 46 + 78;                 // first title baseline, below the pill
  const titleY = y;
  y += t.height - 68 + 40;
  const ruleY = y;
  y += 62;
  const bulletY = y;
  let by = bulletY;
  const body = bodyLines.map(lines => {
    const s = lines.map((l, k) => ({ l, y: by + k * 36 }));
    by += lines.length * 36 + 16;
    return s;
  });
  const footY = by + 28;
  const ph = footY + 30 + ip;
  const py = Math.round((H - ph) / 2);
  const at = v => py + v;

  const bullets = body.map(lines =>
    `<circle cx="${px + ip + 7}" cy="${at(lines[0].y) - 9}" r="5" fill="${C.med}"/>`
    + lines.map(({ l, y: ly }) => txt(px + ip + 32, at(ly), l, { size: 26, fill: C.ink })).join('')
  ).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`
    + `<rect width="${W}" height="${H}" fill="${C.cream}"/>`
    + `<image href="data:image/png;base64,${b64}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice"/>`
    + `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="12" fill="${C.cream}" opacity="0.96"/>`
    + `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="12" fill="none" stroke="${C.sage}" stroke-width="2"/>`
    + `<rect x="${px + ip}" y="${at(ip)}" width="${pillW}" height="46" rx="23" fill="${C.dark}"/>`
    + txt(px + ip + pillW / 2, at(ip + 30), pill, { face: 'head', size: 18, weight: 700, fill: C.cream, anchor: 'middle', ls: 1.5 })
    + para(head, px + ip, at(titleY), inner, { face: 'head', size: 58, weight: 800, lh: 68, fill: C.dark }).svg
    + `<rect x="${px + ip}" y="${at(ruleY)}" width="104" height="5" rx="2.5" fill="${C.med}"/>`
    + bullets
    + txt(px + ip, at(footY), course.title.toUpperCase(), { face: 'head', size: 17, weight: 700, fill: C.grey, ls: 1.5 })
    + txt(px + ip, at(footY + 28), `${sentenceCase(course.subtitle)} · ${cfg.brand.toLowerCase().replace(/\b\w/g, c => c.toUpperCase())}`, { size: 17, fill: C.grey })
    + `</svg>`;
}

// --- Render ----------------------------------------------------------------------
function render(svg, out) {
  const r = new Resvg(svg, {
    fitTo: { mode: 'width', value: W },
    font: { loadSystemFonts: false, fontFiles: FONT_FILES, defaultFontFamily: BODY, sansSerifFamily: BODY },
  });
  fs.writeFileSync(out, r.render().asPng());
  console.log('  svg ->', out);
}

function renderDeck(dir, spec) {
  const { course, module: num, slides } = spec;
  if (!course) throw new Error('slides.json has no "course" block; re-run extract-course-spec.js');
  cfg.course = course.title.toUpperCase();
  cfg.pill = `MODULE ${num} OF ${course.moduleCount}`;
  const MOD = process.env.MODULE || `m${num}`;

  for (const s of slides) {
    const nn = String(s.n).padStart(2, '0');
    const out = `${dir}/${MOD}-s${nn}.png`;
    overflow.length = 0;

    if (s.n === 1) {
      let b64;
      try { b64 = kit.readGpt(dir, `${MOD}-s01.png`); }
      catch { console.error(`  !! slide 01: gpt hero not found (${MOD}-s01.png), skipping composite`); continue; }
      render(heroSlide(b64, course, num, s.title, s.text), out);
      continue;
    }

    const bs = beats(s.text);
    const h = headline(s.title.toUpperCase());
    const svg = frame(h.svg + layout(bs, h.top));
    // Guard: every beat must reach the canvas, and nothing may run off the floor.
    for (const b of bs) {
      const probe = esc(b.split(' ')[0]);
      if (!svg.includes(probe)) throw new Error(`slide ${nn}: beat not rendered: "${b}"`);
    }
    if (overflow.length) console.error(`  !! slide ${nn} overflows: ${overflow.join(', ')}`);
    render(svg, out);
  }
}

module.exports = { renderDeck, heroSlide, layout, beats, wrap, para, textWidth, sentenceCase, render, frame, C };
