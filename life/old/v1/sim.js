/* أرض الثلج — عالم العيشة، المرحلة 1.
   World + needs + brain + evolution. No drawing here: runs in the page, in a worker and in node.
   What is programmed: the land, what the body needs, what hands and mouth can do.
   What is learned: when to walk, where to, when to drink, pick and eat. */
(function (root) {
'use strict';
const C = {
  LAND: 28, WALL: 38,            // m: green land, then snow, then the ice wall
  RIVER_W: 1.5,                  // half width
  TREES: 22, FRUIT: 4, REGROW: 35, // fruit per tree, seconds for one to grow back
  DT: 0.1, ROUND: 300,           // s
  VMAX: 3, TURN: 3.2,
  SIGHT: 22, EYES: 7, FOV: Math.PI * 4 / 3,
  THIRST: 1 / 50, HUNGER: 1 / 100, WORK: 0.4, // per second; WORK = extra cost at full speed
  DRINK: 0.3, FRUIT_FOOD: 0.25, CARRY: 4, REACH: 1.7,
  DRY: 0.08, STARVE: 0.05, SNOW: 0.05, WET: 0.012, HEAL: 0.02
};
const NIN = C.EYES * 3 + 9 + 3, NH = 12, NMEM = 3, NOUT = 5 + NMEM;
const NW = NIN * NH + (NH + 1) * NOUT;

function rng(seed) { // mulberry32
  let a = seed >>> 0;
  const r = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  r.n = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.283185307 * r());
  return r;
}
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const wrap = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };

/* ---------- the land ---------- */
function makeWorld(seed) {
  const r = rng(seed), ang = r() * 6.283, off = (r() - .5) * 14, a1 = 2 + r() * 3.5, a2 = 1 + r() * 1.5, p1 = r() * 6.283, p2 = r() * 6.283;
  const ca = Math.cos(ang), sa = Math.sin(ang), river = [];
  for (let s = -C.WALL; s <= C.WALL; s += 1) {
    const o = off + a1 * Math.sin(s * .11 + p1) + a2 * Math.sin(s * .27 + p2);
    river.push({ x: ca * s - sa * o, y: sa * s + ca * o });
  }
  const w = { seed, river, trees: [], t: 0, people: [], deaths: [] };
  const N = C.WALL * 2 + 3; w.gn = N; w.grid = new Float32Array(N * N); // distance to the river's middle
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    let m = 1e9; const x = i - C.WALL - 1, y = j - C.WALL - 1;
    for (const p of river) { const d = (p.x - x) ** 2 + (p.y - y) ** 2; if (d < m) m = d; }
    w.grid[j * N + i] = Math.sqrt(m);
  }
  w.seen = river.filter((p, i) => i % 2 === 0 && Math.hypot(p.x, p.y) < C.LAND + 3);
  for (let k = 0; k < 4000 && w.trees.length < C.TREES; k++) {
    const d = Math.sqrt(r()) * (C.LAND - 2.5), a = r() * 6.283, x = d * Math.cos(a), y = d * Math.sin(a);
    if (riverDist(w, x, y) < C.RIVER_W + 1.8) continue;
    if (w.trees.some(t => (t.x - x) ** 2 + (t.y - y) ** 2 < 14)) continue;
    w.trees.push({ x, y, fruit: C.FRUIT, grow: r() * C.REGROW, size: .85 + r() * .4 });
  }
  w.r = r;
  return w;
}
function riverDist(w, x, y) {
  const N = w.gn, fx = clamp(x + C.WALL + 1, 0, N - 1.001), fy = clamp(y + C.WALL + 1, 0, N - 1.001), i = fx | 0, j = fy | 0, u = fx - i, v = fy - j, g = w.grid, k = j * N + i;
  return (g[k] * (1 - u) + g[k + 1] * u) * (1 - v) + (g[k + N] * (1 - u) + g[k + N + 1] * u) * v;
}

/* ---------- people ---------- */
// gene = { sex:0 male|1 female, w:Float32Array(NW), look:{skin,hair,cloth,tall} }
function addPerson(w, gene) {
  const r = w.r; let x, y, k = 0;
  do { const d = Math.sqrt(r()) * 16, a = r() * 6.283; x = d * Math.cos(a); y = d * Math.sin(a); } while (riverDist(w, x, y) < C.RIVER_W + 1 && ++k < 200);
  const p = { gene, sex: gene.sex, x, y, h: r() * 6.283 - Math.PI, v: 0, water: .7, food: .7, health: 1, carry: 0, alive: true, age: 0, cause: '',
    mem: new Float32Array(NMEM), inp: new Float32Array(NIN), hid: new Float32Array(NH), out: new Float32Array(NOUT), pickT: 0, eatT: 0, act: '', drank: 0, picked: 0, ate: 0 };
  w.people.push(p); return p;
}
function look3(inp, o, rel, close) { // spread one seen thing over the two nearest eyes
  const f = (rel / C.FOV + .5) * (C.EYES - 1); if (f <= -1 || f >= C.EYES) return;
  const i = Math.floor(f), u = f - i;
  if (i >= 0) { const v = close * (1 - u); if (v > inp[o + i]) inp[o + i] = v; }
  if (i + 1 < C.EYES) { const v = close * u; if (v > inp[o + i + 1]) inp[o + i + 1] = v; }
}
function sense(w, p) {
  const I = p.inp, E = C.EYES, S2 = C.SIGHT * C.SIGHT; I.fill(0);
  for (const q of w.seen) { const dx = q.x - p.x, dy = q.y - p.y, d2 = dx * dx + dy * dy; if (d2 < S2) look3(I, 0, wrap(Math.atan2(dy, dx) - p.h), 1 - Math.sqrt(d2) / C.SIGHT); }
  let near = null, nd = C.REACH * C.REACH;
  for (const t of w.trees) if (t.fruit > 0) { const dx = t.x - p.x, dy = t.y - p.y, d2 = dx * dx + dy * dy; if (d2 < S2) { look3(I, E, wrap(Math.atan2(dy, dx) - p.h), 1 - Math.sqrt(d2) / C.SIGHT); if (d2 < nd) { nd = d2; near = t; } } }
  const R = Math.hypot(p.x, p.y);
  for (let e = 0; e < E; e++) { // how far the snow is along each eye
    const a = p.h + (e / (E - 1) - .5) * C.FOV, b = p.x * Math.cos(a) + p.y * Math.sin(a), q = b * b - R * R + C.LAND * C.LAND;
    I[2 * E + e] = R > C.LAND ? 1 : Math.max(0, 1 - (-b + Math.sqrt(Math.max(0, q))) / C.SIGHT);
  }
  p.rd = riverDist(w, p.x, p.y); p.near = near; p.cold = clamp((R - C.LAND) / 4, 0, 1);
  let k = 3 * E;
  I[k++] = 1 - p.water; I[k++] = 1 - p.food; I[k++] = 1 - p.health; I[k++] = p.carry / C.CARRY;
  I[k++] = p.rd < C.RIVER_W + .7 ? 1 : 0; I[k++] = near ? 1 : 0; I[k++] = p.cold; I[k++] = p.v / C.VMAX; I[k++] = 1;
  for (let m = 0; m < NMEM; m++) I[k++] = p.mem[m];
}
function think(p) {
  const W = p.gene.w, I = p.inp, H = p.hid, O = p.out; let k = 0;
  for (let h = 0; h < NH; h++) { let s = 0; for (let i = 0; i < NIN; i++) s += W[k++] * I[i]; H[h] = Math.tanh(s); }
  for (let o = 0; o < NOUT; o++) { let s = W[k++]; for (let h = 0; h < NH; h++) s += W[k++] * H[h]; O[o] = Math.tanh(s); }
  for (let m = 0; m < NMEM; m++) p.mem[m] = O[5 + m];
  return { turn: O[0], speed: O[1], drink: O[2] > 0, pick: O[3] > 0, eat: O[4] > 0 };
}
/* The only place that moves a body. The real walking body replaces this function:
   it gets the same wish (turn -1..1, speed; <=0 = stand) and must leave x, y, h, v. */
const mover = { step(w, p, wish, dt) {
  p.h = wrap(p.h + wish.turn * C.TURN * dt);
  let goal = Math.max(0, wish.speed) * C.VMAX; if (p.rd < C.RIVER_W) goal *= .45; if (p.cold) goal *= .7;
  p.v += clamp(goal - p.v, -8 * dt, 6 * dt);
  p.x += Math.cos(p.h) * p.v * dt; p.y += Math.sin(p.h) * p.v * dt;
  const R = Math.hypot(p.x, p.y), M = C.WALL - 1; if (R > M) { p.x *= M / R; p.y *= M / R; p.v = 0; }
} };
function step(w) {
  const dt = C.DT; w.t += dt;
  for (const t of w.trees) if (t.fruit < C.FRUIT && (t.grow += dt) >= C.REGROW) { t.grow = 0; t.fruit++; }
  for (const p of w.people) {
    if (!p.alive) continue;
    sense(w, p); const a = think(p); mover.step(w, p, a, dt);
    p.age += dt; p.act = p.v > .3 ? 'walk' : 'stand'; p.pickT -= dt; p.eatT -= dt;
    const cost = 1 + C.WORK * p.v / C.VMAX;
    p.water -= C.THIRST * cost * dt; p.food -= C.HUNGER * cost * dt;
    const still = 1 - p.v / C.VMAX;
    if (a.drink && p.rd < C.RIVER_W + .7 && p.water < .98) { const g = C.DRINK * still * dt; p.water += g; p.drank += g; if (still > .5) p.act = 'drink'; }
    if (a.pick && p.near && p.near.fruit > 0 && p.carry < C.CARRY && p.pickT <= 0 && still > .4) { p.near.fruit--; p.carry++; p.picked++; p.pickT = .8; }
    if (a.eat && p.carry > 0 && p.eatT <= 0) { p.carry--; p.ate++; p.food += C.FRUIT_FOOD; p.eatT = 1; }
    if (p.pickT > 0) p.act = 'pick'; else if (p.eatT > 0) p.act = 'eat';
    p.water = clamp(p.water, 0, 1); p.food = clamp(p.food, 0, 1);
    const dry = p.water <= 0 ? C.DRY : 0, st = p.food <= 0 ? C.STARVE : 0, sn = C.SNOW * p.cold, wet = p.rd < C.RIVER_W ? C.WET : 0, hurt = dry + st + sn + wet;
    p.health += (hurt ? -hurt : p.water > .25 && p.food > .25 ? C.HEAL : 0) * dt;
    if (p.health <= 0) { p.alive = false; p.health = 0; p.act = 'dead'; p.cause = dry >= st && dry >= sn && dry ? 'thirst' : st >= sn && st ? 'hunger' : 'cold'; w.deaths.push(p); }
    else if (p.health > 1) p.health = 1;
  }
}
const score = p => p.age + (p.alive ? 5 * (p.health + p.water + p.food) / 3 : 0); // how long they lived, nothing else

/* ---------- evolution: every child has a mother and a father ---------- */
function newGene(r, sex) {
  const w = new Float32Array(NW); for (let i = 0; i < NW; i++) w[i] = r.n() * .35;
  return { sex, w, look: { skin: r(), hair: r(), cloth: r(), tall: r() } };
}
function child(r, dad, mom, sex) {
  const w = new Float32Array(NW), big = r() < .15 ? .7 : .2, rate = r() < .5 ? .04 : .12;
  for (let h = 0; h < NH; h++) { const s = r() < .5 ? dad.w : mom.w; for (let i = 0; i < NIN; i++) w[h * NIN + i] = s[h * NIN + i]; }
  for (let o = 0; o < NOUT; o++) { const s = r() < .5 ? dad.w : mom.w, k = NIN * NH + o * (NH + 1); for (let i = 0; i <= NH; i++) w[k + i] = s[k + i]; }
  for (let i = 0; i < NW; i++) if (r() < rate) w[i] = clamp(w[i] + r.n() * big, -6, 6);
  const look = {}; for (const k in dad.look) look[k] = clamp((r() < .5 ? dad : mom).look[k] + r.n() * .04, 0, 1);
  return { sex, w, look };
}
class Evolution {
  constructor(o = {}) { this.V = o.villages || 10; this.K = o.rounds || 3; this.r = rng(o.seed || 1); this.gen = 1; this.hist = [];
    this.pop = []; for (let i = 0; i < this.V * 10; i++) this.pop.push(newGene(this.r, i % 2)); }
  // runs one generation, then replaces it with its children. Returns what happened to it.
  generation() {
    const { r, V, K, pop } = this, S = new Float64Array(pop.length), T = new Float64Array(pop.length); let ends = { thirst: 0, hunger: 0, cold: 0 }, lived = 0, drank = 0, ate = 0;
    const M = pop.map((g, i) => i).filter(i => !pop[i].sex), F = pop.map((g, i) => i).filter(i => pop[i].sex);
    const shuf = a => { for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } };
    for (let k = 0; k < K; k++) { shuf(M); shuf(F);
      for (let v = 0; v < V; v++) {
        const w = makeWorld(r() * 4294967296), ids = [...M.slice(v * 5, v * 5 + 5), ...F.slice(v * 5, v * 5 + 5)];
        const ps = ids.map(i => addPerson(w, pop[i])); run(w);
        ps.forEach((p, j) => { S[ids[j]] += score(p) / K; T[ids[j]] += p.age / K; if (p.alive) lived++; else ends[p.cause]++; if (p.drank > .1) drank++; if (p.ate) ate++; });
      } }
    const n = pop.length * K, by = a => a.slice().sort((a, b) => S[b] - S[a]), m = by(M), f = by(F);
    const st = { gen: this.gen, life: T.reduce((a, b) => a + b) / pop.length, lived: lived / n, drank: drank / n, ate: ate / n, thirst: ends.thirst / n, hunger: ends.hunger / n, cold: ends.cold / n };
    const best = [...m.slice(0, 5), ...f.slice(0, 5)].map(i => pop[i]);
    const next = [], half = V * 5, el = Math.max(2, half * .1 | 0), top = Math.max(4, half * .3 | 0), pickOf = a => a[Math.min(r() * top | 0, r() * top | 0)];
    for (const [s, a] of [[0, m], [1, f]]) for (let i = 0; i < half; i++) next.push(i < el ? pop[a[i]] : child(r, pop[pickOf(m)], pop[pickOf(f)], s));
    this.pop = next; this.gen++; this.hist.push(st);
    return { st, best };
  }
}
function run(w, T = C.ROUND) { while (w.t < T && w.people.some(p => p.alive)) step(w); return w; }

/* genes <-> text: one signed byte per weight */
function pack(g) { let s = ''; const q = v => String.fromCharCode(clamp(Math.round(v * 21), -127, 127) + 128); for (const v of g.w) s += q(v); return { s: g.sex, l: ['skin', 'hair', 'cloth', 'tall'].map(k => +g.look[k].toFixed(2)), w: btoa(s) }; }
function unpack(o) { const b = atob(o.w), w = new Float32Array(NW); for (let i = 0; i < NW; i++) w[i] = (b.charCodeAt(i) - 128) / 21; return { sex: o.s, w, look: { skin: o.l[0], hair: o.l[1], cloth: o.l[2], tall: o.l[3] } }; }

const api = { C, NW, NIN, NH, NOUT, rng, makeWorld, riverDist, addPerson, step, run, mover, newGene, child, Evolution, pack, unpack };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Life = api;
})(typeof self !== 'undefined' ? self : this);
