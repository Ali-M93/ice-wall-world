// node life/pack.js <train.json> <last lesson> : write people.js for the page
const fs = require('fs'), d = JSON.parse(fs.readFileSync(process.argv[2])), G = +process.argv[3], keep = {}; for (const g in d.keep) if (g <= G) keep[g] = d.keep[g];
const hist = d.hist.slice(0, G).map(h => { const o = {}; for (const k in h) o[k] = +h[k].toFixed(2); return o; });
fs.writeFileSync(__dirname + '/people.js', `// made by pack.js from life/train.js seed ${d.seed}, ${G} lessons\nconst PEOPLE=${JSON.stringify({ hist, keep })};\n`);
