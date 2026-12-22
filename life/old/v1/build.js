// node life/build.js <train.json> : exam on lands nobody has seen, then write people.js for the page
const L = require('./sim.js'), fs = require('fs'), d = JSON.parse(fs.readFileSync(process.argv[2]));
const N = +process.argv[3] || 60, still = { sex: 0, w: new Float32Array(L.NW), look: { skin: 0, hair: 0, cloth: 0, tall: 0 } };
function exam(genes, T) { let life = 0, lived = 0, n = 0; for (let i = 0; i < N; i++) { const w = L.makeWorld(900000001 + i * 7919); genes.forEach(g => L.addPerson(w, g)); L.run(w, T); for (const p of w.people) { life += p.age; lived += p.alive; n++; } } return { life: life / n, lived: lived / n }; }
const s = exam(Array(10).fill(still)); console.log('still', s);
for (const g in d.keep) { const G = d.keep[g].map(L.unpack), a = exam(G); console.log('gen', g, a.life.toFixed(0) + 's', (a.lived * 100).toFixed(0) + '% alive at 5 min'); }
const last = Object.keys(d.keep).pop(); console.log('last gen, 30 min:', exam(d.keep[last].map(L.unpack), 1800));
const H = d.hist.map(h => { const o = {}; for (const k in h) o[k] = +h[k].toFixed(3); return o; });
fs.writeFileSync(__dirname + '/people.js', '// made by build.js from life/train.js seed ' + d.seed + '\nconst PEOPLE=' + JSON.stringify({ still: s.life, hist: H, keep: d.keep }) + ';\n');
