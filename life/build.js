// node life/build.js <train.json> : exam on lands nobody has seen, then write people.js for the page
const L = require('./sim.js'), fs = require('fs'), d = JSON.parse(fs.readFileSync(process.argv[2]));
// 24 lands, ten founders each, left alone for 1200 s = 300 years: does the family go on?
const N = +process.argv[3] || 24;
for (const g in d.keep) { const G = d.keep[g].map(L.unpack), P = [90, 200, 300], a = [0, 0, 0], ok = [0, 0, 0]; let line = 0, fed = 0, kids = 0; const why = {};
  for (let i = 0; i < N; i++) { const w = L.makeWorld((+process.env.OFF || 900000001) + i * 7919); G.forEach(x => L.addPerson(w, x)); P.forEach((y, j) => { L.run(w, y * 4); const n = w.people.filter(p => p.alive).length; a[j] += n / N; ok[j] += (n > 0) / N; }); line += Math.max(...w.people.map(p => p.line)) / N; for (const p of w.people) { if (p.mom) { kids++; if (p.fed) fed++; } if (!p.alive) why[p.cause] = (why[p.cause] || 0) + 1; } }
  console.log(g, 'alive at year 90/200/300:', a.map(v => v.toFixed(1)).join(' '), ' lands still alive:', ok.map(v => (v * 100).toFixed(0) + '%').join(' '), ' generations', line.toFixed(1), 'kids fed', (fed / kids).toFixed(2), JSON.stringify(why)); }
const H = d.hist.map(h => { const o = {}; for (const k in h) o[k] = +h[k].toFixed(2); return o; });
if (process.argv[4] !== 'dry') fs.writeFileSync(__dirname + '/people.js', '// made by build.js from life/train.js seed ' + d.seed + '\nconst PEOPLE=' + JSON.stringify({ hist: H, keep: d.keep }) + ';\n');
