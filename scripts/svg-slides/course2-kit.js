// course2-kit.js — deck renderer for "Climate Fundamentals: from Climate Risk
// to Adaptation Venture".
//
// Slide 1 is a composite: the gpt-image-2 hero illustration full-bleed, with the
// title block laid over it as exact SVG. Slides 2..N are pure SVG, driven by the
// module's slides.json (title + on-slide text lifted verbatim from the course
// specification). Nothing here invents copy: layout is chosen from the shape of
// the text, never from its meaning.
//
// Palette is the one mandated by the spec's STYLE PREFIX blocks, so the SVG
// slides and the gpt hero read as one deck.

const kit = require('./slide-kit.js');
const fs = require('fs');

const { W, H, F, esc } = kit;

// --- Palette (spec §0.3) -----------------------------------------------------
Object.assign(kit.C, {
  cream: '#FAF8F4',   // off-white background
  dark:  '#0B3D2E',   // deep forest green
  med:   '#3E9B6E',   // leaf green
  ink:   '#12312A',
  grey:  '#8C9A93',
  panel: '#FFFFFF',
  sage:  '#DED2BC',   // warm sand, used for borders
  pale:  '#EDE4D4',
  div:   '#E4D9C4',
  banner:'#F1EADC',
  terra: '#C96F4A',
});
const C = kit.C;
const SKY = '#BFD9E2';

kit.cfg.brand = ['CLIMATE', 'FUNDAMENTALS', 'RISK TO VENTURE'];

// --- Text measurement and wrapping ------------------------------------------
// Helvetica has no metrics available to resvg here, so approximate: wide caps
// and digits run heavier than lowercase.
function textWidth(s, fs, bold) {
  let w = 0;
  for (const ch of String(s)) {
    if (/[A-Z0-9@#%&]/.test(ch)) w += 0.62;
    else if (/[ilj.,:;'!|]/.test(ch)) w += 0.28;
    else if (/[mwMW]/.test(ch)) w += 0.85;
    else if (/ /.test(ch)) w += 0.28;
    else w += 0.53;
  }
  return w * fs * (bold ? 1.06 : 1);
}

function wrap(text, maxW, fs, bold) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const out = [];
  let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (textWidth(next, fs, bold) > maxW && line) { out.push(line); line = word; }
    else line = next;
  }
  if (line) out.push(line);
  return out;
}

// Draw wrapped text, returns {svg, height}.
function para(text, x, y, maxW, opt = {}) {
  const fs = opt.size || 26;
  const lh = opt.lh || fs * 1.42;
  const fill = opt.fill || C.ink;
  const weight = opt.weight || 400;
  const anchor = opt.anchor || 'start';
  const lines = wrap(text, maxW, fs, weight >= 700);
  const svg = lines.map((l, i) =>
    `<text x="${x}" y="${(y + i * lh).toFixed(1)}" font-family="${F}" font-size="${fs}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(l)}</text>`
  ).join('');
  return { svg, height: lines.length * lh, lines: lines.length };
}

// --- Beats -------------------------------------------------------------------
// On-slide text in the spec is written as short declarative beats separated by
// full stops. Split only where a stop is followed by whitespace, which leaves
// decimals ("1.52°C") and "$220bn" intact.
function beats(text) {
  return String(text)
    .split(/\.\s+|\s*[·•]\s*/)
    .map(s => s.trim().replace(/\.$/, ''))
    .filter(Boolean);
}

// --- Icon selection ----------------------------------------------------------
const ICON_RULES = [
  [/water|drought|rain|reservoir|aquifer|irrigat|borehole|thirst|desalin/i, 'drop'],
  [/storm|flood|typhoon|cyclone|hurricane|surge/i, 'storm'],
  [/heat|temperature|warm|degree|1\.5|sun|solar/i, 'sun'],
  [/pay|price|cost|revenue|money|finance|fund|subscription|billion|trillion|\$|€/i, 'coin'],
  [/invest|capital|budget|procure/i, 'coins'],
  [/customer|farmer|communit|people|household|user/i, 'people'],
  [/partner|stakeholder|team|cohort|group/i, 'group'],
  [/nature|forest|mangrove|tree|ecosystem|biodiversit|reef|soil|planting/i, 'tree'],
  [/city|urban|building|infrastructure|roof|school|airport/i, 'building'],
  [/risk|hazard|danger|warning|gap|trap|wrong|fail|maladapt/i, 'bang'],
  [/test|criteri|standard|checklist|indicator|qualif|pass/i, 'check'],
  [/not |never|no |avoid|discard|reject/i, 'cross'],
  [/year|20\d\d|decade|schedule|calendar|timing|season/i, 'cal'],
  [/target|goal|threshold|aim|1\.5°C/i, 'target'],
  [/energy|electric|battery|power|grid/i, 'battery'],
  [/wall|concrete|barrier|defence|defense|grey|engineer/i, 'wall'],
  [/balance|versus|compare|trade-?off|either|both/i, 'scale'],
  [/framework|canvas|column|model|design|map/i, 'canvas'],
  [/path|route|journey|step|stage|pathway/i, 'path'],
  [/measure|monitor|data|forecast|intelligence|evidence|report/i, 'clipboard'],
  [/government|public|policy|ministry|state|nation/i, 'flag'],
  [/waste|circular|recycl|reuse|repair|loop/i, 'trash'],
  [/fuel|diesel|fossil|emission|carbon/i, 'fuel'],
  [/food|crop|farm|agricultur|seed|harvest|grain|yield/i, 'sack'],
  [/transport|mobilit|vehicle|road|port|ship/i, 'path'],
];
const FALLBACK = ['pentagon', 'flag', 'target', 'canvas', 'path', 'clipboard'];

function iconFor(text, i) {
  for (const [re, name] of ICON_RULES) if (re.test(text)) return name;
  return FALLBACK[i % FALLBACK.length];
}

// --- Headline ----------------------------------------------------------------
// Left-aligned and set below the brand block, so a long title can use the full
// content width instead of colliding with the logo. Auto-fits to at most two
// lines. Returns the y the content may start at.
const L = 80, CW = 1400;             // content left edge and width (80..1480)
const BOT = 878;                     // content floor

function headline(main) {
  let fs = 54;
  while (fs > 34 && textWidth(main, fs, true) > CW) fs -= 2;
  let lines = [main];
  if (textWidth(main, fs, true) > CW) { fs = 42; lines = wrap(main, CW, fs, true).slice(0, 2); }
  const svg = lines.map((l, i) =>
    `<text x="${L}" y="${196 + i * (fs + 12)}" font-family="${F}" font-size="${fs}" font-weight="800" fill="${C.dark}" letter-spacing="1">${esc(l)}</text>`
  ).join('');
  const bottom = 196 + (lines.length - 1) * (fs + 12);
  return { svg: svg + `<rect x="${L}" y="${bottom + 26}" width="104" height="4" rx="2" fill="${C.med}"/>`, top: bottom + 74 };
}

// --- Panel with an icon and a wrapped beat -----------------------------------
const PAD = 34, ICON_R = 30;

// Height a beat panel needs at a given width and font size.
function beatHeight(text, w, size) {
  const lines = wrap(text, w - PAD * 2, size, false).length;
  return PAD + ICON_R * 2 + 30 + lines * (size * 1.42) + PAD;
}

function beatPanel(x, y, w, h, text, idx, size) {
  const iconCy = y + PAD + ICON_R;
  return kit.panel(x, y, w, h)
    + `<circle cx="${x + PAD + ICON_R}" cy="${iconCy}" r="${ICON_R}" fill="${C.pale}"/>`
    + kit.ic(iconFor(text, idx), x + PAD + ICON_R, iconCy, C.dark)
    + `<text x="${x + PAD + ICON_R * 2 + 18}" y="${iconCy + 10}" font-family="${F}" font-size="26" font-weight="800" fill="${C.med}">${esc(String(idx + 1).padStart(2, '0'))}</text>`
    + para(text, x + PAD, iconCy + ICON_R + 42, w - PAD * 2, { size, fill: C.ink, weight: 500 }).svg;
}

// Lay a row of panels out, hugging the tallest beat in the row.
function row(bs, offset, x0, w, y, size, gap) {
  const h = Math.max(...bs.map(t => beatHeight(t, w, size)));
  return { h, svg: bs.map((t, i) => beatPanel(x0 + i * (w + gap), y, w, h, t, offset + i, size)).join('') };
}

// --- Chips -------------------------------------------------------------------
// For lists (many short beats). Every item is rendered: nothing is truncated.
function chips(bs, top) {
  const n = bs.length;
  const cols = n <= 4 ? n : (n <= 6 ? 3 : 4);
  const rows = Math.ceil(n / cols);
  const gap = 26;
  const w = (CW - gap * (cols - 1)) / cols;
  const size = cols >= 4 ? 28 : 32;
  const textW = w - 116;
  const hh = Math.max(...bs.map(t => wrap(t, textW, size, false).length)) * (size * 1.34) + 76;
  const h = Math.max(132, hh);
  const y0 = top + Math.max(0, ((BOT - top) - (rows * h + (rows - 1) * gap)) / 2);

  return bs.map((t, i) => {
    // Centre a short final row.
    const r = Math.floor(i / cols), c = i % cols;
    const inRow = Math.min(cols, n - r * cols);
    const rowW = inRow * w + (inRow - 1) * gap;
    const x = L + (CW - rowW) / 2 + c * (w + gap);
    const y = y0 + r * (h + gap);
    const lines = wrap(t, textW, size, false);
    const ty = y + h / 2 - ((lines.length - 1) * size * 1.34) / 2 + size * 0.36;
    return kit.panel(x, y, w, h)
      + `<circle cx="${x + 56}" cy="${y + h / 2}" r="28" fill="${C.pale}"/>`
      + kit.ic(iconFor(t, i), x + 56, y + h / 2, C.dark)
      + lines.map((l, k) =>
          `<text x="${x + 100}" y="${(ty + k * size * 1.34).toFixed(1)}" font-family="${F}" font-size="${size}" font-weight="600" fill="${C.ink}">${esc(l)}</text>`
        ).join('');
  }).join('');
}

// --- Layouts -----------------------------------------------------------------
function layout(bs, top) {
  const n = bs.length, avail = BOT - top;
  const longest = Math.max(...bs.map(t => t.length));

  // Lists: short items, or more than six of them. Chips show all of them.
  if (n > 6 || (n >= 4 && longest <= 26)) return chips(bs, top);

  if (n <= 1) {
    const t = bs[0] || '';
    const body = para(t, L + CW / 2, 0, CW - 220, { size: 44, weight: 700, fill: C.dark, anchor: 'middle', lh: 62 });
    const h = ICON_R * 2 + 56 + body.height + 60;
    const y = top + Math.max(0, (avail - h) / 2);
    return kit.panel(L, y, CW, h)
      + `<circle cx="${L + CW / 2}" cy="${y + 58}" r="${ICON_R}" fill="${C.pale}"/>`
      + kit.ic(iconFor(t, 0), L + CW / 2, y + 58, C.dark)
      + para(t, L + CW / 2, y + 58 + ICON_R + 52, CW - 220,
             { size: 44, weight: 700, fill: C.dark, anchor: 'middle', lh: 62 }).svg;
  }

  // One row for 2 or 3 beats, two rows beyond that.
  const cols = n <= 3 ? n : (n === 4 ? 2 : 3);
  const size = cols === 2 ? 30 : (cols === 3 ? 25 : 26);
  const gap = 30;
  const w = (CW - gap * (cols - 1)) / cols;

  if (n <= 3) {
    const h = Math.max(...bs.map(t => beatHeight(t, w, size)));
    return row(bs, 0, L, w, top + Math.max(0, (avail - h) / 2), size, gap).svg;
  }

  const a = bs.slice(0, cols), b = bs.slice(cols, 6);
  const ha = Math.max(...a.map(t => beatHeight(t, w, size)));
  const hb = Math.max(...b.map(t => beatHeight(t, w, size)));
  const y = top + Math.max(0, (avail - (ha + hb + 26)) / 2);
  return row(a, 0, L, w, y, size, gap).svg + row(b, cols, L, w, y + ha + 26, size, gap).svg;
}

// --- Slide 1: gpt hero + exact title overlay ---------------------------------
function heroSlide(b64, moduleNum, title, text) {
  // The panel sits on the right: the spec's hero prompts place their subject
  // (a founder, a boat, a community) left of centre, so this keeps it visible.
  const pw = 812, ipad = 56, px = W - pw - 96;
  const inner = pw - ipad * 2;
  const pill = `MODULE ${moduleNum} OF 5`;
  const pillW = Math.max(210, 13 * pill.length);

  // Flow the block, then size the panel to it and centre it vertically.
  let y = ipad + 46;                                   // below the pill
  const t = para(title.replace(/^Module \d+:\s*/i, ''), px + ipad, 0, inner,
    { size: 62, weight: 800, fill: C.dark, lh: 72 });
  const titleY = y + 74;
  y = titleY + t.height - 72 + 46;                     // rule sits under the last line
  const ruleY = y;
  y += 56;
  const bulletY = y;
  const bs = beats(text);
  y += bs.length * 54 + 34;
  const footY = y;
  const ph = footY + 46 + ipad;
  const py = Math.round((H - ph) / 2);

  const at = v => py + v;
  const body = bs.map((b, i) =>
    `<circle cx="${px + ipad + 8}" cy="${at(bulletY + i * 54) - 9}" r="5" fill="${C.med}"/>`
    + `<text x="${px + ipad + 34}" y="${at(bulletY + i * 54)}" font-family="${F}" font-size="26" fill="${C.ink}">${esc(b)}</text>`
  ).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`
    + `<rect width="${W}" height="${H}" fill="${C.cream}"/>`
    + `<image href="data:image/png;base64,${b64}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice"/>`
    + `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="26" fill="${C.cream}" opacity="0.96"/>`
    + `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="26" fill="none" stroke="${C.sage}" stroke-width="2"/>`
    + `<rect x="${px + ipad}" y="${at(ipad)}" width="${pillW}" height="46" rx="23" fill="${C.dark}"/>`
    + `<text x="${px + ipad + pillW / 2}" y="${at(ipad + 30)}" font-family="${F}" font-size="19" font-weight="700" fill="${C.cream}" text-anchor="middle" letter-spacing="1.5">${pill}</text>`
    + para(title.replace(/^Module \d+:\s*/i, ''), px + ipad, at(titleY), inner,
           { size: 62, weight: 800, fill: C.dark, lh: 72 }).svg
    + `<rect x="${px + ipad}" y="${at(ruleY)}" width="104" height="4" rx="2" fill="${C.med}"/>`
    + body
    + `<text x="${px + ipad}" y="${at(footY)}" font-family="${F}" font-size="20" font-weight="700" fill="${C.grey}" letter-spacing="1.5">CLIMATE FUNDAMENTALS</text>`
    + `<text x="${px + ipad}" y="${at(footY + 26)}" font-family="${F}" font-size="18" fill="${C.grey}" letter-spacing="0.5">From climate risk to adaptation venture</text>`
    + `</svg>`;
}

// --- Deck --------------------------------------------------------------------
function renderDeck(dir, spec) {
  const { module: num, moduleTitle, slides } = spec;
  kit.cfg.pill = `MODULE ${num} OF 5`;

  for (const s of slides) {
    const nn = String(s.n).padStart(2, '0');
    const out = `${dir}/${process.env.MODULE || `c2m${num}`}-s${nn}.png`;

    if (s.n === 1) {
      const file = `${process.env.MODULE || `c2m${num}`}-s01.png`;
      let b64;
      try { b64 = kit.readGpt(dir, file); }
      catch (e) { console.error(`  !! slide 01: gpt hero not found (${file}), skipping composite`); continue; }
      kit.render(heroSlide(b64, num, s.title, s.text), out);
      continue;
    }

    const h = headline(s.title.toUpperCase());
    kit.render(kit.frame(h.svg + layout(beats(s.text), h.top)), out);
  }
}

module.exports = { renderDeck, beats, wrap, para, layout, heroSlide, C, SKY };
