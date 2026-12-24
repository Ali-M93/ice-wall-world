// فحص المشي المكتوب: WCTL=1، أمر سرعة VCMD (م/ث) ولف TURN، ونقيس المسافة وكم بقى واكف (أرض مستوية بلا حلقة)
import loadMujoco from '@mujoco/mujoco';
import {createRequire} from 'module'; import fs from 'fs'; const require=createRequire(import.meta.url);
const R=new URL('../src3d/',import.meta.url).pathname; const B=require(R+'body.js'), F=require(R+'sim3d.js');
const mj=await loadMujoco(); const T=+(process.env.T||10);
const sim=F(mj,B,{POP:+(process.env.POP||6),PUPPET:1,RING:0,WALL:0,WCTL:1}); const C=sim.C;
const DEFW=require(R+'walker.js').DEF; if(process.env.WKJ) C.WK={...DEFW,...JSON.parse(process.env.WKJ)}; else if(process.env.WK) C.WK={...DEFW,...JSON.parse(fs.readFileSync(process.env.WK)).wk};
const _ = 0; sim.fromAncestors(JSON.parse(fs.readFileSync(process.env.ANC||'evo/seed/anc_walk.json')));const P=sim.S.pop,d=sim.data,A=sim.A;
P.forEach(a=>{a.vcmd=+(process.env.VCMD??0.6);a.turnCmd=+(process.env.TURN||0)});
const pos=a=>{const Q=A[a.id];return [d.xpos[3*Q.pelvis],d.xpos[3*Q.pelvis+1]]}, p0=P.map(pos), upAll=P.map(()=>0), up=P.map(()=>0), fellT=P.map(()=>null);
let nx=0; const V=process.env.V;
while(sim.S.t<T){sim.step();P.forEach((a,i)=>{const hz=d.xpos[3*A[a.id].head+2];if(hz>1.1)upAll[i]+=C.DT;if(hz>1.1&&fellT[i]==null)up[i]+=C.DT;else if(fellT[i]==null&&hz<0.8)fellT[i]=sim.S.t});
 if(V&&sim.S.t>=nx){nx+=0.25;const a=P[0],Q=A[a.id];const cm=Q.chest*9,pm=Q.pelvis*9,hl=Math.hypot(d.xmat[pm],d.xmat[pm+3]),hx=d.xmat[pm]/hl,hy=d.xmat[pm+3]/hl;console.log(sim.S.t.toFixed(2),'hz',d.xpos[3*Q.head+2].toFixed(2),'leanF',(d.xmat[cm+2]*hx+d.xmat[cm+5]*hy).toFixed(2),'leanL',(-d.xmat[cm+2]*hy+d.xmat[cm+5]*hx).toFixed(2),'st',a.walk&&a.walk.st,'steps',a.steps||0,'x',pos(a)[0].toFixed(2))}}
const dist=P.map((a,i)=>{const p=pos(a);return Math.hypot(p[0]-p0[i][0],p[1]-p0[i][1])}), av=x=>x.reduce((s,y)=>s+y,0)/x.length;
console.log('VCMD',process.env.VCMD??0.6,'upT',av(up).toFixed(1),'upAll',av(upAll).toFixed(1),'/',T,'dist',av(dist).toFixed(2),'m','fell',fellT.filter(x=>x!=null).length,'at',fellT.map(x=>x==null?'-':x.toFixed(1)).join(','),'steps',av(P.map(a=>a.steps||0)).toFixed(0),'getups',P.map(a=>a.getups||0).join(','));
