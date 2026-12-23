// node life/train.js <seed> <lessons> <out.json> [stock.json,...] : teach tribes, from zero or from minds that already know the older stages
const { Worker, isMainThread, parentPort } = require('worker_threads'), L = require('./sim.js'), fs = require('fs');
if (!isMainThread) parentPort.on('message', m => parentPort.postMessage({ q: m.q, st: L.play(m.g, m.seed, m.g2) }));
else (async () => {
  const [, , seed, G, out, from] = process.argv, KEEP = [1, 5, 10, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200, 250, 300], keep = {}, all = f => Object.values(JSON.parse(fs.readFileSync(f)).keep);
  const stock = from && from.split(',').flatMap(f => all(f).slice(-1).flat()).map(L.unpack), e = new L.Evolution({ seed: +seed, from: stock }), pool = Array.from({ length: +process.env.CORES || 4 }, () => new Worker(__filename));
  const play = jobs => new Promise(ok => { const res = []; let next = 0, done = 0; const give = w => { if (next < jobs.length) { const q = next++, mind = i => ({ w: e.pop[i].w, look: e.pop[i].look }); w.postMessage({ q, g: mind(jobs[q].i), g2: mind(jobs[q].j), seed: jobs[q].seed }); } };
    for (const w of pool) { w.removeAllListeners('message'); w.on('message', m => { res[m.q] = m.st; if (++done === jobs.length) ok(res); else give(w); }); give(w); } });
  for (let g = 1; g <= +G; g++) { const j = e.jobs(), { st, best } = e.finish(j, await play(j)); if (KEEP.includes(g) || g == G) keep[g] = [L.pack(best)];
    if (g < 6 || g % 5 == 0) { console.log(g, Object.entries(st).slice(1).map(([k, v]) => k + ' ' + v.toFixed(2)).join('  ')); fs.writeFileSync(out, JSON.stringify({ seed: +seed, hist: e.hist, keep: { ...keep, [g]: [L.pack(best)] } })); } }
  process.exit();
})();
