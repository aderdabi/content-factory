// Renders slides 2..N as exact SVG, and composites the gpt hero into slide 1.
// Driven entirely by slides.json (copy lifted from the course specification).
const { renderDeck } = require('../../scripts/svg-slides/course2-kit.js');
renderDeck(process.argv[2], require('./slides.json'));
