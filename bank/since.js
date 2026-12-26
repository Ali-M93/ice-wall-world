// node bank/since.js <documents.jsonl now> <documents.jsonl taken before> <out.jsonl> : what Ali's games added since the last time, so that take.js counts no life twice
const fs = require('fs'), M = require('./mind.js'), [, , now, before, out] = process.argv, all = f => { const o = new Map(); for (const l of fs.readFileSync(f, 'utf8').split('\n')) { if (!l.trim().startsWith('{')) continue; try { const d = JSON.parse(l); if (d.id && d.data) o.set(d.id, d.data); } catch (e) {} } return o; };
const A = all(now), B = all(before), rows = []; let lives = 0;
for (const [id, a] of A) { const b = B.get(id); if (id === 'all') { rows.push({ id, data: { ...a, games: (a.games || 0) - (b ? b.games || 0 : 0) } }); continue; } const m = {};
  for (const n in a.m || {}) { const x = a.m[n], y = b && b.m && b.m[n]; if (!y) { m[n] = x; lives += x.n; continue; } if (!(x.n > y.n)) continue; const o = { ...x }; for (const k of ['n', 'g', 'a', 'm', 'y', 'kids', 'king']) o[k] = (x[k] || 0) - (y[k] || 0); o.z = x.z.map((v, i) => v - y.z[i]); if (x.c) o.c = x.c.map((v, i) => v - (y.c ? y.c[i] : 0));
    const l = M.unpackD(x.l), q = M.unpackD(y.l); o.l = M.packD(l.map((v, i) => v - q[i])); o.ways = x.ways && (!y.ways || x.ways.n > y.ways.n) ? { n: x.ways.n - (y.ways ? y.ways.n : 0), v: x.ways.v } : null; m[n] = o; lives += o.n; }
  rows.push({ id, data: { m } }); }
fs.writeFileSync(out, rows.map(r => JSON.stringify(r)).join('\n')); console.log(lives + ' lives since then');
