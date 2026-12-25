# python3 bank/build.py <bank.json> <out folder> [source folder] : the page of the living world (life/), or of the peoples (their enemies/ folder), with the bank in it
import json, re, sys, os, shutil, subprocess
here = os.path.dirname(os.path.abspath(__file__)); bank, out = sys.argv[1:3]; life = (sys.argv[3] if len(sys.argv) > 3 else here + '/../life') + '/'; peoples = 'الشعوب المتجاورة' in open(life + 'index.html').read(); os.makedirs(out, exist_ok=True)
for f in ('people.js', 'worker.js') + (('keep.js',) if os.path.exists(life + 'keep.js') else ()): shutil.copy(life + f, out)
subprocess.run([sys.executable, here + '/patch.py', life + 'sim.js', out + '/sim.js'], check=True)
for f in ('mind.js', 'home.js', 'ui.js'): shutil.copy(here + '/' + f, out)
b = json.load(open(bank)); b['gone'] = b['gone'][-50:]; b.pop('pool', None)
for m in b['minds']: m.pop('b', None)
open(out + '/bank.js', 'w').write('// made by bank/build.py from the bank after round %d\nconst BANK=%s;\n' % (b['round'], json.dumps(b, ensure_ascii=False, separators=(',', ':'))))
def put(s, a, b):
    assert s.count(a) == 1, (s.count(a), a); return s.replace(a, b)
p = open(life + 'page.js').read()
p = put(p, "W = Life.makeWorld(Math.random() * 4294967296);", "W = Life.makeWorld(Math.random() * 4294967296); Minds.land(W, gen === LAST && mode !== 'live');")
p = put(p, "Life.step(W);", "Life.step(W); Minds.tick();")
p = put(p, "if (ms - tp > 200) { tp = ms; panel(); }", "if (ms - tp > 200) { tp = ms; panel(); Minds.panel(who); }")
line = re.findall(r"^begin\(LAST, PEOPLE\.keep\[LAST\]\); note\(\);.*gl\.setAnimationLoop\(frame\);.*$", p, re.M); assert len(line) == 1, line
p = put(p, line[0], 'Minds.ready.then(() => { ' + line[0] + ' });')
if 'function reopen(w, s)' in p: p = put(p, "W = Life.wake(w, Life.rng(s.seed));", "W = Life.wake(w, Life.rng(s.seed)); Minds.resume(W);") # the land kept from the last visit
open(out + '/page.js', 'w').write(p)
h = open(life + 'index.html').read()
if not peoples: h = put(h, '<title>أرض الثلج: عالم العيشة</title>', '<title>أرض الثلج: بنك العقول</title>')
if not peoples: h = re.sub(r'<meta name="claude:search" content="[^"]*">', '<meta name="claude:search" content="A 3D life simulation in Iraqi Arabic where every villager is born with a numbered, named mind drawn from a bank of minds. Tap anyone to see their mind, how many lives it lived and what it is good at; lead someone and their mind learns from you. What minds learn is kept for the next game. A round green land with rivers inside an ice wall.">', h)
h = put(h, '<p id="doing"></p>', '<p id="doing"></p><div id="mind" role="note"></div>')
import base64
loves = any(any(base64.b64decode(m['d'] + '==')[441:]) for m in b['minds']) # a bank from before the leanings has none to tell of
section = '''<section id="bank"><h2>بنك العقول</h2><p class="soft">كل واحد ينولد ياخذ عقل عشوائي من البنك. شكله وموهبته وصنعته من أهله، ويتربى يمهم ويقلدهم. @LOVE@الصنعة اللي عاش بيها قبل يتعلمها أسرع، ومن حكم قبل يتذكر شلون حكم. اللي يتعلمه بحياته يرجع لعقله، ومن ينولد بيه أحد مرة ثانية يكون متغيّر. وإذا تحكمت بواحد، عقله يتعلم منك.</p>
<div class="stat"><div><b id="bankN"></b>عقل بالبنك</div><div><b id="bankL"></b>حياة عاشوها</div><div><b id="bankH"></b>حياة بألعابك</div><div><b id="bankG"></b>أراضي لعبتها</div></div><p class="soft" id="bankS" role="status" style="margin-top:8px"></p>
<form id="bankFind"><label for="bankQ">دوّر على عقل برقمه</label><input id="bankQ" inputmode="numeric" autocomplete="off" placeholder="مثلاً 27"><button>شوفه</button></form><div id="bankOne"></div></section>
<section><h2>شعوب البنك</h2><p class="soft">البنك بعد <span id="bankR"></span> جولة. كل شعب ينجح بطريقته، حتى ما يصيرون كلهم متشابهين.</p><table><thead><tr><th>الشعب</th><th>عقوله</th><th>أبرزهم</th></tr></thead><tbody id="bankF"></tbody></table>
<h2 style="margin-top:20px">أغرب حيوات انعاشت</h2><ul id="bankO"></ul></section>'''.replace('@LOVE@', 'كل عقل يميل لصنايع، و' if loves else '')
# among the peoples the war comes first on the page, and the bank last
h = put(h, '</main>', section + '</main>') if peoples else put(h, '<main>', '<main>' + section)
h = put(h, '</style>', '''#mind{margin:0 0 12px}#mind:not(:empty),#bankOne:not(:empty){background:var(--fill);border-radius:12px;padding:10px 14px}#mind p,#bankOne p{margin:4px 0 0}#bankOne button{margin-top:8px;background:var(--ink);color:var(--bg)}#bankOne button:disabled{opacity:.6}
#bankFind{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0}#bankFind label{flex-basis:100%;font-weight:600}#bankQ{font:16px "IBM Plex Sans Arabic",Tahoma,sans-serif;min-height:44px;width:9em;padding:0 12px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink)}#bankO{list-style:none;padding:0;margin:0}#bankO li{padding:6px 0;border-bottom:1px solid var(--line)}#bankF button,#bankO button{font-size:15px;padding:0 10px}
</style>''')
h = put(h, '<script src="page.js"></script>', '<script src="mind.js"></script><script src="bank.js"></script><script src="home.js"></script><script src="ui.js"></script><script src="page.js"></script>')
open(out + '/index.html', 'w').write(h); print({f: os.path.getsize(out + '/' + f) for f in os.listdir(out)})
