# python3 bank/patch.py <sim.js> <out sim.js> : the few places where the bank reaches into the world. Works for life/sim.js and enemies/sim.js alike; run again on one already patched it changes nothing.
#  hook.mind  whoever is born gets a mind out of the bank          hook.born  what this mind brings along (leanings, craft of former lives, ways of ruling)
#  hook.led   being led teaches                                      p.lean    how drawn one is to each craft, when choosing a trade
import sys, re
s = open(sys.argv[1]).read()
def put(mark, a, b):
    global s
    if mark in s: return
    assert s.count(a) == 1, (s.count(a), a); s = s.replace(a, b)
put('hook = { act: null, mind: null, led: null, born: null }', re.search(r'hook = \{ act: null[^}]*\}', s)[0], 'hook = { act: null, mind: null, led: null, born: null }')
put('hook.mind(r, dad, mom)', '  const w = new Float32Array(NW), big = r() < .15', "  if (hook.mind) { const m = hook.mind(r, dad, mom); if (m) { const look = {}; for (const k in dad.look) look[k] = clamp((r() < .5 ? dad : mom).look[k] + r.n() * .04, 0, 1); return { ...m, sex, look }; } } // whoever is born here gets a mind out of the bank (bank/mind.js); looks, talents, craft and courage still come from the parents\n  const w = new Float32Array(NW), big = r() < .15")
put('hook.born(p)', 'w.people.push(p); return p;', 'w.people.push(p); if (hook.born) hook.born(p); return p;')
put('p.lean[k]', '(p.craft === k ? C.HOLDS : 0); if (v > m)', '(p.craft === k ? C.HOLDS : 0) + (p.lean ? p.lean[k] || 0 : 0); if (v > m)')
if 'hook.led(p, a)' not in s:
    m = re.findall(r'const a = mine \? \(?(?:p\.a = )?lead\(w, p, dt\)[^;]*;', s); assert len(m) == 1, m; s = s.replace(m[0], m[0] + ' if (mine && hook.led && w.n % 5 === 0) hook.led(p, a);')
open(sys.argv[2], 'w').write(s)
