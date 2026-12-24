// مشي مكتوب (علي 24/12: «حتى لو تطور مهارات الحركة بنفسك»): متحكم للرجلين مثل SIMBICON.
// رجل على الأرض ورجل بالهوا، يتبادلن من تلمس الرجل الأرض. الرجل اللي بالهوا تنحط حسب وين ثقله وشگد سريع (حتى ما يطيح)،
// والرجل اللي على الأرض تخلي الجذع عدل وتميّله شوية لگدام إذا يريد يسرع. اللفة: الرجل تندار قبل ما تنزل.
// Written walking for the legs (SIMBICON-like). Gives joint targets in radians for the leg joints; the spinal PD tracks them.
(function (root) {
// the numbers ES may tune (tools/walkes.mjs); these are hand-picked starting values
// all angles are added to the birth stance (C.P0T: knees bent, hips back, like a bird), which already balances
const DEF = { thSw: .15, cd: .6, cv: .25, thA: .03, cdS: .6, cvS: .25, kneeHi: .5, kneeLo: 0, kneeSt: 0, kT: 1.0, lean0: .05, klean: .15, tMin: .22, tMax: .55, ankSw: 0, ankSt: 0, kR: .6, turnA: .35, vMax: 1.2,
  // wings (Ali 24/12: «they still don't use the wings»): small now (30%), so they work as balance, like arms: the wing on the low side lifts / sweeps against the tilt
  wF0: 0, wRo: 0, wPi: 0, wTp: 0, wSt: 0 };
const SCALE = { wF0: .3, wRo: .8, wPi: .8, wTp: .5, wSt: .4 }; // how far ES may try these at first (they start at 0)
const KEYS = Object.keys(DEF);
function makeWalker(C) {
  const jn = C.JN, idx = n => jn.indexOf(n), side = s => ({ hipF: idx('hipF' + s), hipA: idx('hipA' + s), hipR: idx('hipR' + s), knee: idx('knee' + s), ankF: idx('ankF' + s), ankI: idx('ankI' + s), toe: idx('toe' + s) });
  const L = [side('L'), side('R')], WG = [0, 1].map(i => { const n = i ? 'R' : 'L'; return { F: idx('wgF' + n), S: idx('wgS' + n), T: idx('wgT' + n) } });
  // one step of the controller for agent a. P: its addresses, v: views (qpos, qvel, xpos, xmat, com), out: Float64Array(NJ) of targets (NaN = leave to the brain)
  function step(a, P, v, dt, out) {
    const K = a.wk || C.WK || DEF; out.fill(NaN);
    const pm = P.pelvis * 9, cm = P.chest * 9; let hx = v.xmat[pm], hy = v.xmat[pm + 3]; const hl = Math.hypot(hx, hy) || 1; hx /= hl; hy /= hl;
    const cx = v.com[P.pelvis * 3], cy = v.com[P.pelvis * 3 + 1], vx = v.qvel[P.rd], vy = v.qvel[P.rd + 1];
    const f = [P.ft[0], P.ft[1]].map(b => [v.xpos[3 * b], v.xpos[3 * b + 1], v.xpos[3 * b + 2]]);
    if (a.fz0 == null || a.age < .05) a.fz0 = Math.min(f[0][2], f[1][2]);
    const w = a.walk || (a.walk = { st: f[0][2] < f[1][2] ? 0 : 1, t: 0 }); w.t += dt;
    const st = w.st, sw = 1 - st, S = L[st], W = L[sw], sg = sw === 0 ? 1 : -1; // sg: +1 when the left leg swings (its outside is +y, to the left)
    const dX = cx - f[st][0], dY = cy - f[st][1], dF = dX * hx + dY * hy, dS = -dX * hy + dY * hx, vF = vx * hx + vy * hy, vS = -vx * hy + vy * hx;
    // body tilt in the heading frame: pelvis pitch (nose down +), chest pitch and roll
    const pPitch = Math.asin(Math.max(-1, Math.min(1, -(v.xmat[pm + 6] * 1)))) ; // z-component of the pelvis forward axis, negated
    const czx = v.xmat[cm + 2], czy = v.xmat[cm + 5], tPitch = czx * hx + czy * hy, tRoll = -czx * hy + czy * hx; // chest up-axis leaning forward / to the left
    const vCmd = Math.max(0, Math.min(K.vMax, a.vcmd ?? 0.6)), turn = Math.max(-1, Math.min(1, a.turnCmd || 0));
    // swing leg: where to put the foot (in the world), turned into the hip angle by the pelvis pitch
    const R0 = C.P0T || new Float64Array(C.NJ); if (a.age < .05 || a.pp0 == null) a.pp0 = pPitch, a.tp0 = tPitch;
    out[W.hipF] = R0[W.hipF] + K.thSw * Math.min(1, vCmd / .6) + K.cd * dF + K.cv * vF + (pPitch - a.pp0);
    out[W.hipA] = R0[W.hipA] + K.thA + K.cdS * sg * dS + K.cvS * sg * vS;
    out[W.knee] = R0[W.knee] + (w.t < K.tMin * .9 ? K.kneeHi : K.kneeLo);
    out[W.ankF] = R0[W.ankF] + K.ankSw; out[W.ankI] = R0[W.ankI]; out[W.toe] = R0[W.toe];
    out[W.hipR] = turn * K.turnA;
    // stance leg: keep the trunk at the lean that brings the wanted speed
    const lean = a.tp0 + K.lean0 + K.klean * (vCmd - vF), qh = v.qpos[P.J[S.hipF].q], qa = v.qpos[P.J[S.hipA].q];
    out[S.hipF] = qh - K.kT * (tPitch - lean);
    out[S.hipA] = qa + K.kR * sg * tRoll;
    out[S.knee] = R0[S.knee] + K.kneeSt; out[S.ankF] = R0[S.ankF] + K.ankSt; out[S.ankI] = R0[S.ankI]; out[S.toe] = R0[S.toe];
    out[S.hipR] = -turn * K.turnA * .5;
    // wings, only when the numbers carry them (older walk numbers leave the wings to the brain)
    if (K.wRo !== undefined && WG[0].F >= 0) for (let i = 0; i < 2; i++) { const g = WG[i], sd = i ? -1 : 1; // the wing joints are mirrored, so the same angle is the same motion on both sides
      out[g.F] = R0[g.F] + K.wF0 + sd * K.wRo * tRoll + K.wPi * (tPitch - a.tp0);
      out[g.T] = R0[g.T] + K.wTp * (tPitch - a.tp0);
      out[g.S] = R0[g.S] + sd * K.wSt * (i === sw ? 1 : -1) * Math.min(1, vCmd / .6); } // a swing with the step, like arms
    // change legs when the swinging foot lands (after a short least time), or when it has swung too long
    const land = f[sw][2] < a.fz0 + .025;
    if ((w.t > K.tMin && land) || w.t > K.tMax) { w.st = sw; w.t = 0; a.steps = (a.steps || 0) + 1; }
    return out;
  }
  return { step, DEF, KEYS, SCALE };
}
makeWalker.DEF = DEF; makeWalker.KEYS = KEYS; makeWalker.SCALE = SCALE;
if (typeof module !== 'undefined') module.exports = makeWalker; else root.makeWalker = makeWalker;
})(typeof window !== 'undefined' ? window : globalThis);
