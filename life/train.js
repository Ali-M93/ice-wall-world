// node life/train.js <seed> <generations> <out.json> [stage1.json] : teach a line of people (from zero, or from people who already know how to live), keep the 10 best of some generations
const L = require('./sim.js'), fs = require('fs'), [, , seed, G, out, from] = process.argv;
const stock = from && from.split(',').flatMap(f => Object.values(JSON.parse(fs.readFileSync(f)).keep).slice(-3).flat()).map(L.unpack);
const save = (g, best) => fs.writeFileSync(out, JSON.stringify({ seed: +seed, hist: e.hist, keep: best ? { ...keep, [g]: best.map(L.pack) } : keep }));
const KEEP = [1, 5, 10, 20, 40, 60, 80, 100, 125, 150, 200, 250, 300, 400, 500], e = new L.Evolution({ seed: +seed, villages: 10, rounds: 2, from: stock }), keep = {};
for (let g = 1; g <= +G; g++) { const { st, best } = e.generation(); if (KEEP.includes(g) || g == G) keep[g] = best.map(L.pack);
  if (g < 6 || g % 10 == 0) { console.log(g, Object.entries(st).slice(1).map(([k, v]) => k + ' ' + v.toFixed(2)).join('  ')); if (g > 20) save(g, best); } }
save(+G);
