// أرض الثلج 3D: نفس الفكرة، بس فيزياء حقيقية (MuJoCo). نبرمج الجسم والعالم بس، والسلوك يتعلمونه بالتطور.
// الهدف الوحيد يعيشون. التقييم = معدل عمرهم بالأرواح الثلاث.
(function(root){
function IceSim3D(mj,B,O){
const makeWalker=typeof module!=='undefined'?require('./walker.js'):root.makeWalker; let WALKER=null;
// O: إعدادات من برا (مثل عالم العيشة: POP و PUPPET)، تغلب على متغيرات البيئة
const env=k=>O&&O[k]!=null?String(O[k]):env0(k);
const env0=k=>(typeof process!=='undefined'&&process.env?process.env[k]:undefined);
const C={
  POP:+(env('POP')||30), PLAYER:28, PUPPET:env('PUPPET')==='1', /* PUPPET: الجسم بس يمشي بعالم ثاني (ما يموت ولا تخلص الأجيال)، والعالم الثاني هو اللي يقرر العيشة */ POSE0:env('POSEJ')?JSON.parse(env('POSEJ')):env('NOPOSE')==='1'?null:{pitch:0,j:{hipFL:16,hipFR:16,hipAL:8,hipAR:8,kneeL:39,kneeR:39,ankFL:-20,ankFR:-20,toeL:-8,toeR:-8,waF:15,nkF:-13,shFL:12,shFR:12,shAL:11,shAR:11,elbL:32,elbR:32,proL:-1,proR:-1,tlF:-15,tl2F:-1}}, /* وكفة علي: ركب منثنية لگدام، ورك لورا، مثل الطير */ WINGS:env('WINGS')!=='0', WINGSC:+(env('WINGSC')||0.3), DT:0.005, THINK:4, CAMP:env('CAMP')==='1', LIFE:+(env('LIFE')||(env('CAMP')==='1'?12:40)), LIVES:+(env('LIVES')||1), ELITE:+(env('ELITE')||5), /* علي: روح وحدة، وكل 5 أجيال يبقى الأفضل */
  NH:24, MRATE:0.05, MSIZE:0.2,
  STORM:0.5, STORMGAP:3, VMAX:2.5,
  COLD:0.022, LOWAIR:+(env('LOWAIR')||3), BARE:0.015, HEAD:+(env('HEADH')??0.027), IMPACT:+(env('IMPACT')??0.08), EFFORT:+(env('EFFORT')||1e-6), HOLD:0.0015, KLOSS:+(env('KLOSS')||0.4), BARET:+(env('BARET')||(env('CAMP')==='1'?8:2)), META:0.06, KHEAT:0.00003, HYPO:+(env('HYPO')||0.08), FUP:0.04, FDN:0.05, RKP:+(env('RKP')||4), RKV:+(env('RKV')||0.25), HEAL:0.05, ASSIST:env('ASSIST')!=='0', UPCOLD:+(env('UPCOLD')||0.3), WAKE:+(env('WAKE')||1), REST:env('REST')!=='0', ESSIG:+(env('ESSIG')||0.04), ESLR:+(env('ESLR')||0.01), HUNGER:env('HUNGER')==='1', FOODB:+(env('FOODB')||0.035), FOODW:+(env('FOODW')||0.0001), EAT:0.4, STARVE:+(env('STARVE')||0.06),
  OSC:1.2, NC:6, BALS:+(env('BALS')||2), STEPT:+(env('STEPT')||4), CPGWING:0.7, WINGF:+(env('WINGF')||2.5), CPGTWIST:+(env('TWIST')||0.6), BAL:+(env('BAL')||2), CPGHIP:0.45, CPGKNEE:0.6, PAIN:env('PAIN')==='0'?0:1, COMB:env('COMB')!=='0', COMK:+(env('COMK')||0), COMV:+(env('COMV')??1), CB:env('CB')!=='0', RING:env('RING')!=='0', RW:+(env('RW')||1.5), WARM0:+(env('WARM0')||8), WARMS:+(env('WARMS')||3), WALL:env('WALL')!=='0', CBK:+(env('CBK')||10), CBD:+(env('CBD')||0.3), CBG:+(env('CBG')??1), CBW:env('CBW')!=='0', CBWL:+(env('CBWL')||0.05), CBWF:+(env('CBWF')||1), WCTL:env('WCTL')==='1', WK:null, GU:env('GU')==='1', GUD:+(env('GUD')||0.8), GUK:null, CBT:env('CBT')==='1', CBTA:+(env('CBTA')||0.3), CBTG:+(env('CBTG')||1.5), CBTS:+(env('CBTS')??0.5), WALKD:env('WALKD'), NI:0, NO:0
};
let S=null, model=null, data=null, meta=null, A=null; // A: عناوين كل جسم بالنموذج
// ================= بناء العالم =================
const PL={on:false,walk:0,fast:0,flap:0};
const sexes=Array.from({length:C.POP},(_,i)=>i%2?'f':'m');
function build(){
  const w=B.worldXML(sexes,{dt:C.DT,wings:C.WINGS,wingScale:C.WINGSC,wall:C.RING&&C.WALL?C.RW+C.WARM0+1.1:0}); meta=w.meta;
  model=mj.MjModel.from_xml_string(w.xml); C.WALLG=C.RING&&C.WALL?96:0; C.WALLR=C.RW+C.WARM0+1.1; data=new mj.MjData(model);
  const id=(t,n)=>mj.mj_name2id(model,t,n), OBJ=mj.mjtObj;
  const jq=model.jnt_qposadr, jd=model.jnt_dofadr, sa=model.sensor_adr;
  A=meta.map((m,i)=>{const p=`a${i}_`;
    const root=id(OBJ.mjOBJ_JOINT.value,p+'root');
    const J=m.joints.map(n=>{const j=id(OBJ.mjOBJ_JOINT.value,p+n);return {q:jq[j],d:jd[j],lo:model.jnt_range[2*j],hi:model.jnt_range[2*j+1]}});
    const u0=id(OBJ.mjOBJ_ACTUATOR.value,p+m.joints[0]+'+');
    const T=m.parts.map(n=>sa[id(OBJ.mjOBJ_SENSOR.value,p+n+'_t')]);
    const bd=n=>id(OBJ.mjOBJ_BODY.value,p+n);
    return {rq:jq[root],rd:jd[root],J,u0,T,pelvis:bd('pelvis'),chest:bd('chest'),ft:['footL','footR','toeL','toeR'].map(bd),head:bd('head'),mass:model.body_subtreemass[bd('pelvis')],parts:m.parts};
  });
  C.NJ=meta[0].joints.length; C.NT=meta[0].parts.length; C.NM=2*C.NJ; C.NO=C.NJ+1+C.NC; // العقل يگول لكل مفصل وين يروح، وشگد يشد الجسم كله
  C.NE=C.COMB?5:3; C.NI=2*C.NJ+6+6+2+C.NT+8+C.NE; // وبالآخر: العين تشوف الأرض الخضرة // المفاصل والسرعات، الاتجاه، السرعة والدوران، الطول، اللمس، والباقي
  C.NW=(C.NI+1)*C.NH+(C.NH+1)*C.NO;
  const jn=meta[0].joints; C.JN=jn; C.LEG={hipFL:jn.indexOf('hipFL'),hipFR:jn.indexOf('hipFR'),kneeL:jn.indexOf('kneeL'),kneeR:jn.indexOf('kneeR'),wgFL:jn.indexOf('wgFL'),wgFR:jn.indexOf('wgFR'),wgTL:jn.indexOf('wgTL'),wgTR:jn.indexOf('wgTR'),ankFL:jn.indexOf('ankFL'),ankFR:jn.indexOf('ankFR'),ankIL:jn.indexOf('ankIL'),ankIR:jn.indexOf('ankIR'),hipAL:jn.indexOf('hipAL'),hipAR:jn.indexOf('hipAR'),hipRL:jn.indexOf('hipRL'),hipRR:jn.indexOf('hipRR'),hipFR_:0}; C.CPG=new Float64Array(C.NJ);
  // عضلات الجناح سريعة (مثل الطيور): ما تقاوم السرعة مثل عضلات الرجل
  C.RKPJ=jn.map(n=>/^wg/.test(n)?8:C.RKP); C.RKVJ=jn.map(n=>/^wg/.test(n)?0.02:C.RKV);
  // أجزاء ما بيها جلد سميك (كلها عدا القدمين)
  C.SKIN=meta[0].parts.map((n,i)=>/^(foot|toe|claw|tail|wing|wbone)/.test(n)?-1:i).filter(i=>i>=0);
  C.FEET=meta[0].parts.map((n,i)=>/^(foot|toe|claw)/.test(n)?i:-1).filter(i=>i>=0);
  C.HANDS=meta[0].parts.map((n,i)=>/^(hand|farm|fing|thumb)/.test(n)?i:-1).filter(i=>i>=0);
  C.SIT=meta[0].parts.map((n,i)=>/^(pelvis|abd|chest|thigh)/.test(n)?i:-1).filter(i=>i>=0);
  C.HEADP=meta[0].parts.indexOf('head');
  C.TMX=Array.from({length:model.nu},(_,u)=>Math.max(1,model.actuator_gainprm[10*u+2]*Math.abs(model.actuator_gear[6*u]))); // أقصى عزم لكل عضلة
}
// ================= العقل =================
function gauss(){let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
function randBrain(){const b=new Array(C.NW+1);for(let i=0;i<C.NW;i++)b[i]=gauss()*(env('RANDW')!=null&&env('RANDW')!==''?+env('RANDW'):0.05);b[C.NW]=0;return b}
// الجسم كبر (أصابع رجل، رسغ، أصابع إيد، عين للأخضر): العقول القديمة تنقل لمكانها الجديد، والوصلات الجديدة تبدي صفر
// حتى اللي تعلموا الوكفة ما ينسون، والجديد يتعلمونه بالتطور.
function layoutOf(L){const NI=2*L.NJ+14+L.NT+8+L.NE,NO=L.NJ+1+(L.NC||0);return {...L,NI,NO,NW:(NI+1)*C.NH+(C.NH+1)*NO}}
function mapIn(i,o,n){ // رقم الحاسة بالقديم ← بالجديد
  if(i<o.NJ) return i; i-=o.NJ;
  if(i<o.NJ) return n.NJ+i; i-=o.NJ;
  if(i<14) return 2*n.NJ+i; i-=14;
  if(i<o.NT) return 2*n.NJ+14+i; i-=o.NT;
  if(i<8) return 2*n.NJ+14+n.NT+i; i-=8;
  return 2*n.NJ+14+n.NT+8+i;
}
function upgrade(b,L){
  const o=layoutOf(L), n=layoutOf({NJ:C.NJ,NT:C.NT,NE:C.NE,NC:C.NC});
  if(o.NW===n.NW) return b.slice();
  const w=new Array(n.NW+1).fill(0); let k=0;
  for(let j=0;j<C.NH;j++){const base=j*(n.NI+1);w[base]=b[k++];for(let i=0;i<o.NI;i++)w[base+1+mapIn(i,o,n)]=b[k++]}
  const ob=C.NH*(n.NI+1);
  for(let j=0;j<o.NO;j++){const nj=j<o.NJ?j:n.NJ+(j-o.NJ), base=ob+nj*(C.NH+1);for(let i=0;i<=C.NH;i++)w[base+i]=b[k++]}
  w[n.NW]=b[o.NW]||0; return w;
}
function think(a){
  const w=a.w,inp=a.inp,NI=C.NI,NH=C.NH,NO=C.NO,h=a.hid,o=a.out;let k=0;
  for(let j=0;j<NH;j++){let s=w[k++];for(let i=0;i<NI;i++)s+=w[k++]*inp[i];h[j]=Math.tanh(s)}
  for(let j=0;j<NO;j++){let s=w[k++];for(let i=0;i<NH;i++)s+=w[k++]*h[i];o[j]=Math.tanh(s)}
}
// الألم: كل ما تنزل الصحة، الوصلات اللي كانت شغالة تتغير شوية. القوة والاتجاه بالجين (آخر رقم)، والتعلم ما ينورث.
function learn(a,pain){
  if(!C.PAIN||pain<=0) return; const g=a.brain[C.NW]; if(!g) return;
  const w=a.w,inp=a.inp,h=a.hid,o=a.out,NI=C.NI,NH=C.NH,NO=C.NO,r=-0.02*g*pain;let k=0;
  for(let j=0;j<NH;j++){k++;const hj=h[j];for(let i=0;i<NI;i++,k++)w[k]=Math.max(-5,Math.min(5,w[k]+r*inp[i]*hj))}
  for(let j=0;j<NO;j++){k++;const oj=o[j];for(let i=0;i<NH;i++,k++)w[k]=Math.max(-5,Math.min(5,w[k]+r*h[i]*oj))}
}
function child(fa,mo){
  const NI=C.NI,NH=C.NH,NO=C.NO,o=new Array(C.NW+1),from=[];let k=0;
  for(let j=0;j<NH;j++){const p=Math.random()<0.5?fa:mo;from.push(p);for(let i=0;i<=NI;i++,k++)o[k]=p[k]}
  for(let j=0;j<NO;j++){o[k]=(Math.random()<0.5?fa:mo)[k];k++;for(let i=0;i<NH;i++,k++)o[k]=from[i][k]}
  o[C.NW]=(Math.random()<0.5?fa:mo)[C.NW];
  for(let i=0;i<C.NW;i++) if(Math.random()<C.MRATE) o[i]+=gauss()*C.MSIZE;
  if(Math.random()<0.3) o[C.NW]+=gauss()*0.3;
  return o;
}
// ================= العالم =================
const lvl=()=>S?S.level||0:0;
// المرحلة الأولى (طلب علي: نسهّل الوكفة بدون ضغط): بلا عاصفة، والجاذبية تبدي مثل القمر (30%).
// كل ما نصهم يعيشون عمرهم كامل، الجاذبية تزيد 5% لحد ما توصل الأرض. بعدها ترجع العاصفة.
const STAND=()=>S&&S.stage==='stand';
function gravity(){return 9.81*(STAND()&&!C.RING?0.3+0.7*(S.grav||0):1)}
function setGravity(){model.opt.gravity[2]=-gravity()}
function stormV(){return 0.1+(C.VMAX-0.1)*Math.pow(lvl(),1.5)}
// الأرض الدافية (فكرة علي، مثل قبل): بالمرحلة الأولى أرض خضرة گدامهم. بيها ما أكو برد ويتعالجون.
// البرد يخف كل ما يقربون منها. تبدي على بعد مترين، وكل ما نصهم يوصلون تبعد نص متر والجاذبية تزيد.
function warmX(){return C.RING?Math.min(C.WARM0,C.WARMS+0.5*(S.warmLv||0)):3+0.5*(S.warmLv||0)}
// بالعالم الدائري الحائط ثابت وراهم، فالدافي يبدي دائرة كبيرة (حافتها على بعد WARMS) ويصغر نص متر كل ما نصهم يوصلون، لحد ما حافته تصير على بعد WARM0
function rw(){return C.RW+C.WARM0-warmX()}  // (طلب علي) أبعد من طول الوكعة، فلازم يمشي. تبدي 3 م وتبعد نص متر كل ما نصهم يوصلون
const inWarm=X=>STAND()&&!S.up&&X>=warmX();
// العالم الدائري (طلب علي 22/12): الأرض الدافية دائرة بالنص (نصف قطرها RW)، والكل يتولدون على دائرة حواليها على بعد warmX()،
// ووجههم لاتجاه عشوائي (نفس الزاوية للكل بكل جيل) فلازم يلكون الطريق الصح. البرد يخف كل ما يقربون. الجاذبية طبيعية.
// «X» صار: شگد قرب من الدافي (warmX() − بعده عن حافة الدائرة)، فكل القواعد القديمة تبقى مثل ما هي.
function posX(P,v){const x=v.xpos[P.pelvis*3],y=v.xpos[P.pelvis*3+1];return C.RING?warmX()-(Math.hypot(x,y)-rw()):x}
function posXat(x,y){return warmX()-(Math.hypot(x,y)-rw())}
// مرحلة الوكفة (فكرة علي): بالأول ماكو أرض دافية ولا اتجاه، بس برد خفيف بكل مكان. الهوا البارد نازل لتحت،
// والجلد اللي يلزگ بالثلج يبرد، فاللي يوكع يبرد ويموت، واللي يبقى واكف يعيش. من أغلبهم يعيشون للآخر تطلع الأرض الدافية.
const UP=()=>STAND()&&!!S.up;
// الأرض الدافية تدفي الهوا اللي يمها: كل ما تقرب منها الهوا أدفى (فرق واضح بكل خطوة)
function cold(X){if(UP())return C.UPCOLD;if(STAND()){const d=warmX()-X;return d<=0?0:0.05+0.55*Math.min(1,d/(C.RING?warmX():8))}const d=X-S.storm;return d<=0?1:Math.min(1,0.2+0.8*Math.max(0,1-d/8))}
function newAgent(brain,id){
  return {id,sex:sexes[id],brain,w:Float64Array.from(brain.slice(0,C.NW)),hp:1,alive:true,age:0,best:0,
    inp:new Float64Array(C.NI),hid:new Float64Array(C.NH),out:new Float64Array(C.NO),hpThink:1,pain:0,ph:Math.random()*6.283,temp:37,food:1,pwSum:0,fat:new Float64Array(C.NM),
    moveT:0,upT:0,airT:0,handT:0,sitT:0,headSum:0,x0:0,lastX:0,impMax:0,lives:[]};
}
// الوكفة الأولى (فكرة علي): علي يرتب جسم المجسم بإيده (زاوية كل مفصل + ميلان الجسم)، وكلهم يتولدون بهالوكفة،
// ورجولهم على الأرض بالضبط. هذا شكل الجسم بأول لحظة بس، بعدها العقل هو اللي يحرك.
function lowZ(ai){const GPA=(model.ngeom-1-(C.WALLG||0))/C.POP, gx=data.geom_xpos, gm=data.geom_xmat, gs=model.geom_size, gt=model.geom_type;let mn=1e9;
  const G0=1+(C.WALLG||0);for(let g=G0+ai*GPA;g<G0+(ai+1)*GPA;g++){const z=gx[3*g+2],m=9*g,s=3*g;let d;
    if(gt[g]===6) d=Math.abs(gm[m+6])*gs[s]+Math.abs(gm[m+7])*gs[s+1]+Math.abs(gm[m+8])*gs[s+2];
    else if(gt[g]===3) d=Math.abs(gm[m+8])*gs[s+1]+gs[s];
    else if(gt[g]===4) d=Math.sqrt((gm[m+6]*gs[s])**2+(gm[m+7]*gs[s+1])**2+(gm[m+8]*gs[s+2])**2);
    else d=gs[s];
    mn=Math.min(mn,z-d)}
  return mn}
function setPose(ai,P0){const P=A[ai],q=data.qpos,names=meta[ai].joints;
  const pt=(P0.pitch||0)*Math.PI/360; q[P.rq+2]=0.97; q[P.rq+3]=Math.cos(pt);q[P.rq+4]=0;q[P.rq+5]=Math.sin(pt);q[P.rq+6]=0;
  names.forEach((n,i)=>{const j=P.J[i],v=P0.j&&P0.j[n];q[j.q]=v==null?0:Math.max(j.lo,Math.min(j.hi,v*Math.PI/180))})}
function groundAll(list){mj.mj_forward(model,data);for(const ai of list)data.qpos[A[ai].rq+2]+=0.003-lowZ(ai);mj.mj_forward(model,data)}
function markAnchors(){if(!S.pop)return;for(const a of S.pop){const b=A[a.id].chest;a.ax=data.xpos[3*b];a.ay=data.xpos[3*b+1];a.az=data.xpos[3*b+2]}}
function resetLife(){
  mj.mj_resetData(model,data); S.t=0; S.storm=STAND()?-1e6:-C.STORMGAP; S.tick=0; setGravity();
  if(S.assist==null&&S.up&&C.ASSIST) S.assist=1;
  const P0=S.pose0||C.POSE0; C.P0T=P0?meta[0].joints.map(n=>(P0.j[n]||0)*Math.PI/180):null; if(P0){for(let i=0;i<C.POP;i++)setPose(i,P0)}
  if(C.RING&&STAND()&&!S.up){const D=C.RW+C.WARM0,al=env('RINGA')!=null?+env('RINGA'):S.ringA||0;for(let i=0;i<C.POP;i++){const P=A[i],q=data.qpos,ph=2*Math.PI*i/C.POP,ps=ph+Math.PI+al;
    q[P.rq]=D*Math.cos(ph);q[P.rq+1]=D*Math.sin(ph);const w2=q[P.rq+3],x2=q[P.rq+4],y2=q[P.rq+5],z2=q[P.rq+6],w1=Math.cos(ps/2),z1=Math.sin(ps/2);
    q[P.rq+3]=w1*w2-z1*z2;q[P.rq+4]=w1*x2-z1*y2;q[P.rq+5]=w1*y2+z1*x2;q[P.rq+6]=w1*z2+z1*w2}}
  if(P0) groundAll([...Array(C.POP).keys()])
  mj.mj_forward(model,data); markAnchors();
}
function spawnGen(brains){
  if(C.RING){S.up=false;S.grav=1;S.ringA=C.WALL&&env('RINGMAX')==null?0:(Math.random()*2-1)*Math.PI*(env('RINGMAX')!=null?+env('RINGMAX'):1)} // كل جيل وجههم لاتجاه جديد
  S.life=0; S.pop=brains.map((b,i)=>newAgent(b,i)); resetLife();
  if(S.gen>1) S.pop[0].champ=true;
}
// خريطة الجسم (فكرة علي: «تصور أولي عن حركة جسمه وهيكله»، مثل أي حيوان يتولد): الأذن الداخلية + الإحساس بالمفاصل
// تنطي إحساس وين مركز ثقل الجسم، وين رايح، ونسبةً لرجليه. هذا جسم مو سلوك: الحيوان يتولد بيه، والعقل يتعلم شيسوي بيه.
// cp = النقطة اللي لازم تكون عليها الرجلين حتى يوكف (مركز الثقل + سرعته × زمن الطيحة). eF لگدام/لورا، eS لليسار/اليمين.
function comErr(a,v){const P=A[a.id],c=v.com,p=P.pelvis*3,cx=c[p],cy=c[p+1],cz=c[p+2];
  let sx=0,sy=0,sz=0;for(const b of P.ft){sx+=v.xpos[3*b];sy+=v.xpos[3*b+1];sz+=v.xpos[3*b+2]}sx/=4;sy/=4;sz/=4;
  const T=Math.sqrt(Math.max(0.05,cz-sz)/gravity()),vx=v.qvel[P.rd],vy=v.qvel[P.rd+1];
  let fx=v.xmat[P.pelvis*9],fy=v.xmat[P.pelvis*9+3];const fl=Math.hypot(fx,fy)||1;fx/=fl;fy/=fl;
  const dx=cx+C.COMV*vx*T-sx,dy=cy+C.COMV*vy*T-sy;a.eF=dx*fx+dy*fy;a.eS=-dx*fy+dy*fx;}
// المخيخ (فكرة علي: «يعرف شلون يتحكم بنفسه حسب قواعد الجسم والمفاصل والعضلات»): يتولد يعرف هيكله بالضبط
// (وزن كل عظم، وين المفاصل، وشلون كل مفصل يحرك مركز ثقله: جاكوبيان MuJoCo). كل لحظة يحسب شگد يلوي كل مفصل
// حتى يرجع الثقل فوك الرجلين (ويحسب سرعة الطيحة). هذا جسم مو سلوك: العقل يكدر يزيد عليه أو يعاكسه، والتطور يختار.
let JB=null;
function cerebellum(a,v){const P=A[a.id],nv=model.nv;
  if(!JB)JB=new mj.DoubleBuffer(3*nv);
  mj.mj_jacSubtreeCom(model,data,JB,P.pelvis);const J=JB.GetView(),qv=v.qvel,c=v.com,p=P.pelvis*3;
  let vx=0,vy=0;for(let d=P.rd;d<P.rd+6;d++){vx+=J[d]*qv[d];vy+=J[nv+d]*qv[d]}
  for(const j of P.J){vx+=J[j.d]*qv[j.d];vy+=J[nv+j.d]*qv[j.d]}
  let sx=0,sy=0;for(const b of P.ft){sx+=v.xpos[3*b];sy+=v.xpos[3*b+1]}sx/=4;sy/=4;
  // مخيخ المشي (CBW): العقل يگول «امشي» (مخرج الخطوة)، والمخيخ يعرف بنفسه: يقدّم ثقله لگدام شوية حتى يبدي يطيح لگدام،
  // والخطوة تلحگه، ويحط الرجل اللي بالهوا وين ما ثقله رايح (مثل أي حيوان يمشي). العقل يكدر يطفيه (مخرج الخطوة سالب).
  let lx=0,ly=0;if(C.CBW){const dr=a.drive||0;let hx=v.xmat[P.pelvis*9],hy=v.xmat[P.pelvis*9+3];const hl=Math.hypot(hx,hy)||1;lx=hx/hl*C.CBWL*dr;ly=hy/hl*C.CBWL*dr}
  const ex=sx+lx-c[p]-C.CBD*vx,ey=sy+ly-c[p+1]-C.CBD*vy;
  if(!a.cb)a.cb=new Float64Array(C.NJ);
  for(let i=0;i<C.NJ;i++){const d=P.J[i].d;a.cb[i]=Math.max(-0.6,Math.min(0.6,C.CBK*(J[d]*ex+J[nv+d]*ey)))}}
// ================= الحواس =================
function senses(a,v){
  const P=A[a.id], inp=a.inp; let k=0;
  for(const j of P.J){const q=v.qpos[j.q];inp[k++]=2*(q-j.lo)/(j.hi-j.lo)-1}
  for(const j of P.J) inp[k++]=Math.max(-1,Math.min(1,v.qvel[j.d]/10));
  const m=P.chest*9; // اتجاه الصدر: لفوگ وين؟ ولگدام وين؟ (مثل الأذن الداخلية)
  inp[k++]=v.xmat[m+2];inp[k++]=v.xmat[m+5];inp[k++]=v.xmat[m+8];inp[k++]=v.xmat[m+0];inp[k++]=v.xmat[m+3];inp[k++]=v.xmat[m+6];
  for(let i=0;i<3;i++) inp[k++]=v.qvel[P.rd+i]/3;           // سرعة الحوض
  for(let i=3;i<6;i++) inp[k++]=v.qvel[P.rd+i]/5;           // دورانه
  inp[k++]=v.xpos[P.pelvis*3+2]-1; inp[k++]=v.xpos[P.head*3+2]-1.6;
  for(let i=0;i<C.NT;i++) inp[k++]=Math.min(1,v.sens[P.T[i]]/(P.mass*10));  // اللمس بكل الجلد (نسبة لوزنه)
  const X=posX(P,v);
  inp[k++]=cold(X); inp[k++]=a.hp; inp[k++]=Math.min(1,a.pain/0.2);
  inp[k++]=Math.sin(a.ph); inp[k++]=Math.cos(a.ph);   // يحس بإيقاع حبله الشوكي
  {let g=cold(X+1)-cold(X);if(C.RING){const px=v.xpos[P.pelvis*3],py=v.xpos[P.pelvis*3+1];let hx=v.xmat[P.pelvis*9],hy=v.xmat[P.pelvis*9+3];const hl=Math.hypot(hx,hy)||1;g=cold(posXat(px+hx/hl,py+hy/hl))-cold(X)} inp[k++]=g*5;} // البرد يزيد لگدام لو يخف                              // البرد يزيد لورا لو لگدام
  // العين: تشوف العاصفة إذا الوجه متجه لوراه (لازم يلف راسه أو جسمه)، وإذا الراس متجه للأرض أو السما ما يشوف زين
  const hm=P.head*9, fz=v.xmat[hm+6], fx=C.RING?(()=>{const px=v.xpos[P.pelvis*3],py=v.xpos[P.pelvis*3+1],dl=Math.hypot(px,py)||1;return -(v.xmat[hm+0]*px+v.xmat[hm+3]*py)/dl})():v.xmat[hm+0], see=Math.max(0,-fx)*Math.max(0,1-Math.abs(fz)*1.5);
  inp[k++]=see*Math.max(0,1-(X-S.storm)/30);
  inp[k++]=inWarm(X)?1:0;
  // العين تشوف الأرض الخضرة إذا الوجه متجه لگدام (وكل ما تقرب تبين أكبر)
  inp[k++]=(a.temp-35)/2;                                      // حرارة جسمه
  inp[k++]=STAND()&&!S.up&&!inWarm(X)?Math.max(0,fx)*Math.max(0,1-Math.abs(fz)*1.5)*Math.max(0,1-(warmX()-X)/30):0;
  inp[k++]=1-a.food;                                           // الجوع
  if(C.COMB){comErr(a,v);inp[k++]=Math.max(-1,Math.min(1,a.eF/0.15));inp[k++]=Math.max(-1,Math.min(1,a.eS/0.1))} // خريطة الجسم
}
// ================= الخطوة =================
function views(){return {com:data.subtree_com,qpos:data.qpos,qvel:data.qvel,xpos:data.xpos,xmat:data.xmat,sens:data.sensordata,ctrl:data.ctrl,af:data.actuator_force,av:data.actuator_velocity,act:data.act}}
function step(){
  const v=views(), doThink=(S.tick++%C.THINK)===0, dt=C.DT;
  for(const a of S.pop){
    const P=A[a.id];
    if(!a.alive){for(let u=0;u<C.NM;u++)v.ctrl[P.u0+u]=0;continue}
    if(doThink){
      const hp=a.hp, pain=Math.max(0,(a.hpThink-hp)/(dt*C.THINK)); a.pain=pain; a.hpThink=hp;
      learn(a,Math.min(3,pain/0.1)); senses(a,v); think(a); if(C.CB) cerebellum(a,v);
    }
    // الحبل الشوكي (رد فعل الإنسان، مو تعلّم): العقل يختار وين يكون كل مفصل، والعضلتين المتقابلتين
    // تتقلصن بروحهن حسب شگد المفصل بعيد عن هالمكان وشگد ينمط بسرعة (مثل مطرقة الركبة). العضلة بس تسحب.
    const co=0.15*(a.out[C.NJ]+1);
    // منعكس الخطوة (اختيار علي، مثل الطفل اللي يتولد): بالحبل الشوكي مولد إيقاع يحرك الرجلين بالتناوب
    // (ورك لگدام ولورا، والركبة تنثني وهي رايحة لگدام). يبدي مطفي، والعقل يختار شگد قوته وسرعته.
    // علي يتحكم بواحد (رقم 28، نسخة العقل الوسط، ما يدخل بحساب التطور): هو يگله امشي/أسرع/رفرف، والعقل يمسك التوازن
    const pl=PL.on&&a.id===C.PLAYER;
    // خطوة النجاة (فطرة، مثل الطفل): إذا مال لگدام، الحبل الشوكي بروحه يشغل الخطوة. العقل يكدر يقويها أو يضعفها.
    if(C.COMB) comErr(a,v);
    // الأذن الداخلية تحس الميلان نسبة لوين وجهه (مو نسبة لاتجاه ثابت بالعالم): بالعالم الدائري كل واحد وجهه لصوب
    const zx=v.xmat[P.chest*9+2],zy=v.xmat[P.chest*9+5];let hx0=v.xmat[P.pelvis*9],hy0=v.xmat[P.pelvis*9+3];const hl0=Math.hypot(hx0,hy0)||1;hx0/=hl0;hy0/=hl0;
    const leanHF=zx*hx0+zy*hy0, leanHS=-zx*hy0+zy*hx0;
    const leanF=leanHF, stepAuto=C.STEPT*Math.max(0,1+(a.out[C.NJ+6]||0))*Math.max(0,leanF-0.05);
    if(C.CBT){let hx=v.xmat[P.pelvis*9],hy=v.xmat[P.pelvis*9+3];const px=v.xpos[P.pelvis*3],py=v.xpos[P.pelvis*3+1];const g=a.goal||(C.RING?[0,0]:null);
      if(a.turnCmd!=null) a.turn=a.turnCmd; else if(g){const ang=Math.atan2(g[1]-py,g[0]-px)-Math.atan2(hy,hx);a.turn=C.CBTG*Math.atan2(Math.sin(ang),Math.cos(ang))} else a.turn=0;}
    if(C.CBW) a.drive=C.WALKD!=null&&C.WALKD!==''?+C.WALKD:Math.max(0,a.out[C.NJ+1]);
    const amp=Math.min(1.5,Math.max(stepAuto,pl?PL.walk*(PL.fast?1:0.75):Math.max(0,a.out[C.NJ+1]))), fr=pl?(PL.fast?1.5:0.95):0.6+0.45*(a.out[C.NJ+2]+1);
    a.ph=(a.ph+6.283*fr*dt)%6.283;
    const cpg=C.CPG; for(let i=0;i<cpg.length;i++) cpg[i]=0;
    if(amp>0){const sL=Math.sin(a.ph),cL=Math.cos(a.ph);
      cpg[C.LEG.hipFL]=amp*C.CPGHIP*sL; cpg[C.LEG.hipFR]=-amp*C.CPGHIP*sL;
      cpg[C.LEG.kneeL]=amp*C.CPGKNEE*Math.max(0,cL); cpg[C.LEG.kneeR]=amp*C.CPGKNEE*Math.max(0,-cL);
      // وين يحط رجله (مخيخ المشي): الرجل اللي بالهوا تروح لگدام أكثر كل ما ثقله رايح لگدام أسرع
      if(C.CBW&&a.eF!=null){const fp=Math.max(-0.5,Math.min(0.8,C.CBWF*a.eF)); if(cL>0) cpg[C.LEG.hipFL]+=fp; else cpg[C.LEG.hipFR]+=fp;}}
    // اللفّة (مخيخ اللف): الرجل اللي بالهوا تندار لصوب اللفة، واللي على الأرض تدير الحوض لنفس الصوب. a.turn من -1 (يمين) لـ1 (يسار)
    if(C.CBT&&a.turn){const u=Math.max(-1,Math.min(1,a.turn))*C.CBTA, zl=v.xpos[3*P.ft[0]+2], zr=v.xpos[3*P.ft[1]+2], sw=zl>zr?C.LEG.hipRL:C.LEG.hipRR, st=zl>zr?C.LEG.hipRR:C.LEG.hipRL; cpg[sw]+=u; cpg[st]-=u*C.CBTS;}
    // رفرفة الأجنحة: نفس الإيقاع، الجناحين سوا (مثل الطيور). يبدي مطفي، والعقل يختار قوته.
    const wamp=pl?(PL.flap?1:0):Math.max(0,a.out[C.NJ+3]||0);
    // فطرة التوازن (فكرة علي، مثل الإنسان): الأذن الداخلية تحس إذا الجسم مايل لگدام لو لورا، والحبل الشوكي
    // بروحه يدفع بأصابع الرجل ويرجع الورك حتى ما يوكع. يتولد شغال، والعقل يكدر يقويه أو يضعفه.
    {const lean=leanHF+(C.COMB?C.COMK*a.eF/0.3:0), g=C.BAL*(1+a.out[C.NJ+4]||0)*3*lean;
      cpg[C.LEG.ankFL]+=g; cpg[C.LEG.ankFR]+=g; cpg[C.LEG.hipFL]-=g*0.5; cpg[C.LEG.hipFR]-=g*0.5;
      // التوازن للجنب: إذا مال لليمين لو اليسار، الچاحل والورك يرجعونه
      const leanS=leanHS+(C.COMB?C.COMK*a.eS/0.3:0), gs=C.BALS*Math.max(0,1+(a.out[C.NJ+5]||0))*3*leanS;
      cpg[C.LEG.ankIL]+=gs; cpg[C.LEG.ankIR]-=gs; cpg[C.LEG.hipAL]+=gs*0.5; cpg[C.LEG.hipAR]-=gs*0.5;}
    if(wamp>0&&C.LEG.wgFL>=0){a.wph=((a.wph||0)+6.283*fr*C.WINGF*dt)%6.283; const w=wamp*C.CPGWING*Math.sin(a.wph),tw=wamp*C.CPGTWIST*Math.cos(a.wph);cpg[C.LEG.wgFL]+=w;cpg[C.LEG.wgFR]+=w;cpg[C.LEG.wgTL]+=tw;cpg[C.LEG.wgTR]+=tw;}
    // برنامج الگعدة (الحبل الشوكي، مثل الطفل اللي يتعلم يگوم): إذا راسه بقى واطي، يسوي حركات الگعدة خطوة خطوة، وبعدها يرجع للعقل
    let gu=null; if(C.GU&&(a.guk||C.GUK)){const K=a.guk||C.GUK,hz=v.xpos[3*P.head+2];
      if(!a.gu){a.lowT=hz<0.7?(a.lowT||0)+dt:0; if(a.lowT>0.4){a.gu={t:0};a.getups=(a.getups||0)+1}}
      if(a.gu){a.gu.t+=dt;const n=K.length/C.NJ,f=a.gu.t/C.GUD,k=Math.floor(f);if(k>=n-1){a.gu=null;a.lowT=0}else{const r=f-k;gu=new Float64Array(C.NJ);for(let i=0;i<C.NJ;i++)gu[i]=K[k*C.NJ+i]*(1-r)+K[(k+1)*C.NJ+i]*r}}}
    a.inGU=!!gu;
    // المشي المكتوب (walker.js): أهداف الرجلين بالراديان، تغلب على العقل والإيقاع والمخيخ للرجلين بس
    let wc=null; if(a.wOff)a.walk=null; /* wOff: this one stands with its brain (the walker only knows walking) */ if(C.WCTL&&!gu&&!a.wOff&&makeWalker){if(!WALKER)WALKER=makeWalker(C); a.ctl=a.ctl||new Float64Array(C.NJ); wc=WALKER.step(a,P,v,dt,a.ctl)}
    for(let i=0;i<C.NJ;i++){let j=P.J[i],o=gu?Math.max(-1,Math.min(1,gu[i])):Math.max(-1,Math.min(1,a.out[i]+cpg[i])),r0=C.REST&&C.P0T?C.P0T[i]:0,tgt0=o>0?r0+o*(j.hi-r0):r0+o*(r0-j.lo),/* فطرة الوضعية (فكرة علي، مثل الطفل): العقل الساكت = يمسك وكفة الولادة، والعقل يعدّل عليها *//* أول ثانية من الولادة العضلات تصحى شوية شوية من الوكفة الأولى، ما تنفض مرة وحدة */tgt=C.P0T&&a.age<C.WAKE?C.P0T[i]+(tgt0-C.P0T[i])*a.age/C.WAKE:tgt0,tg=wc&&wc[i]===wc[i]?Math.max(j.lo,Math.min(j.hi,wc[i])):a.cb&&!gu?Math.max(j.lo,Math.min(j.hi,tgt+a.cb[i])):tgt,e=C.RKPJ[i]*(tg-v.qpos[j.q])-C.RKVJ[i]*v.qvel[j.d];
      // المخيخ يعرف وزن جسمه: يحسب العزم اللي تحتاجه كل مفصل حتى ما يطيح بالجاذبية (ناقص الأوتار) ويضيفه للعضلة الصح
      if(C.CB&&C.CBG){const t=data.qfrc_bias[j.d]-data.qfrc_passive[j.d];e+=C.CBG*(t>0?t/C.TMX[P.u0+2*i]:t/C.TMX[P.u0+2*i+1])}
      const f1=a.fat[2*i],f2=a.fat[2*i+1];
      v.ctrl[P.u0+2*i]=Math.max(0,Math.min(1,co+e))*(1-0.7*f1); v.ctrl[P.u0+2*i+1]=Math.max(0,Math.min(1,co-e))*(1-0.7*f2);}
  }
  // إيد الأم (تجربة الليل، مثل الطفل اللي يتعلم يوكف): قوة ناعمة تمسك صدره بمكان الوكفة، وتضعف كل ما يتعلمون، لحد ما تختفي.
  // ما تنطي نقاط، بس تخليه يحس شلون الوكفة. القوة أقصاها (المساعدة × وزنه).
  {const xf=data.xfrc_applied; xf.fill(0);
   for(const a of S.pop){if(a.push&&S.t<a.push[2]){const b=A[a.id].chest;xf[6*b]+=a.push[0];xf[6*b+1]+=a.push[1]}} // دفعة (للفحص: نوگعه ونشوف يگوم)
   if(C.ASSIST&&UP()&&(S.assist||0)>0){const g=gravity();
    for(const a of S.pop){if(!a.alive||a.ax==null)continue;const P=A[a.id],b=P.chest,cx=data.xpos[3*b],cy=data.xpos[3*b+1],cz=data.xpos[3*b+2],v=data.qvel,cap=S.assist*P.mass*g,k=S.assist*P.mass*g/0.15;
     const cl=f=>Math.max(-cap,Math.min(cap,f));
     xf[6*b]=cl(-k*(cx-a.ax)-0.3*k*v[P.rd]*0.1);xf[6*b+1]=cl(-k*(cy-a.ay)-0.3*k*v[P.rd+1]*0.1);xf[6*b+2]=cl(Math.max(0,k*(a.az-cz))-0.3*k*v[P.rd+2]*0.1);}}
   /* معسكر الوكفة: دفعات خفيفة من جهة عشوائية على الصدر كل 2-4 ثواني (مثل الريح)، تقوى كل ما نصهم يصمدون */
   if(C.CAMP&&(S.push||0)>0&&S.t>1){const g=gravity();for(const a of S.pop){if(!a.alive)continue;const P=A[a.id],b=P.chest;
     if(a.pt==null)a.pt=1+Math.random()*2;if(S.t>=a.pt){const th=Math.random()*2*Math.PI;a.pfx=Math.cos(th);a.pfy=Math.sin(th);a.pe=S.t+0.2;a.pt=S.t+2+Math.random()*2}
     if(a.pe&&S.t<a.pe){xf[6*b]+=S.push*P.mass*g*a.pfx;xf[6*b+1]+=S.push*P.mass*g*a.pfy}}}}
  mj.mj_step(model,data);
  const w=views();
  S.t+=dt; if(S.t>2&&!STAND()) S.storm+=stormV()*dt;
  for(const a of S.pop){ if(!a.alive) continue;
    const P=A[a.id], X=posX(P,w), hz=w.xpos[P.head*3+2], W=P.mass*gravity();
    let bare=0,feet=0,hands=0,sit=0;
    for(const i of C.SKIN) if(w.sens[P.T[i]]>1) bare++;
    for(const i of C.FEET) feet+=w.sens[P.T[i]];
    for(const i of C.HANDS) if(w.sens[P.T[i]]>1) hands=1;
    for(const i of C.SIT) if(w.sens[P.T[i]]>1) sit=1;
    const headHit=w.sens[P.T[C.HEADP]]>1;
    // البرد: يزيد كل ما تقرب العاصفة، والهوا يم الثلج أبرد (الراس الواطي يبرد أكثر)
    const low=Math.max(0,Math.min(1,1-hz/1.7));
    // حرارة الجسم (طلب علي: نرتب الجسم): البرد والجلد على الثلج يسحبون حرارة، والعضلات اللي تشتغل تولّد حرارة.
    // إذا نزلت الحرارة تحت 35 يبدي يتأذى. بالأرض الدافية يدفى ويتعالج.
    const warm=inWarm(X);
    const loss=C.KLOSS*(cold(X)*(1+C.LOWAIR*low)+(warm?0:C.BARET*bare));
    let pw=0,hold=0; for(let u=P.u0;u<P.u0+C.NM;u++){pw+=Math.abs(w.af[u]*w.av[u]);hold+=w.ctrl[u]*w.ctrl[u]}
    a.pwSum+=pw*dt;
    // الأكل (فكرة علي: منطقة الأمان بيها أكل): الجسم يحرق أكله بالوقت وبالشغل. الأكل بس بالأرض الدافية.
    // إذا الأكل قل الجسم ما يكدر يسوي حرارة، وإذا خلص يبدي يتأذى من الجوع.
    if(C.HUNGER) a.food=Math.max(0,Math.min(1,a.food-(C.FOODB+C.FOODW*pw)*dt+(warm?C.EAT*dt:0)));
    const meta=C.META*Math.min(1,a.food/0.3);
    if(a.food<=0) a.hp-=C.STARVE*dt;
    a.temp+=(meta+C.KHEAT*pw-loss+(warm?0.5*Math.max(0,37.5-a.temp):0))*dt; a.temp=Math.min(38.5,a.temp);
    if(a.temp<35) a.hp-=C.HYPO*(35-a.temp)*dt;
    if(X<S.storm) a.hp-=C.STORM*dt;
    if(warm){a.hp=Math.min(1,a.hp+C.HEAL*dt);if(!a.reached){a.reached=true;a.reachT=a.age}}
    if(headHit) a.hp-=C.HEAD*dt;
    const gF=feet/W; a.impMax=Math.max(a.impMax,gF); if(gF>2.5) a.hp-=C.IMPACT*(gF-2.5)*dt; // النزول القوي يأذي
    // العضلات تتعب: شغل (قوة × سرعة) + مسكة (العضلة المشدودة تصرف حتى لو ما تتحرك)
    a.hp-=(C.EFFORT*pw+C.HOLD*hold/C.NM*10)*dt;
    // تعب كل عضلة لوحدها: اللي تشتغل بقوة تتعب وتضعف (لحد 70%)، وترتاح لما ترخي
    for(let u=0;u<C.NM;u++){const c=w.ctrl[P.u0+u],f=a.fat[u];a.fat[u]=Math.max(0,Math.min(1,f+(C.FUP*c*c-C.FDN*(1-c)*f)*dt))}
    a.age+=dt; a.best=Math.max(a.best,X); if(hz>1.2) a.upT+=dt; // وقت الوكفة (الراس أعلى من 120 سم)
    const vx=Math.hypot(w.qvel[P.rd],w.qvel[P.rd+1]);
    if(Math.abs(vx)>0.15){a.moveT+=dt;a.headSum+=hz*dt;if(hands)a.handT+=dt;if(sit)a.sitT+=dt;if(feet<1&&!bare)a.airT+=dt}
    if(C.PUPPET){a.hp=1;a.temp=37;a.food=1}
    if(a.hp<=0){a.hp=0;a.alive=false}
  }
  if(!C.PUPPET&&(S.t>=C.LIFE||S.pop.every(a=>!a.alive))){
    if(S.life<C.LIVES-1){nextLife();return false}
    endGen(); return true;
  }
  return false;
}
function lifeFit(a){return a.age+(a.alive?a.hp*5:0)}
function fitness(a){const L=a.lives;return (L.reduce((x,y)=>x+y,0)+lifeFit(a))/(L.length+1)}
function nextLife(){
  S.life++;
  S.pop=S.pop.map(a=>{const b=newAgent(a.brain,a.id);b.w=a.w;b.lives=[...a.lives,lifeFit(a)];b.champ=a.champ;return b});
  resetLife();
}
function headH(a){return a.moveT>0?a.headSum/a.moveT:0}
function style(a){
  if(a.best<1.5||a.moveT<3) return 'still';
  if(a.sitT/a.moveT>0.35) return 'crawl';
  if(a.handT/a.moveT>0.25) return 'four';
  if(a.airT/a.moveT>0.12) return 'run';
  return 'two';
}
const SN={run:'يركض 🏃',two:'على رجلين 🧍',four:'على أربع 🐒',crawl:'على طيزه 🍑',still:'ما مشى'};
function say(m,big){S.log.unshift({g:S.gen,m,big:!!big});if(S.log.length>60)S.log.length=60;S.logDirty=true}
function endGen(){
  const P=S.pop,n=P.length, sorted=[...P].sort((p,q)=>fitness(q)-fitness(p));
  const surv=P.filter(a=>a.alive).length, survUp=P.filter(a=>a.alive&&a.upT>0.5*C.LIFE).length, styles={run:0,two:0,four:0,crawl:0,still:0}; for(const a of P) styles[style(a)]++;
  const bestD=Math.max(...P.map(a=>a.best)), movers=P.filter(a=>style(a)!=='still');
  const up=movers.length?movers.reduce((s,a)=>s+headH(a),0)/movers.length:0;
  const avgLife=P.reduce((s,a)=>s+fitness(a),0)/n, vTop=Math.max(...P.map(a=>a.age>0?a.best/a.age:0));
  const upTop=Math.max(...P.map(a=>a.upT)), upAvg=P.reduce((x,a)=>x+a.upT,0)/n;
  S.hist.push({as:S.assist,pu:S.push||0,reach:P.filter(a=>a.reached).length/n,upTop,upAvg,g:gravity()/9.81,r:surv/n,d:bestD,st:styles,up,v:vTop,sv:stormV(),life:avgLife,best:fitness(sorted[0])});
  if(S.hist.length>400) S.hist.shift();
  const F=S.firsts;
  if(!F.stand&&sorted[0].lives.length&&fitness(sorted[0])>20){F.stand=S.gen;say('🧍 أول واحد صار يعيش أكثر من 20 ثانية بالمعدل',true)}
  if(!F.reach&&P.some(a=>a.reached)){F.reach=S.gen;say(`🌿 أول واحد وصل للأرض الدافية (${SN[style(P.find(a=>a.reached))]})`,true)}
  if(!F.up5&&upTop>5){F.up5=S.gen;say(`🧍 أول واحد وكف ${upTop.toFixed(0)} ثواني!`,true)}
  if(!F.up30&&upTop>30){F.up30=S.gen;say('🧍‍♂️ أول واحد بقى واكف أكثر من 30 ثانية',true)}
  if(!F.move&&bestD>3){F.move=S.gen;say(`💡 أول واحد تحرك أكثر من 3 متر (${SN[style(P.find(a=>a.best===bestD))]})`,true)}
  if(!F.surv&&surv>0){F.surv=S.gen;say('🌬️ أول واحد نجا من العاصفة لآخر عمره!',true)}
  if(!F.run&&styles.run>0){F.run=S.gen;say('🏃 أول واحد ركض!',true)}
  const reached=P.filter(a=>a.reached).length;
  if(UP()&&C.ASSIST&&(S.assist||0)>0){/* mother's hand follows the 5-gen average: weaker when they hold, stronger again when they fall back */S.asW=(S.asW||[]).concat(upAvg).slice(-5);const mA=S.asW.reduce((x,y)=>x+y,0)/S.asW.length;if(S.asW.length>=5&&mA>=0.45*C.LIFE){S.assist=Math.max(0,+(S.assist-0.02).toFixed(2));S.asW=[];if(Math.round(S.assist*100)%10===0)say(`🤱 الإيد تضعف شوية شوية: هسه ${Math.round(S.assist*100)}%`,true)}else if(S.asW.length>=5&&mA<0.25*C.LIFE&&S.assist<1){S.assist=+(S.assist+0.02).toFixed(2);S.asW=[];say(`🤱 الإيد ترجع تسندهم شوية: ${Math.round(S.assist*100)}%`)}}
  else if(UP()&&C.CAMP){/* الريح تمشي على معدل آخر 5 أجيال: تقوى شوية إذا صمدوا، وتخف إذا رجعوا يطيحون */S.puW=(S.puW||[]).concat(survUp/n).slice(-5);const mP=S.puW.reduce((x,y)=>x+y,0)/S.puW.length;
    if(S.puW.length>=5&&mP>=0.5){S.push=+((S.push||0)+0.01).toFixed(2);S.puW=[];say(`💨 صمدوا! الدفعات صارت أقوى: ${Math.round(S.push*100)}% من وزنهم`,true)}else if(S.puW.length>=5&&mP<0.2&&(S.push||0)>0){S.push=Math.max(0,+(S.push-0.01).toFixed(2));S.puW=[];say(`💨 الريح خفّت: ${Math.round(S.push*100)}%`)}}
  else if(UP()){if(survUp>=n/2&&!(C.ASSIST&&(S.assist||0)>0)){S.up=false;say('🧍 أغلبهم صاروا يوكفون ويعيشون للآخر! هسه تطلع الأرض الدافية گدامهم 🌿',true)}}
  else if(STAND()){
    // وكفوا: نصهم عاشوا عمرهم كامل ← الجاذبية تزيد. وصلوا: نصهم وصلوا للدافي ← الدافي يبعد نص متر.
    if(reached>=n/2&&!(C.RING&&warmX()>=C.WARM0)){S.warmLv=(S.warmLv||0)+1;say(`🌿 نصهم وصلوا للدافي! هسه صار أبعد: ${warmX().toFixed(1)} م`,true)}
    if(survUp>=n/2||reached>=n/2){S.grav=Math.min(1,+((S.grav||0)+0.05).toFixed(2));
      if(S.grav>=1&&!C.RING){S.stage='storm';S.level=0;say('🌍 الجاذبية صارت مثل الأرض! هسه ترجع العاصفة 🌬️',true)}
      else say(`🪐 الجاذبية زادت: ${Math.round(gravity()/9.81*100)}% من الأرض`,true)} }
  else if(surv>=n/2&&S.level<1){S.level=Math.min(1,+(S.level+0.05).toFixed(2));say(`🌬️ العاصفة صارت أسرع: ${stormV().toFixed(2)} م/ث`,true)}
  if(S.gen%10===0) say(`معدل العمر ${avgLife.toFixed(1)} ثانية، ونجا ${surv} من ${n}. أبعد واحد ${bestD.toFixed(1)} م`);
  // أفضل 15 عقل بهالجيل: نحفظهم حتى نكدر نورثهم (زر «من الأجداد»)
  S.top=sorted.slice(0,15).map(a=>({b:a.brain.map(v=>+v.toFixed(4)),f:+fitness(a).toFixed(2),sex:a.sex}));
  if(S.algo==='es'&&!S.es){esStart([sorted[0].brain]);S.gen++;spawnGen(esSample());S.chartDirty=true;return}
  /* فكرة علي: كل ELITE أجيال، أطول واحد عاش بهالأجيال يصير هو الوسط اللي تطلع منه العشيرة */
  if(S.algo==='es'&&S.es&&C.ELITE>0){const f0=fitness(sorted[0]);if(S.eliteF==null||f0>S.eliteF){S.eliteF=f0;S.eliteB=sorted[0].brain.slice()}
    if(S.gen%C.ELITE===0&&S.eliteB){S.es.mean=S.eliteB.slice();S.es.m.fill(0);say(`👑 الأفضل بآخر ${C.ELITE} أجيال (عاش ${S.eliteF.toFixed(1)}) صار أبو العشيرة`);S.eliteF=null;S.eliteB=null;ESeps=null}}
  if(S.algo==='es'){S.gen++;spawnGen(esNext(P));S.chartDirty=true;return}
  // فكرة علي: أفضل 15 يعيشون جيل ثاني، والـ15 الباقين أطفالهم (أب وأم من الأفضل). كل واحد يبقى بجنسه.
  const top=sorted.slice(0,n/2), next=new Array(n), free={m:[],f:[]};
  for(let i=0;i<n;i++) free[sexes[i]].push(i);
  for(const a of top) next[free[a.sex].shift()]=a.brain.slice();
  const topM=top.filter(a=>a.sex==='m'), topF=top.filter(a=>a.sex==='f');
  const rest=[...free.m,...free.f].sort((x,y)=>x-y), dads=topM.length?topM:top, moms=topF.length?topF:top;
  rest.forEach((slot,k)=>{next[slot]=child(dads[k%dads.length].brain,moms[(k+Math.floor(k/dads.length))%moms.length].brain)});
  S.gen++; spawnGen(next); S.chartDirty=true;
}
// ===== تطور ES: عقل واحد "وسط" للعشيرة، وكل جيل نجرب حواليه نسخ صغيرة مختلفة (+ و−)، والوسط يمشي باتجاه اللي عاشت أطول =====
// المقياس الوحيد يبقى العيش. أزواج: (0،2) (1،3) (4،6) (5،7)... كل زوج نفس الجنس، و28 و29 هم الوسط نفسه (ذكر وأنثى).
let ESeps=null;
function esPairs(){const pr=[];for(let b=0;b+3<C.POP-2;b+=4){pr.push([b,b+2],[b+1,b+3])}return pr}
function esSample(){const E=S.es,N=C.NW+1,pr=esPairs(),out=new Array(C.POP);ESeps=[];
  for(const [i,j] of pr){const e=new Float64Array(N);for(let k=0;k<N;k++)e[k]=gauss();ESeps.push(e);
    out[i]=E.mean.map((x,k)=>x+E.sig*e[k]); out[j]=E.mean.map((x,k)=>x-E.sig*e[k])}
  for(let i=0;i<C.POP;i++) if(!out[i]) out[i]=E.mean.slice();
  return out}
function esNext(P){const E=S.es,N=C.NW+1,pr=esPairs();
  if(ESeps&&ESeps.length===pr.length){
    const idx=[];pr.forEach(([i,j])=>{idx.push(i,j)});
    const f=idx.map(i=>fitness(P[i])), ord=[...f.keys()].sort((a,b)=>f[a]-f[b]), u=new Array(f.length);
    ord.forEach((k,r)=>u[k]=r/(f.length-1)-0.5);
    const g=new Float64Array(N);
    pr.forEach((_,q)=>{const d=u[2*q]-u[2*q+1],e=ESeps[q];for(let k=0;k<N;k++)g[k]+=d*e[k]});
    E.t++;const b1=0.9,b2=0.999,lr=C.ESLR;
    for(let k=0;k<N;k++){const gk=g[k]/(pr.length*2*E.sig);E.m[k]=b1*E.m[k]+(1-b1)*gk;E.v[k]=b2*E.v[k]+(1-b2)*gk*gk;
      E.mean[k]+=lr*(E.m[k]/(1-b1**E.t))/(Math.sqrt(E.v[k]/(1-b2**E.t))+1e-8)-0.002*lr*E.mean[k]}
  }
  return esSample()}
function esStart(brains){const best=brains[0]||randBrain();S.algo='es';S.es={mean:best.slice(),m:new Array(C.NW+1).fill(0),v:new Array(C.NW+1).fill(0),t:0,sig:C.ESSIG};return esSample()}
// فكرة علي: الأجداد. أفضل 15 عقل يتوزعون على الكل (كل عقل بجسم ذكر وجسم أنثى)، وبعد أول جيل
// أحسن واحد بيهم يصير بداية تعلم جديد (ES). العالم يرجع لنفس المرحلة اللي وصلوها.
function fromAncestors(A){
  if(!model) build();
  const L=A.layout||{NJ:C.NJ,NT:C.NT,NE:C.NE,NC:C.NC};
  const top=(A.mean?[{b:A.mean},...A.top]:A.top).map(t=>upgrade(t.b,L)); // العقل الوسط أول واحد
  S={v:1,mode:'run3d',layout:{NJ:C.NJ,NT:C.NT,NE:C.NE,NC:C.NC},stage:A.stage||'stand',up:A.up!==undefined?!!A.up:true,assist:A.assist,grav:A.grav||0,warmLv:A.warmLv||0,gen:1,t:0,hist:[],firsts:{},log:[],level:A.level||0,algo:'es',es:null};
  if(A.getup&&A.getup.length%C.NJ===0){C.GUK=Float64Array.from(A.getup);if(A.gud)C.GUD=A.gud;if(env('GU')!=='0')C.GU=true}
  if(A.walk&&env('WCTL')!=='0'){C.WK=A.walk;C.WCTL=true} // المشي المكتوب وأرقامه (walker.js)
  ESeps=null;
  spawnGen(Array.from({length:C.POP},(_,i)=>top[Math.floor(i/2)%top.length].slice()));
  say(`🧬 رجعوا من الأجداد: أفضل ${top.length} عقل من جيل ${A.gen} توزعوا على الكل، ويبدون تعلم جديد منهم`,true);
}
function newWorld(brains){
  if(!model) build();
  S={v:1,mode:'run3d',layout:{NJ:C.NJ,NT:C.NT,NE:C.NE,NC:C.NC},stage:env('STAGE')||'stand',up:env('UP')!=='0',grav:+(env('GRAV')||0),gen:1,t:0,hist:[],firsts:{},log:[],level:+(env('LEVEL')||0)};
  const ok=brains&&brains.length&&brains[0].length===C.NW+1;
  const init=ok?brains.map(b=>b.slice()):Array.from({length:C.POP},randBrain);
  if((env('ALGO')||'es')==='es') spawnGen(esStart(init)); else spawnGen(init);
  say(ok?'رجعوا من آخر مكان وصلوه':'أول جيل بالعالم الحقيقي (3D): 30 جسم بعضلات وأوتار وجلد يحس. عقولهم عشوائية وما يعرفون حتى يوكفون 🧊. المرحلة الأولى: بلا عاصفة، والجاذبية خفيفة مثل القمر 🪐',true);
}
function exportState(){return {...S,pop:S.pop.map(a=>a.brain)}}
function importState(o){if(!o||o.v!==1||o.mode!=='run3d'||!o.pop)return false;if(!model)build();const L=o.layout||{NJ:23,NT:17,NE:0};const p=o.pop.map(b=>upgrade(b,L));S=o;S.layout={NJ:C.NJ,NT:C.NT,NE:C.NE,NC:C.NC};S.pop=null;if(S.es){if(S.es.mean.length!==C.NW+1){S.es.mean=upgrade(S.es.mean,L);S.es.m=new Array(C.NW+1).fill(0);S.es.v=new Array(C.NW+1).fill(0);S.es.t=0}S.es.sig=C.ESSIG}if((env('ALGO')||'es')==='es'&&S.algo!=='es'){spawnGen(esStart(p));return true}if(S.algo==='es'&&S.es){spawnGen(esSample());return true}spawnGen(p);return true}
function bodyPose(){return {xpos:data.xpos,xquat:data.xquat,geom_xpos:data.geom_xpos,geom_xmat:data.geom_xmat}}
return {C,get S(){return S},get model(){return model},get data(){return data},get A(){return A},meta:()=>meta,
  rw,PL,UP,newWorld,fromAncestors,setPose,groundAll,lowZ,setGravity,step,fitness,gravity,STAND,warmX,style,SN,headH,stormV,cold,exportState,importState,bodyPose};
}
if(typeof module!=='undefined') module.exports=IceSim3D; else root.IceSim3D=IceSim3D;
})(typeof window!=='undefined'?window:globalThis);
