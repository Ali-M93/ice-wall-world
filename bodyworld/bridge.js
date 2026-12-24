// الجسر: كم واحد من أهل العالم يمشون بجسم حقيقي (فيزياء MuJoCo من أرض الثلج). العقل مال العالم يگول وين يروح،
// والجسم (دماغ المشي + المخيخ + الحبل الشوكي) هو اللي يمشي. ما يتصادمون ويا بعض، وكل جسم إله «خريطة» تربط مكانه بالفيزياء بمكانه بالعالم.
// Bridge: a few grown people walk in a real body. The world's mind says where to go; the body walks there, as fast and as badly as it can.
(function (root) {
function makeBridge(o) {
  const { mj, B, F, anc, Life } = o, n = o.n || Life.C.BODIES, C = Life.C;
  const sim = F(mj, B, { POP: n, PUPPET: 1, RING: 0, WALL: 0, CBT: 1, ...(o.opts || {}) }); sim.fromAncestors(anc); // the ancestors file brings the written walker (walk) and the getting up (getup)
  const SC = sim.C, d = sim.data, A = sim.A, qpos0 = Float64Array.from(d.qpos), sub = Math.round(C.DT / SC.DT * (o.btime ?? +(typeof process !== 'undefined' && process.env && process.env.BTIME || 2))); // btime: how many body seconds pass in one world second (the world's clock is squeezed: a year is 288 s)
  const slots = sim.S.pop.map((a, i) => ({ a, i, p: null, ox: 0, oy: 0, px: 0, py: 0, dh: 0, downT: 0 }));
  const st = { given: 0, resets: 0, falls: 0, steps: 0, ms: 0, walked: 0, n: -1, getups: 0 };
  const Q = s => A[s.a.id], yaw = s => Math.atan2(d.xmat[Q(s).pelvis * 9 + 3], d.xmat[Q(s).pelvis * 9]);
  const pel = s => [d.xpos[3 * Q(s).pelvis], d.xpos[3 * Q(s).pelvis + 1]];
  const head = s => d.xpos[3 * Q(s).head + 2];
  function anchor(s) { const [x, y] = pel(s); s.px = x; s.py = y; s.ox = s.p.x; s.oy = s.p.y; s.dh = s.p.h - yaw(s); }
  const toLife = (s, x, y) => { const c = Math.cos(s.dh), n_ = Math.sin(s.dh), dx = x - s.px, dy = y - s.py; return [s.ox + c * dx - n_ * dy, s.oy + n_ * dx + c * dy]; };
  // stand a fallen body up again where it lies (only if it could not get up by itself): we say so on the page and count it
  function stand(s) {
    const P = Q(s), [x, y] = pel(s), h = yaw(s);
    for (const j of P.J) d.qpos[j.q] = qpos0[j.q]; for (let k = 0; k < 7; k++) d.qpos[P.rq + k] = qpos0[P.rq + k];
    d.qpos[P.rq] = x; d.qpos[P.rq + 1] = y; d.qpos[P.rq + 3] = Math.cos(h / 2); d.qpos[P.rq + 4] = 0; d.qpos[P.rq + 5] = 0; d.qpos[P.rq + 6] = Math.sin(h / 2);
    for (let k = 0; k < 6; k++) d.qvel[P.rd + k] = 0; for (const j of P.J) d.qvel[j.d] = 0; mj.mj_forward(sim.model, d);
    s.a.age = 0; s.downT = 0; st.resets++; if (s.p) anchor(s);
  }
  function give(w) { // keep n grown people embodied: when one dies, the body goes to another grown person
    if (w !== st.w) { st.w = w; for (const s of slots) { if (s.p) s.p.phys = null; s.p = null; } }
    const rulers = new Set(w.leads || []); // rulers keep the quick simple body: a body 15 times slower cannot rule (until walking is faster)
    for (const s of slots) { if (s.p && (!s.p.alive || rulers.has(s.p))) { s.p.phys = null; s.p = null; } if (s.p) continue;
      const q = w.live.find(p => p.alive && !p.phys && Life.adult(p) && !p.mount && !rulers.has(p)); if (!q) continue; q.phys = s; s.p = q; q.bodyAt = w.t; st.given++; stand(s); }
  }
  function advance(w) {
    const t0 = Date.now(); give(w);
    for (let k = 0; k < sub; k++) sim.step();
    st.steps += sub; st.ms += Date.now() - t0;
    for (const s of slots) { if (!s.p) continue; const hz = head(s);
      if (hz < .7) { if (s.downT === 0) st.falls++; s.downT += C.DT; if (s.downT > (o.getupT || 8) && !s.a.inGU) stand(s); } else { if (s.downT > 0 && s.a.getups) st.getups++; s.downT = 0; } }
  }
  const ev = k => typeof process !== 'undefined' && process.env ? process.env[k] : undefined;
  const WOFF = (o.woff ?? ev('WOFF') ?? '1') !== '0', VW = +(o.vw ?? ev('VW') ?? .6);
  const TAU = o.tau ?? (typeof process !== 'undefined' && process.env && process.env.TAU ? +process.env.TAU : .5);
  Life.mover.body = (w, p, wish, dt) => {
    if (st.n !== w.n) { st.n = w.n; advance(w); }
    const s = p.phys; if (!s || s.p !== p) { p.phys = null; return; }
    const [x, y] = pel(s), [lx, ly] = toLife(s, x, y); const vx = d.qvel[Q(s).rd], vy = d.qvel[Q(s).rd + 1];
    st.walked += Math.hypot(lx - p.x, ly - p.y);
    p.x = lx; p.y = ly; p.h = Life.wrap ? Life.wrap(yaw(s) + s.dh) : yaw(s) + s.dh; p.v = Math.hypot(vx, vy); p.down = s.downT > 0;
    // the mind's orders change every tick; a real body can't follow jumps, so they are smoothed (TAU s) like a person easing into a turn
    const k = Math.min(1, (dt || C.DT) / Math.max(1e-3, TAU));
    s.tc = (s.tc || 0) + k * (Math.max(-1, Math.min(1, wish.turn || 0)) - (s.tc || 0));
    s.vc = (s.vc || 0) + k * (Math.max(0, Math.min(1, wish.speed || 0)) - (s.vc || 0));
    s.a.turnCmd = s.tc; // the turn reflex's order
    // the written walker (walker.js) is steady only near its own pace (0.6): slower it falls in 3-5 s. So: walk at that pace, or stop and stand with the brain
    if (WOFF) { if (s.vc < .2) s.a.wOff = true; else if (s.vc > .35) s.a.wOff = false; s.a.vcmd = VW; }
    else s.a.vcmd = s.vc * ((SC.WK && SC.WK.vMax) || .6);
    const R = Math.hypot(p.x, p.y), M = C.WALL - 1; if (R > M) { p.x *= M / R; p.y *= M / R; anchor(s); }
    p.dryfoot = false;
  };
  return { sim, slots, st, give };
}
if (typeof module !== 'undefined') module.exports = makeBridge; else root.makeBridge = makeBridge;
})(typeof window !== 'undefined' ? window : globalThis);
