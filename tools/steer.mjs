// فحص: الجسم يگدر يلف ويمشي للدافي إذا تولد وجهه لصوب ثاني؟ (RINGA = زاوية الوجه عن اتجاه الدافي)
import loadMujoco from '@mujoco/mujoco';
import {createRequire} from 'module'; import fs from 'fs'; const require=createRequire(import.meta.url);
const R=new URL('../src3d/',import.meta.url).pathname; const B=require(R+'body.js'), F=require(R+'sim3d.js');
const mj=await loadMujoco(); const sim=F(mj,B); const T=+(process.env.T||40);
sim.fromAncestors(JSON.parse(fs.readFileSync(process.env.ANC||'evo/seed/anc_walk.json')));const P=sim.S.pop,d=sim.data,A=sim.A;
const r0=P.map(a=>{const Q=A[a.id];return Math.hypot(d.xpos[3*Q.pelvis],d.xpos[3*Q.pelvis+1])});let fallT=P.map(()=>null);
while(sim.S.t<T&&sim.S.pop===P&&P.some(a=>a.alive)){sim.step();if(sim.S.pop!==P)break;P.forEach((a,i)=>{const Q=A[a.id];if(fallT[i]==null&&d.xpos[3*Q.head+2]<0.9)fallT[i]=sim.S.t})}
const r1=P.map(a=>{const Q=A[a.id];return Math.hypot(d.xpos[3*Q.pelvis],d.xpos[3*Q.pelvis+1])});
const av=x=>x.reduce((s,y)=>s+y,0)/x.length, fl=fallT.filter(x=>x!=null);
console.log('RINGA',process.env.RINGA,'closer m',av(r0.map((r,i)=>r-r1[i])).toFixed(2),'reach',P.filter(a=>a.reached).length,'alive',P.filter(a=>a.alive).length,'fell',fl.length,'meanFallT',fl.length?av(fl).toFixed(1):'-','upT',av(P.map(a=>a.upT)).toFixed(1));
