# merge of the long-line files, by statement: after a git merge with conflicts, python3 enemies/tools-temple/merge.py enemies/sim.js [li] ; writes /tmp/merged.sim.js with ⟦n⟧ where both sides changed the same thing, and prints both
import sys,re,subprocess,tempfile,os
f=sys.argv[1]
g=lambda n: subprocess.run(['git','show',f':{n}:{f}'],capture_output=True,text=True).stdout
LI=len(sys.argv)>2
def tk(s): return [x for x in re.split(r'(?<=</li>)|(?<=</p>)|(?<=<li>)|(?<=\n)|(?<=\. )',s) if x] if LI else [t for t in re.findall(r'[^;{},\n]*[;{},\n]\s*|[^;{},\n]+$',s)]
def esc(s): return '\n'.join(t.replace('\\','\\\\').replace('\n','\\n') for t in tk(s))+'\n'
d=tempfile.mkdtemp(); P=[]
for n in (2,1,3):
    p=f'{d}/{n}'; open(p,'w').write(esc(g(n))); P.append(p)
r=subprocess.run(['git','merge-file','-p','--diff3',*P],capture_output=True,text=True).stdout
out='';mode=0;buf=[[],[],[]];k=0
un=lambda L:re.sub(r'\\(.)',lambda m:'\n' if m[1]=='n' else m[1],''.join(L))
for l in r.split('\n')[:-1]:
    if l.startswith('<<<<<<< '): mode=1;buf=[[],[],[]];ctx=out[-90:]
    elif l.startswith('||||||| ') and mode==1: mode=2
    elif l=='=======' and mode==2: mode=3
    elif l.startswith('>>>>>>> ') and mode==3:
        k+=1;o,b,t=map(un,buf);print(f'--- {k}\nCTX {ctx!r}\nOURS {o}\nBASE {b}\nTHEIRS {t}');out+=f'⟦{k}⟧';mode=0
    elif mode: buf[mode-1].append(l)
    else: out+=un([l])
open('/tmp/merged.'+os.path.basename(f),'w').write(out)
