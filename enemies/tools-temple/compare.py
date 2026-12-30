import subprocess,json,sys,re
from concurrent.futures import ThreadPoolExecutor
R='repos/Ali-M93/ice-wall-world/actions/'
def jobs(r): return json.loads(subprocess.run(['gh','api',R+f'runs/{r}/jobs?per_page=40'],capture_output=True,text=True).stdout)['jobs']
def one(j):
    l=subprocess.run(['gh','api',R+f"jobs/{j['id']}/logs"],capture_output=True,text=True).stdout
    m=re.search(r'TALLY \S+_15.bin (\{.*\})',l); d=json.loads(m[1]) if m else {}
    y=re.search(r'Y15 pop (\d+) born (\d+) villages (\d+) dead: hunger (\d+) enemy (\d+) cold (\d+) beast (\d+) thirst (\d+) calls (\d+) gob (\d+) slips (\d+)',l)
    o={}
    if y: o=dict(zip('pop born vill hunger enemy cold beast thirst calls gob slips'.split(),map(int,y.groups())))
    o['homes']=d.get('homes',0)
    for k in ['splits','splitAgain','seats','gobSaves','gobTaught','plans9','plan_win','planOk_win','plan_roofs','planOk_roofs','plan_arms','planOk_arms','carted','cartCoins','cartSold','nestJobs']: o[k]=d.get('did',{}).get(k,0)
    o['march']=d.get('war',{}).get('marches',0)
    return re.sub(r'\D','',j['name']),o
T={}
for r in sys.argv[1:]:
    J=[j for j in jobs(r) if j['name'].startswith('grow') and j['conclusion']=='success']
    T[r]=dict(ThreadPoolExecutor(8).map(one,J))
def pair(k):
    V=list(T.values()); x=[V[-1][s].get(k,0)-V[0][s].get(k,0) for s in S]; m=sum(x)/len(x); return m,(sum((a-m)**2 for a in x)/(len(x)-1)/len(x))**.5
S=set.intersection(*[set(t) for t in T.values()]); print(len(S),'lands')
for k in next(iter(T.values()))[next(iter(S))]: print(k.ljust(13),*[f"{sum(t[s].get(k,0) for s in S)/len(S):9.2f}" for t in T.values()], *([f'  last-first {d:7.2f} se {e:.2f}'] if len(T)>1 and len(S)>2 else [])) if not (globals().update(dict(zip('de',pair(k))) if len(T)>1 and len(S)>2 else {})) else 0
