# word-level 3-way merge for conflicted files: mm.py file...
import subprocess,sys,re,tempfile,os
def g(st,f): return subprocess.run(['git','show',f':{st}:{f}'],capture_output=True,cwd=top).stdout.decode()
top=subprocess.run(['git','rev-parse','--show-toplevel'],capture_output=True,text=True).stdout.strip()
enc=lambda t:t.replace('\n','\u241e\n').replace(' ','\u241f\n'); dec=lambda t:t.replace('\u241f\n',' ').replace('\u241e\n','\n')
for f in sys.argv[1:]:
    P=[]
    for st in (2,1,3):
        h=tempfile.NamedTemporaryFile('w',delete=False,encoding='utf8'); h.write(enc(g(st,f))+'\n'); h.close(); P.append(h.name)
    r=subprocess.run(['git','merge-file','-p',*P],capture_output=True); out=r.stdout.decode()
    print(f,'conflicts',r.returncode)
    for m in re.findall(r'<<<<<<<.*?>>>>>>>[^\n]*',out,flags=re.S)[:8]: print('  ',dec(m)[:700])
    if r.returncode==0: open(os.path.join(top,f),'w',encoding='utf8').write(dec(out)[:-1] if dec(out).endswith('\n') else dec(out))
