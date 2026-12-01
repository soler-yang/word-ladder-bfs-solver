#!/usr/bin/env node
import {
  solveExactStepLadder,
  solveShortestLadder,
  solveWeaverXLadder,
  traceBfsWavefront,
  SUPPORTED_LANGS,
  WORDS,
} from '../src/solver.mjs';

const args = process.argv.slice(2);
const positional = [];
let exactSteps = null;
let showTrace = false;
let weaverX = false;
let lang = 'en';

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--steps' && args[i + 1]) {
    exactSteps = Number.parseInt(args[++i], 10);
  } else if (args[i] === '--lang' && args[i + 1]) {
    lang = args[++i].toLowerCase();
  } else if (args[i] === '--weaver-x') {
    weaverX = true;
  } else if (args[i] === '--trace') {
    showTrace = true;
  } else if (args[i] === '--diameter') {
    const path = solveShortestLadder('atom', 'unau', 'en');
    console.log(`ENABLE2K 4-letter graph diameter (${path.length - 1} moves): ${path.join(' -> ')}`);
    process.exit(0);
  } else if (!args[i].startsWith('-')) {
    positional.push(args[i]);
  }
}

if (!SUPPORTED_LANGS.includes(lang)) {
  console.error(`Unsupported --lang "${lang}". Choose one of: ${SUPPORTED_LANGS.join(', ')}`);
  process.exit(1);
}

const [start, target] = positional;
if (!start || !target) {
  console.log(
    `word-ladder-bfs-solver v3.0.0 — 5 native languages (${SUPPORTED_LANGS.join('/').toUpperCase()}), ENABLE2K 3–5L (${WORDS.length} 4L words), Weaver-X (+1/-1 letter).\n` +
    `Live web solver (52,068 3–7L words + 5 languages): https://getwordladder.com/word-ladder-solver\n\n` +
    `Usage:\n` +
    `  node bin/solve-ladder.mjs COLD WARM [--steps 5] [--trace]\n` +
    `  node bin/solve-ladder.mjs CAT BOATS --weaver-x\n` +
    `  node bin/solve-ladder.mjs CASA LAGO --lang es\n` +
    `  node bin/solve-ladder.mjs --diameter`
  );
  process.exit(0);
}

const route = weaverX
  ? solveWeaverXLadder(start, target)
  : exactSteps !== null
    ? solveExactStepLadder(start, target, exactSteps, lang)
    : solveShortestLadder(start, target, lang);

if (!route) {
  const modeLabel = weaverX ? 'Weaver-X (+1/-1)' : exactSteps !== null ? `exact ${exactSteps}-move` : `shortest (${lang.toUpperCase()})`;
  console.error(`No valid ${modeLabel} word ladder found between ${start.toUpperCase()} and ${target.toUpperCase()}.`);
  process.exit(1);
}

const prefix = weaverX
  ? `Weaver-X path (${route.length - 1} moves)`
  : exactSteps !== null
    ? `Exact ${exactSteps}-move path (${lang.toUpperCase()})`
    : `Shortest path (${route.length - 1} moves, ${lang.toUpperCase()})`;
console.log(`${prefix}: ${route.join(' -> ')}`);

if (showTrace && !weaverX) {
  const trace = traceBfsWavefront(start, target, lang);
  if (trace) {
    console.log(`BFS wavefront (${trace.totalVisited} visited nodes across ${trace.layers.length - 1} layers):`);
    trace.layers.forEach((layer, idx) => {
      const sample = layer.slice(0, 8).join(', ') + (layer.length > 8 ? `, +${layer.length - 8} more` : '');
      console.log(`  d=${idx} (${layer.length} node${layer.length === 1 ? '' : 's'}): ${sample}`);
    });
  }
}
