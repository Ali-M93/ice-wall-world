# rel.py E VERSION BUILD "code msg" "map row (section 3)" "table text" "now text" notesfile
import sys,subprocess as sp,re
E,V,B,msg,row,tab,now,nf=sys.argv[1:9]; G='/home/user/ice-wall-world'; H='/home/user/c.riko-ziko-ali'
r=lambda c,d: sp.run(c,shell=True,cwd=d,check=True,capture_output=True,text=True).stdout.strip()
r(f'mkdir -p enemies/old/{E} && cp {B}/index.html {B}/keep.js {B}/page.js {B}/sim.js enemies/old/{E}/',G)
open(G+'/enemies/NOTES.md','a').write('\n'+open(nf).read().strip()+'\n')
T='\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01UEW3HDKJzuEZft7mP3YjQm'
open('/tmp/m','w').write(msg+T); r('git add -A enemies && git commit -qF /tmp/m',G); r('git push -q origin HEAD:claude/ziko-iraq',G); c=r('git rev-parse --short=7 HEAD',G)
r('git pull -q --rebase',H); f=H+'/projects/peoples-map.md'; s=open(f).read()
s=re.sub(r'مطابق ويا كود \*\*e\d+\w*\*\* \(([^،]*)، كوميت `\w+`\)',lambda m:f'مطابق ويا كود **{E}** ({m[1]}، كوميت `{c}`)',s,count=1)
i=s.index('\n| حرس الحاكم |')
if row.startswith('@'): k=s.index('\n'+row[1:].split('|')[1].join(['|','|'])); j=s.index('\n',k+1); s=s[:k]+'\n'+row[1:]+s[j:]
else: s=s[:i]+'\n'+row+s[i:]
m=re.search(r'\n\| e\d+\w* \| `',s); s=s[:m.start()]+f'\n| {E} | `{c}` | `{V}` | {tab} |'+s[m.start():]; open(f,'w').write(s)
f=H+'/NOW.md'; s=open(f).read(); i=s.index('- **زيكو ('); t=r("TZ=Asia/Baghdad date '+%Y-%m-%d %H:%M'",H); s=s[:i]+f'- **زيكو ({t} بغداد):** '+now.replace('COMMIT',c)+'\n'+s[i:]; open(f,'w').write(s)
open('/tmp/m','w').write(f'{E}: map and NOW'+T); r('git add -A && git commit -qF /tmp/m && git push -q',H); print(c, r('python3 projects/peoples-map-check.py ../ice-wall-world',H)[-300:])
