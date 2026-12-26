/* Keeping the land. The whole world is one web of things that point at each other, so it is written as a flat list where every pointer is a number.
   Nearly all of a mind stays as it was at birth, so that part is written once, on its own. Only its last step (from `cut` on) shifts, when a child copies the grown, and that part goes into every save. The minds of the dead are left out: nobody reads them again. Everything stays in this browser. */
(function (root) {
const SKIP = new Set(['body', 'tag', 'tu', 'scr']); // what the page draws, made again on opening
const kindOf = o => Array.isArray(o) ? 1 : o instanceof Map ? 2 : o instanceof Set ? 3 : ArrayBuffer.isView(o) ? 4 : 0;
// minds: a Map from a mind to its number, kept by whoever saves. Returns { N, minds } where minds are the new ones only
function freeze(w, minds, cut) {
  const at = new Map(), list = [], N = [], fresh = [], need = new Set(), used = new Set(), ref = o => { let i = at.get(o); if (i === undefined) { i = list.length; at.set(o, i); list.push(o); } return [i]; };
  const plain = o => { const p = Object.getPrototypeOf(o); return p === Object.prototype || p === null || kindOf(o) > 0; }, val = v => typeof v === 'function' || typeof v === 'symbol' || mind(v) && !need.has(v) ? undefined : v && typeof v === 'object' ? plain(v) ? ref(v) : undefined : v;
  for (const p of w.people) if (p.alive) { need.add(p.gene.w); if (p.unborn) need.add(p.unborn.gene.w); } const some = w.people.find(p => p.gene && p.gene.w), big = some ? some.gene.w.length : -1, mind = v => v instanceof Float32Array && (need.has(v) || v.length === big);
  ref(w); for (let i = 0; i < list.length; i++) { const o = list[i], k = kindOf(o);
    if (k === 0) { const c = {}; for (const q of Object.keys(o)) { if (SKIP.has(q) || typeof o[q] === 'function') continue; c[q] = val(o[q]); } N.push([0, c]); }
    else if (k === 1) N.push([1, o.map(val)]); else if (k === 2) { const c = []; for (const [a, b] of o) c.push(val(a), val(b)); N.push([2, c]); } else if (k === 3) N.push([3, [...o].map(val)]);
    else if (need.has(o)) { let n = minds.get(o); if (n === undefined) { n = minds.next = (minds.next || 0) + 1; minds.set(o, n); fresh.push([n, o]); } used.add(n); N.push([5, n, o.slice(cut)]); } else N.push([4, o]); }
  return { N, fresh, used };
}
function thaw(N, minds, got = {}) {
  const whole = (m, end) => { if (!m) throw Error('a mind is missing'); const o = m.slice(); o.set(end, o.length - end.length); return o; };
  const O = N.map(([k, c, end]) => k === 0 ? {} : k === 1 ? new Array(c.length) : k === 2 ? new Map() : k === 3 ? new Set() : k === 4 ? c  : whole(minds.get(c), end)), val = v => Array.isArray(v) ? O[v[0]] : v;
  N.forEach(([k, c], i) => { const o = O[i]; if (k === 0) for (const q of Object.keys(c)) o[q] = val(c[q]); else if (k === 1) c.forEach((v, j) => { o[j] = val(v); }); else if (k === 2) for (let j = 0; j < c.length; j += 2) o.set(val(c[j]), val(c[j + 1])); else if (k === 3) for (const v of c) o.add(val(v)); });
  got.minds = new Map(); N.forEach(([k, c], i) => { if (k === 5) got.minds.set(O[i], c); }); return O[0];
}
const ask = r => new Promise((yes, no) => { r.onsuccess = () => yes(r.result); r.onerror = () => no(r.error); }), done = t => new Promise((yes, no) => { t.oncomplete = () => yes(); t.onerror = t.onabort = () => no(t.error || Error('stopped')); });
const within = (job, ms, what) => { let t; return Promise.race([job, new Promise((_, no) => { t = setTimeout(() => no(Error(what)), ms); })]).finally(() => clearTimeout(t)); };
/* Two saves take turns, so that one cut off half way never costs the land.
   An iPad takes the connection away when the page has been asleep, and it never comes back by itself: whatever fails lets go of it, and the next try opens another.
   There are two places. A land that would not open is left alone in its place and the new one goes into the other, so nothing is written over before somebody has seen it. */
class Shelf {
  constructor(name, cut) { this.name = name; this.cut = cut; this.minds = new Map(); this.land = null; this.busy = false; this.turn = 0; this.place = 0; this.aside = false; this.at = 0; this.gone = new Set(); }
  async open() { if (this.db) return this.db; const r = indexedDB.open(this.name, 1); r.onupgradeneeded = () => { r.result.createObjectStore('land'); r.result.createObjectStore('minds'); }; const db = await within(ask(r), 8000, 'open'); db.onclose = () => { if (this.db === db) this.db = null; }; db.onversionchange = () => this.drop(); this.db = db;
    try { const p = await within(ask(db.transaction('land').objectStore('land').get('place')), 8000, 'open'); if (p) { this.place = p.at; this.aside = p.aside; } } catch (e) { this.drop(); throw e; } return db; }
  drop() { const db = this.db; this.db = null; try { db && db.close(); } catch (e) {} }
  key(i, place = this.place) { return (place ? 'other' : 'turn') + i; }
  async save(w, more) { if (this.busy) return false; this.busy = true; try { const db = this.db || await this.open(); if (this.land !== w) { if (this.id) this.gone.add(this.id); this.land = w; this.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6); this.minds = new Map(); this.used = null; this.n = 0; }
      const at = Date.now(), { N, fresh, used } = freeze(w, this.minds, this.cut); try { const t = db.transaction(['land', 'minds'], 'readwrite'), end = done(t), M = t.objectStore('minds'); for (const [n, g] of fresh) M.put(g, this.id + ':' + n); t.objectStore('land').put({ ...more, id: this.id, N, at }, this.key(this.turn)); await within(end, 40000, 'write'); } catch (e) { for (const [, g] of fresh) this.minds.delete(g); this.land = null; this.drop(); throw e; }
      this.at = at; this.turn = 1 - this.turn; const both = new Set([...used, ...this.used || []]); this.used = used; if (this.n = (this.n || 0) + 1, this.n === 2 || this.n % 20 === 0) try { await within(this.clean(both), 40000, 'clean'); } catch (e) { this.drop(); } return true; } finally { this.busy = false; } }
  async clean(both) { const t = this.db.transaction('minds', 'readwrite'), end = done(t), M = t.objectStore('minds'); for (const k of await ask(M.getAllKeys())) { const [id, n] = k.split(':'); if (id !== this.id ? !this.aside || this.gone.has(id) : !both.has(+n)) M.delete(k); } for (const [g, n] of this.minds) if (!both.has(n)) this.minds.delete(g); await end; } // while a land lies aside only the minds this page itself has done with are cleared
  async load() { const db = await this.open(), t = db.transaction(['land', 'minds']), S = (await Promise.all([0, 1].map(i => ask(t.objectStore('land').get(this.key(i)))))).map((s, i) => s && { ...s, i }).filter(Boolean).sort((a, b) => b.at - a.at); let err = null;
    for (const s of S) try { const ns = s.N.filter(q => q[0] === 5).map(q => q[1]), R = db.transaction('minds').objectStore('minds'), G = new Map(await Promise.all(ns.map(async n => [n, await ask(R.get(s.id + ':' + n))]))), O = {}, w = thaw(s.N, G, O); this.land = w; this.id = s.id; this.at = s.at; this.used = new Set(ns); this.n = 0; this.turn = 1 - s.i; this.minds = O.minds; this.minds.next = Math.max(0, ...ns, ...await ask(db.transaction('minds').objectStore('minds').getAllKeys()).then(K => K.filter(k => k.startsWith(s.id + ':')).map(k => +k.split(':')[1]))); return { w, s }; } catch (e) { err = e; }
    if (err) throw err; return null; }
  async change(place, aside) { const db = await this.open(), t = db.transaction('land', 'readwrite'), end = done(t); t.objectStore('land').put({ at: place, aside }, 'place'); await within(end, 8000, 'change'); this.place = place; this.aside = aside; this.land = null; this.id = null; this.turn = 0; this.at = 0; }
  // what is kept here did not open: leave it, and use the other place from now on
  async leave() { await this.open(); const K = await within(ask(this.db.transaction('land').objectStore('land').getAllKeys()), 8000, 'keys'); if (![0, 1].some(i => K.includes(this.key(i)))) return false; await this.change(1 - this.place, true); return true; }
  // back to the one that was left
  async back() { await this.open(); await this.change(1 - this.place, true); }
}
const api = { freeze, thaw, Shelf }; if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Keep = api;
})(this);
