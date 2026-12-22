// node life/train.js <seed> <generations> <out.json> : teach a line of people from zero, keep the 10 best of some generations
const L = require('./sim.js'), fs = require('fs'), [, , seed, G, out] = process.argv;
const KEEP = [1, 5, 10, 20, 30, 50, 75, 100, 150, 200, 300, 400, 500], e = new L.Evolution({ seed: +seed, villages: 12, rounds: 3 }), keep = {};
for (let g = 1; g <= +G; g++) { const { st, best } = e.generation(); if (KEEP.includes(g) || g == G) keep[g] = best.map(L.pack);
  if (g < 6 || g % 10 == 0) console.log(g, Object.entries(st).slice(1).map(([k, v]) => k + ' ' + v.toFixed(2)).join('  ')); }
fs.writeFileSync(out, JSON.stringify({ seed: +seed, hist: e.hist, keep }));
