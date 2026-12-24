// One land lived with minds out of the bank. Returns what happened to the land, and to each mind.
const SIM = process.env.SIM || 'world', L = require(SIM === 'life' ? '../life/sim.js' : './world/sim.js'), M = require('./mind.js'), fs = require('fs'), path = require('path');
const taught = () => { const K = JSON.parse(fs.readFileSync(path.join(__dirname, SIM === 'life' ? '../life/stock/stage23_s43.json' : 'world/taught.json'))).keep; return L.upgrade(L.unpack(K[328][0]), L.rng(1)); };
function live({ base, bank, seed, years, folk = -1, diary = true }) { // folk: only minds of that people; -1: anyone
  const { C } = L; let pick = null; if (bank) { const own = folk < 0 ? bank.minds : bank.minds.filter(m => m.f === folk); pick = r => own[r() * own.length | 0]; } const shut = bank ? M.open(L, base.w, bank, pick) : null, w = (L.sized && L.sized(seed % 3 === 0), L.makeWorld(seed)), D = bank && diary ? new M.Diary(L, w) : null, why = {}; let ev = { house: 0, slain: 0, book: 0 };
  L.founders(base, L.rng(seed ^ 0x5bd1e995)).forEach(g => L.addPerson(w, g)); const pop = [];
  while (w.t < years * C.YEAR && w.people.some(p => p.alive)) { L.step(w); for (const e of w.events) if (ev[e.k] !== undefined) ev[e.k]++; w.events.length = 0; if (D && w.n % 10 === 0) D.look(); if (w.n % 200 === 0) w.people = w.people.filter(p => { if (!p.alive) why[p.cause] = (why[p.cause] || 0) + 1; return p.alive; }); if (w.n % 2880 === 0) pop.push(w.people.filter(p => p.alive).length); }
  if (shut) shut(); const on = w.people.filter(p => p.alive); for (const p of w.people) if (!p.alive) why[p.cause] = (why[p.cause] || 0) + 1;
  return { w, D, sum: { alive: on.length, pop, births: w.births, why, houses: w.houses.filter(L.whole).length, books: w.did.books, mined: w.did.mined, sold: w.did.sold, shops: (w.shops || []).length, villages: w.home.filter((_, c) => on.some(p => p.clan === c)).length, ...ev } };
}
module.exports = { L, M, taught, live };
