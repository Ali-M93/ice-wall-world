// node bodyworld/try.js <lands> <years> [bodies] : the world with a few people in real bodies. How long do they live, and what kills them, next to the rest?
const L = require('./sim.js'), fs = require('fs'), F = require('./body/sim3d.js'), B = require('./body/body.js'), makeBridge = require('./bridge.js');
(async () => {
  const mj = await (await import('@mujoco/mujoco')).default();
  const [, , n = 2, years = 4, nb] = process.argv; if (nb) L.C.BODIES = +nb; if (process.env.NEED) L.C.BODYNEED = +process.env.NEED;
  const K = JSON.parse(fs.readFileSync(__dirname + '/taught_e3.json')).keep, G = L.upgrade(L.unpack(K[Object.keys(K).pop()][0]), L.rng(1));
  const anc = (globalThis.window = globalThis, require('./body/anc.js'), globalThis.BODYANC);
  for (let i = +(process.env.FROM || 0); i < +(process.env.FROM || 0) + +n; i++) {
    const w = L.makeWorld(700000001 + i * 7919); L.founders(G, L.rng(i + 1)).forEach(x => L.addPerson(w, x));
    const br = makeBridge({ mj, B, F, anc, Life: L }); L.step(w); br.give(w); const t0 = Date.now(); const bodyLife = [], why = {}, whyB = {};
    while (w.t < years * L.C.YEAR && w.people.some(p => p.alive)) { L.step(w);
      if (w.n % 200 === 0) w.people = w.people.filter(p => { if (!p.alive) { if (p.bodyAt != null) { bodyLife.push((w.t - p.bodyAt) / L.C.YEAR); whyB[p.cause] = (whyB[p.cause] || 0) + 1; } else why[p.cause] = (why[p.cause] || 0) + 1; } return p.alive; }); }
    const s = br.st, on = w.people.filter(p => p.alive), emb = br.slots.filter(x => x.p).map(x => ((w.t - x.p.bodyAt) / L.C.YEAR).toFixed(1));
    console.log(`land ${i} year ${(w.t / L.C.YEAR).toFixed(1)} alive ${on.length} | bodies now ${emb.join(',')} y, died in body ${bodyLife.length} (${bodyLife.map(x => x.toFixed(1)).join(',')}) why ${JSON.stringify(whyB)} | others why ${JSON.stringify(why)} | falls ${s.falls} stood-up-by-us ${s.resets} walked ${s.walked.toFixed(0)} m | physics ${(s.ms / 1000).toFixed(0)} s for ${(s.steps * 0.005).toFixed(0)} s body time, run ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  }
  process.exit();
})();
