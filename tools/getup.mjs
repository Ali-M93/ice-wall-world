// معلّم الگعدة: يدوّر بالبحث (ES) على حركات الگعدة (K وضعيات للمفاصل، الأخيرة = الوكفة) اللي توگّف الكائن بعد ما ينطاح
// كل واحد ينطاح بدفعة على صدره بجهة عشوائية، وبعدها نحسب شگد بقى راسه عالي. العقل = دماغ المشي (ثابت).
import loadMujoco from '@mujoco/mujoco';
import {createRequire} from 'module'; import fs from 'fs'; const require=createRequire(import.meta.url);
process.env.GU='1';
const R=new URL('../src3d/',import.meta.url).pathname; const B=require(R+'body.js'), F=require(R+'sim3d.js');
const mj=await loadMujoco(); const sim=F(mj,B); const C=sim.C;
const ANC=JSON.parse(fs.readFileSync(process.env.ANC||'evo/seed/anc_walk.json'));
const IMM=process.env.IMMORTAL!=='0'; // وقت التمرين ما يموتون (نتعلم الحركة بس)، والفحص الأخير بالقواعد الحقيقية
const K=+(process.env.K||5), T=+(process.env.T||15), G=+(process.env.G||1e9), SIG=+(process.env.SIG||0.3), OUT=process.env.OUT||'/tmp/getup.json', LOG=process.env.LOG, MAXMS=(+process.env.MAXMIN||1e9)*60000;
sim.fromAncestors(ANC); const NJ=C.NJ, jn=C.JN, ND=(K-1)*NJ;
const gauss=()=>{let u=0,w=0;while(!u)u=Math.random();while(!w)w=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*w)};
// البداية: تكوّر، دفع بالإيدين، گعدة القرفصاء، نص وكفة (والأخيرة الوكفة = أصفار)
const pose=o=>{const v=new Float64Array(NJ);for(const [k,x] of Object.entries(o))for(const s of ['','L','R']){const i=jn.indexOf(k+s);if(i>=0)v[i]=x}return v};
const init=[pose({hipF:0.8,knee:0.9,shF:0.5,elb:0.6,waF:0.7,nkF:0.4}),pose({hipF:0.9,knee:1,shF:-0.4,elb:-1,waF:0.8}),pose({hipF:0.7,knee:0.8,ankF:0.5,waF:0.5,shF:0.3}),pose({hipF:0.35,knee:0.4,ankF:0.2,waF:0.2})];
let mean=new Float64Array(ND); if(process.env.START){const s=JSON.parse(fs.readFileSync(process.env.START));mean=Float64Array.from(s.mean)} else for(let k=0;k<K-1;k++)mean.set(init[Math.min(k,init.length-1)],k*NJ);
const m=new Float64Array(ND),v=new Float64Array(ND);let it=0,best={f:-1e9};const t0=Date.now();
const say=x=>{console.log(x);if(LOG)fs.appendFileSync(LOG,x+'\n')};
if(!jn[0]) throw new Error('no joint names');
for(let g=1;g<=G&&Date.now()-t0<MAXMS;g++){
  sim.fromAncestors(ANC); const P=sim.S.pop,n=P.length,half=n/2,eps=[],d=sim.data,A=sim.A;
  for(let k=0;k<half;k++)eps.push(Array.from({length:ND},gauss));
  const ang=Math.random()*6.283;
  P.forEach((a,i)=>{const e=eps[i%half],sg=i<half?1:-1,kk=new Float64Array(K*NJ);for(let j=0;j<ND;j++)kk[j]=Math.max(-1,Math.min(1,mean[j]+sg*SIG*e[j]));a.guk=kk;
    const M=A[a.id].mass*9.81*(0.6+0.4*Math.random()),an=ang+i*2.4;a.push=[M*Math.cos(an),M*Math.sin(an),0.9];});
  const upAfter=P.map(()=>0),stood=P.map(()=>false),hzS=P.map(()=>0),hzM=P.map(()=>0);let ns=0;
  while(sim.S.t<T&&sim.S.pop===P&&P.some(a=>a.alive)){sim.step();if(sim.S.pop!==P)break;if(IMM)P.forEach(a=>{a.hp=1;a.temp=37});P.forEach((a,i)=>{if(!a.alive||sim.S.t<2)return;const hz=d.xpos[3*A[a.id].head+2];hzS[i]+=hz;if(hz>hzM[i])hzM[i]=hz;if(hz>1.1&&!a.inGU){upAfter[i]+=C.DT;stood[i]=true}})}
  const ns_=(T-2)/C.DT;const fit=P.map((a,i)=>upAfter[i]+3*hzS[i]/ns_+2*hzM[i]+(a.getups?0:-3)+(a.alive?0.5:0)); // الوكفة الكاملة أهم شي، بس الراس اللي يرتفع شوية شوية هم ينحسب // اللي ما وگع ما ينحسب زين (لازم يطيح ويگوم)
  const idx=[...fit.keys()].sort((x,y)=>fit[x]-fit[y]),rank=new Array(n);idx.forEach((k,r)=>rank[k]=r/(n-1)-0.5);
  const grad=new Float64Array(ND);for(let k=0;k<half;k++){const dd=rank[k]-rank[k+half];for(let j=0;j<ND;j++)grad[j]+=dd*eps[k][j]/half}
  it++;for(let j=0;j<ND;j++){m[j]=0.9*m[j]+0.1*grad[j];v[j]=0.999*v[j]+0.001*grad[j]**2;mean[j]=Math.max(-1,Math.min(1,mean[j]+0.05*(m[j]/(1-0.9**it))/(Math.sqrt(v[j]/(1-0.999**it))+1e-8)))}
  const bi=idx[n-1];if(fit[bi]>best.f)best={f:fit[bi],g,k:Array.from(P[bi].guk)};
  const fell=P.filter(a=>a.getups).length, rose=P.filter((a,i)=>a.getups&&stood[i]).length, av=x=>x.reduce((s,y)=>s+y,0)/x.length;
  say(`g${g} fell ${fell}/${n} roseAfter ${rose} upAfter ${av(upAfter).toFixed(1)}/${(T-2).toFixed(0)} maxHz ${av(hzM).toFixed(2)}/${hzM[bi].toFixed(2)} best ${upAfter[bi].toFixed(1)} alive ${P.filter(a=>a.alive).length}`);
  fs.writeFileSync(OUT,JSON.stringify({K,NJ,mean:Array.from(mean),getup:[...Array.from(mean),...new Array(NJ).fill(0)],best,names:jn}));
}
