// node bank/round.js <bank.json> <seed> <minutes> <years> <out.json> [cores] : plays whole lands with the bank until the time is up, and adds up what became of each mind
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads'), fs = require('fs'), { L, M, taught, live } = require('./land.js');
if (!isMainThread) { const bank = JSON.parse(fs.readFileSync(workerData.bank)), base = taught();
  parentPort.on('message', m => { const o = live({ base, bank, seed: m.seed, years: m.years, folk: m.folk }), B = bank.B, by = {}, odd = [];
    const rows = o.D.close(); for (const r of rows) { const b = r.p.gene.bank, q = by[b.n] = by[b.n] || { n: 0, g: 0, gg: 0, a: 0, z: new Array(7).fill(0), b: new Array(M.NB).fill(0), t: 0, m: 0, l: new Float32Array(M.ND), y: 0, kids: 0 };
      q.n++; q.g += r.gen; q.gg += r.gen * r.gen; q.y += r.p.age / L.C.YEAR; q.kids += r.p.kids.length; if (r.grown) { q.a++; M.DEED.forEach((k, i) => q.z[i] += r.z[k]); for (let i = 0; i < M.NB; i++) q.b[i] += r.e.b[i] / r.e.a; }
      if (r.p.mom && r.p.taught) { const g = M.gained(L, M.dress(L, base.w, B, M.unpackD(b.d)), r.p.gene.w, B); let s = 0; for (const x of g) s += x * x; if (s < 400) { q.m++; for (let i = 0; i < M.ND; i++) q.l[i] += g[i]; } }
      if (r.grown && r.p.age > L.C.YEAR * 3) odd.push({ n: b.n, seed: m.seed, years: +(r.p.age / L.C.YEAR).toFixed(1), b: Array.from(r.e.b, x => +(x / r.e.a).toFixed(3)), z: M.DEED.map(k => +r.z[k].toFixed(1)), king: !!r.p.crowned }); }
    parentPort.postMessage({ by, sum: { ...o.sum, folk: m.folk, seed: m.seed }, odd }); });
} else { const [, , file, seed, minutes, years, out, cores] = process.argv, end = Date.now() + minutes * 6e4, r = L.rng(+seed), T = { by: {}, lands: [], odd: [] }; let open = 0, longest = 0, k = 0;
  for (let i = 0; i < (+cores || 4); i++) { const w = new Worker(__filename, { workerData: { bank: file } }); open++; let t0 = 0;
    const give = () => { if (Date.now() + longest * 1.1 > end) { w.terminate(); if (!--open) { for (const q of Object.values(T.by)) q.l = M.packD(Array.from(q.l, x => x / Math.max(1, q.m))); fs.writeFileSync(out, JSON.stringify(T)); const a = T.lands; console.log('lands', a.length, 'alive', (a.reduce((s, o) => s + o.alive, 0) / a.length).toFixed(1), 'lives', Object.values(T.by).reduce((s, q) => s + q.n, 0)); process.exit(); } return; }
      t0 = Date.now(); const f = k++; w.postMessage({ seed: r() * 4294967296 >>> 0, years: +years, folk: f % 2 ? (f >> 1) % 8 : -1 }); }; // every second land belongs to one people alone, so that a people is also seen among its own
    w.on('error', e => { console.error('a land stopped:', e); process.exitCode = 1; open--; });
    w.on('message', m => { longest = Math.max(longest, Date.now() - t0); for (const n in m.by) { const a = T.by[n], b = m.by[n]; if (!a) { T.by[n] = b; continue; } for (const j of ['n', 'g', 'gg', 'a', 't', 'm', 'y', 'kids']) a[j] += b[j]; for (const j of ['z', 'b', 'l']) for (let i = 0; i < a[j].length; i++) a[j][i] += b[j][i]; } T.lands.push(m.sum);
      T.odd.push(...m.odd); give(); }); give(); } }
