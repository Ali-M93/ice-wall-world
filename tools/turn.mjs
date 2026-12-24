// فحص اللفّة: أمر لف ثابت (TURN من -1 لـ1) ونقيس شگد لف الحوض بالدرجات وهو واكف
import loadMujoco from '@mujoco/mujoco';
import {createRequire} from 'module'; import fs from 'fs'; const require=createRequire(import.meta.url);
const R=new URL('../src3d/',import.meta.url).pathname; const B=require(R+'body.js'), F=require(R+'sim3d.js');
const mj=await loadMujoco(); const sim=F(mj,B); const T=+(process.env.T||10), U=+(process.env.TURN||1);
sim.fromAncestors(JSON.parse(fs.readFileSync(process.env.ANC||'evo/seed/anc_walk.json')));const P=sim.S.pop,d=sim.data,A=sim.A;
P.forEach(a=>a.turnCmd=U);
const yaw=a=>{const Q=A[a.id];return Math.atan2(d.xmat[Q.pelvis*9+3],d.xmat[Q.pelvis*9])};
const y0=P.map(yaw),acc=P.map(()=>0),prev=y0.slice(),up=P.map(()=>true);
while(sim.S.t<T&&sim.S.pop===P){sim.step();if(sim.S.pop!==P)break;P.forEach((a,i)=>{const Q=A[a.id];if(d.xpos[3*Q.head+2]<0.9)up[i]=false;if(!up[i])return;const y=yaw(a);let dy=y-prev[i];dy=Math.atan2(Math.sin(dy),Math.cos(dy));acc[i]+=dy;prev[i]=y})}
const ok=acc.filter((_,i)=>up[i]),av=x=>x.length?x.reduce((s,y)=>s+y,0)/x.length:0;
console.log('TURN',U,'CBTA',process.env.CBTA||0.5,'upright',ok.length,'yaw deg avg',(av(ok)*57.3).toFixed(0),'all',(av(acc)*57.3).toFixed(0));
