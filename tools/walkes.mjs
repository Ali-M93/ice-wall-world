// بحث (ES) على أرقام المشي المكتوب (walker.js): كل واحد من الـ30 ياخذ أرقام شوية مختلفة، والنقاط = وقت الوكفة + المسافة لگدام
import loadMujoco from '@mujoco/mujoco';
import {createRequire} from 'module'; import fs from 'fs'; const require=createRequire(import.meta.url);
const R=new URL('../src3d/',import.meta.url).pathname; const B=require(R+'body.js'), F=require(R+'sim3d.js'), W=require(R+'walker.js');
const mj=await loadMujoco(); const CMD=process.env.CMD==='1', WORLD=process.env.WORLD==='1'; /* WORLD: like the world page (bridge.js): walk at VC or stop and stand with the brain (a.wOff), turning orders */ /* CMD: orders change every 2 s (speed 0..vMax, turn -1..1), and following them counts */ const T=+(process.env.T||10), SIG=+(process.env.SIG||0.25), OUT=process.env.OUT||'/tmp/walkes.json', LOG=process.env.LOG, MAXMS=(+process.env.MAXMIN||1e9)*60000, G=+(process.env.G||1e9), VC=+(process.env.VCMD??0.6);
const sim=F(mj,B,{POP:30,PUPPET:1,RING:0,WALL:0,WCTL:1}); const C=sim.C, K=W.KEYS, ND=K.length;
const ANC=JSON.parse(fs.readFileSync(process.env.ANC||'evo/seed/anc_walk.json'));
let mean=Float64Array.from(K.map(k=>W.DEF[k])); if(process.env.START){const s=JSON.parse(fs.readFileSync(process.env.START));mean=Float64Array.from(K.map(k=>s.wk[k]??W.DEF[k]))}
const scale=Float64Array.from(K.map(k=>(W.SCALE||{})[k]??0.3*Math.abs(W.DEF[k])+0.05));
const gauss=()=>{let u=0,w=0;while(!u)u=Math.random();while(!w)w=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*w)};
const m=new Float64Array(ND),v=new Float64Array(ND);let it=0,best={f:-1e9};const t0=Date.now(),say=x=>{console.log(x);if(LOG)fs.appendFileSync(LOG,x+'\n')};
const wk=x=>Object.fromEntries(K.map((k,j)=>[k,x[j]]));
for(let g=1;g<=G&&Date.now()-t0<MAXMS;g++){
  sim.fromAncestors(ANC); const P=sim.S.pop,n=P.length,half=n/2,eps=[],d=sim.data,A=sim.A;
  for(let k=0;k<half;k++)eps.push(Array.from({length:ND},gauss));
  P.forEach((a,i)=>{const e=eps[i%half],s=i<half?1:-1;a.wk=wk(mean.map((x,j)=>x+s*SIG*scale[j]*e[j]));a.vcmd=VC;a.turnCmd=0});
  const orders=Array.from({length:Math.ceil(T/2)+1},()=>[Math.random()<.2?0:Math.random(),Math.random()<.3?0:Math.random()*2-1]); // the same orders for all (fair)
  const yaw=a=>{const Q=A[a.id];return Math.atan2(d.xmat[Q.pelvis*9+3],d.xmat[Q.pelvis*9])}, yw=P.map(yaw), track=P.map(()=>0);
  const pos=a=>{const Q=A[a.id];return [d.xpos[3*Q.pelvis],d.xpos[3*Q.pelvis+1]]},p0=P.map(pos),up=P.map(()=>0),down=P.map(()=>false),fwd=P.map(()=>0);
  while(sim.S.t<T){const o=orders[Math.floor(sim.S.t/2)]; if(CMD)P.forEach(a=>{if(WORLD){a.wOff=o[0]<.2;a.vcmd=VC}else a.vcmd=o[0]*(a.wk.vMax||.6);a.turnCmd=o[1]});
    sim.step();P.forEach((a,i)=>{if(down[i])return;const Q=A[a.id],hz=d.xpos[3*Q.head+2];if(hz<0.9){down[i]=true;const p=pos(a);fwd[i]=p[0]-p0[i][0];return}up[i]+=C.DT;
      if(CMD){const y=yaw(a);let dy=y-yw[i];dy=Math.atan2(Math.sin(dy),Math.cos(dy));yw[i]=y;const hx=Math.cos(y),hy=Math.sin(y),vF=d.qvel[Q.rd]*hx+d.qvel[Q.rd+1]*hy;track[i]+=C.DT*(Math.max(0,1-Math.abs(vF-o[0]*.6)/.5)+Math.max(0,1-Math.abs(dy/C.DT-.8*o[1])/.8))/2}})}
  P.forEach((a,i)=>{if(!down[i]){const p=pos(a);fwd[i]=p[0]-p0[i][0]}});
  const fit=P.map((a,i)=>WORLD?2*up[i]+track[i]:CMD?up[i]+3*track[i]:up[i]+2*Math.max(-1,Math.min(fwd[i],VC*T*1.2)));
  const idx=[...fit.keys()].sort((x,y)=>fit[x]-fit[y]),rank=new Array(n);idx.forEach((k,r)=>rank[k]=r/(n-1)-0.5);
  const grad=new Float64Array(ND);for(let k=0;k<half;k++){const dd=rank[k]-rank[k+half];for(let j=0;j<ND;j++)grad[j]+=dd*eps[k][j]/half}
  it++;for(let j=0;j<ND;j++){m[j]=0.9*m[j]+0.1*grad[j];v[j]=0.999*v[j]+0.001*grad[j]**2;mean[j]+=0.06*scale[j]*(m[j]/(1-0.9**it))/(Math.sqrt(v[j]/(1-0.999**it))+1e-8)}
  const bi=idx[n-1];if(fit[bi]>best.f)best={f:fit[bi],g,wk:P[bi].wk,up:up[bi],fwd:fwd[bi]};
  const av=x=>x.reduce((s,y)=>s+y,0)/x.length;
  say(`g${g} up ${av(up).toFixed(1)}/${T} track ${av(track).toFixed(1)} fwd ${av(fwd).toFixed(2)} m | best up ${up[bi].toFixed(1)} fwd ${fwd[bi].toFixed(2)} | stood ${up.filter(x=>x>=T-0.01).length}/${n}`);
  fs.writeFileSync(OUT,JSON.stringify({wk:wk(mean),best}));
}
