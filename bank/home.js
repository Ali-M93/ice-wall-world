/* The bank at home: what the minds go through in the lands played on this device, kept between visits.
   A mind that lived here comes back changed in the very next land. What is kept can also be taken into the big rounds (bank/take.js). No drawing here; runs in node too, for the tests. */
(function (root) {
'use strict';
const M = typeof module !== 'undefined' && module.exports ? require('./mind.js') : root.Bank, SHARE = .25, MOST = 1.5, KEEP = 32; // how much of what one life added stays; the most that home can change one number; minds in one stored piece
class Home {
  constructor(L, base, bank, db) { this.L = L; this.base = base; this.bank = bank; this.B = bank.B = M.readBasis(bank.basis); bank.at = new Map(bank.minds.map(m => [m.n, m])); this.db = db || null; this.rec = new Map(); this.ready = false; this.games = 0; this.next = []; this.dirty = new Set(); this.w = null; this.saved = 0; this.err = ''; this.where = 'home_' + bank.round; }
  // the pieces kept from earlier visits
  async load() { if (!this.db) { this.ready = true; return; } const q = await this.db.collection(this.where).get(); if (q.metadata && q.metadata.fromCache && !q.docs.length) throw Error('no answer'); for (const d of q.docs) { const o = d.data(); if (d.id === 'all') { this.games += o.games || 0; continue; } for (const n in o.m) if (this.bank.at.has(+n)) { const a = this.rec.get(+n), b = this.open(o.m[n]); this.rec.set(+n, a ? this.add(a, b) : b); if (a) this.dirty.add((+n - 1) / KEEP | 0); } } this.ready = true; }
  open(o) { return { ...o, z: o.z.slice(), l: o.l ? M.unpackD(o.l) : new Float32Array(M.NX), c: o.c ? o.c.slice() : new Array(7).fill(0), ways: o.ways || null, led: { ...(o.led || {}) } }; }
  add(a, b) { const c = { ...a, z: a.z.map((x, i) => x + b.z[i]), l: a.l.map((x, i) => Math.max(-3.9, Math.min(3.9, x + b.l[i]))), led: { ...a.led }, c: a.c.map((x, i) => x + b.c[i]), ways: M.waysAdd(a.ways, b.ways) }; for (const k of ['n', 'g', 'a', 'm', 'y', 'kids', 'king']) c[k] = (a[k] || 0) + (b[k] || 0); for (const k in b.led) c.led[k] = (c.led[k] || 0) + b.led[k]; c.last = Math.max(a.last || 0, b.last || 0); return c; }
  mind(m) { const d = M.unpackD(m.d), r = this.rec.get(m.n); if (r) for (let i = 0; i < M.ND; i++) d[i] += Math.max(-MOST, Math.min(MOST, r.l[i])); return d; } // as it is after all it lived here
  // a new land: everybody in it, now and later, gets a mind out of the bank
  begin(w) { this.settle(); this.w = w; const { L, bank } = this; this.diary = null; const all = bank.minds;
    L.hook.mind = r => { let m = null; while (!m && this.next.length) m = bank.at.get(this.next.shift()); if (!m) m = all[r() * all.length | 0]; const d = this.mind(m); return { w: M.dress(L, this.base, this.B, d), bank: m, d0: d }; };
    L.hook.born = p => { if (p.gene.bank) M.brings(p, p.gene.d0, p.gene.bank, this.rec.get(p.gene.bank.n)); }; L.hook.led = (p, a) => { if (p.gene.bank) M.follow(L, p, a); }; this.diary = new M.Diary(L, w); }
  // the same land again after the page was opened anew (keep.js). Whoever is in it was counted before the page closed, so from here on only what is new counts.
  resume(w) { for (const p of w.people) { const g = p.gene, m = g.bank && this.bank.at.get(g.bank.n); if (!m || !g.d0 || !p.alive) { g.bank = null; continue; } g.bank = m; }
    this.begin(w); for (const p of w.people) if (p.gene.bank) p.past = { y: p.age, kids: p.kids.length, l: this.gain(p), led: { ...(p.ledTo || {}) } }; }
  gain(p) { return Float32Array.from(M.gained(this.L, M.dress(this.L, this.base, this.B, p.gene.d0), p.gene.w, this.B), x => Math.max(-2, Math.min(2, x))); }
  tick() { const w = this.w; if (!w || !this.diary) return; if (w.n % 10 === 0) this.diary.look(); }
  // what this land has added so far, each life once; the living are counted as they are now and counted again later
  tally() { const out = new Map(); if (!this.w || !this.diary || this.w.t < this.L.C.YEAR) return out; for (const r of this.diary.close()) { const p = r.p, b = p.gene.bank; if (p.gainT !== p.age || !p.gain) { p.gain = this.gain(p); p.gainT = p.age; } const old = p.past;
      const job = M.worked(this.L, p), o = { n: 1, c: job.c, ways: job.w, g: r.gen, a: r.grown ? 1 : 0, z: M.DEED.map(k => r.grown ? r.z[k] : 0), y: p.age / this.L.C.YEAR, kids: p.kids.length, king: p.crowned ? 1 : 0, m: 1, l: p.gain.map(x => SHARE * x), led: p.ledTo || {}, last: Date.now() }; if (old) { o.n = o.g = o.a = o.king = 0; o.m = 1; o.c = o.c.map(() => 0); o.ways = null; o.z = o.z.map(() => 0); o.y -= old.y / this.L.C.YEAR; o.kids -= old.kids; o.l = p.gain.map((x, i) => SHARE * (x - old.l[i])); o.led = {}; for (const k in p.ledTo || {}) if (p.ledTo[k] > (old.led[k] || 0)) o.led[k] = p.ledTo[k] - (old.led[k] || 0); } out.set(b.n, out.has(b.n) ? this.add(out.get(b.n), o) : o); } return out; }
  settle() { const t = this.tally(); if (t.size) { for (const [n, o] of t) { const a = this.rec.get(n); this.rec.set(n, a ? this.add(a, o) : o); this.dirty.add((n - 1) / KEEP | 0); } this.games++; } this.w = this.diary = null; this.here = 0; }
  // to the store: what is settled, and this land as it stands
  async save() { if (!this.db || !this.ready || this.busy) return false; this.busy = true; try { const t = this.tally(), P = new Set(this.dirty); this.here = [...t.values()].reduce((s, o) => s + o.n, 0); for (const n of t.keys()) P.add((n - 1) / KEEP | 0); const w = this.w;
      for (const k of P) { const m = {}; for (let n = k * KEEP + 1; n <= (k + 1) * KEEP; n++) { const a = this.rec.get(n), b = t.get(n), o = a && b ? this.add(a, b) : a || b; if (o) m[n] = { ...o, g: +o.g.toFixed(3), y: +o.y.toFixed(1), z: o.z.map(x => +x.toFixed(2)), l: M.packD(o.l) }; } await this.db.doc(this.where + '/p' + k).set({ m }); if (!t.size || w !== this.w) this.dirty.add(k); else if (![...t.keys()].some(n => ((n - 1) / KEEP | 0) === k)) this.dirty.delete(k); }
      await this.db.doc(this.where + '/all').set({ games: this.games + (t.size ? 1 : 0), round: this.bank.round, at: Date.now() }); this.saved = Date.now(); this.err = ''; return true; } catch (e) { this.err = e && e.code || String(e); return false; } finally { this.busy = false; } }
  of(p) { const m = p.gene.bank; return m ? { m, r: this.rec.get(m.n) || null } : null; }
}
if (typeof module !== 'undefined' && module.exports) module.exports = Home; else root.Home = Home;
})(typeof self !== 'undefined' ? self : this);
