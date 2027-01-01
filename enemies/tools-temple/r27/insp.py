d='/home/user/ice-wall-world/enemies/'
s=open(d+'page.js').read(); b=open('/home/user/p/r27/page.js').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
r("function kin26Page(V, force) {",b+"function kin26Page(V, force) {")
r("flag = c => { const m = master(c); return","flag = c => { if (famTown(c)) return FAM27.cloth; const m = master(c); return")
r("function mark(c, x, y, z, s) { ","function mark(c, x, y, z, s) { if (famTown(c)) return famMark(x, y, z, s); ")
r("function banner(c) { const m = merge([[new T.CylinderGeometry(.06, .06, 5.6, 6), '#80552f', 1.9, 2.8, 1.9], [new T.BoxGeometry(1.3, .8, .06), flag(c), 2.55, 5.1, 1.9], ...(isTemple(c) ?","function banner(c, fam) { const big = fam || famTown(c), m = merge([[new T.CylinderGeometry(.06, .06, 5.6, 6), '#80552f', 1.9, 2.8, 1.9], ...(big ? [[new T.BoxGeometry(1.66, 1.16, .05), FAM27.gold, 2.7, 4.98, 1.9], [new T.BoxGeometry(1.5, 1, .065), FAM27.cloth, 2.7, 4.98, 1.9]] : [[new T.BoxGeometry(1.3, .8, .06), flag(c), 2.55, 5.1, 1.9]]), ...(big ? famMark(2.7, 4.98, .05, .38) : isTemple(c) ?")
r("const b = banner(h.by.clan); if (g.wide)","const b = banner(h.by.clan, famOf(h.by)); if (g.wide)")
r("b.position.set(g.wide[0] - 1.9, 0, g.wide[1] - 1.9); g.add(b);","b.position.set(g.wide[0] - 1.9, 0, g.wide[1] - 1.9); if (famTown(h.by.clan)) b.scale.setScalar(.72); g.add(b);")
r("rampS = inst([box3(.8, 1.5, 1.72,","rampS = inst([box3(.8, 1.5, 1.72,"); r("...toothed(1.7, 1.95, .3, 2)]); rampW","...toothed(1.7, 1.95, .3, 2)]); rampS.material = rampS.material.clone(); rampS.setColorAt(0, tint.set('#ffffff')); rampW")
r("for (const S of A) { let g = shrines3.get(S); if (!g) {","for (const S of A) { if (S.hearth27) continue; let g = shrines3.get(S); if (!g) {")
r("tint.set(C.IRAQ && Life.madeOf(q) === 2 ? '#ffae70' : '#ffffff')","tint.set(famTown(q.ring) ? '#ffcf9a' : C.IRAQ && Life.madeOf(q) === 2 ? '#ffae70' : '#ffffff')")
r("drawShrines(time); drawFigures();","drawShrines(time); drawRound27(); drawFam27(performance.now()); drawFigures();")
r("if (e.k === 'kin26') kinNews(e, a, b);","if (e.k === 'kin26') kinNews(e, a, b); if (e.k === 'round27') round27News(e, a);")
r("if (!Z) return paint14([['p', 'ماكو شي هسه.']], V, force);","if (!Z) return paint14([['p', 'ماكو شي هسه.']], V, force); { const t = W.led && round27Line(W.led.p.clan); if (t) p1(t); const V7 = W.led && Life.view27(W, W.led.p.clan), h7 = V7 && V7.home && V7.home[0] < 1 && V7.home[1] && V7.home[2] === W.led.p && !W.led.p.rob && W.home[W.led.p.clan].round27.heart; if (h7) { const g = line(); g('🏠 ابني بيتي بنص القرية', () => { Life.order(W, 'house', h7.x, h7.y, h7); say1('رايح يبني بيته. يجيب الخشب والحجر ويبني، والبيت بيتك: تگدر تكبّره وتغيّر شكله من «طوّر بيتي».'); }); } }")
i=s.index("already: 'هذا صاير أصلاً'"); s=s[:i]+"robin27: 'قرية عائلة روبن ما تبني معبد. روبن يحس المعبد ما حمى أمه ولا عالجها، ويتجمعون يم الحوض بدله', "+s[i:]
r("  if (h.plan) return makePlan(h);","  if (h.plan) return h.heart27 !== undefined ? heart27Home(makePlan(h)) : makePlan(h);")
r("    if (e.k === 'hall') say(","    if (e.k === 'hall' && !(W.halls[e.clan] && W.halls[e.clan].heart27 !== undefined)) say(")
r("  if (e.k === 'hall') tell(","  if (e.k === 'hall' && !(W.halls[e.clan] && W.halls[e.clan].heart27 !== undefined)) tell(")
r("$('hall' + c).textContent = H ? ","$('hall' + c).textContent = H && H.heart27 !== undefined ? (Life.whole(H) ? 'بيت ' : 'مكان بيت ') + ((H.fam || H.by) ? (H.fam || H.by).name : 'العائلة') + ' بنص القرية، بدل القلعة' : H ? ")
r("far: q => GEN14(q, 'بعده متردد'","creed: q => GEN14(q, 'يحس إنك عايفه', 'تعرف سرك بس تحس إنك عايفها. ارجعلها واگعد وياها'), far: q => GEN14(q, 'بعده متردد'")
open(d+'page.js','w').write(s)
h=open(d+'index.html').read()
a='.tag i{display:block;'; assert h.count(a)==1; h=h.replace(a,'.tag.fam b{background:#3a1470f2;color:#ffd95e;box-shadow:0 0 0 1.5px #ffcf3f}'+a)
a='<li>روبن ما يختال أهله:'; assert h.count(a)==1
h=h.replace(a,'<li>🏛 القرية المدورة: القرية اللي يأسسها روبن ويا عائلته بس تنبني بمخطط: بيت روبن بالنص بدل القلعة (هو يبنيه بإيده من زر «العائلة» ويكبّره من «طوّر بيتي»، وإذا عافه سنة يكملوه أهله)، أربع طرق، وبيوت بدوائر تباوع على النص، وسور حجر مدور بأربع أبواب. هم يجيبون كل حجارة بإيدهم. من يكثرون وتمتلي البيوت ويكمل السور، يتوسع لدائرة أكبر (لحد 3 إذا الأرض تكفي)، وتزيد الزينة: حوض، نخل، أقواس، فوانيس، قبة، وورد. باقي القرى تبني على راحتها.</li><li>قرية عائلة روبن ما بيها معبد، لأن روبن يحس المعبد ما حمى أمه ولا عالجها. يتجمعون المسا يم الحوض، وياخذون نفس راحة المعبد وصحته وفايدته بالزرع من أول يوم.</li><li>علم العائلة بنفسجي ليلي وذهبي: دائرة يمر بيها سهم. وشاحهم واسمهم بنفس اللون وين ما چانوا، بس إنت تعرف معناه. باقي القرى ما تدري.</li>'+a)
open(d+'index.html','w').write(h)
