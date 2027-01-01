/* The bank of minds. Runs in the page and in node.
   Every mind is the taught mind plus its own character: for each thing one can do, how much more or less inclined it is to do it, always (first number) and in each of K kinds of moment (the others).
   The kinds of moment are the K directions in which the hidden cells of the taught mind vary most while people live (made by basis.js). So a mind is 49 x 9 small numbers, 441 bytes, and fits any later mind that keeps those cells. */
(function (root) {
'use strict';
const OUTS = 49, K = 8, Q = K + 1, ND = OUTS * Q, CRAFTS = ['farm', 'fight', 'build', 'gather', 'herd', 'smith', 'fish'], NX = ND + CRAFTS.length, LEAN = .22, KNACK = .7, UNIT = 32, STILL = new Set([5, 6, 7]); // the memory cells are left alone
const FOLK = [
  { k: 'farm', ar: 'أهل الزرع', love: { farm: 1 } },
  { k: 'fight', ar: 'أهل السيف', love: { fight: 1 } },
  { k: 'wise', ar: 'أهل العلم', love: { wise: 1 } },
  { k: 'build', ar: 'أهل البنيان', love: { build: 1 } },
  { k: 'trade', ar: 'أهل السوق', love: { trade: 1 } },
  { k: 'wild', ar: 'أهل البراري', love: { wild: 1 } },
  { k: 'care', ar: 'أهل البيت', love: { care: 1 } },
  { k: 'odd', ar: 'أهل العجب', love: { odd: 1 } },
];
const b64 = { on: a => { let s = ''; const u = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s); }, off: t => { const s = atob(t), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u.buffer; } };
/* After the 441 numbers of what one does come 7 of how drawn one is to each craft (LEAN of the scale on which a trade is chosen). */
const packD = d => { const q = new Int8Array(NX); for (let i = 0; i < NX; i++) q[i] = Math.max(-127, Math.min(127, Math.round((d[i] || 0) * UNIT))); return b64.on(q); };
const unpackD = t => { const q = new Int8Array(b64.off(t)), d = new Float32Array(NX); for (let i = 0; i < Math.min(NX, q.length); i++) d[i] = q[i] / UNIT; return d; };
const readBasis = o => ({ S: o.S, mean: new Float32Array(b64.off(o.mean)), sd: Float32Array.from(o.sd), V: new Float32Array(b64.off(o.V)), NH: o.NH }); // V: K rows of NH
// the last step of the mind with this character added; everything before it is shared
function dress(L, base, B, d) { const { NIN, NH } = L, w = base.slice(), O = NIN * NH; if (NH !== B.NH) throw Error('this bank was made for another mind');
  for (let o = 0; o < OUTS; o++) { if (STILL.has(o)) continue; const k = O + o * (NH + 1); let c = d[o * Q]; for (let j = 0; j < K; j++) { const g = B.S * d[o * Q + 1 + j] / B.sd[j]; let m = 0; for (let h = 0; h < NH; h++) { const v = B.V[j * NH + h]; w[k + 1 + h] += g * v; m += B.mean[h] * v; } c -= g * m / B.S; } w[k] += B.S * c; } return w; }
// what a life added to it (children grow like whoever they watch; only the last step changes), said in the same small numbers
function gained(L, born, w, B) { const { NIN, NH } = L, O = NIN * NH, g = new Float32Array(NX);
  for (let o = 0; o < OUTS; o++) { if (STILL.has(o)) continue; const k = O + o * (NH + 1); let c = (w[k] - born[k]) / B.S; for (let j = 0; j < K; j++) { let s = 0, m = 0; for (let h = 0; h < NH; h++) { const v = B.V[j * NH + h]; s += (w[k + 1 + h] - born[k + 1 + h]) * v; m += B.mean[h] * v; } g[o * Q + 1 + j] = s * B.sd[j] / B.S; c += s * m / B.S; } g[o * Q] = c; } return g; }
/* What a mind brings along besides its character. Crafts it lived by before are learned quicker (KNACK, shared among them by how often: nobody is quick at everything). And if it has ruled, it begins with the ways of ruling that served, half and half with those of its house. */
function brings(p, d, m, r) { const g = p.gene, c = CRAFTS.map((_, i) => (m.c ? m.c[i] : 0) + (r && r.c ? r.c[i] : 0)), all = c.reduce((a, b) => a + b, 0) + 4; p.lean = {}; CRAFTS.forEach((k, i) => { p.lean[k] = LEAN * d[ND + i]; if (p.gift && p.gift[k] !== undefined) p.gift[k] = Math.min(2.2, p.gift[k] + KNACK * c[i] / all); });
  const W = [m.ways, r && r.ways].filter(Boolean); if (p.ways && W.length) { p.ways = { ...p.ways }; for (const k in p.ways) { let s = 0, n = 0; for (const o of W) if (o.v[k] > 0 || o.v[k] === 0) { s += o.v[k] * o.n; n += o.n; } if (n > 0) p.ways[k] = (p.ways[k] + s / n) / 2; } } }
// what a life at work leaves behind: the craft it was lived by, and for whoever ruled for two years or more the ways that served best, weighing more the better the years were (a usual year scores 1.7)
function worked(L, p) { const Y = L.C.YEAR, i = p.years >= L.C.ADULT + 2 && p.craft ? CRAFTS.indexOf(p.craft) : -1, c = CRAFTS.map((_, k) => k === i ? 1 : 0), w = p.crowned && p.tryT !== undefined && p.was2 && p.best2 !== undefined ? { n: Math.max(.1, Math.min(2, 2 * (p.best2 - 1.2))), v: { ...p.was2 } } : null; return { c, w: w && Number.isFinite(w.n) && Object.values(w.v).every(Number.isFinite) ? w : null }; }
const waysAdd = (a, b) => { if (!b) return a || null; if (!a) return { n: b.n, v: { ...b.v } }; const n = a.n + b.n, v = {}; for (const k of new Set([...Object.keys(a.v), ...Object.keys(b.v)])) v[k] = +((((a.v[k] ?? b.v[k]) * a.n) + ((b.v[k] ?? a.v[k]) * b.n)) / n).toFixed(3); return { n, v }; };
// what is usual at each age: share of the time lived, its spread; wellbeing, its spread
const USUAL = [[.99, .1, .93, .025], [.99, .1, .93, .025], [.99, .1, .924, .025], [.985, .12, .907, .025], [.94, .2, .898, .026], [.896, .26, .867, .04]];
/* open(L, base, bank, pick): from now on everyone born in this copy of the world gets a mind out of the bank. pick(r, dad, mom) says which one; without it any of them. */
function open(L, base, bank, pick) { const B = bank.B || (bank.B = readBasis(bank.basis)); bank.at = bank.at || new Map(bank.minds.map(m => [m.n, m]));
  L.hook.mind = (r, dad, mom) => { const m = (pick && pick(r, dad, mom)) || bank.minds[r() * bank.minds.length | 0]; if (!m) return null; const d = unpackD(m.d); return { w: dress(L, base, B, d), bank: m, d0: d }; }; L.hook.born = p => { if (p.gene.bank) brings(p, p.gene.d0, p.gene.bank, null); }; return () => { L.hook.mind = L.hook.born = null; }; }

/* The diary of one land: what each mind did with its life there. Used by the rounds on GitHub and by the page alike. */
const ACTS = ['walk', 'stand', 'sleep', 'drink', 'sip', 'pick', 'eat', 'sow', 'hit', 'gather', 'make', 'build', 'raise', 'mine', 'tame', 'hunt', 'fish', 'deal', 'dig', 'lay', 'lift', 'put', 'take', 'row', 'ride'], WAYS = ['far', 'alone', 'night', 'talk'], NB = ACTS.length + WAYS.length, ACT = Object.fromEntries(ACTS.map((k, i) => [k, i])), DEED = ['farm', 'fight', 'wise', 'build', 'trade', 'wild', 'care'];
class Diary {
  constructor(L, w) { this.L = L; this.w = w; this.life = new Map(); this.done = []; }
  look() { const { L, w } = this, live = w.live || []; for (const p of live) { if (!p.gene.bank) continue; let e = this.life.get(p); if (!e) this.life.set(p, e = { t: w.t, n: 0, well: 0, b: new Float32Array(NB) }); if (!p.alive) continue; e.n++; e.well += (p.health + p.food + p.water) / 3; if (p.years < L.C.ADULT) continue; const i = ACT[p.act]; if (i !== undefined) e.b[i]++; const h = w.home[p.clan], z = ACTS.length;
      if (p.mount) e.b[p.mount.boat ? ACT.row : ACT.ride]++; if (h && Math.hypot(h.x - p.x, h.y - p.y) > 30) e.b[z]++; if (!live.some(q => q !== p && q.alive && Math.abs(q.x - p.x) < 9 && Math.abs(q.y - p.y) < 9)) e.b[z + 1]++; if (w.dark > .5 && !p.inside && !p.asleep) e.b[z + 2]++; if (p.say >= 0) e.b[z + 3]++; e.a = (e.a || 0) + 1; } }
  // every life so far, scored against those who lived in the same land at the same age
  close() { const { L, w } = this, C = L.C, rows = []; for (const [p, e] of this.life) { const time = w.t - e.t; if (time < C.YEAR * .7) continue; if (!Number.isFinite(e.well + p.age)) { this.lost = (this.lost || 0) + 1; continue; } /* a life with a number that is none says nothing (e103 to e117 had such) */ const up = Math.max(.5, (e.a || 0) / Math.max(1, e.n) * p.age / C.YEAR), grown = (e.a || 0) > 25, lg = x => Math.log1p(Math.max(0, x || 0) / up); let sk = 0; for (const k in p.skill) sk += p.skill[k] || 0;
      rows.push({ p, e, grown, full: Math.min(1, p.cause === 'age' && !p.alive ? 1 : p.age / time), well: e.well / Math.max(1, e.n), deed: grown ? { farm: lg(p.sown), fight: lg((p.hits || 0)) + (p.skill.fight || 0), wise: sk + (p.book ? .5 : 0), build: lg(p.built), trade: lg((p.soldN || 0) + (p.traded || 0) + (p.bought || 0)), wild: lg((p.hunted || 0) * 2 + (p.tamed || 0) * 2 + (p.fishN || 0)) + lg((e.b[ACT.ride] + e.b[ACT.row]) / 20), care: lg((p.gave || 0) + 2 * p.kids.length) } : null }); }
    const z = (R, f) => { let m = 0, q = 0; for (const r of R) { const v = f(r); m += v; q += v * v; } m /= R.length || 1; const s = Math.sqrt(Math.max(1e-6, q / (R.length || 1) - m * m)); return r => Math.max(-3, Math.min(3, (f(r) - m) / s)); };
    // Babies are measured with babies, elders with elders, and always against what is usual in every land, not against the neighbours: measured against neighbours, whoever gains by making the others poorer looks good (this is what made 8 rounds worse, see NOTES).
    const age = r => Math.min(5, Math.log2(1 + (w.t - r.e.t) / C.YEAR) * 2 | 0), G = {}; for (const r of rows) (G[age(r)] = G[age(r)] || []).push(r); for (const g of Object.values(G)) { for (const r of g) { const q = USUAL[age(r)], n = (v, i) => Math.max(-3, Math.min(3, (v - q[i]) / q[i + 1])); r.age = age(r); r.gen = .7 * n(r.full, 0) + .3 * n(r.well, 2); } }
    const A = rows.filter(r => r.grown); for (const k of DEED) { const f = z(A, r => r.deed[k]); for (const r of A) (r.z = r.z || {})[k] = f(r); } for (const r of A) r.gen = .75 * r.gen + .25 * r.z.care; return rows; }
}
/* Being led teaches: while a hand leads someone to do a thing, their mind comes to lean a little towards doing it by itself in such a moment (the same rule as a child watching). Walking is not taught this way, for where to go depends on the place. */
const LEDTO = { drink: 2, pick: 3, eat: 4, give: 9, plant: 10, hit: 11, gather: 12, spear: 13, hoe: 14, build: 15, hunt: 16, tame: 17, sell: 41, net: 42, fish: 43, book: 44 };
function follow(L, p, a) { const { NIN, NH } = L, W = p.gene.w, H = p.hid; let s2 = 1; for (let h = 0; h < NH; h++) s2 += H[h] * H[h]; const list = p.ledTo = p.ledTo || {};
  for (const k in LEDTO) { if (a[k] !== true || k === 'eat' || k === 'drink') continue; const at = NIN * NH + LEDTO[k] * (NH + 1); let s = W[at]; for (let h = 0; h < NH; h++) s += W[at + 1 + h] * H[h]; list[k] = (list[k] || 0) + 1; const e = .6 - Math.tanh(s); if (e <= 0) continue; const g = L.C.HEED * e * 2 / s2; W[at] += g; for (let h = 0; h < NH; h++) W[at + 1 + h] += g * H[h]; } }
const NAME1 = ['سراج', 'نجم', 'صگر', 'ليث', 'ساري', 'نسيم', 'رعد', 'هلال', 'فجر', 'شهاب', 'نورس', 'سنبل', 'ريحان', 'عنبر', 'برق', 'زاهر', 'وهج', 'سيف', 'ذيب', 'نمر', 'غزال', 'بدر', 'ضي', 'مطر', 'صخر', 'رمح', 'نخيل', 'فرات', 'دجيل', 'سومر', 'أكد', 'آشور', 'نينار', 'لبنة', 'سدرة', 'زيتون', 'ياقوت', 'مرجان', 'فيروز', 'كهرمان'], NAME2 = ['الصبور', 'السريع', 'الهادي', 'العنيد', 'الكريم', 'الجريء', 'الحكيم', 'الضحوك', 'السهران', 'الجوّال', 'البعيد', 'الوفي', 'الغريب', 'الأول', 'المستعجل', 'الدافي', 'العالي', 'الساكت', 'الحالم', 'الشاطر', 'البسيط', 'القوي', 'الحذر', 'الصادق', 'المرح', 'الناطر', 'اللمّاح', 'الراسي', 'الخفيف', 'الأصيل'];
const nameOf = n => { const k = NAME1.length * NAME2.length, i = (n - 1) * 463 % k, r = (n - 1) / k | 0; return NAME1[i % NAME1.length] + ' ' + NAME2[i / NAME1.length | 0] + (r ? ' ' + (r + 1) : ''); };
const api = { NX, CRAFTS, brings, worked, waysAdd, OUTS, K, Q, ND, NB, ACTS, WAYS, DEED, FOLK, STILL, b64, packD, unpackD, readBasis, dress, gained, open, follow, Diary, nameOf };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Bank = api;
})(typeof self !== 'undefined' ? self : this);
