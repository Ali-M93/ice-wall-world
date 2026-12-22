{
const $ = i => document.getElementById(i), T = THREE, C = Life.C, KEY = 'livingWorld.v1';
const NAMES = [['حيدر', 'كرار', 'مصطفى', 'يوسف', 'سجاد'], ['زينب', 'مريم', 'رقية', 'شهد', 'دعاء']];
const fmt = s => (s / 60 | 0) + ':' + String(s % 60 | 0).padStart(2, '0'), pct = v => Math.round(v * 100) + '%';
const CAUSE = { thirst: 'العطش', hunger: 'الجوع', cold: 'البرد' };

/* ---------- scene ---------- */
const box = $('scene'), gl = new T.WebGLRenderer({ antialias: true }); gl.setPixelRatio(Math.min(devicePixelRatio, 2));
gl.outputEncoding = T.sRGBEncoding; gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFSoftShadowMap; box.prepend(gl.domElement);
const scene = new T.Scene(); scene.background = new T.Color('#bfe0ee'); scene.fog = new T.Fog('#cfe8f2', 90, 190);
const cam = new T.PerspectiveCamera(42, 1, .5, 400), ctl = new T.OrbitControls(cam, gl.domElement);
ctl.enableDamping = true; ctl.maxPolarAngle = 1.42; ctl.minDistance = 7; ctl.maxDistance = 130;
scene.add(new T.HemisphereLight('#e8f6ff', '#6f8a55', .55));
const sun = new T.DirectionalLight('#fff0d2', .72); sun.position.set(35, 55, 20); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -42, right: 42, top: 42, bottom: -42, near: 5, far: 140 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .06; scene.add(sun);
const mat = (c, o) => new T.MeshLambertMaterial(Object.assign({ color: new T.Color(c).convertSRGBToLinear() }, o));
const dummy = new T.Object3D(), put = (m, i, x, y, z, sx, sy = sx, sz = sx, ry = 0, rx = 0) => { dummy.position.set(x, y, z); dummy.rotation.set(rx, ry, 0); dummy.scale.set(sx, sy, sz); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); };

{ // snow plain and ice wall: the same for every land
  const plain = new T.Mesh(new T.CircleGeometry(300, 48), mat('#eef6fa')); plain.rotation.x = -Math.PI / 2; plain.position.y = -.12; scene.add(plain);
  const n = 84, r = Life.rng(5), ice = new T.InstancedMesh(new T.CylinderGeometry(.62, 1, 1, 5), new T.MeshPhongMaterial({ color: new T.Color('#a9d8ec').convertSRGBToLinear(), flatShading: true, shininess: 70, specular: '#456' }), n * 2);
  for (let i = 0; i < n * 2; i++) { const back = i >= n, a = (i + r() * .5) / n * 6.283, h = back ? 6 + r() * 6 : 3 + r() * 3.5, R = C.WALL + (back ? 3.4 : 1.2) + r(); put(ice, i, Math.cos(a) * R, h / 2 - .2, Math.sin(a) * R, 2 + r() * .8, h, 1.7 + r() * .8, r() * 6); }
  ice.castShadow = ice.receiveShadow = true; scene.add(ice);
}
let land = null, fruits = null, water = null;
function paint(w) { // the ground seen from above, one picture
  const S = 1024, c = document.createElement('canvas'), g = c.getContext('2d'), k = S / (2 * C.WALL + 8), r = Life.rng(w.seed ^ 77), P = v => S / 2 + v * k; c.width = c.height = S;
  g.fillStyle = '#eef6fa'; g.fillRect(0, 0, S, S);
  const blob = (R, col) => { g.fillStyle = col; g.beginPath(); for (let i = 0; i <= 140; i++) { const a = i / 140 * 6.2832, q = R + Math.sin(a * 9 + 1) * .5 + Math.sin(a * 17) * .35; g.lineTo(P(Math.cos(a) * q), P(Math.sin(a) * q)); } g.fill(); };
  blob(C.LAND + 1.6, '#dbe6cf'); blob(C.LAND + .4, '#a9c47d'); blob(C.LAND - 1.6, '#86b35a');
  for (let i = 0; i < 900; i++) { const d = Math.sqrt(r()) * (C.LAND - 2), a = r() * 6.283; g.globalAlpha = .16; g.fillStyle = r() < .5 ? '#5f9440' : '#b2cf74'; g.beginPath(); g.ellipse(P(d * Math.cos(a)), P(d * Math.sin(a)), 4 + r() * 22, 3 + r() * 12, r() * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1;
  const line = (wd, col) => { g.strokeStyle = col; g.lineWidth = wd * k; g.lineCap = g.lineJoin = 'round'; g.beginPath(); for (const p of w.river) g.lineTo(P(p.x), P(p.y)); g.stroke(); };
  g.save(); g.beginPath(); g.arc(S / 2, S / 2, C.LAND * k, 0, 7); g.clip(); line(C.RIVER_W * 2 + 2.2, '#c9c385'); line(C.RIVER_W * 2 + 1, '#dccf9a'); g.restore();
  for (let i = 0; i < 260; i++) { const d = Math.sqrt(r()) * (C.LAND - 1.5), a = r() * 6.283, x = d * Math.cos(a), y = d * Math.sin(a); if (Life.riverDist(w, x, y) < 3) continue; g.fillStyle = ['#fff', '#ffe27a', '#f7b4c4'][i % 3]; g.beginPath(); g.arc(P(x), P(y), 1.5 + r(), 0, 7); g.fill(); }
  const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t;
}
function drawLand(w) {
  if (land) { scene.remove(land); land.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); }
  land = new T.Group(); const r = Life.rng(w.seed ^ 9), S = 2 * C.WALL + 8;
  const floor = new T.Mesh(new T.PlaneGeometry(S, S), new T.MeshLambertMaterial({ map: paint(w) })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; land.add(floor);
  const v = [], ix = [], R = w.river, z = R.length - 1, past = (a, b) => ({ x: a.x + (a.x - b.x) * 6, y: a.y + (a.y - b.y) * 6 });
  [past(R[0], R[1]), ...R, past(R[z], R[z - 1])].forEach((p, i, a) => { const q = a[Math.min(i + 1, a.length - 1)], o = a[Math.max(i - 1, 0)], dx = q.x - o.x, dy = q.y - o.y, l = Math.hypot(dx, dy), nx = -dy / l * C.RIVER_W, ny = dx / l * C.RIVER_W; v.push(p.x + nx, .05, p.y + ny, p.x - nx, .05, p.y - ny); if (i) { const k = i * 2; ix.push(k - 2, k - 1, k, k - 1, k + 1, k); } });
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals();
  land.add(new T.Mesh(g, new T.MeshPhongMaterial({ color: new T.Color('#2f93d6').convertSRGBToLinear(), side: T.DoubleSide, shininess: 90 })));
  water = new T.InstancedMesh(new T.PlaneGeometry(1.1, .1), new T.MeshBasicMaterial({ color: '#d6f0ff', transparent: true, opacity: .6 }), 60); water.frustumCulled = false; land.add(water);
  const n = w.trees.length, trunk = new T.InstancedMesh(new T.CylinderGeometry(.2, .34, 2.4, 7), mat('#7a5233'), n), leaf = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), mat('#ffffff'), n * 4);
  const col = new T.Color(); fruits = new T.InstancedMesh(new T.SphereGeometry(.27, 10, 8), mat('#f0481c'), n * C.FRUIT); fruits.frustumCulled = leaf.frustumCulled = trunk.frustumCulled = false;
  w.trees.forEach((t, i) => { const s = t.size; put(trunk, i, t.x, 1.2 * s, t.y, s, s, s); t.a = r() * 6;
    [[0, 3.5, 0, 1.45], [.95, 2.8, .3, 1.1], [-.75, 2.9, .65, 1.1], [-.1, 2.75, -.95, 1.1]].forEach((q, j) => { put(leaf, i * 4 + j, t.x + q[0] * s, q[1] * s, t.y + q[2] * s, q[3] * s, q[3] * s * .85, q[3] * s, r() * 6); leaf.setColorAt(i * 4 + j, col.setHSL(.27 + r() * .05, .5, .2 + r() * .08)); }); });
  trunk.castShadow = leaf.castShadow = true; land.add(trunk, leaf, fruits); scene.add(land);
}
function drawFruit(w) { w.trees.forEach((t, i) => { for (let f = 0; f < C.FRUIT; f++) { const a = t.a + f * 1.57; put(fruits, i * C.FRUIT + f, t.x + Math.cos(a) * 1.55 * t.size, 2.25 * t.size, t.y + Math.sin(a) * 1.55 * t.size, f < t.fruit ? 1 : 0); } }); fruits.instanceMatrix.needsUpdate = true; }
function drawWater(w, time) { const n = w.river.length - 2; for (let i = 0; i < 60; i++) { const s = (i * 7.31 + time * 1.3) % n, k = s | 0, u = s - k, a = w.river[k], b = w.river[k + 1], h = Math.atan2(b.y - a.y, b.x - a.x), o = ((i * 37 % 11) / 11 - .5) * 2.1; dummy.position.set(a.x + (b.x - a.x) * u - Math.sin(h) * o, .08, a.y + (b.y - a.y) * u + Math.cos(h) * o); dummy.rotation.set(-Math.PI / 2, 0, -h, 'XYZ'); dummy.scale.setScalar(Math.sin(s / n * Math.PI) > .05 ? 1 : 0); dummy.updateMatrix(); water.setMatrixAt(i, dummy.matrix); } water.instanceMatrix.needsUpdate = true; dummy.rotation.order = 'XYZ'; }

/* ---------- bodies (simple ones for now; the real walking body comes later) ---------- */
const mix = (a, b, u) => '#' + new T.Color(a).lerp(new T.Color(b), u).getHexString();
function makeBody(p) {
  const L = p.gene.look, f = p.sex, g = new T.Group(), skin = mat(mix('#f1c9a0', '#8a5530', L.skin)), hair = mat(mix('#191210', '#7b4a22', L.hair)), cloth = mat('#' + new T.Color().setHSL(f ? (.83 + L.cloth * .27) % 1 : .5 + L.cloth * .2, .55, .45).getHexString()), dark = mat('#3c3a45');
  const add = (geo, m, x, y, z, to = g) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; to.add(o); return o; };
  add(f ? new T.CylinderGeometry(.19, .4, .95, 10) : new T.CylinderGeometry(.29, .23, .75, 10), cloth, 0, f ? .98 : 1.1, 0);
  add(new T.SphereGeometry(.25, 14, 10), skin, 0, 1.72, 0); add(new T.SphereGeometry(.275, 14, 10), hair, -.06, 1.79, 0);
  if (f) add(new T.CylinderGeometry(.2, .24, .5, 8), hair, -.15, 1.5, 0); else add(new T.SphereGeometry(.17, 8, 6), hair, .1, 1.6, 0);
  for (const z of [-.09, .09]) add(new T.SphereGeometry(.035, 6, 5), dark, .23, 1.75, z);
  const limb = (x, y, z, len, th, m) => { const h = new T.Group(); h.position.set(x, y, z); add(new T.CylinderGeometry(th, th * .85, len, 7), m, 0, -len / 2, 0, h); g.add(h); return h; };
  g.legs = [limb(0, .75, -.13, .75, .1, f ? skin : dark), limb(0, .75, .13, .75, .1, f ? skin : dark)];
  g.arms = [limb(0, 1.42, -.32, .62, .075, skin), limb(0, 1.42, .32, .62, .075, skin)];
  g.bag = [0, 1, 2, 3].map(i => add(new T.SphereGeometry(.12, 8, 6), mat('#f0481c'), -.35, .95 + i * .2, i % 2 ? .08 : -.08));
  g.scale.setScalar(1.5 + L.tall * .25); return g;
}
const ring = new T.Mesh(new T.RingGeometry(.8, 1, 32), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .9, depthWrite: false })); ring.rotation.x = -Math.PI / 2; scene.add(ring);
function pose(p, u, time) {
  const b = p.body, x = p.px + (p.x - p.px) * u, z = p.py + (p.y - p.py) * u; b.position.set(x, 0, z);
  let dh = p.h - p.ph; if (dh > Math.PI) dh -= 6.2832; if (dh < -Math.PI) dh += 6.2832; b.rotation.set(0, -(p.ph + dh * u), 0);
  if (!p.alive) { p.fall = Math.min(1, (p.fall || 0) + .04); b.rotation.order = 'YXZ'; b.rotation.z = p.fall * 1.5; b.position.y = .25 * p.fall; return; }
  if (p.rd < C.RIVER_W) b.position.y = -.35;
  p.phase += p.v * .06; const sw = Math.sin(p.phase * 2.2) * Math.min(1, p.v / 1.5) * .75, up = p.act === 'pick' ? 2.7 : p.act === 'eat' ? 2.1 : 0, bow = p.act === 'drink' ? .75 : 0;
  b.legs[0].rotation.z = sw; b.legs[1].rotation.z = -sw; b.tilt = (b.tilt || 0) + (bow - (b.tilt || 0)) * .15; b.rotation.order = 'YXZ'; b.rotation.z = -b.tilt;
  b.arms.forEach((a, i) => { const go = up || (bow ? 1.3 : (i ? sw : -sw) * .8); a.rotation.z += (go - a.rotation.z) * .25; });
  b.bag.forEach((o, i) => o.visible = i < p.carry);
}

/* ---------- the running village ---------- */
let W, sel = 0, follow = false, speed = 1, paused = false, acc = 0, mode = 'ready', genNow, tags = [], endT = 0, live = null;
const store = { get() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }, set(v) { try { v ? localStorage.setItem(KEY, JSON.stringify(v)) : localStorage.removeItem(KEY); } catch (e) {} } };
const KEPT = Object.keys(PEOPLE.keep).map(Number), LAST = KEPT[KEPT.length - 1];
const hist = () => mode === 'live' && live ? live.hist : PEOPLE.hist;
function say(t) { const li = document.createElement('li'); li.textContent = fmt(W.t) + '  ' + t; $('log').prepend(li); while ($('log').children.length > 7) $('log').lastChild.remove(); }
function begin(gen, genes) {
  genNow = gen; if (W) for (const p of W.people) { scene.remove(p.body); p.body.traverse(o => { if (o.geometry) { o.geometry.dispose(); o.material.dispose(); } }); }
  W = Life.makeWorld(Math.random() * 4294967296); acc = 0; endT = 0; $('log').textContent = ''; drawLand(W); drawFruit(W);
  const c = [0, 0]; genes.map(Life.unpack).forEach(g => { const p = Life.addPerson(W, g); p.name = NAMES[g.sex][c[g.sex]++ % 5]; p.px = p.x; p.py = p.y; p.ph = p.h; p.phase = 0; p.body = makeBody(p); scene.add(p.body); });
  $('tags').innerHTML = W.people.map(p => `<div class="tag"><b>${p.name}</b><i><u></u></i><i><u></u></i></div>`).join(''); tags = [...$('tags').children];
  if (sel >= 10) sel = 0; say(gen === 1 ? 'أول جيل. ولا واحد يعرف شي.' : 'الجيل ' + gen + ' نزل على أرض ما شايفها قبل.'); gens(); panel(true); chart();
}
function tick() {
  for (const p of W.people) { p.px = p.x; p.py = p.y; p.ph = p.h; p.was = p.alive; }
  const tot = W.trees.reduce((a, t) => a + t.fruit, 0); Life.step(W);
  if (W.trees.reduce((a, t) => a + t.fruit, 0) !== tot) drawFruit(W);
  for (const p of W.people) { const f = p.sex; if (!p.was) continue;
    if (!p.d1 && p.drank > .05) { p.d1 = 1; say(p.name + (f ? ' لگت الماي وشربت.' : ' لگى الماي وشرب.')); }
    if (!p.e1 && p.ate) { p.e1 = 1; say(p.name + (f ? ' گطفت ثمر وأكلت.' : ' گطف ثمر وأكل.')); }
    if (!p.alive) say(p.name + (f ? ' ماتت من ' : ' مات من ') + CAUSE[p.cause] + '.'); }
}
const again = () => mode === 'live' && live && live.best ? begin(live.gen, live.best) : begin(genNow, PEOPLE.keep[genNow] || PEOPLE.keep[LAST]);

/* ---------- panel ---------- */
function gens() {
  $('gens').innerHTML = mode === 'live' ? `<button aria-pressed="true">ناسك، الجيل ${genNow}</button><button data-g="${LAST}">ارجع للي متعلمين</button>` : KEPT.map(g => `<button data-g="${g}" aria-pressed="${g === genNow}">${g}</button>`).join('');
}
$('gens').onclick = e => { const g = +e.target.dataset.g; if (g) { stopLive(); mode = 'ready'; begin(g, PEOPLE.keep[g]); } };
const DO = { walk: ['يمشي', 'تمشي'], stand: ['واگف', 'واگفة'], drink: ['يشرب', 'تشرب'], pick: ['يگطف ثمر', 'تگطف ثمر'], eat: ['ياكل', 'تاكل'] };
function panel(full) {
  const p = W.people[sel], f = p.sex, n = W.people.filter(q => q.alive).length, h = hist()[genNow - 1];
  $('alive').textContent = n + ' من 10'; $('clock').textContent = fmt(W.t); $('life').textContent = h ? Math.round(h.life) + ' ثانية' : ''; $('now').textContent = `الجيل ${genNow}، ${n} عايشين`;
  $('who').textContent = p.name; $('doing').textContent = p.alive ? `${DO[p.act || 'stand'][f]} هسه. ${f ? 'شايلة' : 'شايل'} ${p.carry} ثمر، و${f ? 'أكلت' : 'أكل'} ${p.ate}.` : `${f ? 'ماتت' : 'مات'} من ${CAUSE[p.cause]} بعد ${fmt(p.age)}.`;
  $('needs').innerHTML = [['الماي', p.water, 'water'], ['الأكل', p.food, 'fruit'], ['الصحة', p.health, 'good']].map(q => `<div class="need"><span>${q[0]}</span><i><u style="width:${pct(q[1])};background:var(--${q[2]})"></u></i><span>${pct(q[1])}</span></div>`).join('');
  // the eye row reads right to left on this page, so index 0 (their left) is drawn last-first
  $('eyes').innerHTML = [['ماي', 'water'], ['ثمر', 'fruit'], ['ثلج', 'soft']].map((q, k) => `<span>${q[0]}</span>` + [6, 5, 4, 3, 2, 1, 0].map(i => `<i><u style="background:var(--${q[1]});opacity:${p.alive ? p.inp[k * 7 + i].toFixed(2) : 0}"></u></i>`).join('')).join('');
  $('follow').textContent = f ? 'تابعها بالكامرة' : 'تابعه بالكامرة';
}
$('follow').onclick = () => { follow = !follow; $('follow').setAttribute('aria-pressed', follow); if (follow) closeTo(); };
function closeTo() { const p = W.people[sel], d = cam.position.clone().sub(ctl.target).setLength(26); d.y = Math.max(d.y, 14); ctl.target.set(p.x, 1, p.y); cam.position.copy(ctl.target).add(d); }
function wide() { follow = false; $('follow').setAttribute('aria-pressed', false); const a = cam.aspect; ctl.target.set(0, 0, a < 1 ? 0 : 2); const d = a < 1 ? 104 : Math.max(62, 84 / Math.min(a, 1.4)); cam.position.set(0, d * .66, d * .75); }
$('home').onclick = wide; $('fresh').onclick = again;
$('speed').onclick = () => { speed = { 1: 3, 3: 10, 10: 1 }[speed]; $('speed').textContent = `السرعة ${speed}×`; };
$('pause').onclick = () => { paused = !paused; $('pause').textContent = paused ? 'كمّل' : 'وگّف'; $('pause').setAttribute('aria-pressed', paused); };
{ let dx, dy; gl.domElement.addEventListener('pointerdown', e => { dx = e.clientX; dy = e.clientY; });
  gl.domElement.addEventListener('pointerup', e => { if (Math.hypot(e.clientX - dx, e.clientY - dy) > 9) return; const b = gl.domElement.getBoundingClientRect(); let m = 46, k = -1; W.people.forEach((p, i) => { const s = p.scr; if (s) { const d = Math.hypot(s.x - e.clientX + b.left, s.y - e.clientY + b.top); if (d < m) { m = d; k = i; } } }); if (k >= 0) { sel = k; panel(true); } }); }

/* ---------- chart: mean life of each whole generation ---------- */
let cx = null;
function chart() {
  const svg = $('chart').firstElementChild, w = svg.clientWidth, h = svg.clientHeight, H = hist(); if (!w) return; const l = 40, r = 14, t = 14, b = 26, n = Math.max(H.length, 10), X = g => l + (g - 1) / (n - 1) * (w - l - r), Y = v => h - b - v / C.ROUND * (h - t - b);
  cx = { X, n, l, r, w }; let s = '';
  for (const v of [0, 100, 200, 300]) s += `<line x1="${l}" x2="${w - r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${l - 8}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`;
  s += `<text x="${l}" y="${h - 6}">1</text><text x="${w - r}" y="${h - 6}" text-anchor="end">${n}</text><text x="${(l + w - r) / 2}" y="${h - 6}" text-anchor="middle">الجيل</text>`;
  s += `<line x1="${l}" x2="${w - r}" y1="${Y(PEOPLE.still)}" y2="${Y(PEOPLE.still)}" stroke="var(--soft)" stroke-dasharray="4 4"/><text x="${w - r}" y="${Y(PEOPLE.still) + 17}" text-anchor="end">اللي يبقى واگف: ${Math.round(PEOPLE.still)} ثانية</text>`;
  if (H.length) { s += `<polyline fill="none" stroke="var(--water)" stroke-width="2" stroke-linejoin="round" points="${H.map(q => X(q.gen) + ',' + Y(q.life)).join(' ')}"/>`; const q = H[genNow - 1]; if (q) s += `<circle cx="${X(q.gen)}" cy="${Y(q.life)}" r="6" fill="var(--fruit)" stroke="var(--bg)" stroke-width="2"/>`; }
  svg.innerHTML = s + `<line id="cross" y1="${t}" y2="${h - b}" stroke="var(--ink)" visibility="hidden"/>`;
  const show = mode === 'live' ? H.filter(q => q.gen === 1 || q.gen % 10 === 0 || q.gen === H.length).slice(-14) : KEPT.map(g => H[g - 1]);
  $('rows').innerHTML = show.map(q => `<tr><td>${q.gen}</td><td>${Math.round(q.life)} ث</td><td>${pct(q.drank)}</td><td>${pct(q.ate)}</td><td>${pct(q.lived)}</td></tr>`).join('');
}
$('chart').onpointermove = $('chart').onpointerdown = e => { const H = hist(); if (!cx || !H.length) return; const x = e.clientX - $('chart').getBoundingClientRect().left, g = Math.round(1 + (x - cx.l) / (cx.w - cx.l - cx.r) * (cx.n - 1)), q = H[Math.max(1, Math.min(H.length, g)) - 1], px = cx.X(q.gen), c = $('cross'), tip = $('tip'); c.setAttribute('x1', px); c.setAttribute('x2', px); c.setAttribute('visibility', 'visible'); tip.style.display = 'block'; tip.textContent = `الجيل ${q.gen}: ${Math.round(q.life)} ثانية`; tip.style.left = Math.max(0, Math.min(cx.w - tip.offsetWidth, px - tip.offsetWidth / 2)) + 'px'; };
$('chart').onpointerleave = () => { $('tip').style.display = 'none'; if ($('cross')) $('cross').setAttribute('visibility', 'hidden'); };

/* ---------- learning from zero on this device ---------- */
let wk = null;
const note = () => { const s = live || store.get(); $('live').textContent = wk ? 'وگّف التعليم' : s && s.gen ? 'كمّل من الجيل ' + s.gen : 'ابدي من الصفر'; $('live').setAttribute('aria-pressed', !!wk); $('wipe').hidden = !!wk || !s; };
function stopLive() { if (wk) { wk.terminate(); wk = null; } note(); }
function startLive() {
  const s = store.get(); live = s ? { hist: s.hist, gen: s.gen, best: null, first: true } : { hist: [], gen: 0, best: null, first: true };
  $('liveNote').textContent = 'أول جيل دا يعيش…';
  try { wk = new Worker('worker.js'); } catch (e) { $('liveNote').textContent = 'جهازك ما قبل يشغّل التعليم.'; return; }
  wk.onerror = () => { stopLive(); $('liveNote').textContent = 'صار خطأ بالتعليم وتوقف.'; };
  wk.onmessage = m => { const d = m.data; live.hist.push(d.st); live.gen = d.st.gen; live.best = d.best; if (d.save) store.set(Object.assign(d.save, { hist: live.hist }));
    $('liveNote').textContent = `خلص الجيل ${d.st.gen}: عاشوا ${Math.round(d.st.life)} ثانية بالمعدل، و${pct(d.st.lived)} كملوا الخمس دقايق. دوس «أرض جديدة» وتشوف آخر جيل.`;
    if (live.first) { live.first = false; mode = 'live'; begin(live.gen, live.best); } else if (mode === 'live') chart();
    const go = () => { if (!wk) return; if (document.hidden) setTimeout(go, 1000); else wk.postMessage({}); }; go(); };
  wk.postMessage({ start: true, seed: Math.random() * 4294967296, saved: s }); note();
}
$('live').onclick = () => wk ? stopLive() : startLive();
$('wipe').onclick = () => { store.set(null); live = null; $('liveNote').textContent = ''; mode = 'ready'; begin(LAST, PEOPLE.keep[LAST]); startLive(); };

/* ---------- loop ---------- */
let lastW = 0, lastH = 0, tp = 0, last = 0; const v3 = new T.Vector3();
function fit() { const w = box.clientWidth, h = box.clientHeight; if (w === lastW && h === lastH) return; const first = !lastW; lastW = w; lastH = h; gl.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); if (first) wide(); chart(); }
function frame(ms) {
  const dt = Math.min(.1, (ms - last) / 1000 || 0); last = ms; fit();
  if (!paused) { acc += dt * speed; let n = 0; while (acc >= C.DT && n++ < 20) { acc -= C.DT; tick(); } if (n >= 20) acc = 0;
    if (!W.people.some(p => p.alive) || (mode === 'live' && W.t > C.ROUND)) { endT += dt; if (endT > 5) again(); } }
  const u = Math.min(1, acc / C.DT), time = ms / 1000; for (const p of W.people) if (!paused || !p.scr) pose(p, u, time); drawWater(W, time);
  const s = W.people[sel]; ring.visible = s.alive; ring.position.set(s.body.position.x, .12, s.body.position.z);
  if (follow) { const dx = s.body.position.x - ctl.target.x, dz = s.body.position.z - ctl.target.z, k = Math.min(1, dt * 4); ctl.target.x += dx * k; ctl.target.z += dz * k; cam.position.x += dx * k; cam.position.z += dz * k; }
  ctl.update(); gl.render(scene, cam); $('tags').classList.toggle('near', cam.position.distanceTo(ctl.target) < 45);
  W.people.forEach((p, i) => { v3.copy(p.body.position); v3.y += 3.9; v3.project(cam); const x = (v3.x + 1) / 2 * lastW, y = (1 - v3.y) / 2 * lastH, e = tags[i]; p.scr = { x, y: y + 14 }; e.style.display = p.alive && v3.z < 1 ? '' : 'none'; e.style.transform = `translate(${x}px,${y}px) translateY(-100%)`; e.classList.toggle('on', i === sel); const b = e.querySelectorAll('u'); b[0].style.transform = `scaleX(${p.water})`; b[1].style.transform = `scaleX(${p.food})`; });
  if (ms - tp > 200) { tp = ms; panel(); }
}
window.__life = { get W() { return W; }, frame, tick };
begin(LAST, PEOPLE.keep[LAST]); note(); $('wait').remove(); gl.setAnimationLoop(frame);
}
