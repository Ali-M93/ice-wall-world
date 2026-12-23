{
const $ = i => document.getElementById(i), T = THREE, C = Life.C, CROPS = Life.C.MAXC + 30, KEY = 'livingWorld.v26';
const NAMES = [['حيدر', 'كرار', 'مصطفى', 'يوسف', 'سجاد', 'عباس', 'منتظر', 'ياسر', 'كاظم', 'أمير', 'زيد', 'باسم', 'طه', 'ليث', 'فهد', 'سيف', 'آدم', 'غيث', 'رعد', 'نبيل', 'وسام', 'أنس', 'جواد', 'بلال', 'ضياء'],
  ['زينب', 'مريم', 'رقية', 'شهد', 'دعاء', 'فاطمة', 'بنين', 'غدير', 'تبارك', 'حوراء', 'ليلى', 'آية', 'هدى', 'سلمى', 'ورد', 'جنى', 'رند', 'ميس', 'لمى', 'دانية', 'أسيل', 'رغد', 'سما', 'ندى', 'ريم']];
const fmt = s => (s / 60 | 0) + ':' + String(s % 60 | 0).padStart(2, '0'), pct = v => Math.round(v * 100) + '%';
const CAUSE = { river: 'الغرگ', thirst: 'العطش', hunger: 'الجوع', cold: 'البرد', age: 'الكبر', beast: 'الوحش', fight: 'العركة' };

/* ---------- scene ---------- */
const box = $('scene'), gl = new T.WebGLRenderer({ antialias: true }); gl.setPixelRatio(Math.min(devicePixelRatio, 2));
gl.outputEncoding = T.sRGBEncoding; gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFSoftShadowMap; box.prepend(gl.domElement);
const scene = new T.Scene(); scene.background = new T.Color('#bfe0ee'); scene.fog = new T.Fog('#cfe8f2', 190, 380);
const cam = new T.PerspectiveCamera(42, 1, .5, 620), ctl = new T.OrbitControls(cam, gl.domElement);
ctl.enableDamping = true; ctl.maxPolarAngle = 1.42; ctl.minDistance = 7; ctl.maxDistance = 250;
const sky = new T.HemisphereLight('#e8f6ff', '#6f8a55', .55); scene.add(sky);
const sun = new T.DirectionalLight('#fff0d2', .72); sun.position.set(62, 98, 36); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -C.WALL - 3, right: C.WALL + 3, top: C.WALL + 3, bottom: -C.WALL - 3, near: 5, far: 300 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .06; scene.add(sun);
const mat = (c, o) => new T.MeshLambertMaterial(Object.assign({ color: new T.Color(c).convertSRGBToLinear() }, o));
const dummy = new T.Object3D(), put = (m, i, x, y, z, sx, sy = sx, sz = sx, ry = 0, rx = 0) => { dummy.position.set(x, y, z); dummy.rotation.set(rx, ry, 0); dummy.scale.set(sx, sy, sz); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); };

{ // snow plain and ice wall: the same for every land
  const plain = new T.Mesh(new T.CircleGeometry(460, 48), mat('#eef6fa')); plain.rotation.x = -Math.PI / 2; plain.position.y = -.12; scene.add(plain);
  const n = Math.round(C.WALL * 2.21), r = Life.rng(5), ice = new T.InstancedMesh(new T.CylinderGeometry(.62, 1, 1, 5), new T.MeshPhongMaterial({ color: new T.Color('#a9d8ec').convertSRGBToLinear(), flatShading: true, shininess: 70, specular: '#456' }), n * 2);
  for (let i = 0; i < n * 2; i++) { const back = i >= n, a = (i + r() * .5) / n * 6.283, h = back ? 6 + r() * 6 : 3 + r() * 3.5, R = C.WALL + (back ? 3.4 : 1.2) + r(); put(ice, i, Math.cos(a) * R, h / 2 - .2, Math.sin(a) * R, 2 + r() * .8, h, 1.7 + r() * .8, r() * 6); }
  ice.castShadow = ice.receiveShadow = true; scene.add(ice);
}
const lift = (x, z) => W ? Life.height(W, x, z) + (W.shape ? W.lay[Life.cell(W, x, z)] * PIECE : 0) : 0; // how high the ground is
const FLAGS = ['#e0342a', '#2456d6', '#2f9e44', '#8a3ffc', '#ff8a1f', '#ec4899', '#12b5b0', '#f4f4f4', '#7a4a21', '#222222'], flag = c => FLAGS[c % FLAGS.length];
const PIECE = .8; let W, floor = null, land = null, fruits = null, water = null, stalks = null, heads = null;
function paint(w) { // the ground seen from above, one picture
  const S = 1920, c = document.createElement('canvas'), g = c.getContext('2d'), k = S / (2 * C.WALL + 8), r = Life.rng(w.seed ^ 77), P = v => S / 2 + v * k; c.width = c.height = S;
  g.fillStyle = '#eef6fa'; g.fillRect(0, 0, S, S);
  const blob = (R, col) => { g.fillStyle = col; g.beginPath(); for (let i = 0; i <= 140; i++) { const a = i / 140 * 6.2832, q = R + Math.sin(a * 9 + 1) * .5 + Math.sin(a * 17) * .35; g.lineTo(P(Math.cos(a) * q), P(Math.sin(a) * q)); } g.fill(); };
  blob(C.LAND + 1.6, '#dbe6cf'); blob(C.LAND + .4, '#a9c47d'); blob(C.LAND - 1.6, '#86b35a');
  for (let i = 0; i < 1900; i++) { const d = Math.sqrt(r()) * (C.LAND - 2), a = r() * 6.283; g.globalAlpha = .16; g.fillStyle = r() < .5 ? '#5f9440' : '#b2cf74'; g.beginPath(); g.ellipse(P(d * Math.cos(a)), P(d * Math.sin(a)), 4 + r() * 22, 3 + r() * 12, r() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 11000; i++) { const x = (r() - .5) * 2 * C.LAND, y = (r() - .5) * 2 * C.LAND, h = Life.height(w, x, y); if (h < 1.2) continue; const e = Life.height(w, x + 1, y) - h, f = Life.height(w, x, y + 1) - h, st = Math.hypot(e, f); g.globalAlpha = Math.min(.5, (h - 1) * .07 + st * .5); g.fillStyle = h > 4.6 ? '#e8e6d6' : st > .42 ? '#94876a' : '#a3a466'; g.beginPath(); g.ellipse(P(x), P(y), 6 + r() * 12, 4 + r() * 8, r() * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1;
  for (let i = 0; i < 5200; i++) { const d = Math.sqrt(r()) * (C.LAND - 3), a = r() * 6.283, x = d * Math.cos(a), y = d * Math.sin(a); if (w.reg[Life.cell(w, x, y)] !== 1) continue; g.globalAlpha = .13; g.fillStyle = i % 3 ? '#3f8f35' : '#2f7d3a'; g.beginPath(); g.ellipse(P(x), P(y), 8 + r() * 18, 6 + r() * 10, r() * 3, 0, 7); g.fill(); } g.globalAlpha = 1; // the good land between the rivers
  if (w.bio) { const COL = { steppe: ['#cdb06a', '#d9c07c', '#b99a5a'], forest: ['#3d7a35', '#4b8a3e', '#33692f'], marsh: ['#4d8f7a', '#5fa389', '#3f7a5c'] }; for (let i = 0; i < 17000; i++) { const d = Math.sqrt(r()) * (C.LAND - 1.2), a = r() * 6.283, x = d * Math.cos(a), y = d * Math.sin(a), L = COL[Life.wildAt(w, x, y)]; if (!L) continue; g.globalAlpha = L === COL.steppe ? .2 : .15; g.fillStyle = L[i % 3]; g.beginPath(); g.ellipse(P(x), P(y), 9 + r() * 17, 6 + r() * 10, r() * 3, 0, 7); g.fill(); } g.globalAlpha = .5; g.fillStyle = '#4b9fc4'; for (let i = 0; i < 900; i++) { const d = Math.sqrt(r()) * (C.LAND - 4), a = r() * 6.283, x = d * Math.cos(a), y = d * Math.sin(a); if (Life.wildAt(w, x, y) !== 'marsh' || Life.riverDist(w, x, y) < 3) continue; g.beginPath(); g.ellipse(P(x), P(y), 5 + r() * 13, 3 + r() * 6, r() * 3, 0, 7); g.fill(); } g.globalAlpha = 1; }
  { const d = w.den; for (let i = 0; i < 1500; i++) { const a = r() * 6.283, q = Math.sqrt(r()) * d.r * 1.12, x = d.x + Math.cos(a) * q, y = d.y + Math.sin(a) * q; g.globalAlpha = q > d.r * .85 ? .16 : .3; g.fillStyle = ['#4a4038', '#5d5046', '#39332f'][i % 3]; g.beginPath(); g.ellipse(P(x), P(y), 9 + r() * 14, 6 + r() * 9, r() * 3, 0, 7); g.fill(); } g.globalAlpha = 1; }
  const line = (wd, col) => { g.strokeStyle = col; g.lineWidth = wd * k; g.lineCap = g.lineJoin = 'round'; for (const R of w.rivers) { g.beginPath(); for (const p of R) g.lineTo(P(p.x), P(p.y)); g.stroke(); } };
  g.save(); g.beginPath(); g.arc(S / 2, S / 2, C.LAND * k, 0, 7); g.clip(); line(C.RIVER_W * 2 + 2.2, '#c9c385'); line(C.RIVER_W * 2 + 1, '#dccf9a'); g.restore();
  for (let i = 0; i < 560; i++) { const d = Math.sqrt(r()) * (C.LAND - 1.5), a = r() * 6.283, x = d * Math.cos(a), y = d * Math.sin(a); if (Life.riverDist(w, x, y) < 3) continue; g.fillStyle = ['#fff', '#ffe27a', '#f7b4c4'][i % 3]; g.beginPath(); g.arc(P(x), P(y), 1.5 + r(), 0, 7); g.fill(); }
  const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t;
}
let wood = null, woodKey = '';
const LEAF = mat('#ffffff'), TRUNK = mat('#7a5233'), CUT = mat('#d9b27a'), APPLE = mat('#f0481c'), STONES = ['#8d969c', '#a3abb0', '#7b848b'].map(c => mat(c)), tint = new T.Color();
const treeKey = w => w.trees.map(t => t.up >= 1 ? 9 : t.up * 8 | 0).join('') + '|' + w.rocks.map(q => q.stone).join();
const FROND = (() => { const g = new T.BoxGeometry(2.1, .07, .42, 5, 1, 1), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i) + 1.05; a.setY(i, a.getY(i) + .45 * Math.sin(x * 1.1) - x * x * .2); a.setZ(i, a.getZ(i) * (1.15 - x * .45)); } g.computeVertexNormals(); return g; })();
let reedM = null, reedOf = null;
function reeds(w) { // the marsh of the joined river
  if (reedOf === w && reedM) return reedM.clone(); const r = Life.rng(w.seed ^ 5), at = []; for (let k = 0; k < 9000 && at.length < 520; k++) { const d = Math.sqrt(r()) * (C.LAND - 3), a = r() * 6.283, x = d * Math.cos(a), y = d * Math.sin(a); if (Life.wildAt(w, x, y) === 'marsh' && Life.riverDist(w, x, y) > C.RIVER_W + .2) at.push([x, y]); }
  reedM = new T.InstancedMesh(new T.ConeGeometry(.09, 1.7, 4), mat('#7f9a45'), at.length || 1); reedM.count = at.length; at.forEach(([x, y], i) => { const s = .6 + r() * .8; put(reedM, i, x, lift(x, y) + .7 * s, y, s * 1.3, s, s * 1.3, r() * 6, (r() - .5) * .35); }); reedM.frustumCulled = false; reedOf = w; return reedM; }
function grove(w) { // trees get cut and grow back, rocks get smaller: this draws them as they are now
  if (wood) { scene.remove(wood); wood.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
  wood = new T.Group(); woodKey = treeKey(w); const n = w.trees.length, trunk = new T.InstancedMesh(new T.CylinderGeometry(.2, .34, 2.4, 7), TRUNK, n), stump = new T.InstancedMesh(new T.CylinderGeometry(.33, .33, .06, 9), CUT, n), leaf = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), LEAF, n * 4);
  fruits = new T.InstancedMesh(new T.SphereGeometry(.27, 10, 8), APPLE, n * C.FRUIT); for (const m of [fruits, leaf, trunk, stump]) m.frustumCulled = false;
  let nc = 0, nf = 0; const cone = new T.InstancedMesh(new T.ConeGeometry(1, 1.7, 7), LEAF, n * 4 + 1), frond = new T.InstancedMesh(FROND, LEAF, n * 7 + 1); cone.frustumCulled = frond.frustumCulled = false; cone.setColorAt(0, tint.set('#fff')); frond.setColorAt(0, tint.set('#fff'));
  w.trees.forEach((t, i) => { const r = Life.rng(Math.abs(t.x * 977 + t.y * 131) * 100 | 0), b = lift(t.x, t.y), whole = t.up >= 1, s = t.size * (whole ? 1 : Math.max(.12, t.up)), low = !whole && t.up < .25; if (t.a === undefined) t.a = r() * 6;
    if (low) { put(trunk, i, t.x, b + .22, t.y, 1.15, .18, 1.15); put(stump, i, t.x, b + .46, t.y, 1.15); } else { put(trunk, i, t.x, b + 1.2 * s, t.y, s, s, s); put(stump, i, 0, 0, 0, 0); }
    const L = Life.wildAt(w, t.x, t.y), palm = (L === 'grove' || L === 'marsh') && r() < .6, thorn = L === 'steppe', fir = L === 'forest' && r() < .62; if (palm && !low) put(trunk, i, t.x, b + 1.75 * s, t.y, s * .7, s * 1.46, s * .7);
    if (fir) { for (let j = 0; j < 4; j++) { put(leaf, i * 4 + j, 0, 0, 0, 0); const k = low || j > 2 ? 0 : s * (1.75 - j * .45); put(cone, nc, t.x, b + (1.9 + j * 1.15) * s, t.y, k, k * .95, k, r() * 6); cone.setColorAt(nc++, tint.setHSL(.36 + r() * .04, .42, .17 + r() * .06)); } return; }
    if (palm) { for (let j = 0; j < 4; j++) put(leaf, i * 4 + j, 0, 0, 0, 0); const a0 = r() * 6; for (let j = 0; j < 7; j++) { const k = low ? 0 : s, a = a0 + j * .898; put(frond, nf, t.x + Math.cos(a) * 1.05 * k, b + 3.55 * s, t.y + Math.sin(a) * 1.05 * k, k, k, k, -a, 0); frond.setColorAt(nf++, tint.setHSL(.27 + r() * .04, .5, .24 + r() * .07)); } return; }
    [[0, 3.5, 0, 1.45], [.95, 2.8, .3, 1.1], [-.75, 2.9, .65, 1.1], [-.1, 2.75, -.95, 1.1]].forEach((q, j) => { const k = low ? 0 : q[3] * s * (thorn ? .8 : 1); put(leaf, i * 4 + j, t.x + q[0] * s, b + q[1] * s * (thorn ? .85 : 1), t.y + q[2] * s, k, k * (thorn ? .45 : .85), k, r() * 6); leaf.setColorAt(i * 4 + j, thorn ? tint.setHSL(.19 + r() * .03, .38, .28 + r() * .06) : tint.setHSL(.27 + r() * .05, .5, .2 + r() * .08)); }); }); cone.count = nc; frond.count = nf; cone.castShadow = frond.castShadow = true; wood.add(cone, frond, reeds(w));
  trunk.castShadow = leaf.castShadow = true; wood.add(trunk, stump, leaf, fruits);
  for (const q of w.rocks) for (let i = 0; i < 4; i++) { const z = q.size * (.45 + .75 * Math.min(1, q.stone / C.STONE)), k = z * (i ? .5 : 1), o = new T.Mesh(new T.DodecahedronGeometry(k, 0), STONES[i % 3]); o.position.set(q.x + (i ? Math.cos(i * 2.1) * z : 0), lift(q.x, q.y) + k * .45, q.y + (i ? Math.sin(i * 2.1) * z : 0)); o.rotation.set(i, i * 2, 0); o.castShadow = o.receiveShadow = true; wood.add(o); }
  scene.add(wood); drawFruit(w);
}
function drawLand(w) {
  if (land) { scene.remove(land); land.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); if (o.material !== white) o.material.dispose(); } }); }
  land = new T.Group(); const r = Life.rng(w.seed ^ 9), S = 2 * C.WALL + 8;
  const fg = new T.PlaneGeometry(S, S, S, S); fg.rotateX(-Math.PI / 2); { const a = fg.attributes.position; for (let i = 0; i < a.count; i++) a.setY(i, Life.height(w, a.getX(i), a.getZ(i))); fg.computeVertexNormals(); }
  floor = new T.Mesh(fg, new T.MeshLambertMaterial({ map: paint(w) })); floor.castShadow = true; floor.receiveShadow = true; land.add(floor);
  for (const R of w.rivers) { const v = [], ix = [], z = R.length - 1, past = (a, b) => ({ x: a.x + (a.x - b.x) * 6, y: a.y + (a.y - b.y) * 6 });
  [past(R[0], R[1]), ...R, ...(R === w.rivers[0] ? [past(R[z], R[z - 1])] : [])].forEach((p, i, a) => { const q = a[Math.min(i + 1, a.length - 1)], o = a[Math.max(i - 1, 0)], dx = q.x - o.x, dy = q.y - o.y, l = Math.hypot(dx, dy), nx = -dy / l * C.RIVER_W, ny = dx / l * C.RIVER_W; v.push(p.x + nx, .05, p.y + ny, p.x - nx, .05, p.y - ny); if (i) { const k = i * 2; ix.push(k - 2, k - 1, k, k - 1, k + 1, k); } });
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals();
  land.add(new T.Mesh(g, new T.MeshPhongMaterial({ color: new T.Color('#2f93d6').convertSRGBToLinear(), side: T.DoubleSide, shininess: 90 }))); }
  water = new T.InstancedMesh(new T.PlaneGeometry(1.1, .1), new T.MeshBasicMaterial({ color: '#d6f0ff', transparent: true, opacity: .6 }), 110); water.frustumCulled = false; land.add(water);
  grove(w);
  // crops: green while they grow, golden with red fruit when ripe
  stalks = new T.InstancedMesh(new T.ConeGeometry(.42, 1, 6), mat('#ffffff'), CROPS); heads = new T.InstancedMesh(new T.SphereGeometry(.19, 8, 6), mat('#f0481c'), CROPS * C.CROP);
  const col = new T.Color();
  for (let i = 0; i < CROPS; i++) { put(stalks, i, 0, 0, 0, 0); stalks.setColorAt(i, col.set('#fff')); } stalks.frustumCulled = heads.frustumCulled = false; stalks.castShadow = true; land.add(stalks, heads);
  { const d = w.den, rr = Life.rng(w.seed ^ 31), P = []; for (let i = 0; i < 22; i++) { const a = i / 22 * 6.283 + rr() * .2, x = d.x + Math.cos(a) * d.r, z = d.y + Math.sin(a) * d.r, h = 1.6 + rr() * 3; if (Life.riverDist(w, x, z) < 3 || Math.hypot(x, z) > C.LAND + 4) continue; P.push([new T.ConeGeometry(.5 + rr() * .4, h, 5).rotateZ((rr() - .5) * .5), i % 3 ? '#4b4650' : '#8fd0ef', x, h / 2 + lift(x, z), z]); }
    for (let i = 0; i < 9; i++) { const a = rr() * 6.283, q = rr() * d.r * .8, x = d.x + Math.cos(a) * q, z = d.y + Math.sin(a) * q; P.push([new T.CylinderGeometry(.09, .09, 1.5, 5).rotateZ(1.5708).rotateY(rr() * 3), '#efe8d6', x, .12 + lift(x, z), z]); } if (P.length) land.add(merge(P)); }
  scene.add(land);
}
function drawFruit(w) { w.trees.forEach((t, i) => { for (let f = 0; f < C.FRUIT; f++) { const a = t.a + f * 1.57; put(fruits, i * C.FRUIT + f, t.x + Math.cos(a) * 1.55 * t.size, lift(t.x, t.y) + 2.25 * t.size, t.y + Math.sin(a) * 1.55 * t.size, f < t.fruit ? 1 : 0); } }); fruits.instanceMatrix.needsUpdate = true; }
const MEAT = new T.Color('#8c2f22').convertSRGBToLinear(), GREEN = new T.Color('#4f9a2e').convertSRGBToLinear(), GOLD = new T.Color('#e2b43a').convertSRGBToLinear();
function drawCrops(w) {
  const N = Math.min(CROPS, Math.max(w.crops.length, drawCrops.last ?? CROPS)); drawCrops.last = w.crops.length;
  for (let i = 0; i < N; i++) { const c = w.crops[i], g = c ? c.meat ? .12 : c.ripe ? 1 : c.grow : 0, h = c ? .25 + g * 1.05 : 0, b = c ? lift(c.x, c.y) : 0; put(stalks, i, c ? c.x : 0, b + h * .7, c ? c.y : 0, c ? .8 + g * .6 : 0, h * 1.4, c ? .8 + g * .6 : 0); if (c) stalks.setColorAt(i, c.meat ? MEAT : c.ripe ? GOLD : GREEN);
    for (let f = 0; f < C.CROP; f++) { const a = f * 2.1 + i, on = c && c.ripe && f < c.fruit; put(heads, i * C.CROP + f, on ? c.x + Math.cos(a) * .4 : 0, b + (c && c.meat ? .3 : 1) + f * .24, on ? c.y + Math.sin(a) * .4 : 0, on ? 1.3 : 0); } }
  stalks.instanceMatrix.needsUpdate = heads.instanceMatrix.needsUpdate = stalks.instanceColor.needsUpdate = true;
}
function drawWater(w, time) { for (let i = 0; i < 110; i++) { const R = w.rivers[i % 5 < 3 ? 0 : 1], n = R.length - 2, s = (i * 7.31 + time * 1.3) % n, k = s | 0, u = s - k, a = R[k], b = R[k + 1], h = Math.atan2(b.y - a.y, b.x - a.x), o = ((i * 37 % 11) / 11 - .5) * 2.1; dummy.position.set(a.x + (b.x - a.x) * u - Math.sin(h) * o, .08, a.y + (b.y - a.y) * u + Math.cos(h) * o); dummy.rotation.set(-Math.PI / 2, 0, -h, 'XYZ'); dummy.scale.setScalar(Math.sin(s / n * Math.PI) > .05 ? 1 : 0); dummy.updateMatrix(); water.setMatrixAt(i, dummy.matrix); } water.instanceMatrix.needsUpdate = true; dummy.rotation.order = 'XYZ'; }

/* ---------- bodies (simple ones for now; the real walking body comes later) ---------- */
const mix = (a, b, u) => '#' + new T.Color(a).lerp(new T.Color(b), u).getHexString();
const white = new T.MeshLambertMaterial({ vertexColors: true });
function merge(parts) { // [geometry, colour, x, y, z] -> one mesh, so fifty people stay light on a phone
  const P = [], N = [], K = [], c = new T.Color();
  for (const [g0, col, x, y, z] of parts) { const g = g0.index ? g0.toNonIndexed() : g0, p = g.attributes.position, n = g.attributes.normal; c.set(col).convertSRGBToLinear(); for (let i = 0; i < p.count; i++) { P.push(p.getX(i) + x, p.getY(i) + y, p.getZ(i) + z); N.push(n.getX(i), n.getY(i), n.getZ(i)); K.push(c.r, c.g, c.b); } g.dispose(); g0.dispose(); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(K, 3)); const m = new T.Mesh(g, white); m.castShadow = true; return m;
}
/* Wings like the winged creature on the walking page: black for him, white for her, long feathers growing toward the tip.
   The tint and the span are inherited with the rest of the looks. For show now; flying comes with the real body. */
function wingGeo(L) {
  const len = L.wing, n = 7, s = new T.Shape(); s.moveTo(0, .12); s.quadraticCurveTo(len * .55, .42, len, .02);
  for (let i = n; i >= 0; i--) { const t = i / n, x = len * t, d = -.28 - .62 * t; s.lineTo(x - .02, d); if (i) s.lineTo(x - len / n * .55, d * .62); } s.lineTo(0, .12);
  const g = new T.ShapeGeometry(s); g.rotateX(-Math.PI / 2); g.rotateY(-Math.PI / 2); return g; // along +z, feathers to the back
}
const wingMat = f => new T.MeshLambertMaterial({ color: new T.Color(f).convertSRGBToLinear(), side: T.DoubleSide });
function addWings(g, L, f) {
  const m = wingMat(f ? mix('#ffffff', '#d9e4ee', L.tint) : mix('#17171c', '#43434f', L.tint)); g.wings = [];
  for (const side of [-1, 1]) { const h = new T.Group(), o = new T.Mesh(wingGeo({ wing: 1.05 + L.span * .4 }), m); if (side < 0) o.scale.z = -1; o.castShadow = true; h.position.set(-.2, 1.42, side * .1); h.add(o); h.side = side; g.add(h); g.wings.push(h); }
}
function makeBody(p) {
  const L = p.gene.look, f = p.sex, g = new T.Group(), skin = mix('#f1c9a0', '#8a5530', L.skin), hair = mix('#191210', '#7b4a22', L.hair), cloth = '#' + new T.Color().setHSL(f ? (.83 + L.cloth * .27) % 1 : .5 + L.cloth * .2, .55, .45).getHexString(), dark = '#3c3a45';
  g.add(merge([[f ? new T.CylinderGeometry(.19, .4, .95, 10) : new T.CylinderGeometry(.29, .23, .75, 10), cloth, 0, f ? .98 : 1.1, 0],
    [new T.SphereGeometry(.25, 12, 8), skin, 0, 1.72, 0], [new T.SphereGeometry(.275, 12, 8), hair, -.06, 1.79, 0],
    f ? [new T.CylinderGeometry(.2, .24, .5, 8), hair, -.15, 1.5, 0] : [new T.SphereGeometry(.12, 6, 5), hair, -.12, 1.62, 0],
    [new T.SphereGeometry(.035, 5, 4), dark, .23, 1.75, -.09], [new T.SphereGeometry(.035, 5, 4), dark, .23, 1.75, .09]]));
  const limb = (y, z, len, th, col) => { const h = new T.Group(); h.position.set(0, y, z); h.add(merge([[new T.CylinderGeometry(th, th * .85, len, 6), col, 0, -len / 2, 0]])); g.add(h); return h; };
  g.legs = [limb(.75, -.13, .75, .1, f ? skin : dark), limb(.75, .13, .75, .1, f ? skin : dark)];
  g.arms = [limb(1.42, -.32, .62, .075, skin), limb(1.42, .32, .62, .075, skin)];
  g.bag = [0, 1, 2, 3].map(i => { const o = merge([[new T.SphereGeometry(.12, 6, 5), '#f0481c', -.35, .95 + i * .2, i % 2 ? .08 : -.08]]); g.add(o); return o; });
  g.tools = {}; const wood = '#8a5f38', iron = '#aab4bd';
  addWings(g, L, f);
  if (f) { g.belly = merge([[new T.SphereGeometry(.24, 10, 8), cloth, .17, .98, 0]]); g.add(g.belly); }
  g.tools.spear = merge([[new T.CylinderGeometry(.03, .03, 1.9, 5), wood, 0, -.5, 0], [new T.ConeGeometry(.08, .3, 5), iron, 0, .55, 0]]);
  g.tools.hoe = merge([[new T.CylinderGeometry(.03, .03, 1.2, 5), wood, 0, -.6, 0], [new T.BoxGeometry(.34, .06, .16), iron, .14, -1.2, 0]]); g.arms[1].add(g.tools.spear); g.arms[0].add(g.tools.hoe);
  g.tools.load = merge([[new T.CylinderGeometry(.07, .07, .8, 6).rotateX(1.57), wood, -.3, 1.28, 0], [new T.CylinderGeometry(.07, .07, .8, 6).rotateX(1.57), wood, -.3, 1.14, .05]]); g.add(g.tools.load);
  g.add(merge([[new T.TorusGeometry(.2, .075, 6, 14).rotateX(1.5708), flag(p.clan), 0, 1.5, 0]]));
  g.tools.skin = merge([[new T.SphereGeometry(.17, 8, 6).scale(.8, 1.2, .8), '#2f7fc0', .12, 1.02, .3], [new T.CylinderGeometry(.05, .07, .12, 6), '#7a4a26', .12, 1.26, .3]]); g.add(g.tools.skin);
  return g;
}
const dropBody = b => { scene.remove(b); b.traverse(o => { if (o.geometry) o.geometry.dispose(); }); };
function makeBeast() { // the ice beast: white shaggy back, dark face, blue eyes, tusks
  const g = new T.Group(), fur = '#e9f4fa', shade = '#a9c3d4', dark = '#33424f', P = [[new T.SphereGeometry(.85, 10, 8), fur, -.1, 1.35, 0], [new T.SphereGeometry(.72, 10, 8), shade, -.95, 1.2, 0], [new T.SphereGeometry(.52, 10, 8), dark, .85, 1.4, 0]];
  for (let i = 0; i < 7; i++) P.push([new T.ConeGeometry(.17, .55, 5), '#8fd0ef', .5 - i * .3, 2.2 - Math.abs(i - 2) * .1, 0]);
  for (const z of [-.2, .2]) P.push([new T.SphereGeometry(.09, 6, 5), '#3fd2ff', 1.27, 1.55, z], [new T.ConeGeometry(.08, .4, 5), '#ffffff', 1.2, 1.02, z]);
  g.add(merge(P)); g.legs = []; for (const [x, z] of [[.4, -.42], [.4, .42], [-.95, -.42], [-.95, .42]]) { const h = new T.Group(); h.position.set(x, .95, z); h.add(merge([[new T.CylinderGeometry(.2, .16, .95, 6), shade, 0, -.47, 0]])); g.add(h); g.legs.push(h); }
  g.scale.setScalar(1.8); return g;
}
const stable = new Map(), homes = new Map(), herd = new Map();
function makeHouse() { // rises piece by piece
  const g = new T.Group(), log = '#9a6b40', log2 = '#80552f', stone = '#98a1a7'; g.parts = [];
  const add = P => { const m = merge(P); m.receiveShadow = true; g.add(m); g.parts.push(m); };
  add(Array.from({ length: 10 }, (_, i) => [new T.DodecahedronGeometry(.42, 0), stone, Math.cos(i * .628) * 1.9, .2, Math.sin(i * .628) * 1.9]));
  for (let k = 0; k < 3; k++) { const y = .6 + k * .62, c = k % 2 ? log2 : log, P = []; for (let j = 0; j < 2; j++) { const h = y + j * .3; P.push([new T.CylinderGeometry(.16, .16, 3.6, 6).rotateX(1.57), c, -1.6, h, 0], [new T.CylinderGeometry(.16, .16, 3.4, 6).rotateZ(1.57), c, 0, h, -1.6], [new T.CylinderGeometry(.16, .16, 3.4, 6).rotateZ(1.57), c, 0, h, 1.6], [new T.CylinderGeometry(.16, .16, 1.1, 6).rotateX(1.57), c, 1.6, h, -1.15], [new T.CylinderGeometry(.16, .16, 1.1, 6).rotateX(1.57), c, 1.6, h, 1.15]); } add(P); }
  add([[new T.BoxGeometry(.55, 1.5, .55), stone, -1.0, 3.35, .9]]);
  add([[new T.ConeGeometry(3, 1.7, 4).rotateY(.785), '#c9a24e', 0, 3.2, 0], [new T.ConeGeometry(1.7, .95, 4).rotateY(.785), '#f2f8fb', 0, 3.62, 0]]); return g;
}
/* What a house looks like follows what it is made of and who built it: a hut of poles and thatch, a log house, a stone house with a tiled roof, one with an upper floor and a balcony. */
const TILES = ['#b5533c', '#a8643a', '#7d5a7a', '#4f7286', '#8a6d3b'];
function makeHome(h) {
  const t = Life.tier(h), k = Math.abs(Math.round(h.x * 7 + h.y * 13)); if (t === 1) return makeHouse(); const g = new T.Group(); g.parts = []; const add = P => { const m = merge(P); m.receiveShadow = m.castShadow = true; g.add(m); g.parts.push(m); }, box = (a, b, c, col, x, y, z) => [new T.BoxGeometry(a, b, c), col, x, y, z];
  if (t === 0) { add(Array.from({ length: 7 }, (_, i) => [new T.CylinderGeometry(.07, .09, 1.7, 5), '#80552f', Math.cos(i * .898 + .45) * 1.35, .85, Math.sin(i * .898 + .45) * 1.35])); add([[new T.CylinderGeometry(1.3, 1.42, 1.15, 9, 1, true, 2.05, 5.2), '#b99a5b', 0, .62, 0]]); add([[new T.ConeGeometry(2.05, 1.7, 9), '#c9a24e', 0, 2.25, 0], [new T.ConeGeometry(.7, .6, 9), '#a8853c', 0, 2.95, 0]]); return g; }
  const a = ['#b3aa9b', '#a9b1b6', '#c2b08c'][k % 3], b = ['#9c9384', '#929ba1', '#ab9973'][k % 3], tile = TILES[k % 5], wood = '#6d4526';
  add([box(4, .4, 4, '#868f96', 0, .2, 0)]);
  for (let i = 0; i < 3; i++) { const y = .75 + i * .7, c = i % 2 ? b : a; add([box(3.5, .7, .4, c, 0, y, -1.55), box(3.5, .7, .4, c, 0, y, 1.55), box(.4, .7, 2.8, c, -1.55, y, 0), box(.4, .7, .95, c, 1.55, y, -.92), box(.4, .7, .95, c, 1.55, y, .92)].concat(i === 1 ? [box(.7, .5, .06, '#ffe2a0', -.1, y, 1.77), box(.7, .5, .06, '#ffe2a0', -.1, y, -1.77)] : i === 2 ? [box(.42, .22, 1.1, wood, 1.55, y - .3, 0)] : [])); }
  if (t === 3) { add([box(4.1, .22, 4.1, wood, .1, 2.6, 0), box(1, .14, 3.4, wood, 2.3, 2.6, 0)].concat([-1.6, 0, 1.6].map(z => box(.1, .75, .1, wood, 2.72, 3, z)), [box(.1, .1, 3.4, wood, 2.72, 3.35, 0)])); add([box(3.5, 1.5, 3.5, '#eadfc6', -.05, 3.45, 0)].concat([-1.7, 0, 1.7].flatMap(x => [box(.16, 1.5, .1, wood, x, 3.45, 1.78), box(.16, 1.5, .1, wood, x, 3.45, -1.78)]), [box(.6, .6, .08, '#ffe2a0', -.85, 3.5, 1.8), box(.6, .6, .08, '#ffe2a0', .85, 3.5, 1.8), box(.06, 1.1, .7, wood, 1.72, 3.3, 0)])); }
  const y = t === 3 ? 4.2 : 2.45, roof = new T.CylinderGeometry(2.55, 2.55, 4.3, 3, 1).rotateZ(1.5708).rotateX(-1.5708).scale(1, .52, 1); roof.computeBoundingBox(); add([[roof, tile, 0, y - roof.boundingBox.min.y, 0]]); add([box(.55, 1.7, .55, '#868f96', -1, y + 1.4, .7)]); return g;
}
function makeHall(c) { // the leader's house: a stone keep with four towers, raised by the whole village
  const g = new T.Group(), a = '#a9b1b6', b = '#8b949a', f = flag(c); g.parts = []; const add = P => { const m = merge(P); m.receiveShadow = m.castShadow = true; g.add(m); g.parts.push(m); };
  add([[new T.BoxGeometry(6.4, .5, 6.4), b, 0, .25, 0]]);
  for (let k = 0; k < 3; k++) { const y = .9 + k * .9, z = k % 2 ? b : a; add([[new T.BoxGeometry(5, .9, .5), z, 0, y, -2.3], [new T.BoxGeometry(5, .9, .5), z, 0, y, 2.3], [new T.BoxGeometry(.5, .9, 4.6), z, -2.3, y, 0], [new T.BoxGeometry(.5, .9, 1.5), z, 2.3, y, -1.55], [new T.BoxGeometry(.5, .9, 1.5), z, 2.3, y, 1.55]]); }
  for (const [x, z] of [[-2.6, -2.6], [-2.6, 2.6], [2.6, -2.6], [2.6, 2.6]]) add([[new T.CylinderGeometry(.75, .85, 4.6, 8), a, x, 2.4, z], [new T.ConeGeometry(1.05, 1.5, 8), f, x, 5.4, z]]);
  add([[new T.BoxGeometry(4.8, .3, 4.8), '#80552f', 0, 3.3, 0]]); add([[new T.ConeGeometry(3.3, 2, 4).rotateY(.785), f, 0, 4.4, 0], [new T.SphereGeometry(.3, 8, 6), '#f2b51d', 0, 5.6, 0]]); return g;
}
function makeBeastOf(kind) { if (kind === 'sheep' || !kind) return makeAnimal(); const big = kind === 'buffalo', g = new T.Group(), coat = big ? '#3b3836' : kind === 'deer' ? '#a0622f' : '#d6a565', leg = big ? '#2c2a29' : '#6e4526', horn = big ? '#cfc6b4' : '#5a3d22', P = big ? [[new T.SphereGeometry(.62, 9, 7).scale(1.45, .95, .95), coat, 0, 1, 0], [new T.SphereGeometry(.34, 8, 6).scale(1.3, 1, .9), coat, 1, 1.12, 0], [new T.TorusGeometry(.34, .07, 5, 10, 3.1).rotateX(1.57).rotateY(1.57), horn, .92, 1.42, 0], [new T.SphereGeometry(.14, 6, 5), '#8b7f78', 1.42, 1.02, 0]]
    : [[new T.SphereGeometry(.4, 9, 7).scale(1.55, .9, .8), coat, 0, 1.12, 0], [new T.SphereGeometry(.2, 6, 5), '#f4e8d4', -.62, 1.2, 0], [new T.CylinderGeometry(.11, .17, .75, 6).rotateZ(-.5), coat, .62, 1.48, 0], [new T.SphereGeometry(.18, 7, 6).scale(1.5, .9, .8), coat, .9, 1.85, 0], ...(kind === 'deer' ? [-1, 1].flatMap(z => [[new T.CylinderGeometry(.03, .04, .6, 4).rotateX(z * .45), horn, .82, 2.22, z * .16], [new T.CylinderGeometry(.025, .03, .34, 4).rotateZ(-.8), horn, .94, 2.3, z * .2]]) : [-1, 1].map(z => [new T.ConeGeometry(.045, .6, 5).rotateZ(.35), '#3d2c1e', .76, 2.2, z * .09]))];
  g.add(merge(P)); g.legs = []; const H = big ? .6 : .85; for (const [x, z] of big ? [[.5, -.32], [.5, .32], [-.6, -.32], [-.6, .32]] : [[.4, -.18], [.4, .18], [-.42, -.18], [-.42, .18]]) { const q = new T.Group(); q.position.set(x, H, z); q.add(merge([[new T.CylinderGeometry(big ? .12 : .055, big ? .1 : .045, H, 5), leg, 0, -H / 2, 0]])); g.add(q); g.legs.push(q); }
  g.band = merge([[new T.TorusGeometry(big ? .4 : .2, .05, 6, 12).rotateY(1.57), '#e0482a', big ? .72 : .62, big ? 1.1 : 1.4, 0]]); g.add(g.band); g.scale.setScalar(big ? 1.5 : 1.3); return g; }
function makeAnimal() { const g = new T.Group(), wool = '#f3ead8', skin = '#6b4a35', P = [[new T.SphereGeometry(.5, 9, 7), wool, 0, .85, 0], [new T.SphereGeometry(.42, 9, 7), wool, -.38, .85, 0], [new T.SphereGeometry(.25, 8, 6), skin, .62, 1.12, 0], [new T.ConeGeometry(.06, .36, 5), '#d9c7a0', .6, 1.45, -.12], [new T.ConeGeometry(.06, .36, 5), '#d9c7a0', .6, 1.45, .12]]; g.add(merge(P)); g.legs = []; for (const [x, z] of [[.25, -.22], [.25, .22], [-.55, -.22], [-.55, .22]]) { const h = new T.Group(); h.position.set(x, .55, z); h.add(merge([[new T.CylinderGeometry(.07, .06, .55, 5), skin, 0, -.27, 0]])); g.add(h); g.legs.push(h); }
  g.band = merge([[new T.TorusGeometry(.27, .06, 6, 12).rotateY(1.57), '#e0482a', .42, 1.02, 0]]); g.add(g.band); g.scale.setScalar(1.35); return g; }
function makeHorse(k) { const g = new T.Group(), coat = ['#7a4524', '#3b2a22', '#c79a62', '#e9e2d4'][k % 4], mane = k % 4 === 3 ? '#8a8078' : '#201612';
  g.add(merge([[new T.SphereGeometry(.5, 10, 8).scale(1.5, .95, .85), coat, 0, 1.35, 0], [new T.CylinderGeometry(.2, .32, 1, 8).rotateZ(-.6), coat, .82, 1.85, 0], [new T.SphereGeometry(.24, 8, 6).scale(1.6, .9, .8), coat, 1.25, 2.25, 0], [new T.BoxGeometry(.14, .9, .12).rotateZ(-.6), mane, .66, 2.02, 0], [new T.ConeGeometry(.12, .95, 6).rotateZ(-.5), mane, -.88, 1.15, 0], [new T.ConeGeometry(.06, .2, 4), coat, 1.12, 2.52, -.1], [new T.ConeGeometry(.06, .2, 4), coat, 1.12, 2.52, .1]]));
  g.legs = []; for (const [x, z] of [[.5, -.24], [.5, .24], [-.5, -.24], [-.5, .24]]) { const h = new T.Group(); h.position.set(x, 1.05, z); h.add(merge([[new T.CylinderGeometry(.1, .07, 1.05, 6), coat, 0, -.52, 0]])); g.add(h); g.legs.push(h); }
  g.band = merge([[new T.BoxGeometry(.6, .1, .8), '#e0482a', 0, 1.8, 0]]); g.add(g.band); return g; }
const flakes = (() => { const n = 2200, a = new Float32Array(n * 3); for (let i = 0; i < n * 3; i += 3) { a[i] = (Math.random() - .5) * 140; a[i + 1] = Math.random() * 40; a[i + 2] = (Math.random() - .5) * 140; } const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.beginPath(); x.arc(16, 16, 14, 0, 7); x.fill(); const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(a, 3)); const o = new T.Points(g, new T.PointsMaterial({ color: '#ffffff', map: new T.CanvasTexture(c), depthWrite: false, size: .42, transparent: true, opacity: 0 })); o.frustumCulled = false; scene.add(o); return o; })();
const WOODS = ['#9a6b40', '#80552f'], GREY = '#98a1a7', sites = new Map();
const ringOf = (n, R, y, s) => Array.from({ length: n }, (_, i) => [new T.DodecahedronGeometry(s, 0), i % 2 ? GREY : '#868f96', Math.cos(i / n * 6.283) * R, y, Math.sin(i / n * 6.283) * R]);
const box3 = (a, b, c, col, x, y, z) => [new T.BoxGeometry(a, b, c), col, x, y, z], pole = (R, h, col, x, y, z) => [new T.CylinderGeometry(R, R, h, 7), col, x, y, z];
const MAKE = {
  well: [() => ringOf(9, 1, .22, .33), () => ringOf(9, 1, .6, .33), () => [[new T.CylinderGeometry(.85, .85, .1, 16), '#2f93d6', 0, .5, 0]], () => [pole(.09, 2.2, WOODS[0], 0, 1.4, -1), pole(.09, 2.2, WOODS[0], 0, 1.4, 1)], () => [[new T.ConeGeometry(1.6, .8, 4).rotateY(.785), '#c9a24e', 0, 2.8, 0]]],
  store: [() => [[-1, -1], [-1, 1], [1, -1], [1, 1]].map(q => pole(.13, 1, WOODS[1], q[0], .5, q[1])), () => [box3(2.6, .16, 2.6, WOODS[0], 0, 1.05, 0)], () => [box3(2.4, 1.1, .12, WOODS[1], 0, 1.6, -1.15), box3(2.4, 1.1, .12, WOODS[1], 0, 1.6, 1.15), box3(.12, 1.1, 2.4, WOODS[1], -1.15, 1.6, 0)], () => [[new T.ConeGeometry(2.2, 1.1, 4).rotateY(.785), '#c9a24e', 0, 2.9, 0]]],
  wall: [() => ringOf(5, .55, .35, .5), () => [[-.75, .95], [0, 1.25], [.75, .95]].map(q => box3(.75, q[1], .75, GREY, 0, .2 + q[1] / 2, q[0]))],
  bridge: [() => [box3(5.4, .2, .22, WOODS[1], 0, .3, -.95), box3(5.4, .2, .22, WOODS[1], 0, .3, .95)], () => Array.from({ length: 6 }, (_, i) => box3(.62, .12, 2.2, WOODS[i % 2], -2.4 + i * .75, .45, 0)), () => Array.from({ length: 2 }, (_, i) => box3(.62, .12, 2.2, WOODS[i % 2], 2.1 + i * .5, .45, 0)), () => [-2.4, 0, 2.4].flatMap(x => [pole(.08, .9, WOODS[1], x, .9, -1), pole(.08, .9, WOODS[1], x, .9, 1)]).concat([box3(5.2, .1, .1, WOODS[0], 0, 1.3, -1), box3(5.2, .1, .1, WOODS[0], 0, 1.3, 1)])] };
const pile = (col, n, s) => { const m = new T.InstancedMesh(new T.SphereGeometry(s, 7, 6), mat(col), n); m.frustumCulled = false; m.castShadow = true; return m; };
const fill = (m, n, y0, R) => { for (let i = 0; i < m.count; i++) { const k = i % 7, l = i / 7 | 0, on = i < n; put(m, i, k ? Math.cos(k * 1.047 + l) * R : 0, y0 + l * .25, k ? Math.sin(k * 1.047 + l) * R : 0, on ? 1 : 0); } m.instanceMatrix.needsUpdate = true; };
function makePlace(q) { const g = new T.Group(); g.parts = MAKE[q.kind].map(f => { const m = merge(f()); m.receiveShadow = true; g.add(m); return m; }); if (q.kind === 'store') { g.food = pile('#f0481c', C.STOREFULL, .2); g.add(g.food); } if (q.clan !== undefined && (q.kind === 'store' || q.kind === 'well')) { const b = banner(q.clan); b.position.set(1.2, 0, 1.2); b.scale.setScalar(.75); g.add(b); } return g; }
let shrine = null;
function makeTemple() { // a round stone floor, six pillars, and an open roof ring
  const g = new T.Group(), w = '#efe9da', gold = '#e0b040', P = [[new T.CylinderGeometry(3, 3.3, .3, 20), w, 0, .15, 0], [new T.CylinderGeometry(2.5, 2.7, .3, 20), '#e2dac6', 0, .42, 0], [new T.CylinderGeometry(.75, .95, .6, 10), w, 0, .85, 0]];
  for (let i = 0; i < 6; i++) { const a = i * 1.047; P.push([new T.CylinderGeometry(.18, .23, 3, 9), w, Math.cos(a) * 2.2, 2, Math.sin(a) * 2.2], [new T.SphereGeometry(.2, 8, 6), gold, Math.cos(a) * 2.2, 3.95, Math.sin(a) * 2.2]); }
  P.push([new T.TorusGeometry(2.2, .22, 8, 28).rotateX(1.5708), gold, 0, 3.6, 0]); const m = merge(P); m.receiveShadow = true; g.add(m); g.food = pile('#f0481c', 28, .22); g.wood = pile('#8a5f38', 14, .2); g.stone = pile('#98a1a7', 14, .22); g.wood.position.set(1.35, 0, .8); g.stone.position.set(-1.1, 0, 1.1);
  g.tool = merge([[new T.CylinderGeometry(.04, .04, 2.2, 5), '#8a5f38', 0, 1.6, -1.4], [new T.ConeGeometry(.12, .4, 5), '#aab4bd', 0, 2.8, -1.4]]); g.add(g.food, g.wood, g.stone, g.tool); return g; }
function banner(c) { const m = merge([[new T.CylinderGeometry(.06, .06, 5.6, 6), '#80552f', 1.9, 2.8, 1.9], [new T.BoxGeometry(1.3, .8, .06), flag(c), 2.55, 5.1, 1.9]]); return m; }
/* Free pieces: piles as cubes, pits as dark or watery squares let into the ground. */
const HEAP = 1600, HOLE = 700; let heap = null, holes = null, laidKey = -1; const EARTH = ['', '#8a6238', '#9aa3a9', '#a06d3c'].map(c => c && new T.Color(c).convertSRGBToLinear()), tone = new T.Color();
function drawPieces() {
  if (!heap) { heap = new T.InstancedMesh(new T.BoxGeometry(1, PIECE, 1), mat('#ffffff'), HEAP); holes = new T.InstancedMesh(new T.BoxGeometry(1, .06, 1), mat('#ffffff'), HOLE); heap.castShadow = heap.receiveShadow = true; heap.frustumCulled = holes.frustumCulled = false; heap.setColorAt(0, tone); holes.setColorAt(0, tone); scene.add(heap, holes); }
  const key = W.laid + W.seed; if (key === laidKey) return; laidKey = key; const N = W.gn, L = W.lay; let n = 0, m = 0;
  if (W.shape) for (let k = 0; k < N * N; k++) { const h = L[k]; if (!h) continue; const x = k % N - C.WALL - 1, z = (k / N | 0) - C.WALL - 1, g = Life.height(W, x, z);
    if (h > 0) for (let i = 0; i < h && n < HEAP; i++) { put(heap, n, x, g + PIECE * (i + .5) - .02, z, .97, 1, .97); heap.setColorAt(n++, tone.copy(EARTH[W.kind[k] || 1]).multiplyScalar(.85 + (k * 7 + i * 3) % 5 * .06)); }
    else if (m < HOLE) { put(holes, m, x, g + .04, z, 1); holes.setColorAt(m++, W.wet[k] ? WET : h < -1 ? DEEP : DUG); } }
  heap.count = n; holes.count = m; heap.instanceMatrix.needsUpdate = holes.instanceMatrix.needsUpdate = heap.instanceColor.needsUpdate = holes.instanceColor.needsUpdate = true;
}
const WET = new T.Color('#2f93d6').convertSRGBToLinear(), DUG = new T.Color('#6b4a2c').convertSRGBToLinear(), DEEP = new T.Color('#2e1d10').convertSRGBToLinear();
let gale = 0;
const DAYSKY = new T.Color('#bfe0ee'), DUSK = new T.Color('#e9b48c'), NIGHTSKY = new T.Color('#16263d'), HAZE = new T.Color(), SUNC = new T.Color('#fff0d2'), LOWC = new T.Color('#ffb57a'), MOON = new T.Color('#9fbbe8');
const GROUND = ['#ffffff', '#fff6d8', '#f1d9a8', '#dfeaf2'].map(c => new T.Color(c).convertSRGBToLinear()), LEAVES = ['#ffffff', '#f2ffe0', '#ffb648', '#d9e2e6'].map(c => new T.Color(c).convertSRGBToLinear()), SEASON = ['الربيع', 'الصيف', 'الخريف', 'الشتا'];
let white2 = 0;
function drawSky(dt) { // slow on purpose: at high speed the light is eased so nothing flashes
  const k = Math.min(1, dt * (speed > 3 ? .5 : 2.2)); drawSky.d = (drawSky.d ?? W.dark) + (W.dark - (drawSky.d ?? W.dark)) * k; const d = drawSky.d, low = Math.max(0, 1 - Math.abs(d - .35) * 3.2) * .6;
  HAZE.copy(DAYSKY).lerp(DUSK, low).lerp(NIGHTSKY, d * .82); scene.background.copy(HAZE); scene.fog.color.copy(HAZE); sky.intensity = .55 - d * .2; sun.color.copy(SUNC).lerp(LOWC, low).lerp(MOON, d); drawSky.sun = .72 - d * .42;
  const g = Math.min(1, dt * .8); if (floor) floor.material.color.lerp(GROUND[W.season], g); LEAF.color.lerp(LEAVES[W.season], g); { drawSky.snow = (drawSky.snow || 0) + ((W.season === 3 ? 1 : 0) - (drawSky.snow || 0)) * g; const q = drawSky.snow * (1 - d * .7); if (floor) floor.material.emissive.setRGB(.34 * q, .38 * q, .43 * q); LEAF.emissive.setRGB(.2 * q, .22 * q, .25 * q); } // snow on the ground in winter
  document.body.classList.toggle('night', d > .55);
}
function drawPlaces(u, time, dt) {
  drawSky(dt);
  drawPieces();
  for (const [h, g] of homes) if (!W.houses.includes(h)) { dropBody(g); homes.delete(h); }
  for (const h of W.houses) { let g = homes.get(h); if (g && g.tier !== Life.tier(h)) { dropBody(g); homes.delete(h); g = null; } if (!g) { g = h.hall !== undefined ? makeHall(h.hall) : makeHome(h); g.tier = Life.tier(h); if (h.by && h.hall === undefined) g.add(banner(h.by.clan)); g.position.set(h.x, lift(h.x, h.y), h.y); g.rotation.y = -h.h; scene.add(g); homes.set(h, g); } const n = Math.min(g.parts.length, Math.ceil(h.parts / Life.need(h) * g.parts.length)); g.parts.forEach((m, i) => m.visible = i < n); }
  drawGoods();
  for (const [q, g] of sites) if (!W.builds.includes(q)) { dropBody(g); sites.delete(q); }
  for (const q of W.builds) { let g = sites.get(q); if (!g) { g = makePlace(q); g.position.set(q.x, q.kind === 'bridge' ? 0 : lift(q.x, q.y), q.y); g.rotation.y = -q.h; scene.add(g); sites.set(q, g); }
    const n = Math.ceil(q.parts / C.PLACES[q.kind].need * g.parts.length); g.parts.forEach((m, i) => m.visible = i < n); if (g.food && g.n !== q.food) fill(g.food, g.n = q.food, 1.3, .7); }
  if (W.temple) { const t = W.temple; if (shrine && shrine.of !== t) { dropBody(shrine); shrine = null; } if (!shrine) { shrine = makeTemple(); shrine.of = t; shrine.position.set(t.x, lift(t.x, t.y), t.y); scene.add(shrine); }
    const k = [t.food, t.wood, t.stone, t.tool].join(); if (shrine.k !== k) { shrine.k = k; fill(shrine.food, t.food, 1.3, .45); fill(shrine.wood, t.wood, .7, .4); fill(shrine.stone, t.stone, .7, .4); shrine.tool.visible = t.tool > 0; } }
  for (const [h, g] of stable) if (!W.horses.includes(h)) { dropBody(g); stable.delete(h); }
  for (const h of W.horses) { let g = stable.get(h); if (!g) { g = makeHorse(h.id); scene.add(g); stable.set(h, g); } if (h.px === undefined) { h.px = h.x; h.py = h.y; } const x = h.px + (h.x - h.px) * u, z = h.py + (h.y - h.py) * u; g.position.set(x, lift(x, z), z); g.rotation.y = -h.h; g.scale.setScalar(1.25 * (.5 + .5 * Math.min(1, h.age / 40))); g.band.visible = h.tame; const s = Math.sin(time * 11) * Math.min(1, h.v / 2) * .7; g.legs.forEach((l, i) => l.rotation.z = i % 3 ? -s : s); }
  for (const [a, g] of herd) if (!W.animals.includes(a)) { dropBody(g); herd.delete(a); }
  for (const a of W.animals) { let g = herd.get(a); if (!g) { g = makeBeastOf(a.kind); scene.add(g); herd.set(a, g); a.px = a.x; a.py = a.y; } g.position.set(a.px + (a.x - a.px) * u, lift(a.x, a.y), a.py + (a.y - a.py) * u); g.rotation.y = -a.h; g.band.visible = a.tame; const s = Math.sin(time * 10) * Math.min(1, a.v) * .6; g.legs.forEach((l, i) => l.rotation.z = i % 3 ? -s : s); }
  drawBoats(u);
  gale += ((W.storm > 0 ? 1 : 0) - gale) * Math.min(1, dt * 1.5); flakes.material.opacity = gale * .95; flakes.visible = gale > .02; sun.intensity = drawSky.sun * (1 - gale * .45);
  if (flakes.visible) { const a = flakes.geometry.attributes.position; for (let i = 0; i < a.count; i++) { let y = a.getY(i) - dt * 16, x = a.getX(i) + dt * 13; if (y < 0) y += 40; if (x > 70) x -= 140; a.setY(i, y); a.setX(i, x); } a.needsUpdate = true; }
}
/* Boats, the temple's light while a book is waiting, and the sounds people make. */
const fleet = new Map(); function makeBoat() { const g = new T.Group(), hull = merge([[new T.CylinderGeometry(.75, .45, 3.2, 8, 1).rotateZ(Math.PI / 2).scale(1, .55, 1), WOODS[0], 0, .12, 0], [new T.ConeGeometry(.6, 1, 8).rotateZ(-Math.PI / 2).scale(1, .5, 1), WOODS[1], 2.05, .2, 0], [new T.ConeGeometry(.6, .7, 8).rotateZ(Math.PI / 2).scale(1, .5, 1), WOODS[1], -1.9, .2, 0], [new T.BoxGeometry(2.6, .1, 1), '#3b2a1c', 0, .47, 0]]); g.add(hull); g.load = merge([[new T.BoxGeometry(.6, .5, .7), '#b98a4e', -1, .75, 0]]); g.add(g.load); return g; }
let lamp = null; const NOISE = ['با', 'دو', 'كي'];
function drawBoats(u) {
  for (const [b, g] of fleet) if (!W.boats.includes(b)) { dropBody(g); fleet.delete(b); }
  for (const b of W.boats) { let g = fleet.get(b); if (!g) { g = makeBoat(); scene.add(g); fleet.set(b, g); } const p = b.rider, x = p ? p.px + (p.x - p.px) * u : b.x, z = p ? p.py + (p.y - p.py) * u : b.y; g.position.set(x, 0, z); g.rotation.y = -b.h; g.load.visible = p ? p.carry > C.CARRY || p.wood > C.LOAD || p.stone > C.LOAD : b.hold.carry + b.hold.wood + b.hold.stone + b.hold.iron > 0; }
  if (!lamp) { lamp = new T.Mesh(new T.CylinderGeometry(.5, 1.6, 26, 12, 1, true), new T.MeshBasicMaterial({ color: '#ffe9a0', transparent: true, opacity: .3, depthWrite: false, side: T.DoubleSide })); scene.add(lamp); } lamp.visible = !!(W.temple && W.book); if (lamp.visible) { lamp.position.set(W.temple.x, lift(W.temple.x, W.temple.y) + 14, W.temple.y); lamp.material.opacity = .14 + .22 * W.dark; }
}
/* What was going on around whoever made a sound, against what goes on around everyone at any time. If a sound comes to mean something, it shows here first. */
const AROUND = [['وحش قريب', p => W.beasts.some(b => (b.x - p.x) ** 2 + (b.y - p.y) ** 2 < 225)], ['واگفين يم الماي', p => p.rd < C.RIVER_W + 1.5], ['عطشانين', p => p.water < .3], ['جوعانين', p => p.food < .3], ['يم أكل', p => !!p.near], ['وياهم طفل جوعان', p => !!p.kid], ['جوه البيت', p => !!p.inside], ['مقابل واحد كبير', p => !!p.face], ['يم الشريك', p => !!p.mate], ['بالليل', () => W.dark > .5]];
function listen() { const S = W.heard = W.heard || { all: 0, at: AROUND.map(() => 0), by: [0, 1, 2].map(() => ({ n: 0, at: AROUND.map(() => 0) })) }; for (const p of W.live) { if (!p.alive || p.years < C.NURSE) continue; const v = AROUND.map(q => q[1](p) ? 1 : 0); S.all++; v.forEach((x, i) => S.at[i] += x); if (p.say >= 0) { const b = S.by[p.say]; b.n++; v.forEach((x, i) => b.at[i] += x); } } }
function sounds() { const S = W.heard; if (!S) return; $('sounds').innerHTML = NOISE.map((t, i) => { const b = S.by[i]; let best = -1, m = 1.4; if (b.n >= 60) AROUND.forEach((q, j) => { const x = b.at[j] / b.n / Math.max(.01, S.at[j] / S.all); if (b.at[j] / b.n > .08 && x > m) { m = x; best = j; } }); return `<tr><td>${t}</td><td>${pct(b.n / Math.max(1, S.all))}</td><td>${b.n < 60 ? 'بعده قليل' : best < 0 ? 'بلا معنى واضح' : AROUND[best][0] + ' (' + m.toFixed(1) + '× أكثر من العادي)'}</td></tr>`; }).join(''); }
let pack = new Map(); for (const m of [homes, herd]) { for (const g of m.values()) dropBody(g); m.clear(); }
function drawBeasts(u, time) {
  for (const [b, o] of pack) if (!W.beasts.includes(b)) { o.dead = (o.dead || 0) + 1; if (b.hp <= 0 && o.dead < 240) { o.g.rotation.z = Math.min(1.5, o.dead * .05); o.tag.style.display = 'none'; } else { dropBody(o.g); o.tag.remove(); pack.delete(b); } }
  for (const b of W.beasts) { let o = pack.get(b); if (!o) { o = { g: makeBeast(), tag: document.createElement('div') }; o.tag.className = 'tag foe'; o.tag.innerHTML = '<b>وحش</b><i><u></u></i>'; $('tags').append(o.tag); scene.add(o.g); pack.set(b, o); b.px = b.x; b.py = b.y; }
    o.g.position.set(b.px + (b.x - b.px) * u, lift(b.x, b.y) + (b.bite || b.claw ? Math.abs(Math.sin(time * 9)) * .25 : 0), b.py + (b.y - b.py) * u); o.g.scale.setScalar(1.8 * (.35 + .65 * b.size)); o.g.rotation.y = -b.h; const s = Math.sin(time * 9) * Math.min(1, b.v) * .6; o.g.legs.forEach((l, i) => l.rotation.z = i % 3 ? -s : s);
    v3.copy(o.g.position); v3.y += 4.6; v3.project(cam); o.tag.style.display = v3.z < 1 && (b.raid || b.prey) ? '' : 'none'; o.tag.style.transform = `translate(${(v3.x + 1) / 2 * lastW}px,${(1 - v3.y) / 2 * lastH}px) translateY(-100%)`; o.tag.querySelector('u').style.transform = `scaleX(${Math.max(0, b.hp)})`; }
}
// a frightened child cries out: a red ring spreads from them
const cries = [], crying = p => p.alive && p.scared && !p.inside && p.years < C.ADULT && p.body;
function drawCries(time) {
  let n = 0; for (const p of W.live || []) if (crying(p)) { let m = cries[n]; if (!m) { m = new T.Mesh(new T.RingGeometry(.86, 1, 28), new T.MeshBasicMaterial({ color: '#e0412f', transparent: true, side: T.DoubleSide, depthWrite: false })); m.rotation.x = -Math.PI / 2; scene.add(m); cries.push(m); } const u = (time * .9 + p.id * .37) % 1; m.visible = true; m.position.copy(p.body.position); m.position.y += .35; m.scale.setScalar(.6 + 3.2 * u); m.material.opacity = .85 * (1 - u); n++; }
  for (; n < cries.length; n++) cries[n].visible = false;
}
const crowns = [], makeCrown = c => (c => { const col = '#f2b51d', m = merge([[new T.CylinderGeometry(.62, .55, .3, 10, 1), col, 0, 0, 0], ...Array.from({ length: 6 }, (_, i) => [new T.ConeGeometry(.13, .4, 5), col, Math.cos(i * 1.047) * .58, .3, Math.sin(i * 1.047) * .58]), [new T.SphereGeometry(.16, 8, 6), flag(c), .6, .05, 0]]); m.visible = false; scene.add(m); return m; })(c);
const royal = p => { const L = W.leads[p.clan]; return !!(L && L.alive && p.alive && p !== L && (L.spouse === p || L.kids.includes(p))); };
const cloaks = [], goldband = []; let flagpole = null, flagKey = -1, flagcloth = null;
function drawRoyal(time) { while (cloaks.length < W.leads.length) { const g = new T.BufferGeometry(), v = [-.34, 1.5, -.3, -.34, 1.5, .3, -.95, .12, -.52, -.95, .12, .52], m = new T.Mesh(g, new T.MeshLambertMaterial({ color: flag(cloaks.length), side: T.DoubleSide })); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex([0, 2, 1, 1, 2, 3]); g.computeVertexNormals(); m.castShadow = true; scene.add(m); cloaks.push(m); }
  cloaks.forEach((m, c) => { const L = W.leads[c]; if (!(m.visible = !!(L && L.alive && L.body && L.act !== 'sleep'))) return; m.position.copy(L.body.position); m.rotation.y = L.body.rotation.y; m.scale.copy(L.body.scale).multiplyScalar(1.02); m.rotation.z = -.06 * Math.min(1, L.v) - .03 * Math.sin(time * 3); });
  let n = 0; for (const p of W.live || []) if (p.body && royal(p)) { let m = goldband[n]; if (!m) { m = new T.Mesh(new T.TorusGeometry(.3, .055, 6, 14).rotateX(Math.PI / 2), new T.MeshLambertMaterial({ color: '#f2b51d', emissive: '#7a5200', emissiveIntensity: .4 })); scene.add(m); goldband.push(m); } m.visible = p.act !== 'carried'; m.position.copy(p.body.position); m.position.y += 1.98 * p.body.scale.y; m.scale.setScalar(p.body.scale.y); n++; } for (; n < goldband.length; n++) goldband[n].visible = false;
  if (!flagpole) { flagpole = new T.InstancedMesh(new T.CylinderGeometry(.06, .08, 3, 5), new T.MeshLambertMaterial({ color: '#6b4a2b' }), 60); flagcloth = new T.InstancedMesh(new T.BoxGeometry(1.1, .65, .05), new T.MeshLambertMaterial({}), 60); flagcloth.setColorAt(0, new T.Color('#fff')); flagpole.frustumCulled = flagcloth.frustumCulled = false; flagpole.castShadow = true; scene.add(flagpole, flagcloth); }
  const F = W.flags || [], key = W.seed + ':' + F.length + ':' + W.landV; if (key !== flagKey) { flagKey = key; const m4 = new T.Matrix4(), col = new T.Color(); F.forEach((q, i) => { const y = lift(q.x, q.y), k = Life.sq(W, q.x, q.y), c = W.own[k] >= 0 ? W.own[k] : q.clan; m4.makeTranslation(q.x, y + 1.5, q.y); flagpole.setMatrixAt(i, m4); m4.makeTranslation(q.x + .58, y + 2.6, q.y); flagcloth.setMatrixAt(i, m4); flagcloth.setColorAt(i, col.set(flag(c))); }); flagpole.count = flagcloth.count = F.length; flagpole.instanceMatrix.needsUpdate = flagcloth.instanceMatrix.needsUpdate = flagcloth.instanceColor.needsUpdate = true; } }
const ring = new T.Mesh(new T.RingGeometry(.8, 1, 32), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .9, depthWrite: false })); ring.rotation.x = -Math.PI / 2; scene.add(ring);
function pose(p, u, time) {
  const b = p.body, grow = Math.min(1, p.years / C.ADULT); b.scale.setScalar((1.5 + p.gene.look.tall * .25) * (.38 + .62 * grow)); { const wide = 1 + (p.brawn - 1) * .7 * grow; b.scale.x *= wide; b.scale.z *= wide; } if (b.belly) b.belly.visible = p.preg > 0;
  const x = p.px + (p.x - p.px) * u, z = p.py + (p.y - p.py) * u; const gy = lift(x, z); b.position.set(x, gy, z);
  let dh = p.h - p.ph; if (dh > Math.PI) dh -= 6.2832; if (dh < -Math.PI) dh += 6.2832; b.rotation.set(0, -(p.ph + dh * u), 0);
  if (!p.alive) { p.fall = Math.min(1, (p.fall || 0) + .04); b.rotation.order = 'YXZ'; b.rotation.z = p.fall * 1.5; b.position.y = gy + .25 * p.fall; return; }
  if (p.act === 'carried' && p.carer && p.carer.body) { const c = p.carer.body, a = -c.rotation.y; b.position.set(c.position.x - Math.cos(a) * .42, c.position.y + 1.15 * c.scale.y, c.position.z - Math.sin(a) * .42); b.rotation.y = c.rotation.y; b.scale.setScalar(.62); for (const l of b.legs) l.rotation.z = .7; return; }
  if (p.mount && p.mount.boat) b.position.y = .3; else if (p.mount) b.position.y = gy + 1.05; else if (p.dryfoot && !(W.shape && W.lay[Life.cell(W, p.x, p.y)])) b.position.y = .5; else if (p.rd < C.RIVER_W) b.position.y = -.35;
  if (p.asleep !== b.dozing) { b.dozing = p.asleep; p.tag.firstChild.textContent = p.name + (p.asleep ? ' 💤' : ''); }
  b.lie = (b.lie || 0) + ((p.asleep ? 1 : 0) - (b.lie || 0)) * .12; if (b.lie > .02) { b.rotation.order = 'YXZ'; b.rotation.z = b.lie * 1.5; b.position.y = gy + .3 * b.lie; if (p.asleep) { b.arms.forEach(a => a.rotation.z *= .8); b.legs.forEach(l => l.rotation.z *= .8); b.belly && (b.belly.visible = p.preg > 0); return; } }
  p.phase += p.v * .06; const sw = Math.sin(p.phase * 2.2) * Math.min(1, p.v / 1.5) * .75, up = p.act === 'gather' || p.act === 'raise' || p.act === 'dig' || p.act === 'lay' || p.act === 'lift' || p.act === 'build' || p.act === 'make' ? 1.5 + Math.sin(time * 9) * .5 : p.act === 'hit' ? 1.6 + Math.sin(time * 16) * .9 : p.act === 'pick' ? 2.7 : p.wave > 0 || crying(p) ? 2.4 : p.act === 'eat' || p.act === 'sip' ? 2.1 : 0, bow = p.act === 'drink' ? .75 : p.act === 'put' || p.act === 'take' ? .6 : p.act === 'deal' ? .2 : p.act === 'sow' ? .95 : 0;
  b.legs[0].rotation.z = p.mount ? .9 : sw; b.legs[1].rotation.z = p.mount ? .9 : -sw; b.tilt = (b.tilt || 0) + (bow - (b.tilt || 0)) * .15; b.rotation.order = 'YXZ'; b.rotation.z = -b.tilt;
  b.arms.forEach((a, i) => { const go = up || (bow ? 1.3 : (i ? sw : -sw) * .8); a.rotation.z += (go - a.rotation.z) * .25; });
  b.tools.spear.visible = p.spear > 0; b.tools.hoe.visible = p.hoe > 0; b.tools.load.visible = p.wood + p.stone > 0;
  const flap = p.act === 'hit' ? .9 : Math.min(1, p.v / 2.5) * .45; for (const h of b.wings) { const up = .35 + Math.sin(time * (p.act === 'hit' ? 13 : 7) + p.phase) * flap; h.rotation.set(-h.side * up, h.side * (p.v > .3 || p.act === 'hit' ? .15 : .75), 0); }
  b.bag.forEach((o, i) => o.visible = i < p.carry); b.tools.skin.visible = p.skin > .08;
}

/* ---------- the running village ---------- */
let follow = false, speed = 1, paused = false, acc = 0, mode = 'ready', genNow, endT = 0, live = null;
const store = { get() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }, set(v) { try { v ? localStorage.setItem(KEY, JSON.stringify(v)) : localStorage.removeItem(KEY); } catch (e) {} } };
const KEPT = Object.keys(PEOPLE.keep).map(Number), LAST = KEPT[KEPT.length - 1];
const hist = () => mode === 'live' && live ? live.hist : PEOPLE.hist;
function say(t) { const li = document.createElement('li'); li.textContent = 'سنة ' + (W.t / C.YEAR | 0) + ': ' + t; $('log').prepend(li); while ($('log').children.length > 7) $('log').lastChild.remove(); }
/* The book of the land: only what mattered, in chapters of ten years, written from what happened. */
let tale = null; const YEARNOW = () => (W.t / C.YEAR | 0) + 1;
function chapter() { const d = (YEARNOW() - 1) / 10 | 0; if (tale && tale.d === d) return tale; if (tale) { const n = W.people.filter(p => p.alive).length, c = Object.entries(tale.why).sort((a, b) => b[1] - a[1])[0]; tale.end.textContent = 'بهالسنين انولد ' + (W.births - tale.births) + ' ومات ' + tale.dead + (c ? '، وأكثرهم من ' + CAUSE[c[0]] : '') + '. بقوا ' + n + (n > tale.n ? '، يعني زادوا.' : n < tale.n ? '، يعني نقصوا.' : '.'); tale.el.open = false; }
  const el = document.createElement('details'), s = document.createElement('summary'), ol = document.createElement('ul'), end = document.createElement('p'); s.textContent = 'من سنة ' + (d * 10 + 1) + ' إلى سنة ' + (d * 10 + 10); end.className = 'soft'; el.open = true; el.append(s, ol, end); $('tale').prepend(el); return tale = { d, el, ol, end, births: W.births, dead: 0, why: {}, n: W.people.filter(p => p.alive).length }; }
function tell(t) { const li = document.createElement('li'); li.textContent = 'سنة ' + YEARNOW() + ': ' + t; chapter().ol.append(li); }
const once = (k, t) => { if (!W.told1.has(k)) { W.told1.add(k); tell(t); } };
function chronicle(e) { const { a, b } = e, f = a && a.sex;
  if (e.k === 'found') tell('انولدت ' + CLAN[e.clan] + '. ' + e.people.length + ' نفر تركوا ' + CLAN[e.from] + ' وعاشوا ويا بعض بمكان ثاني.');
  if (e.k === 'gone') tell('انتهت ' + CLAN[e.clan] + '. ' + ended(e) + '.');
  if (e.k === 'moved') tell(CLAN[e.clan] + ' تركت مكانها وانتقلت.');
  if (e.k === 'hall') tell(CLAN[e.clan] + ' كمّلت بيت الملك، واشتغلوا بيه ' + e.n + ' نفر.');
  if (e.k === 'join') tell(CLAN[e.clan] + ' دخلت بحكم ' + b.name + ({ named: ' من البداية، ويديرها ', free: ' برضا قائدها ', fight: ' بعد ما انغلب قائدها ', heir: ' لأن أهل قائدها كانوا وياها، وقائدها ' }[e.how]) + a.name + '.');
  if (e.k === 'split' && !(W.breaks || []).some(b => b.clan === e.clan && W.t - b.t < C.YEAR / 2)) tell(CLAN[e.clan] + ' استقلت عن ' + CLAN[e.to] + '.');
  if (e.k === 'revolt') tell(CLAN[e.clan] + ' انقلبت على ' + b.name + ' بقيادة ' + a.name + (e.to ? ' وتحالفت ويا ' + e.to.name : ' وأعلنت استقلالها') + '، وأخذت أرضها وياها. السبب: ' + WHY[e.why] + '.');
  if (e.k === 'reclaim') tell(e.how === 'gone' ? a.name + she(a, ' ما گدر يرجّع ') + CLAN[e.clan] + she(a, ' وتركها مستقلة.') : a.name + she(a, ' رجّع ') + CLAN[e.clan] + (e.how === 'force' ? she(a, ' بالقوة ويا جنوده.') : ' بالصلح والهدايا.'));
  if (e.k === 'occupied') once('occ' + e.clan + '-' + e.from, 'جيش ' + CLAN[e.clan] + ' احتل من أرض ' + CLAN[e.from] + '.');
  if (e.k === 'sign') once('sign' + e.clan + e.what, CLAN[e.clan] + ' شافت ' + SEEN[e.what] + ' من الإيد أول مرة، و' + (Math.abs(e.v) <= .25 ? 'ما عرفت شنو معناها.' : 'فسّرته ' + (e.v > 0 ? 'خير.' : 'شر.')));
  if (e.k === 'quarrel') once('quarrel', 'أول خلاف على أرض: ' + a.name + ' و' + b.name + '، والحاكم يحكم بينهم.');
  if (e.k === 'visit') once('visit', 'أول زيارة ملكية: ' + a.name + she(a, ' طلع ويا حرسه وشافوه ') + e.n + ' من الناس.');
  if (e.k === 'fell' && e.years >= 4) tell((f ? 'انتهى حكم ' : 'انتهى حكم ') + a.name + ' ب' + CLAN[e.clan] + ' بعد ' + Math.round(e.years) + ' سنة، ' + { dead: (f ? 'ماتت' : 'مات') + ' من ' + CAUSE[a.cause || 'age'], beaten: 'انغلب' + (f ? 'ت' : '') + ' بالعراك', passed: e.by ? 'والناس راحوا ويا ' + e.by.name : 'تغيّروا الناس', left: 'الناس ترك' + (f ? 'وها' : 'وه'), wed: 'تزوجت وراحت لقرية ثانية' }[e.why] + '.' + (e.by && e.why === 'dead' ? ' وصار بعد' + (f ? 'ها ' : 'ه ') + e.by.name + (e.by.mom === a || e.by.dad === a ? (e.by.sex ? '، بنت' : '، ابن') + (f ? 'ها' : 'ه') : '') + '.' : ''));
  if (e.k === 'book') tell(a.name + (f ? ' وصلت المعبد واشترت كتاب ' : ' وصل المعبد واشترى كتاب ') + BOOK[e.what] + '.');
  if (e.k === 'raised' && e.what !== 'wall') once(e.what, 'أول ' + { well: 'بير، حفر' + (f ? 'ته ' : 'ه '), store: 'مخزن أكل، سوّ' + (f ? 'ته ' : 'اه '), bridge: 'جسر على النهر، كمّل' + (f ? 'ته ' : 'ه ') }[e.what] + a.name + '.');
  if (e.k === 'raised' && e.what === 'wall' && W.did.wall === 10) once('wall', 'صار عدهم عشر قطع حائط.');
  if (e.k === 'boat') once('boat', 'أول زورق، سوّ' + (f ? 'ته ' : 'اه ') + a.name + '.');
  if (e.k === 'horse') once('horse', 'أول حصان بري يتربى، ربّ' + (f ? 'ته ' : 'اه ') + a.name + '.');
  if (e.k === 'ore') once('ore' + e.what, 'أول ' + { silver: 'فضة', gold: 'ذهب' }[e.what] + ' تطلع من الأرض، ' + (f ? 'طلّعتها ' : 'طلّعها ') + a.name + '.');
  if (e.k === 'made' && a.steel && a.steel[e.what]) once('iron', 'أول أداة حديد، ' + (f ? 'صنعتها ' : 'صنعها ') + a.name + '.');
  if (e.k === 'sale') once('sale', 'أول بيعة: ' + b.name + (b.sex ? ' اشترت ' : ' اشترى ') + GOOD[e.g] + ' من ' + a.name + ' بـ' + coin(e.n) + '.');
  if (e.k === 'steal') once('steal' + e.clan, a.name + (f ? ' أخذت' : ' أخذ') + ' أكل من مخزن ' + CLAN[e.clan] + ' بلا رضاهم، وزعلت القريتين.');
  if (e.k === 'slain' && W.slain % 25 === 0) tell('انكتل الوحش رقم ' + W.slain + '.'); }
function mourn(p) { const c = chapter(); c.dead++; c.why[p.cause] = (c.why[p.cause] || 0) + 1; if (p.cause === 'beast') { const N = W.night = (W.night || []).filter(t => W.t - t < 30); N.push(W.t); if (N.length === 4) { tell('ليلة سودة: الوحوش كتلت أربعة أو أكثر بليلة وحدة.'); W.night = []; } }
  const kids = p.kids.length; if (p.cause === 'age' && (kids >= 6 || (p.hits || 0) > 60)) tell(p.name + (p.sex ? ' ماتت بعمر ' : ' مات بعمر ') + (p.years | 0) + (kids ? '، و' + (p.sex ? 'عدها ' : 'عده ') + kids + ' أطفال' : '') + ((p.hits || 0) > 60 ? '، وواجه' + (p.sex ? 'ت' : '') + ' الوحوش بحيات' + (p.sex ? 'ها ' : 'ه ') + Math.round(p.hits) + ' ثانية' : '') + '.'); }
let used = [0, 0], who = null;
function enter(p) {
  const f = p.sex, n = NAMES[f]; let name = n[used[f] % n.length]; used[f]++; p.name = name + (used[f] > n.length ? ' ' + Math.ceil(used[f] / n.length) : '');
  p.px = p.x; p.py = p.y; p.ph = p.h; p.phase = 0; p.body = makeBody(p); scene.add(p.body);
  const t = document.createElement('div'); t.className = 'tag'; t.innerHTML = '<b></b><i><u></u></i><i><u></u></i>'; t.firstChild.textContent = p.name; t.firstChild.style.borderBottom = '3px solid ' + flag(p.clan); $('tags').append(t); p.tag = t; p.tu = t.querySelectorAll('u');
}
function reflag(P) { for (const p of P) if (p.body) { dropBody(p.body); p.body = makeBody(p); scene.add(p.body); p.tag.firstChild.style.borderBottom = '3px solid ' + flag(p.clan); } for (const [h, g] of homes) if (P.includes(h.by)) { dropBody(g); homes.delete(h); } } // new flags on people and on the houses they built
function leave(p) { if (p.body) { dropBody(p.body); p.tag.remove(); p.body = null; } }
function begin(gen, genes) {
  genNow = gen; if (W) W.people.forEach(leave); for (const o of pack.values()) { dropBody(o.g); o.tag.remove(); } pack = new Map();
  W = Life.makeWorld(Math.random() * 4294967296); W.byHand = true; acc = 0; endT = 0; CLAN.length = 1; panel.key = ''; $('log').textContent = $('odd').textContent = ''; oddSeen = new Set(); $('noodd').hidden = false; drawLand(W); drawFruit(W);
  $('tags').textContent = ''; used = [0, 0]; reign = -1; (genes.length > 1 ? genes.map(Life.unpack) : Life.founders(Life.upgrade(Life.unpack(genes[0]), Life.rng(1)), Math.random)).forEach(g => { g.look = {}; for (const k of Life.LOOKS) g.look[k] = Math.random(); return enter(Life.addPerson(W, g)); }); who = W.people[0];
  tale = null; $('tale').textContent = ''; W.told1 = new Set(); tell('نزل 20 نفر على أرض ما شايفيها قبل: شعب واحد وقرية وحدة.');
  say('نزلوا 20 على أرض ما شايفيها قبل: شعب واحد وقرية وحدة.'); gens(); panel(); chart();
}
/* Seen from afar: a paid guard wears a helmet, a ruler has a standard in the village's colour carried above them, and the ruler's grown children a gold band. */
let helms = null, bands = null; const poles = [];
function drawRanks() {
  if (!helms) { helms = new T.InstancedMesh(new T.SphereGeometry(.33, 10, 6, 0, 6.283, 0, 1.5), new T.MeshLambertMaterial({ color: '#b9c4cc' }), 120); bands = new T.InstancedMesh(new T.TorusGeometry(.34, .07, 6, 14).rotateX(Math.PI / 2), new T.MeshLambertMaterial({ color: '#f2b51d', emissive: '#7a5200', emissiveIntensity: .3 }), 60); for (const m of [helms, bands]) { m.frustumCulled = false; m.castShadow = true; scene.add(m); } }
  const o = new T.Object3D(); let a = 0, b = 0; for (const p of W.live || []) { if (!p.alive || !p.body || p.asleep || W.leads[p.clan] === p) continue; const s = p.body.scale.y, prince = p.serves && p.serves.alive && W.leads[p.clan] === p.serves, m = p.craft === 'fight' && p.wages > 0 && a < 120 ? helms : prince && b < 60 ? bands : null; if (!m) continue; o.position.copy(p.body.position); o.position.y += (m === helms ? 1.8 : 1.9) * s; o.rotation.y = p.body.rotation.y; o.scale.setScalar(s); o.updateMatrix(); m.setMatrixAt(m === helms ? a++ : b++, o.matrix); }
  helms.count = a; bands.count = b; helms.instanceMatrix.needsUpdate = bands.instanceMatrix.needsUpdate = true;
  while (poles.length < W.leads.length) { const c = poles.length, m = merge([[new T.CylinderGeometry(.05, .05, 3.6, 5), '#80552f', .55, 1.8, -.25], [new T.BoxGeometry(1.1, 1.3, .06), flag(c), 1.15, 2.95, -.25], [new T.SphereGeometry(.13, 6, 5), '#f2b51d', .55, 3.68, -.25]]); m.castShadow = true; scene.add(m); poles.push(m); }
  poles.forEach((m, c) => { const l = W.leads[c]; if (m.visible = !!(l && l.alive && l.body && !l.asleep && !l.inside)) { m.position.copy(l.body.position); m.rotation.y = l.body.rotation.y; } });
}
/* Borders: stones in the village's colour where its held land ends. Fields: a low fence and turned earth, darker the better the soil. */
let marks = null, rails = null, earth = null, landKey = '', tints = [];
function drawBorders() {
  if (!marks) { const L = o => new T.MeshLambertMaterial(o); marks = new T.InstancedMesh(new T.CylinderGeometry(.16, .3, .95, 5), L({}), 2400); rails = new T.InstancedMesh(new T.BoxGeometry(1, .12, .1), L({ color: '#8a5a30' }), 900); earth = new T.InstancedMesh(new T.BoxGeometry(1, .14, .55), L({}), 900); for (const m of [marks, rails, earth]) { m.frustumCulled = false; m.receiveShadow = true; scene.add(m); } marks.castShadow = true; for (const m of [marks, earth]) m.setColorAt(0, new T.Color('#ffffff')); }
  const key = W.seed + ':' + W.landV + ':' + (W.realm || []).join(); if (key === landKey) return; landKey = key; const G = W.lg, S = C.SQUARE, o = new T.Object3D(), col = new T.Color(); let a = 0, b = 0, e = 0;
  const put = (m, i, x, z, up, ry, sx) => { o.position.set(x, lift(x, z) + up, z); o.rotation.set(0, ry, 0); o.scale.set(sx, 1, 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); };
  for (let k = 0; k < W.own.length; k++) { const c = W.own[k], q = Life.mid2(W, k); if (c >= 0) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = k % G + i, y = (k / G | 0) + j; if (x >= 0 && y >= 0 && x < G && y < G && W.own[y * G + x] === c) continue; for (const t of [-.25, .25]) { const px = q.x + i * S * .46 + j * t * S, pz = q.y + j * S * .46 + i * t * S; if (a < 2400 && Life.riverDist(W, px, pz) > C.RIVER_W + .3) { put(marks, a, px, pz, .4, 0, 1); marks.setColorAt(a++, col.set(flag(c))); } } }
    if (W.plot[k]) { for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (const t of [-.25, .25]) if (b < 900) put(rails, b++, q.x + i * S * .44 + j * t * S, q.y + j * S * .44 + i * t * S, .38, i ? Math.PI / 2 : 0, S * .44); for (let r = -1; r <= 1; r++) for (const t of [-.22, .22]) if (e < 900) { put(earth, e, q.x + t * S, q.y + r * S * .27, .03, 0, S * .42); earth.setColorAt(e++, col.set('#a9774a').lerp(new T.Color('#5a3a20'), Math.min(1, W.soil[k] / C.SOIL))); } } }
  { const P = [], CO = [], quad = (x0, z0, x1, z1, c, up) => { col.set(flag(c)); const v = [[x0, z0], [x0, z1], [x1, z0], [x1, z0], [x0, z1], [x1, z1]]; if (Life.riverDist(W, (x0 + x1) / 2, (z0 + z1) / 2) < C.RIVER_W) return; for (const [x, z] of v) { P.push(x, lift(x, z) + up, z); CO.push(col.r, col.g, col.b); } }, thin = [], w2 = .28;
    for (let k = 0; k < W.own.length; k++) { const c = W.own[k]; if (c < 0) continue; const q = Life.mid2(W, k), x0 = q.x - S / 2, z0 = q.y - S / 2; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) quad(x0 + i * S / 2, z0 + j * S / 2, x0 + (i + 1) * S / 2, z0 + (j + 1) * S / 2, (W.realm || [])[c] ?? c, .1); for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = k % G + i, y = (k / G | 0) + j; if (x >= 0 && y >= 0 && x < G && y < G && W.own[y * G + x] === c) continue; for (const h of [0, 1]) thin.push(i ? [q.x + i * (S / 2 - w2) - w2, z0 + h * S / 2, q.x + i * (S / 2 - w2) + w2, z0 + (h + 1) * S / 2, c] : [x0 + h * S / 2, q.y + j * (S / 2 - w2) - w2, x0 + (h + 1) * S / 2, q.y + j * (S / 2 - w2) + w2, c]); } }
    const make = (o2, up) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(CO, 3)); const m = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: o2, depthWrite: false, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -up, polygonOffsetUnits: -up })); m.renderOrder = up; m.frustumCulled = false; scene.add(m); return m; };
    for (const m of tints) { scene.remove(m); m.geometry.dispose(); m.material.dispose(); } tints = [make(.2, 1)]; P.length = CO.length = 0; for (const t of thin) quad(...t, .16); tints.push(make(.75, 2)); }
  marks.count = a; rails.count = b; earth.count = e; for (const m of [marks, rails, earth]) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
}
/* Ore in the ground, coins that beasts let fall, and fish in the river. */
const ORES = { iron: '#7a4a3a', silver: '#dfe7ee', gold: '#f5b921' }, ores = new Map(); let coinsM = null, fishM = null;
function drawGoods() {
  for (const [o, g] of ores) if (!W.ore.includes(o)) { scene.remove(g); g.children.forEach(m => m.geometry.dispose()); ores.delete(o); }
  for (const o of W.ore) { let g = ores.get(o); if (!g) { g = new T.Group(); const rock = new T.MeshLambertMaterial({ color: '#6d6a66', flatShading: true }), vein = new T.MeshLambertMaterial({ color: ORES[o.kind], emissive: ORES[o.kind], emissiveIntensity: o.kind === 'iron' ? .1 : .35, flatShading: true }); for (let i = 0; i < 6; i++) { const m = new T.Mesh(new T.DodecahedronGeometry(i % 2 ? .3 : .55, 0), i % 2 ? vein : rock); m.position.set(Math.cos(i * 1.05) * (i % 2 ? .62 : .45), i % 2 ? .5 : .2, Math.sin(i * 1.05) * (i % 2 ? .62 : .45)); m.rotation.set(i, i * 2, 0); m.castShadow = true; g.add(m); } g.position.set(o.x, lift(o.x, o.y), o.y); scene.add(g); ores.set(o, g); } g.visible = o.left > 0; }
  if (!coinsM) { coinsM = new T.InstancedMesh(new T.CylinderGeometry(.22, .22, .08, 10), new T.MeshLambertMaterial({ color: '#d98a4a', emissive: '#a35a20', emissiveIntensity: .4 }), 80); fishM = new T.InstancedMesh(new T.SphereGeometry(.2, 6, 5).scale(1.9, .5, .7), new T.MeshLambertMaterial({ color: '#ff9d6b', emissive: '#c2502a', emissiveIntensity: .35 }), 80); coinsM.frustumCulled = fishM.frustumCulled = false; scene.add(coinsM, fishM); }
  const m4 = new T.Matrix4(); let k = 0; for (const c of W.coins.slice(0, 26)) for (let i = 0; i < 3; i++) { m4.makeTranslation(c.x + i * .12, lift(c.x, c.y) + .1 + i * .09, c.y); coinsM.setMatrixAt(k++, m4); } coinsM.count = k; coinsM.instanceMatrix.needsUpdate = true;
  k = 0; for (const q of W.fish.slice(0, 80)) { m4.makeRotationY(-q.h); m4.setPosition(q.x, .16, q.y); fishM.setMatrixAt(k++, m4); } fishM.count = k; fishM.instanceMatrix.needsUpdate = true;
}
const CLAN = ['القرية الأولى'], FELL = w => w.home.map((_, c) => c).filter(c => (w.count && w.count[c]) || c < 1), GOOD = { carry: 'أكل', wood: 'خشب', stone: 'حجر', iron: 'حديد', spear: 'رمح', hoe: 'مسحاة' };
const coin = n => { const g = n / 100 | 0, v = n / 10 % 10 | 0, c = n % 10, t = [g && g + ' ذهب', v && v + ' فضة', c && c + ' نحاس'].filter(Boolean); return t.length ? t.join(' و') : 'ولا فلس'; };
const LEFT = { carry: 'أكل', wood: 'خشب', stone: 'حجر', seeds: 'بذور', house: 'البيت', horse: 'الحصان', herd: 'الحلال', coins: 'فلوس', iron: 'حديد' };
const ended = e => 'آخر واحد بيها ' + (e.last.name || '') + '، وآخر عشر سنين ماتوا من ' + Object.entries(e.why).sort((a, b) => b[1] - a[1]).map(([k, n]) => CAUSE[k] + ' (' + n + ')').join('، ') + (e.alone ? e.blood ? '. باقي من دمها ' + e.blood + ' بقرية ثانية' : '. ما بقى من دمها أحد' : '');
const BOOK = { farm: 'الزراعة', fight: 'الحراسة', build: 'البناء', herd: 'التربية والصيد', smith: 'الحدادة', fish: 'صيد السمك' };
const RANK = [['رئيس قرية', 'رئيسة قرية'], ['أمير مدينة', 'أميرة مدينة'], ['ملك', 'ملكة'], ['ملك عظيم', 'ملكة عظيمة'], ['إمبراطور', 'إمبراطورة']], REALM = ['قرية', 'مدينة', 'عاصمة وقراها', 'مملكة', 'إمبراطورية']; let reign = -1; const vil = n => n === 1 ? 'قرية وحدة' : n === 2 ? 'قريتين' : n + ' قرى';
const rankOf = p => { const r = Life.rank(W, p), f = p.sex ? 1 : 0; return r === -2 ? ['نبيل يدير القرية', 'نبيلة تدير القرية'][f] : r < 0 ? '' : RANK[r][f]; };
const ruler = () => { let b = null, m = -1; for (const l of W.leads) if (l && l.alive) { const r = Life.rank(W, l); if (r < 0) continue; const v = r * 1000 + Life.realmOf(W, W.leads.indexOf(l)).n; if (v > m) { m = v; b = l; } } return b; };
const ROSE = { named: 'عيّنه الحاكم', free: 'وگفوا وياه برضاهم', fight: 'غلبهم بالعراك', heir: 'ورث الحكم من أهله' }, SKILL = { farm: ['مزارع', 'مزارعة'], fight: ['حارس', 'حارسة'], build: ['بنّاء', 'بنّاية'], gather: ['جمّاع خشب وحجر', 'جمّاعة خشب وحجر'], herd: ['صياد', 'صيادة'], smith: ['حداد', 'حدادة'], fish: ['سمّاك', 'سمّاكة'] };
const HOWL = { tilled: ['زرعها وثبّتها بإيده', 'زرعتها وثبّتتها بإيدها'], agreed: ['زرعها والحاكم وافق', 'زرعتها والحاكم وافق'], given: ['نطاها إله الحاكم', 'نطاها إلها الحاكم'], heir: ['ورثها', 'ورثتها'], judged: ['الحاكم حكم بيها إله', 'الحاكم حكم بيها إلها'], strong: ['أخذها بالقوة', 'أخذتها بالقوة'] };
const howGot = (d, p) => { if (!d) return ''; const f = p.sex ? 1 : 0, y = '، سنة ' + ((d.t / C.YEAR | 0) + 1); return HOWL[d.how][f] + (d.how === 'heir' && d.from ? ' من ' + d.from.name : d.how === 'strong' && d.from ? ' من ' + d.from.name : (d.how === 'given' || d.how === 'judged' || d.how === 'agreed') && d.by ? ' ' + d.by.name : '') + (d.how === 'judged' && d.from ? ' مو إل ' + d.from.name : '') + y; };
const WHY = { creed: 'يشوفون الإيد غير شوفة ملكهم', hunger: 'الجوع', tax: 'الجباية الثقيلة', idle: 'قلة الشغل', neglect: 'الملك ما يزورهم ولا يسأل عنهم', bold: 'حاكمها جريء وجنوده هواية' };
const CRAFT = { farm: 'الزراعة', fight: 'الحراسة', build: 'البناء', gather: 'جمع الخشب والحجر', herd: 'الصيد', smith: 'الحدادة', fish: 'صيد السمك' };
const SEEN = { food: 'الأكل النازل', tool: 'الرمح النازل', tree: 'الشجرة النازلة', rock: 'الحجر النازل', iron: 'الحديد النازل', silver: 'الفضة النازلة', gold: 'الذهب النازل', coin: 'العملة النازلة', well: 'البير النازل', animal: 'الحيوان النازل', horse: 'الحصان النازل', earth: 'التراب النازل', beast: 'الوحش النازل', storm: 'العاصفة' };
const meant = v => v > .25 ? 'خير' : v < -.25 ? 'شر' : 'شي ما ينفهم';
const temper = c => { const X = W.chest && W.chest[c], A = W.live.filter(p => p.alive && p.clan === c && p.years >= C.ADULT), g = A.filter(p => p.craft === 'fight').length / (A.length || 1), l = W.lore && W.lore[c]; if (!l || A.length < 4) return ''; const top = Object.entries(l).sort((a, b) => b[1] - a[1])[0], t = X && X.school >= .4 && g > .2 ? 'أهل علم وحرب' : X && X.school >= .4 ? 'أهل علم' : g > .2 ? 'أهل حرب' : ''; return (t ? 'طابعهم: ' + t + '. ' : '') + (top[1] > .15 ? 'أكثر شي يعرفوه ' + CRAFT[top[0]] + ' (' + pct(top[1]) + ')' + '. ' : ''); };
const belief = c => { const r = W.reads && W.reads[c], v = W.creed && W.creed[c]; if (!r) return ''; return (v > .2 ? 'يحبون الإيد اللي فوگ' : v < -.2 ? 'يخافون من الإيد اللي فوگ' : 'بعدهم محتارين بالإيد اللي فوگ') + '. الأكل النازل عدهم ' + meant(r.food) + '، والعاصفة ' + meant(r.storm) + '.'; };
const thinks = L => { const M = L.matter, f = L.sex; if (!Life.ruling(W, L)) return (f ? 'قريتها' : 'قريته') + ' زغيرة، فبعد' + (f ? 'ها تشتغل ويا الباقين' : 'ه يشتغل ويا الباقين'); if (W.dark > .5) return f ? 'ترتاح بالليل' : 'يرتاح بالليل'; if (W.chest && W.chest[L.clan] && W.chest[L.clan].call) return f ? 'تقود الدفاع ضد الوحش' : 'يقود الدفاع ضد الوحش'; if (!M) return f ? 'گاعدة تفكر' : 'گاعد يفكر'; const go = f ? 'رايحة ' : 'رايح '; return M.k === 'case' ? go + (f ? 'تحكم' : 'يحكم') + (M.z.o ? ' بخلاف أرض بين ' + M.z.p.name + ' و' + M.z.o.name : ' بطلب أرض من ' + M.z.p.name) : M.k === 'give' ? go + (f ? 'تنطي' : 'ينطي') + ' حقل إل ' + M.who.name : M.k === 'border' ? go + (f ? 'توسّع' : 'يوسّع') + ' الحدود' : M.k === 'work' ? (f ? 'تفكر' : 'يفكر') + ' شنو الشغل اللي ناقص القرية' : M.k === 'visit' ? go + (f ? 'تزور' : 'يزور') + ' الناس ببيوتهم' : M.k === 'court' ? go + (f ? 'تزور ' : 'يزور ') + CLAN[M.c] : M.k === 'reclaim' ? go + 'ويا الجنود ' + (f ? 'ترجّع ' : 'يرجّع ') + CLAN[M.c] : ''; };
const FEM = [['نطى ', 'نطت '], ['حكم ', 'حكمت '], ['وافق ', 'وافقت '], ['رفض ', 'رفضت '], ['وسّع ', 'وسّعت '], ['ودفع ', 'ودفعت '], ['طلب ناس', 'طلبت ناس'], ['زار ', 'زارت '], ['وشافه ', 'وشافها '], ['رجّع ', 'رجّعت '], ['ترك ', 'تركت '], ['طلع ', 'طلعت '], ['حرسه', 'حرسها'], ['وشافوه', 'وشافوها'], ['جنوده', 'جنودها'], ['ما گدر يرجّع', 'ما گدرت ترجّع'], ['وتركها', 'وتركتها']], she = (q, t) => q && q.sex ? FEM.reduce((x, [m, f]) => x.startsWith(m) ? f + x.slice(m.length) : x.split(' ' + m).join(' ' + f), t) : t;
const decided = d => { const n = d.a && d.a.name; return she(d.by, { judged: 'حكم بالأرض إل ' + (d.won && d.won.name) + ' مو إل ' + (d.won === d.a ? d.b && d.b.name : n), agreed: 'وافق على أرض ' + n, refused: 'رفض طلب أرض ' + n, given: 'نطى حقل إل ' + n, border: 'وسّع الحدود ' + d.n * 16 + ' متر مربع ودفع ' + d.price, work: 'طلب ناس أكثر لل' + (CRAFT[d.craft] || '').replace(/^ال/, ''), visit: (d.n ? 'زار الناس وشافه ' + d.n : 'زار بيت وما لگى أحد') + (d.hungry ? '، منهم ' + d.hungry + ' جوعانين' : ''), court: 'زار ' + CLAN[d.clan], reclaim: { force: 'رجّع ' + CLAN[d.clan] + ' بالقوة', gift: 'رجّع ' + CLAN[d.clan] + ' بالصلح', gone: 'ترك ' + CLAN[d.clan] + ' مستقلة' }[d.how] }[d.k] || ''); };
const job = p => { if (p.craft) return p.craft; let k = null, m = .35; for (const j in p.skill) if (p.skill[j] > m) { m = p.skill[j]; k = j; } return k; };
/* The unusual: anything whose shape or effect nobody asked for. Each is written once for a place, with what was measured. */
let oddSeen = new Set(), oddN = 0;
function odd(key, text, x, z) { if (oddSeen.has(key)) return; oddSeen.add(key); oddN++; const li = document.createElement('li'), b = document.createElement('button'); b.textContent = 'سنة ' + (W.t / C.YEAR | 0) + ': ' + text; if (x !== undefined) b.onclick = () => { follow = false; ctl.target.set(x, lift(x, z), z); cam.position.set(x + 9, lift(x, z) + 17, z + 19); box.scrollIntoView({ behavior: 'smooth' }); }; li.append(b); $('odd').prepend(li); $('noodd').hidden = true; while ($('odd').children.length > 12) $('odd').lastChild.remove(); }
function watch() {
  for (const q of Life.shapes(W)) { const at = Math.round(q.x / 7) + ',' + Math.round(q.y / 7), say2 = (k, t) => odd(k + at, t, q.x, q.y);
    if (q.up && q.inside >= 4 && q.top >= 2) say2('ring', 'سوّوا سور مسدود بيه ' + q.inside + ' متر مربع فارغ');
    else if (q.up && q.top >= 3 && q.n >= 6) say2('tall', 'كوّموا كومة عالية، ' + q.n + ' متر مربع وارتفاعها ' + q.top + ' قطع');
    else if (q.up && q.long >= 8 && q.thin < .5) say2('line', 'سوّوا خط طويل ' + q.long + ' متر من القطع');
    if (q.up && q.inRiver >= 3 && q.long >= 4) say2('ford', 'ردموا جزء من النهر، ' + q.inRiver + ' متر مربع، ويعبرون عليه');
    if (!q.up && q.wet >= 5) say2('canal', 'حفروا والمي دخل بالحفر، ' + q.wet + ' متر مربع' + (q.long >= 6 ? ' وطولها ' + q.long + ' متر' : ''));
    else if (!q.up && q.n >= 8) say2('pit', 'حفروا حفرة چبيرة ناشفة، ' + q.n + ' متر مربع'); }
}
function tick() {
  for (const p of W.people) { p.px = p.x; p.py = p.y; p.ph = p.h; p.was = p.alive; if (p.wave > 0) p.wave -= C.DT; }
  for (const h of W.horses) { h.px = h.x; h.py = h.y; }
  for (const b of W.animals) { b.px = b.x; b.py = b.y; }
  for (const b of W.beasts) { b.px = b.x; b.py = b.y; }
  const tot = W.trees.reduce((a, t) => a + t.fruit, 0); Life.step(W);
  if (W.trees.reduce((a, t) => a + t.fruit, 0) !== tot) drawFruit(W);
  for (const p of W.people) if (!p.name) enter(p);
  if (W.n % 10 === 0) listen(); if (W.n % 50 === 0) { chapter(); const n = W.live.length; for (const m of [50, 100]) if (n >= m) once('n' + m, 'وصلوا ' + m + ' نفر.'); if (n && n <= 5) once('few' + tale.d, 'بقوا ' + n + ' بس بكل الأرض.'); if (!n) once('end', 'انتهوا كلهم.'); }
  for (const e of W.events) { const { a, b } = e;
    if (e.k === 'wed') { a.wave = b.wave = 2; say(b.name + ' و' + a.name + ' تزوجوا' + (e.from !== a.clan ? '، و' + a.name + ' صارت من ' + CLAN[a.clan] : '')); if (e.from !== a.clan) reflag([a]); }
    if (e.k === 'born') say(b.name + ' جابت ' + (a.sex ? 'بنية' : 'ولد') + ': ' + a.name + ' ابو' + (a.sex ? 'ها ' : 'ه ') + a.dad.name + (a.line > 2 ? '، من الجيل ' + a.line : ''));
    if (e.k === 'beast') say(e.n === 1 ? 'وحش جاي يهجم!' : e.n + ' وحوش جايين يهجمون!');
    if (e.k === 'slain') say('كتلوا الوحش' + (e.by.length ? ': ' + e.by.slice(0, 5).map(q => q.name).join('، ') + (e.by.length > 5 ? ' و' + (e.by.length - 5) + ' وياهم' : '') : ''));
    const TOOL = { spear: 'رمح', hoe: 'مسحاة' };
    if (e.k === 'made' && !a['m' + e.what]) { a['m' + e.what] = 1; say(a.name + (a.sex ? ' صنعت ' : ' صنع ') + TOOL[e.what]); }
    if (e.k === 'heir') say(b.name + (b.sex ? ' ورثت ' : ' ورث ') + TOOL[e.what] + ' من ' + a.name);
    if (e.k === 'house') say('كمل بيت جديد، آخر قطعة حطّ' + (a.sex ? 'تها ' : 'ها ') + a.name);
    if (e.k === 'raised' && (e.what !== 'wall' || W.did.wall % 5 === 1)) say(a.name + (a.sex ? ' كمّلت ' : ' كمّل ') + { well: 'بير', store: 'مخزن أكل', wall: 'قطعة حائط', bridge: 'جسر على النهر' }[e.what]);
    if (e.k === 'offer' && a.offered === 1) say(a.name + (a.sex ? ' خلّت أكل بالمعبد' : ' خلّى أكل بالمعبد'));
    if (e.k === 'bless' && a.blessed === 1) say(a.name + (a.sex ? ' أخذت ' : ' أخذ ') + { food: 'أكل', wood: 'خشب', stone: 'حجر', tool: 'رمح' }[e.what] + ' من المعبد');
    if (e.k === 'lead') say(CLAN[a.clan] + ': ' + a.name + (a.sex ? ' صارت القائدة، ' : ' صار القائد، ') + ROSE[e.how] + ' (وياه' + (a.sex ? 'ا ' : ' ') + e.n + ')');
    if (e.k === 'fell') say(CLAN[e.clan] + ': ' + a.name + (a.sex ? ' ما عادت القائدة' : ' ما عاد القائد') + ' بعد ' + Math.max(1, Math.round(e.years)) + ' سنة، ' + { dead: a.sex ? 'ماتت' : 'مات', beaten: 'انغلب' + (a.sex ? 'ت' : '') + ' بالعراك', passed: e.by ? 'صاروا أغلبهم ويا ' + e.by.name : '', left: 'أغلبهم تركو' + (a.sex ? 'ها' : 'ه') , wed: 'تزوجت من القرية الثانية وراحت وياه' }[e.why]);
    if (e.k === 'deal' && a.clan !== b.clan) say('تجارة بين قريتين: ' + a.name + (a.sex ? ' نطت' : ' نطى') + ' ' + GOOD[e.x] + ' وأخذ' + (a.sex ? 'ت ' : ' ') + GOOD[e.y] + ' من ' + b.name);
    if (e.k === 'steal') say(a.name + (a.sex ? ' أخذت' : ' أخذ') + ' أكل من مخزن ' + CLAN[e.clan]);
    if (e.k === 'beat') say(a.name + (a.sex ? ' غلبت ' : ' غلب ') + b.name + ' بالعركة');
    if (e.k === 'horse') say(a.name + (a.sex ? ' ربّت حصان بري' : ' ربّى حصان بري')); if (e.k === 'boat') say(a.name + (a.sex ? ' سوّت زورق' : ' سوّى زورق')); if (e.k === 'row') say(a.name + (a.sex ? ' ركبت زورق لأول مرة' : ' ركب زورق لأول مرة')); if (e.k === 'ride') say(a.name + (a.sex ? ' ركبت حصان لأول مرة' : ' ركب حصان لأول مرة')); if (e.k === 'cub') say('انولد وحش صغير بأرض الوحوش');
    if (e.k === 'trap') odd('trap' + e.b.id, 'وحش وگع بحفرة وعلگ بيها', e.b.x, e.b.y);
    if (e.k === 'left' && (e.what.includes('house') || e.what.includes('horse') || e.what.includes('herd') || W.did.left < 4)) say(b.name + (b.sex ? ' ورثت من ' : ' ورث من ') + a.name + ': ' + e.what.map(k => LEFT[k]).join(' و'));
    if (e.k === 'sale' && (W.did.sold < 6 || a.clan !== b.clan || W.did.sold % 10 === 0)) say(b.name + (b.sex ? ' اشترت ' : ' اشترى ') + GOOD[e.g] + ' من ' + a.name + ' بـ' + coin(e.n));
    if (e.k === 'coin') say(a.name + (a.sex ? ' لگت ' : ' لگى ') + coin(e.n) + ' من وحش مكتول');
    if (e.k === 'ore' && !a.ored) { a.ored = 1; say(a.name + (a.sex ? ' طلّعت ' : ' طلّع ') + { silver: 'فضة', gold: 'ذهب' }[e.what] + ' من الأرض'); }
    if (e.k === 'net') { W.netsN = (W.netsN || 0) + 1; if (W.netsN < 4) say(a.name + (a.sex ? ' سوّت شبك صيد' : ' سوّى شبك صيد')); }
    if (e.k === 'fish') { W.fishN = (W.fishN || 0) + 1; if (W.fishN < 6) say(a.name + (a.sex ? ' صادت أول سمچة إلها' : ' صاد أول سمچة إله') + (e.net ? ' بالشبك' : ' بإيد' + (a.sex ? 'ها' : 'ه'))); }
    if (e.k === 'book') say(a.name + (a.sex ? ' اشترت كتاب ' : ' اشترى كتاب ') + BOOK[e.what] + ' من المعبد بـ' + coin(C.BOOK));
    if (e.k === 'hallbegun') say(CLAN[e.clan] + ' بدوا يبنون بيت الملك إل' + b.name);
    if (e.k === 'hall') say('كمل بيت الملك بـ' + CLAN[e.clan] + '، ساهم بيه ' + e.n + (b ? '. الساكن: ' + b.name : ''));
    if (e.k === 'plot') { if (W.did.plots < 6 || W.did.plots % 5 === 0) say(rankOf(e.b) + ' ' + e.b.name + (e.b.sex ? ' نطت ' : ' نطى ') + a.name + ' حقل'); if (W.did.plots === 1) tell('أول أرض تنوزع: ' + e.b.name + (e.b.sex ? ' نطت حقل إل ' : ' نطى حقل إل ') + a.name + '.'); }
    if (e.k === 'land') { const f = a.sex, J = e.judge ? rankOf(e.judge) + ' ' + e.judge.name : ''; say(e.how === 'tilled' ? a.name + (f ? ' زرعت أرض وثبّتتها إلها' : ' زرع أرض وثبّتها إله') : e.how === 'strong' ? a.name + (f ? ' أخذت أرض من ' : ' أخذ أرض من ') + b.name + ' بالقوة' : e.how === 'agreed' ? J + she(e.judge, ' وافق على أرض ') + a.name : e.how === 'refused' ? J + she(e.judge, ' رفض طلب أرض ') + a.name : J + she(e.judge, ' حكم بالأرض إل ') + a.name + (b ? ' مو إل ' + b.name : '')); }
    if (e.k === 'quarrel') say(a.name + ' و' + b.name + ' تخالفوا على نفس الأرض، والحاكم يحكم بينهم'); if (e.k === 'stake') say(rankOf(a) + ' ' + a.name + (a.sex ? ' ثبّتت' : ' ثبّت') + ' حدود جديدة'); if (e.k === 'visit') say(rankOf(a) + ' ' + a.name + (a.sex ? ' طلعت' : ' طلع') + ' زيارة للناس'); if (e.k === 'court') say(a.name + (a.sex ? ' زارت ' : ' زار ') + CLAN[e.clan]); if (e.k === 'revolt') say(CLAN[e.clan] + ' انقلبت على ' + b.name + '. السبب: ' + WHY[e.why]); if (e.k === 'reclaim') say(e.how === 'gone' ? CLAN[e.clan] + ' بقت مستقلة' : a.name + she(a, ' رجّع ') + CLAN[e.clan]);
    if (e.k === 'sign') say(CLAN[e.clan] + ' شافت ' + SEEN[e.what] + ' من الإيد. عدهم هذا ' + meant(e.v));
    if (e.k === 'theft') { const f = a.sex, J = e.judge && e.judge.alive ? rankOf(e.judge) + ' ' + e.judge.name : '', g = e.judge && e.judge.sex, end = { let: J + (g ? ' سامحت وخلّت' : ' سامح وخلّى') + ' الأكل عنده', fed: J + (g ? ' شافت' : ' شاف') + ' الحرامي جوعان، وعوّض صاحب الحقل', back: J + (g ? ' رجّعت' : ' رجّع') + ' الأكل لصاحبه', fine: J + (g ? ' رجّعت' : ' رجّع') + ' الأكل وفرض غرامة', beat: J + (g ? ' أمرت' : ' أمر') + ' بالغرامة والضرب', above: 'وماكو أحد يحاسب الحاكم', alone: 'ماكو حاكم، وصاحب الحقل رجّع أكله بإيده', lost: 'ماكو حاكم، وصاحب الحقل ما گدر عليه' }[e.how]; say(a.name + (f ? ' أخذت' : ' أخذ') + ' من حقل ' + b.name + ' وانكشف' + (f ? 'ت' : '') + '. ' + end); }
    if (e.k === 'wage') say(a.name + (a.sex ? ' استلمت أول راتب إلها من ' : ' استلم أول راتب إله من ') + b.name); if (e.k === 'call') say('وحش قريب! ' + rankOf(a) + ' ' + a.name + (a.sex ? ' نادت' : ' نادى') + ' أهل ' + CLAN[e.clan] + ' للدفاع');
    if (e.k === 'better') { const T2 = ['', 'بيت خشب', 'بيت حجر', 'بيت طابقين']; if (e.t > 1 || W.did.tier1 < 4) say(a.name + (a.sex ? ' طوّرت' : ' طوّر') + ' بيت وصار ' + T2[e.t]); if (W.did['tier' + e.t] === 1) tell('أول ' + T2[e.t] + '، بن' + (a.sex ? 'ته ' : 'اه ') + a.name + '.'); }
    if (e.k === 'noble') { const g = (e.b.sex ? 'عيّنت ' : 'عيّن ') + a.name + (a.sex ? ' نبيلة تدير ' : ' نبيل يدير ') + (CLAN[e.clan] || 'القرية الجديدة') + (a.mom === e.b || a.dad === e.b ? '، ' + (a.sex ? 'بنت' : 'ابن') + (e.b.sex ? 'ها' : 'ه') : ''); say(rankOf(e.b) + ' ' + e.b.name + ' ' + g); }
    if (e.k === 'found') { CLAN[e.clan] = 'قرية ' + a.name; reflag(e.people); say(e.people.length + ' من ' + CLAN[e.from] + ' عاشوا بعيد وسوّوا قرية جديدة: ' + CLAN[e.clan]); } chronicle(e);
    if (e.k === 'moved') say(CLAN[e.clan] + ' انتقلت لمكان ثاني');
    if (e.k === 'join') say(CLAN[e.clan] + ' صارت تابعة لحكم ' + b.name + '، لأن ' + a.name + ' ' + { named: b.name + ' عيّن' + (a.sex ? 'ها' : 'ه'), free: 'وگف' + (a.sex ? 'ت' : '') + ' وياه' + (b.sex ? 'ا' : '') + ' برضا' + (a.sex ? 'ها' : 'ه'), fight: 'انغلب' + (a.sex ? 'ت' : '') + ' بالعراك', heir: 'ورث' + (a.sex ? 'ت' : '') + ' الولاء من أهل' + (a.sex ? 'ها' : 'ه') }[e.how]);
    if (e.k === 'split') say(CLAN[e.clan] + ' طلعت من حكم ' + CLAN[e.to]);
    if (e.k === 'gone') say(CLAN[e.clan] + ' انتهت بعد ' + ((e.t - (W.home[e.clan].born || 0)) / C.YEAR | 0) + ' سنة. ' + ended(e));
    if (e.k === 'storm') say('عاصفة ثلج! اللي بالبيت ما يبرد');
    if (e.k === 'hunt') say(a.name + (a.sex ? ' صادت حيوان' : ' صاد حيوان'));
    if (e.k === 'tame') say(a.name + (a.sex ? ' طعّمت حيوان وصارت تربيه' : ' طعّم حيوان وصار يربيه'));
    if (e.k === 'sow') { const k = W.sowers = (W.sowers || 0) + 1; if (k < 4) say(a.name + (a.sex ? ' زرعت أول بذرة إلها' : ' زرع أول بذرة إله')); }
    if (e.k === 'fed' && (a.gave === 1)) say(a.name + (a.sex ? ' طعّمت ' : ' طعّم ') + b.name); }
  W.events.length = 0; if (W.n % 60 === 0 && W.shape) watch();
  for (const p of W.people) if (p.was && !p.alive) { p.gone = 0; mourn(p); say(p.name + (p.sex ? ' ماتت من ' : ' مات من ') + CAUSE[p.cause] + '، ' + (p.sex ? 'عمرها ' : 'عمره ') + (p.years | 0)); }
  // the dead lie a while and then the land takes them
  for (const p of W.people) if (!p.alive && (p.gone += C.DT) > 20 && p !== who) leave(p);
  if (W.people.length > 80) W.people = W.people.filter(p => p.alive || p.body);
}
const again = () => mode === 'live' && live && live.best ? begin(live.gen, live.best) : begin(genNow, PEOPLE.keep[genNow] || PEOPLE.keep[LAST]);

/* ---------- panel ---------- */
function gens() {
  $('gens').innerHTML = mode === 'live' ? `<button aria-pressed="true">ناسك، الدرس ${genNow}</button><button data-g="${LAST}">ارجع للي متعلمين</button>` : KEPT.map(g => `<button data-g="${g}" aria-pressed="${g === genNow}">${g}</button>`).join('');
}
$('gens').onclick = e => { const g = +e.target.dataset.g; if (g) { stopLive(); mode = 'ready'; begin(g, PEOPLE.keep[g]); } };
const DO = { sleep: ['نايم', 'نايمة'], walk: ['يمشي', 'تمشي'], stand: ['واگف', 'واگفة'], drink: ['يشرب', 'تشرب'], pick: ['يگطف ثمر', 'تگطف ثمر'], eat: ['ياكل', 'تاكل'], sow: ['يزرع', 'تزرع'], hit: ['يضرب', 'تضرب'], gather: ['يجمع خشب وحجر', 'تجمع خشب وحجر'], make: ['يصنع', 'تصنع'], build: ['يبني بيت', 'تبني بيت'], mine: ['يحفر معدن', 'تحفر معدن'], tame: ['يأنّس حيوان', 'تأنّس حيوان'], raise: ['يبني', 'تبني'], sip: ['يشرب من القربة', 'تشرب من القربة'], put: ['يخلّي أكل', 'تخلّي أكل'], take: ['ياخذ', 'تاخذ'], deal: ['يتبادل', 'تتبادل'], dig: ['يحفر', 'تحفر'], lay: ['يكوّم قطعة', 'تكوّم قطعة'], lift: ['يشيل قطعة', 'تشيل قطعة'], carried: ['محمول على ظهر أهله', 'محمولة على ظهر أهلها'] };
const list = a => a.map(p => p.name + (p.alive ? '' : ' (الله يرحمه)'.replace('ه)', p.sex ? 'ها)' : 'ه)'))).join('، ');
function panel() {
  const p = who, f = p.sex, on = W.people.filter(q => q.alive), n = on.length, kids = on.filter(q => q.years < C.ADULT).length;
  $('alive').textContent = n; $('kids').textContent = kids; $('homes').textContent = W.houses.filter(Life.whole).length; $('herd').textContent = W.animals.filter(a => a.tame).length; const nb = k => W.builds.filter(q => q.kind === k && q.parts >= C.PLACES[k].need).length; for (const k of ['well', 'store', 'wall', 'bridge']) $('n_' + k).textContent = nb(k); $('stored').textContent = W.builds.reduce((m, q) => m + q.food, 0); $('blessed').textContent = W.did.blessed; $('offered').textContent = W.did.offered; $('felled').textContent = W.felled; $('hunted').textContent = W.did.hunted; $('slain').textContent = W.slain; $('eaten').textContent = W.eatenBy; $('crops').textContent = W.crops.length; $('share').textContent = pct(W.farmed / Math.max(1, W.farmed + (W.wild || 0))); $('line').textContent = on.reduce((m, q) => Math.max(m, q.line), 1);
  $('now').textContent = n + ' عايشين، السنة ' + ((W.t / C.YEAR | 0) + 1) + '، ' + SEASON[W.season] + '، ' + (W.dark > .55 ? 'ليل' : W.hour < .12 ? 'الصبح' : W.hour > .42 ? 'المغرب' : 'نهار') + (W.warmth < -.35 ? '، برد' : W.warmth > .8 ? '، حر' : '');
  { const show = FELL(W), key = show.join() + CLAN.join(); if (panel.key !== key) { panel.key = key; $('clans').innerHTML = show.map(c => `<div class="clan" style="border-color:${flag(c)}"><b></b><span id="v${c}"></span><p id="realm${c}"></p><p class="soft" id="hall${c}"></p><p id="leader${c}"></p><p class="soft" id="rose${c}"></p><p id="think${c}"></p><p class="soft" id="log${c}"></p><p class="soft" id="chest${c}"></p><p id="temper${c}"></p><p class="soft" id="belief${c}"></p></div>`).join(''); show.forEach((c, i) => $('clans').children[i].firstChild.textContent = CLAN[c]); }
    const R = W.realm || [], kings = [...new Set(R.filter((to, c) => to !== c && W.count[c]))]; $('kings').textContent = kings.length; $('founded').textContent = W.did.founded || 0; $('held').textContent = (W.area || []).reduce((x, y) => x + y, 0) * C.SQUARE * C.SQUARE; $('fields').textContent = W.plot.filter(Boolean).length; $('ended').textContent = W.ends ? W.ends.filter(Boolean).length : 0;
    { const K = ruler(), r = K ? Life.rank(W, K) : -1; $('state').textContent = K ? REALM[r] + ' ' + K.name : 'بعد ما عدهم رئيس'; if (K) { const { V, n } = Life.realmOf(W, W.leads.indexOf(K)), nx = C.RANKS[r + 1]; $('statep').textContent = rankOf(K) + '، ' + (K.years | 0) + ' سنة. تحت حكم' + (K.sex ? 'ها ' : 'ه ') + n + ' نفر و' + vil(V.length) + '.' + (nx ? ' الدرجة الجاية «' + RANK[r + 1][K.sex ? 1 : 0] + '» تحتاج ' + (nx[1] ? nx[1] + ' نفر' : '') + (nx[1] && nx[0] > 1 ? ' و' : '') + (nx[0] > 1 ? vil(nx[0]) : '') + '.' : ''); if (r > reign && reign >= 0) { say('كبر حكم ' + K.name + ' وصار ' + RANK[r][K.sex ? 1 : 0]); tell(K.name + (K.sex ? ' صارت ' : ' صار ') + RANK[r][K.sex ? 1 : 0] + '، وتحت حكم' + (K.sex ? 'ها ' : 'ه ') + n + ' نفر.'); } } else $('statep').textContent = 'الرئيس يطلع من يوگف وياه ناس من القرية.'; if (r >= 0) reign = r; }
    for (const c of show) { const L = W.leads[c], under = W.home.map((_, i) => i).filter(i => i !== c && R[i] === c && W.count[i]); $('realm' + c).textContent = R[c] !== undefined && R[c] !== c && W.leads[R[c]] ? 'تابعة لحكم ' + W.leads[R[c]].name : under.length && L ? 'تتبعها ' + under.map(i => CLAN[i]).join(' و') : ''; const q = L && L.sex, mine = on.filter(z => z.clan === c); { const J = {}; for (const z of mine) { const j = job(z); if (j) J[j] = (J[j] || 0) + 1; } const j = Object.entries(J).sort((x, y) => y[1] - x[1])[0]; $('v' + c).textContent = mine.length + ' نفر' + (W.area && W.area[c] ? '، أرضهم ' + W.area[c] * C.SQUARE * C.SQUARE + ' متر مربع' : '') + (j && j[1] > 2 ? '، أشهرهم ب' + { farm: 'الزراعة', fight: 'الحراسة', build: 'البناء', gather: 'جمع الخشب والحجر', herd: 'الصيد', smith: 'الحدادة', fish: 'السمك' }[j[0]] : ''); }
      { const H = W.halls[c]; $('hall' + c).textContent = H ? Life.whole(H) ? 'عدهم بيت ملك' : 'يبنون بيت الملك: ' + Math.floor(H.parts) + ' من ' + C.HALLNEED + ' قطعة' : ''; } $('leader' + c).textContent = L ? rankOf(L) + ' ' + L.name + '، ' + (L.years | 0) + ' سنة' : W.ends && W.ends[c] ? 'انتهت سنة ' + ((W.ends[c].t / C.YEAR | 0) + 1) : 'ماكو قائد هسه';
      $('rose' + c).textContent = !L && W.ends && W.ends[c] ? ended(W.ends[c]) : L ? (q ? 'وياها ' : 'وياه ') + L.back + ' من ' + W.grown[c] + ' كبار: ' + ['free', 'fight', 'heir', 'named'].filter(k => L.roseBy[k]).map(k => L.roseBy[k] + ' ' + { named: 'لأن الحاكم عيّن' + (q ? 'ها' : 'ه'), free: 'برضاهم', fight: (q ? 'غلبتهم' : 'غلبهم') + ' بالعراك', heir: 'لأن أهل' + (q ? 'ها' : 'ه') + ' كانوا يقودون' }[k]).join('، ') : ''; }
    for (const c of show) { const L = W.leads[c], X = W.chest && W.chest[c], el = $('chest' + c); if (!el) continue; if (!X || !L || !L.alive) { el.textContent = ''; continue; } const lv = L.ways.levy * .5, wg = L.ways.wage; el.textContent = 'خزنته: ' + X.food + ' أكل و' + coin(X.coins) + '. ياخذ ' + (lv < .03 ? 'تقريباً ولا جباية' : pct(lv) + ' من الحصاد') + '، ' + (wg < .13 ? 'وما ينطي راتب للحرس' : 'وراتب الحارس باليوم ' + Math.round(C.WAGE[0] * wg * 2) + ' أكل و' + Math.round(C.WAGE[1] * wg * 2) + ' نحاس') + '، ' + (L.ways.open > .5 ? 'ويطعم الجوعان هواية' : L.ways.open > .15 ? 'ويطعم الجوعان مرات' : 'وما يطعم الجوعان') + '، ' + (L.ways.school * C.SCHOOL < .5 ? 'وما يصرف على التعليم' : 'ويصرف على التعليم لحد ' + Math.round(L.ways.school * C.SCHOOL) + ' بالسنة') + '. قانونه ويا الحرامي: ' + (L.ways.law < .2 ? 'يسامح' : L.ways.law < .4 ? 'يرجّع المسروق' : L.ways.law < .7 ? 'يرجّع المسروق وغرامة' : 'غرامة وضرب'); }
    for (const c of show) { const L = W.leads[c], X = W.chest && W.chest[c], on2 = L && L.alive; if (!$('think' + c)) continue; $('temper' + c).textContent = W.count && W.count[c] ? temper(c) : ''; $('belief' + c).textContent = W.count && W.count[c] ? belief(c) : ''; $('think' + c).textContent = on2 ? 'هسه: ' + thinks(L) + '.' : ''; $('log' + c).textContent = on2 && X && X.log && X.log.some(d => d.by === L) ? (L.sex ? 'آخر قراراتها: ' : 'آخر قراراته: ') + X.log.filter(d => d.by === L).slice(0, 3).map(decided).join('، ') + '.' : ''; }
    { const F = W.plot.map((p, k) => p && { p, k, d: W.deed && W.deed[k] }).filter(Boolean).sort((x, y) => (y.d ? y.d.t : 0) - (x.d ? x.d.t : 0)), D2 = W.did, key = F.map(q => q.k + ':' + q.p.id + (q.d ? q.d.t : '')).join(); $('noland').hidden = F.length > 0; if (panel.lands !== key) { panel.lands = key; $('lands').innerHTML = F.slice(0, 12).map(() => '<li><button class="as"></button> <span></span></li>').join(''); F.slice(0, 12).forEach((q, i) => { const li = $('lands').children[i]; li.firstChild.textContent = q.p.name; li.lastChild.textContent = howGot(q.d, q.p); li.firstChild.onclick = () => { who = q.p; const m = Life.mid2(W, q.k); follow = false; const v = cam.position.clone().sub(ctl.target).setLength(30); v.y = Math.max(v.y, 16); ctl.target.set(m.x, 1 + lift(m.x, m.y), m.y); cam.position.copy(ctl.target).add(v); panel(); gl.domElement.scrollIntoView({ block: 'nearest' }); }; }); }
      for (const k of ['tilled', 'agreed', 'given', 'heir', 'judged', 'strong']) $('l_' + k).textContent = D2['l_' + k] || 0; $('quarrels').textContent = D2.quarrels || 0; $('staked').textContent = D2.staked || 0; $('visits').textContent = (D2.visits || 0) + (D2.courts || 0); $('broke2').textContent = D2.broke2 || 0; }
    { const H = W.hands || {}; $('ownwork').textContent = ['farm', 'build', 'smith', 'gather', 'herd', 'fish', 'fight'].filter(k => H[k] && H[k][1] > 5).map(k => CRAFT[k] + ' ' + pct(H[k][0] / H[k][1])).join('، ') || 'بعد ما بدوا'; $('shop').textContent = W.did.shop || 0; }
    { const d = W.did; $('levied').textContent = d.levied || 0; { const J = k => d['j_' + k] || 0; $('robbed').textContent = d.robbed || 0; $('caught').textContent = d.caught || 0; $('j_let').textContent = J('let') + J('fed'); $('j_back').textContent = J('back') + J('alone'); $('j_fine').textContent = J('fine'); $('j_beat').textContent = J('beat'); } for (const k in C.KINDS) $('g_' + k).textContent = d['got_' + k] || 0; for (const t of [0, 1, 2, 3]) $('t' + t).textContent = W.houses.filter(h => h.hall === undefined && Life.whole(h) && Life.tier(h) === t).length; $('refused').textContent = d.refused || 0; $('paidout').textContent = d.wages || 0; $('fedby').textContent = d.fed || 0; $('calls').textContent = d.called || 0; $('answered').textContent = d.answered || 0; }
    $('abroad').textContent = W.did.abroad; $('traded').textContent = W.did.traded; { const d = W.did, rat = (a, b) => b >= 3 ? pct(a / b) : '–'; $('beasts').textContent = W.beasts.length; $('might').textContent = (W.might || 1).toFixed(1); $('raids').textContent = W.raids; $('horses').textContent = W.horses.length; $('tameH').textContent = W.horses.filter(h => h.tame).length; $('riders').textContent = W.horses.filter(h => h.rider).length; $('homing').textContent = rat(d.home, d.grownT); $('defend').textContent = rat(d.stoodOwn, d.stood); $('feedOwn').textContent = rat(d.gaveOwn, d.gaveAll); $('nearOwn').textContent = rat(d.hadOwn, d.hadAll); }
    { const d = W.did; $('boats').textContent = W.boats.length; $('rowing').textContent = W.boats.filter(b => b.rider).length; $('sailed').textContent = Math.round(d.sailed); sounds(); $('laid').textContent = d.laid; $('dug').textContent = d.dug; $('canal').textContent = d.canal; $('ford').textContent = d.ford; $('trapped').textContent = d.trapped; }
    { const d = W.did, rich = on.slice().sort((x, y) => y.coins - x.coins), sum = on.reduce((m, z) => m + z.coins, 0), top = rich.slice(0, Math.max(1, Math.ceil(n / 10))).reduce((m, z) => m + z.coins, 0);
      $('sold').textContent = d.sold; $('money').textContent = coin(sum); $('topshare').textContent = sum ? pct(top / sum) : '–'; $('rich').textContent = rich.length ? rich[0].name + '، ' + coin(rich[0].coins) : '–'; $('broke').textContent = on.filter(z => !z.coins).length; $('minted').textContent = coin(W.minted); $('sunk').textContent = coin(W.sunk);
      { const A = W.people.filter(p => p.alive && p.years >= C.NURSE); $('asleep').textContent = A.filter(p => p.asleep).length; $('rough').textContent = A.filter(p => p.asleep && !p.inside).length; } $('mined').textContent = d.iron; $('precious').textContent = d.precious; $('fishleft').textContent = W.fish.length; $('fished').textContent = d.fished; $('nets').textContent = d.nets; $('books').textContent = d.books; $('book').textContent = W.book ? 'بالمعبد هسه كتاب ' + BOOK[W.book] + ' بـ' + coin(C.BOOK) : 'ماكو كتاب بالمعبد هسه، يجي واحد جديد كل سنة';
      $('prices').innerHTML = Object.keys(GOOD).map(g => { const q = W.sales.filter(z => z.g === g), last = q.slice(-8), old = q.slice(-24, -8), av = l => l.reduce((m, z) => m + z.n, 0) / l.length; return `<tr><td>${GOOD[g]}</td><td>${last.length ? coin(Math.round(av(last))) : 'بعد ما انباع'}</td><td>${old.length > 3 ? av(last) > av(old) * 1.1 ? 'يصعد' : av(last) < av(old) * .9 ? 'ينزل' : 'ثابت' : '–'}</td><td>${q.length}</td></tr>`; }).join(''); }
    $('stolen').textContent = W.did.stolen; $('clash').textContent = W.did.clash; $('mixed').textContent = W.did.mixed;
    const c = {}; for (const z of on) { const j = job(z); if (j) c[j] = (c[j] || 0) + 1; } for (const j in SKILL) $('j_' + j).textContent = c[j] || 0; }
  $('who').textContent = p.name + '، ' + (p.years | 0) + ' سنة'; const st = p.alive ? (p.years < C.ADULT ? (f ? 'بنية' : 'ولد') + '، ' : p.preg > 0 ? 'حامل، ' : '') + (crying(p) ? (f ? 'خايفة وتصيح' : 'خايف ويصيح') : DO[p.act || 'stand'][f]) + (p.act === 'raise' ? { well: ' بير', store: ' مخزن', wall: ' حائط', bridge: ' جسر' }[p.raising] : '') + ' هسه' : (f ? 'ماتت من ' : 'مات من ') + CAUSE[p.cause];
  $('doing').textContent = st + '.'; const bits = ['من ' + CLAN[p.clan]];
  if (p.mom) bits.push((f ? 'أمها ' : 'أمه ') + p.mom.name + (f ? ' وأبوها ' : ' وأبوه ') + p.dad.name); else bits.push('من الأوائل');
  if (p.spouse) bits.push((f ? 'زوجها ' : 'زوجته ') + p.spouse.name); else if (p.widowOf) bits.push((f ? 'أرملة ' : 'أرمل ') + p.widowOf.name);
  if (p.kids.length) bits.push((f ? 'أطفالها: ' : 'أطفاله: ') + list(p.kids)); if (p.gave) bits.push((f ? 'طعّمت' : 'طعّم') + ' أطفال ' + p.gave + ' مرة'); if (p.hits > .2) bits.push((f ? 'واجهت' : 'واجه') + ' الوحوش ' + Math.ceil(p.hits) + ' ثانية'); const own = [p.spear > 0 && 'رمح', p.hoe > 0 && 'مسحاة'].filter(Boolean).join(' و'); if (own) bits.push((f ? 'عدها ' : 'عده ') + own); if (p.built) bits.push((f ? 'حطّت ' : 'حطّ ') + p.built + ' قطع بالأبنية'); const jb = job(p); if (jb) { bits.push('صنعت' + (f ? 'ها: ' : 'ه: ') + SKILL[jb][f] + '، يتقن' + (f ? 'ها ' : 'ه ') + pct(p.skill[jb])); if (p.mom && (p.dad.craft || p.mom.craft)) { const D = p.dad.craft, M = p.mom.craft; bits.push('صنعة أهل' + (f ? 'ها: ' : 'ه: ') + [D && 'الأب ' + SKILL[D][0], M && 'الأم ' + SKILL[M][1]].filter(Boolean).join('، ') + (jb === D || jb === M ? ' (ورث' + (f ? 'ت' : '') + ' الصنعة)' : '')); } } if (p.lot2 !== undefined && W.plot[p.lot2] === p) bits.push((f ? 'عدها' : 'عده') + ' حقل من الحاكم، تربته أحسن ' + pct(W.soil[p.lot2])); if (p.serves && p.serves.alive && W.leads[p.clan] === p.serves) bits.push((f ? 'بنت ' : 'ابن ') + 'الحاكم ' + p.serves.name + '، ' + (f ? 'تجمع' : 'يجمع') + ' الجباية ' + (f ? 'وتلم' : 'ويلم') + ' الحرس وياه'); if (p.wages) bits.push((f ? 'استلمت' : 'استلم') + ' رواتب ' + p.wages + ' من أكل ونحاس'); if (p.gift && p.years >= 5) { const g = Object.keys(p.gift).reduce((a, b) => p.gift[b] > p.gift[a] ? b : a); bits.push('موهبت' + (f ? 'ها ب' : 'ه ب') + { farm: 'الزراعة', fight: 'الحراسة', build: 'البناء', gather: 'جمع الخشب والحجر', herd: 'الصيد', smith: 'الحدادة', fish: 'السمك' }[g]); } if (p === W.leads[p.clan]) bits.push(rankOf(p) + ' هسه، ' + (f ? 'وياها ' : 'وياه ') + p.back); else if (p.boss) bits.push((f ? 'توگف ويا ' : 'يوگف ويا ') + p.boss.name); { const near = p.bonds.filter(b => b.v > .25 && b.q.alive).sort((x, y) => y.v - x.v).slice(0, 3); if (near.length) bits.push((f ? 'الأقرب إلها: ' : 'الأقرب إله: ') + near.map(b => b.q.name).join('، ')); if (p.taught && p.taught.size) { const t = [...p.taught].sort((x, y) => y[1] - x[1]).slice(0, 2).map(z => z[0].name); bits.push((f ? 'تعلمت بالتقليد من ' : 'تعلم بالتقليد من ') + t.join(' و')); } if (p.mount) bits.push((f ? 'راكبة' : 'راكب') + (p.mount.boat ? ' زورق هسه' : ' حصان هسه')); } bits.push((f ? 'عدها ' : 'عده ') + coin(p.coins) + (p.soldN || p.bought ? '، ' + (f ? 'باعت ' : 'باع ') + p.soldN + ' و' + (f ? 'اشترت ' : 'اشترى ') + p.bought : '')); if (p.book) bits.push(p.book.own ? (f ? 'اشترت كتاب ' : 'اشترى كتاب ') + BOOK[p.book.trade] : (f ? 'ورثت علم كتاب ' : 'ورث علم كتاب ') + BOOK[p.book.trade] + ' من ' + p.book.from.name); if (p.net > 0) bits.push((f ? 'عدها' : 'عده') + ' شبك صيد'); if (p.from) bits.push((f ? 'ورثت ' : 'ورث ') + p.from.slice(-2).map(z => z.what.map(k => LEFT[k]).join(' و') + ' من ' + z.who.name).join('، ')); if (p.baby) bits.push((f ? 'شايلة ' : 'شايل ') + (p.baby.name || '') + ' على ظهر' + (f ? 'ها' : 'ه')); if (p.pieces) bits.push((f ? 'حرّكت ' : 'حرّك ') + p.pieces + ' قطعة'); if (p.traded) bits.push((f ? 'تبادلت ' : 'تبادل ') + p.traded + ' مرة'); if (p.skin > .08) bits.push((f ? 'شايلة' : 'شايل') + ' مي بالقربة ' + pct(p.skin / C.SKIN)); if (p.blessed) bits.push((f ? 'أخذت' : 'أخذ') + ' من المعبد ' + p.blessed + ' مرة'); if (p.offered) bits.push((f ? 'خلّت' : 'خلّى') + ' بالمعبد ' + p.offered + ' مرة'); if (p.hunted) bits.push((f ? 'صادت ' : 'صاد ') + p.hunted); if (p.tamed) bits.push((f ? 'ربّت ' : 'ربّى ') + p.tamed); if (p.inside && p.alive) bits.push('بالبيت هسه'); if (p.sown) bits.push((f ? 'زرعت ' : 'زرع ') + p.sown + ' مرة' + (p.seeds ? '، وعد' + (f ? 'ها ' : 'ه ') + p.seeds + ' بذور' : '')); if (p.carry) bits.push((f ? 'شايلة ' : 'شايل ') + p.carry + ' ثمر');
  if (p.lot2 !== undefined && W.deed) bits.push((f ? 'عدها' : 'عده') + ' حقل: ' + howGot(W.deed[p.lot2], p)); if (p.alive && W.leads[p.clan] === p) bits.push((f ? 'تفكيرها' : 'تفكيره') + ' هسه: ' + thinks(p)); else if (W.chest && W.chest[p.clan] && (W.chest[p.clan].escort || []).includes(p)) bits.push(f ? 'من حرس الحاكم' : 'من حرس الحاكم'); if (Math.abs(p.faith) > .2) bits.push(p.faith > 0 ? (f ? 'تحب الإيد اللي فوگ' : 'يحب الإيد اللي فوگ') : f ? 'تخاف من الإيد اللي فوگ' : 'يخاف من الإيد اللي فوگ'); if (royal(p)) bits.push('من عائلة الحاكم');
  $('family').innerHTML = bits.map(() => '<li></li>').join(''); bits.forEach((t, i) => $('family').children[i].textContent = t);
  $('needs').innerHTML = [['الماي', p.water, 'water'], ['الأكل', p.food, 'fruit'], ['الصحة', p.health, 'good'], ['النشاط', 1 - p.tired, 'soft']].map(q => `<div class="need"><span>${q[0]}</span><i><u style="width:${pct(q[1])};background:var(--${q[2]})"></u></i><span>${pct(q[1])}</span></div>`).join('');
  // the eye row reads right to left on this page, so index 0 (their left) is drawn last-first
  $('eyes').innerHTML = [['ماي', 'water', 0], ['ثمر', 'fruit', 7], ['ثلج', 'soft', 14], [p.years < C.ADULT ? (f ? 'أهلها' : 'أهله') : f ? 'رجال' : 'نساء', 'love', 33], ['أطفال', 'kid', 40], ['وحوش', 'foe', 56], ['صخر', 'soft', 66], ['بيوت', 'fruit', 73], ['حيوانات', 'good', 80], ['قائده', 'foe', 145], ['قرى ثانية', 'love', 173], ['أحصنة', 'good', 188], ['ناسه', 'kid', 197], ['بير', 'water', 105], ['مخزن', 'fruit', 112], ['المعبد', 'love', 119], ['جسر', 'soft', 126], ['عملات', 'fruit', 244], ['معادن', 'soft', 251], ['سمك', 'water', 258]].map(q => `<span>${q[0]}</span>` + [6, 5, 4, 3, 2, 1, 0].map(i => `<i><u style="background:var(--${q[1]});opacity:${p.alive ? p.inp[q[2] + i].toFixed(2) : 0}"></u></i>`).join('')).join('');
  $('follow').textContent = f ? 'تابعها بالكامرة' : 'تابعه بالكامرة';
}
$('follow').onclick = () => { follow = !follow; $('follow').setAttribute('aria-pressed', follow); if (follow) closeTo(); };
function closeTo() { const p = who, d = cam.position.clone().sub(ctl.target).setLength(26); d.y = Math.max(d.y, 14); ctl.target.set(p.x, 1 + lift(p.x, p.y), p.y); cam.position.copy(ctl.target).add(d); }
function wide() { follow = false; $('follow').setAttribute('aria-pressed', false); const a = cam.aspect; ctl.target.set(0, 0, a < 1 ? 0 : 2); const d = (a < 1 ? 138 : Math.max(82, 112 / Math.min(a, 1.4))) * 1.82; cam.position.set(0, d * .66, d * .75); }
$('home').onclick = wide; $('fresh').onclick = again;
$('speed').onclick = () => { speed = { 1: 3, 3: 10, 10: 30, 30: 1 }[speed]; $('speed').textContent = `السرعة ${speed}×`; };
$('pause').onclick = () => { paused = !paused; $('pause').textContent = paused ? 'كمّل' : 'وگّف'; $('pause').setAttribute('aria-pressed', paused); };
let hand = '';
const HAND = { food: 'أكل', tree: 'شجرة', rock: 'حجر', iron: 'حديد', silver: 'فضة', gold: 'ذهب', coin: 'عملة', well: 'بير', tool: 'رمح', animal: 'حيوان', horse: 'حصان', earth: 'تراب', beast: 'وحش', storm: 'عاصفة' };
$('hand').innerHTML = Object.keys(HAND).map(k => `<button data-k="${k}" aria-pressed="false">${HAND[k]}</button>`).join('');
let hintT; const hint = (t, gone) => { clearTimeout(hintT); $('hint').textContent = t; $('hint').hidden = !t; if (gone) hintT = setTimeout(() => hint(''), 4000); };
function hold(k) { hand = k; for (const b of $('hand').children) b.setAttribute('aria-pressed', b.dataset.k === k); hint(!k ? '' : k === 'tool' ? 'الرمح ينحط بالمعبد. دوس عليه' : 'دوس على الأرض وين تريد ال' + HAND[k]); }
$('hands').onclick = () => { const on = $('hand').hidden; $('hand').hidden = !on; $('hands').setAttribute('aria-pressed', on); if (!on) hold(''); else hint('اختار شي وبعدها دوس على الأرض، لو على المعبد حتى تخليه بيه'); };
$('hand').onclick = e => { const k = e.target.dataset.k; if (!k) return; if (k === 'storm') { Life.drop(W, 'storm', 0, 0); hold(''); hint('عاصفة من إيدك', true); } else hold(hand === k ? '' : k); };
const ray = new T.Raycaster();
function heapUp(x, z) { const k = Life.cell(W, x, z); if (Math.hypot(x, z) > C.LAND || W.lay[k] >= C.TOP) return false; if (++W.lay[k] >= 0) W.wet[k] = 0; W.kind[k] = 1; (W.given = W.given || new Set()).add(k); W.shape = 1; W.laid++; return true; }
function place(cx, cy) { ray.setFromCamera({ x: cx / lastW * 2 - 1, y: 1 - cy / lastH * 2 }, cam); const hit = ray.intersectObjects(shrine ? [floor, ...shrine.children.filter(o => !o.isInstancedMesh)] : [floor])[0]; if (!hit) return; const at = hit.object === floor ? hit.point : { x: W.temple.x, z: W.temple.y }, got = hand === 'earth' ? heapUp(at.x, at.z) : Life.drop(W, hand, at.x, at.z);
  if (got === 'temple') say('من إيدك: صار بالمعبد ' + { food: 'أكل', tree: 'خشب', rock: 'حجر', tool: 'رمح' }[hand]);
  else if (got) { say('من إيدك: نزل ' + HAND[hand]); if (hand === 'tree' || hand === 'rock') grove(W); } else hint(hand === 'tool' ? 'الرمح ينحط بالمعبد بس. دوس على المعبد' : hand === 'beast' ? 'هذا ورا الحائط. دوس جوه الأرض' : 'هنا ما يصير. دوس على الأرض الخضرة، بعيد عن المي'); }
{ let dx, dy; gl.domElement.addEventListener('pointerdown', e => { dx = e.clientX; dy = e.clientY; });
  gl.domElement.addEventListener('pointerup', e => { if (Math.hypot(e.clientX - dx, e.clientY - dy) > 9) return; const b = gl.domElement.getBoundingClientRect(); if (hand) return place(e.clientX - b.left, e.clientY - b.top); let m = 46, k = null; W.people.forEach(p => { const s = p.body && p.scr; if (s) { const d = Math.hypot(s.x - e.clientX + b.left, s.y - e.clientY + b.top); if (d < m) { m = d; k = p; } } }); if (k) { who = k; panel(); } }); }

/* ---------- chart: mean life of each whole generation ---------- */
let cx = null;
function chart() {
  const svg = $('chart').firstElementChild, w = svg.clientWidth, h = svg.clientHeight, H = hist(); if (!w) return; const l = 34, r = 14, t = 14, b = 26, top = Math.max(20, Math.ceil(Math.max(0, ...H.map(q => q.end)) / 10) * 10), n = Math.max(H.length, 10), X = g => l + (g - 1) / (n - 1) * (w - l - r), Y = v => h - b - v / top * (h - t - b);
  cx = { X, n, l, r, w }; let s = '';
  for (let v = 0; v <= top; v += top > 30 ? 20 : 10) s += `<line x1="${l}" x2="${w - r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${l - 8}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`;
  s += `<text x="${l}" y="${h - 6}">1</text><text x="${w - r}" y="${h - 6}" text-anchor="end">${n}</text><text x="${(l + w - r) / 2}" y="${h - 6}" text-anchor="middle">الدرس</text>`;
  s += `<line x1="${l}" x2="${w - r}" y1="${Y(20)}" y2="${Y(20)}" stroke="var(--soft)" stroke-dasharray="4 4"/><text x="${w - r}" y="${Y(20) - 7}" text-anchor="end">بالتعليم بدوا 20</text>`;
  if (H.length) { s += `<polyline fill="none" stroke="var(--water)" stroke-width="2" stroke-linejoin="round" points="${H.map(q => X(q.gen) + ',' + Y(q.end)).join(' ')}"/>`; const q = H[genNow - 1]; if (q) s += `<circle cx="${X(q.gen)}" cy="${Y(q.end)}" r="6" fill="var(--fruit)" stroke="var(--bg)" stroke-width="2"/>`; }
  svg.innerHTML = s + `<line id="cross" y1="${t}" y2="${h - b}" stroke="var(--ink)" visibility="hidden"/>`;
  const show = mode === 'live' ? H.filter(q => q.gen === 1 || q.gen % 10 === 0 || q.gen === H.length).slice(-14) : KEPT.map(g => H[g - 1]);
  const cell = (q, k) => q[k] === undefined ? '–' : q[k].toFixed(1); $('rows').innerHTML = show.map(q => '<tr><td>' + q.gen + '</td>' + ['end', 'kids', 'house', 'eaten', 'slain', 'sold', 'fished'].map(k => '<td>' + cell(q, k) + '</td>').join('') + '</tr>').join('');
}
$('chart').onpointermove = $('chart').onpointerdown = e => { const H = hist(); if (!cx || !H.length) return; const x = e.clientX - $('chart').getBoundingClientRect().left, g = Math.round(1 + (x - cx.l) / (cx.w - cx.l - cx.r) * (cx.n - 1)), q = H[Math.max(1, Math.min(H.length, g)) - 1], px = cx.X(q.gen), c = $('cross'), tip = $('tip'); c.setAttribute('x1', px); c.setAttribute('x2', px); c.setAttribute('visibility', 'visible'); tip.style.display = 'block'; tip.textContent = `الدرس ${q.gen}: ${q.end.toFixed(1)} عايشين`; tip.style.left = Math.max(0, Math.min(cx.w - tip.offsetWidth, px - tip.offsetWidth / 2)) + 'px'; };
$('chart').onpointerleave = () => { $('tip').style.display = 'none'; if ($('cross')) $('cross').setAttribute('visibility', 'hidden'); };

/* ---------- learning from zero on this device ---------- */
let wk = null;
const note = () => { const s = live || store.get(); $('live').textContent = wk ? 'وگّف التعليم' : s && s.gen ? 'كمّل من الدرس ' + s.gen : 'ابدي من الصفر'; $('live').setAttribute('aria-pressed', !!wk); $('wipe').hidden = !!wk || !s; };
function stopLive() { if (wk) { wk.terminate(); wk = null; } note(); }
function startLive() {
  const s = store.get(); live = s ? { hist: s.hist, gen: s.gen, best: null, first: true } : { hist: [], gen: 0, best: null, first: true };
  $('liveNote').textContent = 'أول درس شغال…';
  try { wk = new Worker('worker.js'); } catch (e) { $('liveNote').textContent = 'جهازك ما قبل يشغّل التعليم.'; return; }
  wk.onerror = () => { stopLive(); $('liveNote').textContent = 'صار خطأ بالتعليم وتوقف.'; };
  wk.onmessage = m => { const d = m.data; live.hist.push(d.st); live.gen = d.st.gen; live.best = d.best; if (d.save) store.set(Object.assign(d.save, { hist: live.hist }));
    $('liveNote').textContent = `خلص الدرس ${d.st.gen}: بقى ${d.st.end.toFixed(1)} نفر بكل أرض بعد 5 سنين، وانولد ${d.st.kids.toFixed(1)} طفل. دوس «أرض جديدة» وتشوف آخر جيل.`;
    if (live.first) { live.first = false; mode = 'live'; begin(live.gen, live.best); } else if (mode === 'live') chart();
    const go = () => { if (!wk) return; if (document.hidden) setTimeout(go, 1000); else wk.postMessage({}); }; go(); };
  wk.postMessage({ start: true, seed: Math.random() * 4294967296, saved: s }); note();
}
$('live').onclick = () => wk ? stopLive() : startLive();
$('wipe').onclick = () => { store.set(null); live = null; $('liveNote').textContent = ''; mode = 'ready'; begin(LAST, PEOPLE.keep[LAST]); startLive(); };

/* ---------- loop ---------- */
let lastW = 0, lastH = 0, tp = 0, tc = 0, last = 0; const v3 = new T.Vector3();
function fit() { const w = box.clientWidth, h = box.clientHeight; if (w === lastW && h === lastH) return; const first = !lastW; lastW = w; lastH = h; gl.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); if (first) wide(); chart(); }
function frame(ms) {
  const dt = Math.min(.1, (ms - last) / 1000 || 0); last = ms; fit();
  if (!paused) { acc += dt * speed; let n = 0; const t0 = performance.now(); while (acc >= C.DT && n++ < 60) { acc -= C.DT; tick(); if (performance.now() - t0 > 40) { acc = 0; break; } }
    if (!W.people.some(p => p.alive) || (mode === 'live' && W.t > C.ROUND * 2)) { endT += dt; if (endT > 5) again(); } }
  const u = Math.min(1, acc / C.DT), time = ms / 1000; for (const p of W.people) if (p.body && (!paused || !p.scr)) pose(p, u, time); drawWater(W, time); drawBeasts(u, time); drawPlaces(u, time, paused ? 0 : dt); if (ms - tc > 120) { tc = ms; if (treeKey(W) !== woodKey) grove(W); drawCrops(W); drawBorders(); }
  if (!who.body) who = W.people.find(p => p.alive && p.body) || W.people.find(p => p.body) || who;
  drawCries(time); drawRanks(); drawRoyal(time); while (crowns.length < W.leads.length) crowns.push(makeCrown(crowns.length)); crowns.forEach((m, c) => { const l = W.leads[c]; if (m.visible = !!(l && l.body && l.alive)) { m.position.copy(l.body.position); m.position.y += 2.15 * l.body.scale.y; { const r = Life.rank(W, l); m.scale.setScalar(r === -2 ? .6 : [.75, .9, 1.1, 1.35, 1.7][r] || .75); } m.rotation.y = time; } });
  const s = who; if (s.body) ring.visible = s.alive; ring.position.set(s.body.position.x, s.body.position.y + .14, s.body.position.z);
  if (follow && s.body) { const dx = s.body.position.x - ctl.target.x, dz = s.body.position.z - ctl.target.z, k = Math.min(1, dt * 4); ctl.target.x += dx * k; ctl.target.z += dz * k; cam.position.x += dx * k; cam.position.z += dz * k; }
  ctl.update(); gl.render(scene, cam); $('tags').classList.toggle('near', cam.position.distanceTo(ctl.target) < 45); $('tags').classList.toggle('many', W.people.length > 16);
  for (const p of W.people) { if (!p.body) continue; v3.copy(p.body.position); v3.y += .6 + 3.3 * p.body.scale.y / 1.6; v3.project(cam); const x = (v3.x + 1) / 2 * lastW, y = (1 - v3.y) / 2 * lastH, e = p.tag; p.scr = { x, y: y + 14 }; e.style.display = p.alive && v3.z < 1 ? '' : 'none'; e.style.transform = `translate(${x}px,${y}px) translateY(-100%)`; e.classList.toggle('on', p === who || p === W.leads[p.clan]); p.tu[0].style.transform = `scaleX(${p.water})`; p.tu[1].style.transform = `scaleX(${p.food})`; }
  if (ms - tp > 200) { tp = ms; panel(); }
}
window.__life = { cam, ctl, setSpeed: v => speed = v, get W() { return W; }, frame, tick };
begin(LAST, PEOPLE.keep[LAST]); note(); $('wait').remove(); gl.setAnimationLoop(frame);
}
