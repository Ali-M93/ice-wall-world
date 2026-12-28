/* The world with the bank's hooks in it, as the page has it. enemies/sim.js alone never asks the bank for a mind (bank/patch.py adds that when the page is built), so a tool that loads it as it is grows the taught mind whatever bank it is given.
   banked(dir) gives a folder with the patched sim.js and keep.js; sure(w) stops a run in which nobody has a mind of the bank. */
const fs = require('fs'), P = require('path'), os = require('os'), { execFileSync } = require('child_process');
const banked = dir => { const to = fs.mkdtempSync(P.join(os.tmpdir(), 'banked-')), from = P.resolve(dir); execFileSync('python3', [P.join(__dirname, '../../bank/patch.py'), P.join(from, 'sim.js'), P.join(to, 'sim.js')]); if (fs.existsSync(P.join(from, 'keep.js'))) fs.copyFileSync(P.join(from, 'keep.js'), P.join(to, 'keep.js')); return to; };
const sure = w => { const n = w.people.filter(p => p.gene.bank).length; if (n < w.people.length) throw Error('only ' + n + ' of ' + w.people.length + ' have a mind of the bank'); return n; };
module.exports = { banked, sure };
