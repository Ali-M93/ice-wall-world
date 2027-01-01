# the king of fiends in two worlds: python3 dread.py DIR (folders dread-SEED with new1.txt old1.txt ... of the lab) ; one line a run, and sums
import sys, glob, re, json, os
S = {}
for f in sorted(glob.glob(sys.argv[1] + '/**/*.txt', recursive=True)):
    t = open(f).read(); k = re.sub(r'\d.*', '', os.path.basename(f)); ev = [l.split(' ', 2) for l in t.splitlines() if re.match(r'^\d+\.\d\d ', l)]
    n = lambda h: sum(1 for e in ev if e[1] == h); y = re.search(r'YEARS ([\d.]+).*?pop (\d+) > (\d+)', t); fd = re.search(r'"fiend":(\d+)', t); sl = re.search(r'slips (\d+)', t); war = [float(e[0]) for e in ev if e[1] == 'march']; raz = [float(e[0]) for e in ev if e[1] == 'razed']; dead = [float(e[0]) for e in ev if e[1] == 'dead']
    if not y: print(f, 'NO END', t[-200:]); continue
    ways = [json.loads(e[2].split('} army')[0] + '}').get('way') for e in ev if e[1] == 'march']; r = dict(years=float(y[1]), first=war[0] if war else 9, wars=len(war), razed=len(raz), flee=n('flee'), beaten=n('beaten'), bands=n('band'), king=len(dead), kills=int(fd[1]) if fd else 0, pop0=int(y[2]), pop=int(y[3]), hosts=n('host'), slips=int(sl[1]) if sl else 0)
    S.setdefault(k, []).append(r); print(f[-22:], ' '.join(f'{a}={b}' for a, b in r.items()), 'led', sum('"led":true' in e[2] for e in ev if e[1] == 'march'), ','.join(ways), 'dead at', dead)
for k, L in S.items(): print('==', k, len(L), ' '.join(f'{a}={sum(r[a] for r in L)/len(L):.2f}' for a in L[0]))
