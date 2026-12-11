// make-style-ref.js — render a text-free swatch card in a course palette, used as
// the reference image for gpt-image-2's edits endpoint. Anchors colour without
// imposing layout or text (see modules/README.md §5, "The reference-image trap").
// Usage: node scripts/svg-slides/make-style-ref.js <out.png>
const { Resvg } = require('@resvg/resvg-js');
const fs = require('fs');

const P = { bg: '#F6F4EE', forest: '#0B2E26', olive: '#7A8F2B', sage: '#A8B98A', graphite: '#2E2E2E', gold: '#C8A96B' };
const W = 1536, H = 864;
const sw = (x, c) => `<rect x="${x}" y="96" width="240" height="170" rx="12" fill="${c}"/>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<rect width="${W}" height="${H}" fill="${P.bg}"/>
${sw(96, P.forest)}${sw(368, P.olive)}${sw(640, P.sage)}${sw(912, P.gold)}${sw(1184, P.graphite)}
<rect x="96" y="330" width="420" height="120" rx="60" fill="${P.sage}" opacity="0.55"/>
<circle cx="640" cy="390" r="60" fill="${P.gold}" opacity="0.8"/>
<path d="M870 300 C 815 320, 800 390, 840 430 C 890 405, 900 345, 870 300 Z" fill="${P.olive}"/>
<rect x="1080" y="380" width="200" height="150" rx="10" fill="#FFFFFF" stroke="${P.sage}" stroke-width="3"/>
<rect x="1110" y="420" width="140" height="10" rx="5" fill="${P.sage}"/>
<rect x="1110" y="450" width="100" height="10" rx="5" fill="${P.sage}"/>
<path d="M96 760 C 400 660, 700 690, 1000 610 C 1200 560, 1350 560, 1440 540 L1440 792 L96 792 Z" fill="${P.olive}"/>
<path d="M96 792 C 400 740, 800 740, 1000 700 C 1200 665, 1350 670, 1440 662 L1440 792 Z" fill="${P.forest}"/>
</svg>`;
fs.writeFileSync(process.argv[2], new Resvg(svg).render().asPng());
console.log('style ref ->', process.argv[2]);
