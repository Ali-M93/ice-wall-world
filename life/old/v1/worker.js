// Teaches a new line of people from zero on the viewer's own device, one generation per message.
importScripts('sim.js');
let e = null;
onmessage = m => {
  const d = m.data;
  if (d.start) {
    e = new Life.Evolution({ seed: d.seed, villages: 8, rounds: 2 });
    if (d.saved) { e.pop = d.saved.pop.map(Life.unpack); e.gen = d.saved.gen; e.hist = d.saved.hist; }
  }
  const { st, best } = e.generation();
  postMessage({ st, best: best.map(Life.pack), save: st.gen % 5 ? null : { pop: e.pop.map(Life.pack), gen: e.gen, hist: e.hist } });
};
