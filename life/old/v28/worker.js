// Teaches a new line of people from zero on the viewer's own device, one generation per message.
importScripts('sim.js');
let e = null;
onmessage = m => {
  const d = m.data;
  if (d.start) {
    e = new Life.Singles({ seed: d.seed, villages: 6, rounds: 2 });
    if (d.saved) { e.pop = d.saved.pop.map(Life.unpack); e.gen = d.saved.gen; e.hist = d.saved.hist; }
  }
  // no beasts until they can live: first lessons are hard enough
  const h = e.hist, near = h.slice(-5); Life.C.BEASTS = Life.C.STORMS = h.length > 0 && near.reduce((s, q) => s + q.life, 0) / near.length > 170;
  const { st, best } = e.generation();
  postMessage({ st, best: best.map(Life.pack), save: st.gen % 5 ? null : { pop: e.pop.map(Life.pack), gen: e.gen, hist: e.hist } });
};
