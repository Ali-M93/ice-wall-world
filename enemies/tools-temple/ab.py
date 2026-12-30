import subprocess,json,re,sys
from concurrent.futures import ThreadPoolExecutor
R='repos/Ali-M93/ice-wall-world/actions/'
J=[j for j in json.loads(subprocess.run(['gh','api',R+f'runs/{sys.argv[1]}/jobs?per_page=40'],capture_output=True,text=True).stdout)['jobs'] if j['name'].startswith('ab')]
L=list(ThreadPoolExecutor(8).map(lambda j:subprocess.run(['gh','api',R+f"jobs/{j['id']}/logs"],capture_output=True,text=True).stdout,J))
rows={}
for l in L:
    for m in re.finditer(r'(s\d+)_11 (\w+) (R\d) pop (\d+) > (\d+) hungry% ([\d.]+) starving% ([\d.]+) farm% (\d+) .*?dead (\{.*?\}) born (\d+) .*?stored ([\d.]+) .*?slips (\d+)',l):
        d=json.loads(m[9]); rows.setdefault((m[1],m[3]),{})[m[2]]=dict(pop=int(m[5]),hungry=float(m[6]),starving=float(m[7]),farm=int(m[8]),born=int(m[10]),stored=float(m[11]),slips=int(m[12]),dhunger=d.get('hunger',0),denemy=d.get('enemy',0),dall=sum(d.values()))
P=[r for r in rows.values() if len(r)==2]; print(len(P),'pairs')
if not P: print(L[0][-1800:]); sys.exit()
for k in P[0]['new']:
    x=[r['new'][k]-r['base'][k] for r in P]; n=len(x); m=sum(x)/n; print(k.ljust(9),*[f"{sum(r[a][k] for r in P)/n:8.2f}" for a in('base','new')],f"diff {m:6.2f} se {(sum((a-m)**2 for a in x)/(n-1)/n)**.5:.2f}")
