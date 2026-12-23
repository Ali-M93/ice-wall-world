// المعلّم: بحث بانحياز مخرجات العقل بس (أوامر ثابتة: وضعية + إيقاع + توازن) حتى يمشي واكف لگدام
import loadMujoco from '@mujoco/mujoco';
import {createRequire} from 'module'; import fs from 'fs'; const require=createRequire(import.meta.url);
const R=new URL('../src3d/',import.meta.url).pathname; const B=require(R+'body.js'), F=require(R+'sim3d.js');
const mj=await loadMujoco(); const sim=F(mj,B); sim.newWorld(); const C=sim.C;
const NO=C.NO, OB=C.NH*(C.NI+1), T=+(process.env.T||10), G=+(process.env.G||40), SIG=+(process.env.SIG||0.3), OUT=process.env.OUT||'/tmp/teach.json';
const gauss=()=>{let u=0,w=0;while(!u)u=Math.random();while(!w)w=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*w)};
// TW=1: المعلّم يعدّل كل أوزان العقل (مو بس الأوامر الثابتة)، حتى العقل يگدر يغيّر أوامره حسب إيقاع رجله وميلانه
const TW=process.env.TW==='1', ND=TW?C.NW:NO, SIGW=+(process.env.SIGW||0.03), LRW=+(process.env.LRW||0.01);
const isB=new Uint8Array(ND); if(TW){for(let j=0;j<NO;j++)isB[OB+j*(C.NH+1)]=1}else isB.fill(1);
const sg_=new Float64Array(ND).map((_,i)=>isB[i]?SIG:SIGW), lr_=new Float64Array(ND).map((_,i)=>isB[i]?0.08:LRW);
let mean=new Float64Array(ND), m=new Float64Array(ND), v=new Float64Array(ND), it=0;
if(process.env.START){const s=JSON.parse(fs.readFileSync(process.env.START));
  if(TW&&s.meanW) mean=Float64Array.from(s.meanW);
  else {const bb=s.mean||s.best.bias; if(TW){for(let i=0;i<OB;i++)if(i%(C.NI+1))mean[i]=0.1*gauss()/Math.sqrt(C.NI); for(let j=0;j<NO;j++)mean[OB+j*(C.NH+1)]=bb[j]} else mean=Float64Array.from(bb)}}
let best={f:-1e9}; const t0=Date.now(),MAXMS=(+process.env.MAXMIN||1e9)*60000, LOG=process.env.LOG;
const say=m=>{console.log(m);if(LOG)fs.appendFileSync(LOG,m+'\n')};
for(let g=1;g<=G&&Date.now()-t0<MAXMS;g++){
  sim.newWorld(); const P=sim.S.pop, n=P.length, half=n/2, eps=[];
  for(let k=0;k<half;k++){const e=Array.from({length:ND},gauss);eps.push(e)}
  P.forEach((a,i)=>{a.w.fill(0);const e=eps[i%half],sg=i<half?1:-1;if(TW){for(let j=0;j<ND;j++)a.w[j]=mean[j]+sg*sg_[j]*e[j]}else for(let j=0;j<NO;j++)a.w[OB+j*(C.NH+1)]=mean[j]+sg*SIG*e[j]});
  // التقدم يتحسب بس وهو واكف (الراس أعلى من 1.1 م): الطيحة لگدام والزحف ما ينحسبن
  const d=sim.data,A=sim.A,last=P.map(a=>null),upProg=P.map(()=>0);
  while(sim.S.t<T&&sim.S.pop===P&&P.some(a=>a.alive)){sim.step();if(sim.S.pop!==P)break;P.forEach((a,i)=>{if(!a.alive)return;const Q=A[a.id],x=d.xpos[3*Q.pelvis],y=d.xpos[3*Q.pelvis+1],r=Math.hypot(x,y),hz=d.xpos[3*Q.head+2];
    if(last[i]!=null&&hz>1.1)upProg[i]+=Math.max(-0.05,last[i]-r);last[i]=r})}
  const params=P.map(a=>Array.from({length:NO},(_,j)=>a.w[OB+j*(C.NH+1)]));
  const STANDM=process.env.TMODE==='stand'; // مرحلة أولى: الوكفة بس (كم ثانية يبقى الراس عالي)
  const fit=P.map((a,i)=>STANDM?a.upT+(a.alive?0.5:0):2*upProg[i]+1.5*a.upT/T+(a.alive?0.5:0)+(a.reached&&a.upT>0.5*T?3:0));
  // تحديث ES (رتب)
  const idx=[...fit.keys()].sort((x,y)=>fit[x]-fit[y]),rank=new Array(n);idx.forEach((k,r)=>rank[k]=r/(n-1)-0.5);
  const grad=new Float64Array(ND);for(let k=0;k<half;k++){const d=rank[k]-rank[k+half];for(let j=0;j<ND;j++)grad[j]+=d*eps[k][j]/half}
  it++;for(let j=0;j<ND;j++){m[j]=0.9*m[j]+0.1*grad[j];v[j]=0.999*v[j]+0.001*grad[j]**2;mean[j]+=lr_[j]*(m[j]/(1-0.9**it))/(Math.sqrt(v[j]/(1-0.999**it))+1e-8)}
  const bi=idx[n-1],ba=P[bi];if(fit[bi]>best.f){best={f:fit[bi],bias:params[bi],g,prog:ba.best,up:ba.upT}}
  const avg=a=>a.reduce((s,x)=>s+x,0)/a.length;
  const avgU=upProg.reduce((x,y)=>x+y,0)/n;
  say(`g${g} upProg ${avgU.toFixed(2)}/${upProg[bi].toFixed(2)} fitAvg ${avg(fit).toFixed(2)} best ${fit[bi].toFixed(2)} prog ${avg(P.map(a=>a.best)).toFixed(2)}/${ba.best.toFixed(2)} up ${avg(P.map(a=>a.upT)).toFixed(1)}/${ba.upT.toFixed(1)} reach ${P.filter(a=>a.reached).length}`);
  const meanB=TW?Array.from({length:NO},(_,j)=>mean[OB+j*(C.NH+1)]):Array.from(mean);
  if(TW&&best.g===g) best.w=Array.from(P[bi].w.slice(0,C.NW));
  fs.writeFileSync(OUT,JSON.stringify({mean:meanB,meanW:TW?Array.from(mean):undefined,best,layout:{NJ:C.NJ,NT:C.NT,NE:C.NE,NC:C.NC},NO,OB}));
}
