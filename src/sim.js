// أرض الثلج v0.6 (عالم دائري) — قلب المحاكاة (فيزياء + عقول + تطور). يشتغل بالمتصفح وبـ node للفحص.
// احنا نبرمج الجسم والعالم بس. السلوك (شلون يمشي، على 2 لو على 4) يكتشفونه بالتطور.
(function(root){
"use strict";
function IceSim(pl){
const V=pl.Vec2;
const C={
  WARM:9, OUTER:40, START:15, POP:30, LIFE:60, DT:1/60, THINK:2, TURN:1.5, RAYS:7, RAYLEN:30, YAW:1.4, DOORW:0.09,
  NI:54, NH:16, NO:20, ELITE:6, POOL:14, MRATE:0.05, MSIZE:0.2, PAIRS:8, ELDERS:2,
  DOOR:1.35, DOOR0:2.3, FIRE:0.8, HEAT:0.25, COLD:0.022, TWIST:+((typeof process!=='undefined'&&process.env.TWIST)||0), TURNE:0.004, IMPACT:+((typeof process!=='undefined'&&process.env.IMPACT)||0.08), TENDON:(typeof process!=='undefined'&&process.env.TENDON==='0')?0:1, LIVES:+((typeof process!=='undefined'&&process.env.LIVES)||3), PAIN:(typeof process!=='undefined'&&process.env.PAIN==='0')?0:1, HEAD:0.027, HEAL:0.05, OSC:1.2, DENS:120, BARE:0.006, STORM:0.5, VMAX:2.5, STORMGAP:3, RUNLIFE:40, LOWAIR:1.5, EFFORT:+((typeof process!=='undefined'&&process.env.EFFORT)||2e-5)
};
const GROUND=1, BODY=2;
// ================= الجسم (واقف ووجهه لليمين، الأصل = بين القدمين على الأرض) =================
// أجزاء: [اسم، نوع، عرض/نص قطر، طول، x، y، كثافة]
const PARTS=[
  ['torso','box',0.32,0.40,0,1.33,1],     // الصدر
  ['pelvis','box',0.30,0.24,0,1.03,1],    // الحوض
  ['head','head',0.12,0.10,0,1.56,1],     // الرگبة + الراس جسم واحد
  ['uarmL','box',0.08,0.30,0,1.33,1],['farmL','box',0.07,0.26,0,1.05,1],['handL','box',0.06,0.10,0,0.87,1],['fingL','box',0.05,0.08,0,0.78,1],
  ['uarmR','box',0.08,0.30,0,1.33,1],['farmR','box',0.07,0.26,0,1.05,1],['handR','box',0.06,0.10,0,0.87,1],['fingR','box',0.05,0.08,0,0.78,1],
  ['thighL','box',0.13,0.44,0,0.72,1],['shinL','box',0.10,0.42,0,0.29,1],['footL','box',0.18,0.06,0.02,0.03,1],['toeL','box',0.07,0.05,0.145,0.025,1],
  ['thighR','box',0.13,0.44,0,0.72,1],['shinR','box',0.10,0.42,0,0.29,1],['footR','box',0.18,0.06,0.02,0.03,1],['toeR','box',0.07,0.05,0.145,0.025,1],
];
// مفاصل: [اسم، أب، ابن، x، y، أقل زاوية، أكثر زاوية، قوة]. الزاوية الموجبة = عكس عقارب الساعة (الإيد والرجل لگدام).
// الحدود من مدى حركة مفاصل الإنسان. أول 11 نفس الترتيب القديم حتى الأجداد ما ينسون.
const JOINTS=[
  ['neck','torso','head',0,1.52,-0.87,1.05,30],               // الراس لجوه 50° ولورا 60°
  ['shoulderL','torso','uarmL',0,1.48,-0.87,3.14,90],['elbowL','uarmL','farmL',0,1.18,0,2.53,50],  // الچتف لگدام 180° ولورا 50°، المرفق 145°
  ['shoulderR','torso','uarmR',0,1.48,-0.87,3.14,90],['elbowR','uarmR','farmR',0,1.18,0,2.53,50],
  ['hipL','pelvis','thighL',0,0.94,-0.52,2.09,240],['kneeL','thighL','shinL',0,0.50,-2.36,0,200],['ankleL','shinL','footL',0,0.08,-0.87,0.35,90], // الورك 120°/30°، الركبة 135°، الچاحل 50°/20°
  ['hipR','pelvis','thighR',0,0.94,-0.52,2.09,240],['kneeR','thighR','shinR',0,0.50,-2.36,0,200],['ankleR','shinR','footR',0,0.08,-0.87,0.35,90],
  ['waist','pelvis','torso',0,1.14,-1.4,0.45,220],            // الظهر ينحني لگدام 80° ولورا 25°
  ['wristL','farmL','handL',0,0.92,-1.2,1.2,20],['wristR','farmR','handR',0,0.92,-1.2,1.2,20],   // الرسغ 70°
  ['fingL','handL','fingL',0,0.82,0,1.6,8],['fingR','handR','fingR',0,0.82,0,1.6,8],             // الأصابع تتسكر 90°
  ['toeL','footL','toeL',0.11,0.02,-0.35,0.9,30],['toeR','footR','toeR',0.11,0.02,-0.35,0.9,30], // أصابع الرجل
];
const NJ=JOINTS.length;
// وين كل جزء على العرض (يسار + ويمين -). نحتاجه للف: الرجل اليسرى لگدام تلف الجسم، والإيد العكسية تكدر تعادله
const DZ={torso:0,pelvis:0,head:0,uarmL:0.2,farmL:0.2,handL:0.2,fingL:0.2,uarmR:-0.2,farmR:-0.2,handR:-0.2,fingR:-0.2,thighL:0.09,shinL:0.09,footL:0.09,toeL:0.09,thighR:-0.09,shinR:-0.09,footR:-0.09,toeR:-0.09};
// [رقم المفصل، قوة الوتر، الزاوية اللي يرتاح بيها]: الركبتين والچاحلين
const TENDONS=[[6,60,-0.15],[9,60,-0.15],[7,80,0],[10,80,0]];
// ذكر وأنثى (طلب علي): هسه يختلفون بالشكل والبنية بس. الأنثى أقصر 7%، چتافها أضيق وحوضها أعرض، وعضلاتها أخف 20%.
const SEX={m:{s:1,torso:0.32,pelvis:0.30,tq:1},f:{s:0.93,torso:0.28,pelvis:0.33,tq:0.8}};
function bodyOf(sex){
  const B=SEX[sex], k=B.s;
  const parts=PARTS.map(([n,t,w,h,x,y,d])=>{
    if(n==='torso') w=B.torso; else if(n==='pelvis') w=B.pelvis; else if(t!=='head') w*=k; else w*=k;
    return [n,t,w,t==='head'?h:h*k,x*k,y*k,d];
  });
  const joints=JOINTS.map(([n,pa,ch,x,y,lo,hi,tq])=>[n,pa,ch,x*k,y*k,lo,hi,tq*B.tq*(k*k)]);
  return {parts,joints,k};
}
const TOUCH=[['footL','toeL'],['footR','toeR'],['handL','fingL','farmL'],['handR','fingR','farmR'],['head']]; // يحس إذا لمسن الأرض

let S=null;
function gauss(){let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
const NW=(C.NI+1)*C.NH+(C.NH+1)*C.NO;
// آخر رقم بالعقل = شگد يتعلم من الألم وهو عايش (جين يتطور). التعلم ما ينورث: الطفل ياخذ العقل الأصلي مال أهله.
function randBrain(){const b=Array.from({length:NW},()=>gauss()*0.15);b.push(0);return b}
const fixLen=b=>b.length===NW?[...b,0]:b;
// الألم (طلب علي: منو يعرف الغلط إذا اللي يغلط ينمحي؟): كل ما تنزل الصحة، الوصلات اللي كانت شغالة هسه تتغير شوية.
// الاتجاه والقوة يقررهن الجين، فإذا هالتعلم ما ينفع التطور يطفيه بروحه.
function learn(a,pain){
  if(!C.PAIN||pain<=0||!a.hid) return;
  const g=a.brain[NW]; if(!g) return;
  const w=a.w, inp=a.inp, h=a.hid, o=a.out, NI=C.NI,NH=C.NH,NO=C.NO, r=-0.02*g*pain; let k=0;
  for(let j=0;j<NH;j++){k++;const hj=h[j];for(let i=0;i<NI;i++,k++){w[k]=Math.max(-5,Math.min(5,w[k]+r*inp[i]*hj))}}
  for(let j=0;j<NO;j++){k++;const oj=o[j];for(let i=0;i<NH;i++,k++){w[k]=Math.max(-5,Math.min(5,w[k]+r*h[i]*oj))}}
}
function think(w,inp,keep){
  const NI=C.NI,NH=C.NH,NO=C.NO,h=new Array(NH),o=new Array(NO);let k=0;
  for(let j=0;j<NH;j++){let s=w[k++];for(let i=0;i<NI;i++)s+=w[k++]*inp[i];h[j]=Math.tanh(s)}
  for(let j=0;j<NO;j++){let s=w[k++];for(let i=0;i<NH;i++)s+=w[k++]*h[i];o[j]=Math.tanh(s)}
  if(keep) keep.h=h;
  think.h=h;
  return o;
}
// النار بالنص: حارة كلش عليها، وتدفي شوية حواليها
// العالم دائري من فوق. الأرض الدافية دائرة بالنص (نص قطرها WARM) ويحاوطها جدار بيه باب واحد.
// العالم يصعب بالتدريج (طلب علي): «المستوى» من 0 لـ 1. بالصفر ماكو جدار والنار مطفية.
// كل ما يصعب: الجدار يكبر حوالين الدافي والباب يضيق وينزل، والنار تكبر.
const lvl=()=>S?S.level||0:0;
// ================= مضمار الركض (طلب علي: نرجع نعلمهم المشي لحد الركض) =================
// أرض ثلج مستقيمة، وعاصفة ثلج تمشي وراهم من اليسار لليمين. اللي تلحكه يتجمد بسرعة.
// ما نكافئ السرعة: العاصفة بس قانون عالم. كل ما ينجون نصهم تسرع العاصفة شوية (لحد سرعة الركض).
const RUN=()=>S&&S.mode==='run';
function stormV(){const L=lvl();return 0.1+(C.VMAX-0.1)*Math.pow(L,1.5)}
function doorH(){return C.DOOR0-lvl()*(C.DOOR0-C.DOOR)}
function fireW(){return lvl()*C.FIRE}
function doorHalf(){const L=lvl();return Math.PI*(1-L)+C.DOORW*L} // نص زاوية الباب
const angDiff=(a,b)=>{let d=a-b;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return d};
function inDoor(ang){return Math.abs(angDiff(ang,S.doorA))<=doorHalf()}
function heat(X,Y){const L=lvl();if(L<=0||RUN())return 0;const r=Math.hypot(X,Y),fw=fireW();if(r<fw)return 1;if(r<fw+1.2)return 0.5*L*(1-(r-fw)/1.2);return 0}
function cold(X,Y){if(RUN()){const d=X-S.storm;return d<=0?1:Math.min(1,0.2+0.8*Math.max(0,1-d/8))}const r=Math.hypot(X,Y);if(r<C.WARM)return 0;return Math.min(1,0.35+0.65*(r-C.WARM)/(C.OUTER-C.WARM))}
function hitCircle(X,Y,ux,uy,R){const b=X*ux+Y*uy,c=X*X+Y*Y-R*R,d=b*b-c;if(d<0)return null;const q=Math.sqrt(d);return [-b-q,-b+q]}
// شنو أكو گدامه (sg=1) أو وراه (sg=-1): جدار كامل (low=0)، باب (سقف بطول low)، لو ماكو
function obstacleAhead(a,sg){
  if(RUN()) return null;
  const ux=Math.cos(a.H)*sg, uy=Math.sin(a.H)*sg; let best=null;
  for(const [R,ring] of [[C.WARM,true],[C.OUTER,false]]){
    const h=hitCircle(a.X,a.Y,ux,uy,R); if(!h) continue;
    for(const t of h){ if(t<=0.02) continue;
      if(best&&t>=best.t) continue;
      if(ring){ if(lvl()<=0) continue; const ang=Math.atan2(a.Y+uy*t,a.X+ux*t); best={t,low:inDoor(ang)?doorH():0}; }
      else best={t,low:0};
    }
  }
  return best;
}
// العينين بالراس مثل الإنسان: يشوفن لگدام بس (180°)، 7 خطوط نظر من اليسار لليمين.
// الراس يلتفت (عضلة 20) لحد 80° يمين ويسار، فحتى يشوف وراه لازم يلتفت أو يلف جسمه.
// كل خط نظر يشوف شگد قريب الأخضر (أو الباب المفتوح)، وشگد قريب الجدار.
function look(a,inp,base){
  // العين تشوف بس إذا الراس متجه لگدام تقريباً: إذا رفع راسه للسما (أو نزله هواية) ما يشوف شي (خلل لاحظه علي)
  const vis=Math.max(0,Math.min(1,1.6-1.6*Math.abs(a.b.head.getAngle())));
  if(RUN()){ // بالمضمار: العين تشوف العاصفة إذا لف راسه أو جسمه لوراه
    for(let k=0;k<C.RAYS;k++){const ang=a.H+a.yaw+(k/(C.RAYS-1)-0.5)*Math.PI, ux=Math.cos(ang); let w=0;
      if(ux<-0.05){const t=(a.X-S.storm)/(-ux); if(t>=0&&t<=C.RAYLEN) w=1-t/C.RAYLEN}
      inp[base+k]=0; inp[base+C.RAYS+k]=w*vis}
    return}
  for(let k=0;k<C.RAYS;k++){
    const ang=a.H+a.yaw+(k/(C.RAYS-1)-0.5)*Math.PI, ux=Math.cos(ang), uy=Math.sin(ang); let land=0, wall=0;
    const h1=lvl()>0?hitCircle(a.X,a.Y,ux,uy,C.WARM):null, inside=Math.hypot(a.X,a.Y)<C.WARM;
    let tRing=null; if(h1) for(const t of h1) if(t>0.02){tRing=t;break}
    if(tRing!==null&&tRing<=C.RAYLEN&&!inDoor(Math.atan2(a.Y+uy*tRing,a.X+ux*tRing))) wall=1-tRing/C.RAYLEN;
    else if(inside) land=1;
    else { const h=hitCircle(a.X,a.Y,ux,uy,C.WARM); if(h&&h[0]>0&&h[0]<=C.RAYLEN) land=1-h[0]/C.RAYLEN; }
    if(!wall){const ho=hitCircle(a.X,a.Y,ux,uy,C.OUTER);if(ho&&ho[1]<=C.RAYLEN&&!(land>0))wall=1-ho[1]/C.RAYLEN}
    inp[base+k]=land*vis; inp[base+C.RAYS+k]=wall*vis;
  }
}
function makeAgent(brain,id){
  // كل جسم عنده عالم فيزياء صغير إله (المشي بمستوى جسمه)، وموقعه بالعالم الدائري X,Y واتجاهه H
  const world=new pl.World({gravity:V(0,-10)}), dir=1, x0=0;
  // يبدون بمكان عشوائي. الاتجاه: بالمستوى 0 تقريباً للنص (±30°)، وكل ما يصعب يصير أعشوائي لحد ما يصير أي اتجاه
  const th=Math.random()*6.283, r0=S.startR;
  const a={id,brain:fixLen(brain),hpThink:1,hpLast:1,dir,x0,world,b:{},j:[],hp:1,alive:true,age:0,reached:false,best:0,out:new Array(C.NO).fill(0),inp:null,
    touch:[0,0,0,0,0],bare:0,headSum:0,handT:0,footT:0,torsoT:0,moveT:0,lane:id,
    X:Math.cos(th)*r0,Y:Math.sin(th)*r0,H:th+Math.PI+S.startOff,r0,fr:0.35,lastX:0,turn:0,yaw:0,airT:0};
  a.w=a.brain.slice(0,NW); // العقل اللي يشتغل ويتغير بالألم
  if(RUN()){a.X=0;a.Y=(id-C.POP/2)*0;a.H=0;a.r0=0}
  const g=world.createBody(); g.createFixture(pl.Box(500,0.5,V(0,-0.5),0),{friction:1,filterCategoryBits:GROUND,filterMaskBits:0xFFFF});
  world.on('pre-solve',c=>c.setFriction(a.fr)); // الثلج يزلگ، الدافي لا
  // الجدار اللي گدامه واللي وراه: جسم ثابت يتحرك ويا وين يباوع
  a.obs=[1,-1].map(()=>({body:world.createBody({type:'static',position:V(1e4,0)}),fix:null,low:-1}));

  a.sex=id%2?'f':'m'; const BD=bodyOf(a.sex); a.k=BD.k;
  for(const [n,t,w,h,x,y] of BD.parts){
    const b=world.createBody({type:'dynamic',position:V(x0+dir*x,y),angularDamping:0.1});
    const f={density:C.DENS,friction:1,filterCategoryBits:BODY,filterMaskBits:GROUND};
    if(t==='box') b.createFixture(pl.Box(w/2,h/2),f);
    else {b.createFixture(pl.Box(0.04*BD.k,0.05*BD.k),f);b.createFixture(pl.Circle(V(0,0.16*BD.k),w),f)}
    b.setUserData({a,n}); a.b[n]=b;
  }
  for(const [n,pa,ch,x,y,lo,hi,tq] of BD.joints){
    const L=dir>0?lo:-hi, H=dir>0?hi:-lo;
    const jt=world.createJoint(pl.RevoluteJoint({enableLimit:true,lowerAngle:L,upperAngle:H,enableMotor:true,maxMotorTorque:tq,motorSpeed:0},a.b[pa],a.b[ch],V(x0+dir*x,y)));
    a.j.push({jt,lo,hi,n});
  }
  // الضربة: شگد تدفع الأرض الجسم (نقيسها حتى النزول القوي يأذي المفاصل)
  a.mass=0; a.Iy=0; for(const n in a.b){const m=a.b[n].getMass();a.mass+=m;a.Iy+=m*(DZ[n]*a.k)**2} a.Iy+=a.b.torso.getMass()*0.012+a.b.pelvis.getMass()*0.012; a.imp=0; a.impMax=0; a.Lz=null; a.twistSum=0;
  world.on('post-solve',(c,im)=>{const ni=im.normalImpulses;for(let i=0;i<ni.length;i++)a.imp+=ni[i]});
  return a;
}
function senses(a){
  const d=a.dir, t=a.b.torso, inp=new Array(C.NI);
  for(let i=0;i<11;i++) inp[i]=d*a.j[i].jt.getJointAngle()/2;
  for(let i=11;i<NJ;i++) inp[18+i]=d*a.j[i].jt.getJointAngle()/2; // المفاصل الجديدة بآخر الحواس (29..35)
  const v=t.getLinearVelocity();
  inp[11]=d*t.getAngle(); inp[12]=d*t.getAngularVelocity()/5; inp[13]=d*v.x/3; inp[14]=v.y/3; inp[15]=t.getPosition().y/a.k-1.31;
  for(let i=0;i<5;i++) inp[16+i]=a.touch[i]?1:-1;
  const X=a.X, Y=a.Y, fx=Math.cos(a.H), fy=Math.sin(a.H);
  inp[21]=cold(X,Y); inp[22]=a.hp; inp[23]=!RUN()&&Math.hypot(X,Y)<C.WARM?1:0;
  inp[24]=Math.sin(S.t*C.OSC*6.283); inp[25]=Math.cos(S.t*C.OSC*6.283);
  // الجلد يحس الحرارة هنا، وشلون تتغير الحرارة والبرد لگدام ويمين/يسار
  inp[26]=heat(X,Y); inp[27]=(heat(X+fx,Y+fy)-heat(X,Y))*2; inp[28]=(cold(X+fx,Y+fy)-cold(X,Y))*5;
  look(a,inp,36);                                                   // 36..49: العينين (7 أخضر + 7 جدار)
  inp[50]=a.yaw/C.YAW; inp[51]=Math.min(1,(a.pain||0)/0.2); // 51: الألم (شگد تنزل صحته هسه)                                    // 50: وين ملتفت راسه
  inp[52]=(cold(X-fy,Y+fx)-cold(X+fy,Y-fx))*5; inp[53]=(heat(X-fy,Y+fx)-heat(X+fy,Y-fx))*2;
  return inp;
}
const touching=b=>{for(let e=b.getContactList();e;e=e.next)if(e.contact.isTouching())return true;return false};
const SKIN=PARTS.map(p=>p[0]).filter(n=>!/^(foot|toe)/.test(n)); // كل شي عدا القدمين وأصابعهن
function readTouch(a){
  a.touch=[0,0,0,0,0];
  for(let i=0;i<5;i++) if(TOUCH[i].some(n=>touching(a.b[n]))) a.touch[i]=1;
  // الجلد اللي يلمس الثلج يبرد. القدم بس جلدها سميك
  let bare=0, sit=0;
  for(const n of SKIN){const b=a.b[n];if(touching(b)){if(RUN()||Math.hypot(a.X,a.Y)>=C.WARM)bare++;if(n==='torso'||n==='pelvis'||n.startsWith('thigh'))sit=1}}
  a.bare=bare;
  return sit;
}
// يحط الجدار (أو سقف الباب) بعالم الجسم بالمكان اللي راح يوصله إذا مشى لگدام أو لورا
function placeObstacles(a,x){
  [1,-1].forEach((sg,i)=>{
    const o=a.obs[i], hit=obstacleAhead(a,sg);
    if(!hit||hit.t>4){o.body.setTransform(V(1e4,0),0);return}
    if(o.low!==hit.low){ if(o.fix) o.body.destroyFixture(o.fix);
      const lo=hit.low, hh=(6-lo)/2; o.fix=o.body.createFixture(pl.Box(0.15,hh,V(0,lo+hh),0),{friction:0.3,filterCategoryBits:GROUND,filterMaskBits:0xFFFF}); o.low=lo; }
    o.body.setTransform(V(x+sg*(hit.t+0.15),0),0);
  });
}
function stepAgent(a,doThink,keep){
  if(!a.alive) return;
  const torso=readTouch(a);
  if(doThink){const hpNow=a.hp;learn(a,Math.min(3,Math.max(0,(a.hpThink-hpNow)/(C.DT*C.THINK))/0.1));a.hpThink=hpNow;a.pain=Math.max(0,(a.hpLast-hpNow)/(C.DT*C.THINK));a.hpLast=hpNow;a.inp=senses(a);a.out=think(a.w,a.inp,keep);a.hid=think.h}
  for(let i=0;i<NJ;i++){
    const J=a.j[i], o=a.out[i], tgt=a.dir*(o>0?o*J.hi:-o*J.lo); // 0 = الوقفة الطبيعية
    const sp=Math.max(-7,Math.min(7,8*(tgt-J.jt.getJointAngle())));
    J.jt.setMotorSpeed(sp);
  }
  const t=a.b.torso, x=t.getPosition().x, dt=C.DT;
  // الأوتار (سبرنگ) بالركبة والچاحل: تخزن الطاقة لما تنثني وترجعها، ببلاش بدون تعب العضلة
  if(C.TENDON) for(const [ji,K,rest] of TENDONS){const J=a.j[ji].jt,th=J.getJointAngle(),tq=-K*a.k*a.k*(th-a.dir*rest);J.getBodyB().applyTorque(tq);J.getBodyA().applyTorque(-tq)}
  // النزول القوي يأذي: إذا دفعة الأرض أكثر من 2.5 مرات وزنه (البشر بالركض ~2.5)
  // اللف (زخم حول المحور العمودي): Lz = مجموع الكتلة × السرعة لگدام × البعد عن النص بالعرض.
  // إذا تغير وهو بالهوا، الجسم يلف بالعكس. إذا رجله على الأرض، الأرض تمسكه بس الورك يتعب.
  if(C.TWIST){let L=0;for(const n in a.b){const z=DZ[n];if(z)L+=a.b[n].getMass()*a.b[n].getLinearVelocity().x*z*a.k}
    if(a.Lz!==null){const dL=L-a.Lz, foot=a.touch[0]||a.touch[1];
      if(foot){a.hp-=C.TWIST*Math.abs(dL);a.twistSum+=Math.abs(dL)}   // الرجل على الأرض تمسك الجسم، بس الورك يتعب
      else if(!torso&&!a.bare&&!a.touch.some(v=>v)) a.H-=a.dir*dL/a.Iy;}                          // بالهوا (بالركض) ماكو شي يمسكه: الجسم يلف
    a.Lz=L;}
  const gF=a.imp/dt/(a.mass*10); a.imp=0; a.impMax=Math.max(a.impMax,gF);
  if(C.IMPACT&&gF>2.5) a.hp-=C.IMPACT*(gF-2.5)*dt;
  // يتحرك بالعالم الدائري بقد ما تحرك جسمه لگدام/لورا، ويلف إذا رجله على الأرض (عضلة اللف بالورك)
  const dx=x-a.lastX; a.lastX=x;
  if(a.touch[0]||a.touch[1]){const tr=a.out[18]*C.TURN*dt;a.H+=tr;a.turn+=Math.abs(tr);a.hp-=C.TURNE*Math.abs(tr)}
  a.yaw+=Math.max(-3*dt,Math.min(3*dt,a.out[19]*C.YAW-a.yaw)); // الراس يلتفت (مو أسرع من 3 راديان/ثانية)
  let nX=a.X+Math.cos(a.H)*dx, nY=a.Y+Math.sin(a.H)*dx;
  const r1=Math.hypot(a.X,a.Y), r2=Math.hypot(nX,nY);
  // ما يعبر الجدار إلا من الباب (احتياط، الجدار الفيزيائي گدامه يوكفه)
  if(!RUN()&&lvl()>0&&(r1-C.WARM)*(r2-C.WARM)<0&&!inDoor(Math.atan2(nY,nX))){nX=a.X;nY=a.Y}
  if(!RUN()&&r2>C.OUTER-0.3){const k=(C.OUTER-0.3)/r2;nX*=k;nY*=k}
  a.X=nX; a.Y=nY;
  if(doThink) placeObstacles(a,x);
  const X=a.X, Y=a.Y, r=RUN()?1e3:Math.hypot(X,Y);
  a.fr=r<C.WARM?1:0.59; // نفس خلط الاحتكاك القديم: جذر(0.35×1)
  const hx=heat(X,Y);
  if(hx>0) a.hp-=C.HEAT*hx*dt;                           // النار تحرگ
  if(r<C.WARM){if(hx===0)a.hp=Math.min(1,a.hp+C.HEAL*dt);if(!a.reached){a.reached=true;a.reachT=a.age}}
  else { // البرد ينزل لتحت: الهوا يم الثلج أبرد، فالراس الواطي يبرد أكثر
    const hy=a.b.head.getPosition().y, low=Math.max(0,Math.min(1,1-hy/1.7));
    a.hp-=C.COLD*cold(X,Y)*(1+C.LOWAIR*low)*dt;
  }
  if(RUN()&&X<S.storm) a.hp-=C.STORM*dt;              // جوه العاصفة يتجمد بسرعة
  if(a.touch[4]) a.hp-=C.HEAD*dt;                       // الراس يندگ بالأرض
  a.hp-=C.BARE*a.bare*dt;                               // الجلد على الثلج يبرد
  // العضلات تتعب: كل شغل (عزم × سرعة المفصل) يصرف من الصحة
  let pw=0; for(const J of a.j) pw+=Math.abs(J.jt.getMotorTorque(1/dt)*J.jt.getJointSpeed());
  a.power=pw; a.hp-=C.EFFORT*pw*dt;
  a.age+=dt;
  a.best=RUN()?Math.max(a.best,X):Math.max(a.best,a.r0-r);
  const sp=Math.abs(dx)/dt;
  if(sp>0.15){a.moveT+=dt; a.headSum+=a.b.head.getPosition().y*dt; if(a.touch[2]||a.touch[3]) a.handT+=dt; if(a.touch[0]||a.touch[1]) a.footT+=dt; else if(!a.touch[2]&&!a.touch[3]&&!a.touch[4]&&!torso) a.airT+=dt; if(torso) a.torsoT+=dt}
  if(a.hp<=0){a.hp=0;a.alive=false;for(const J of a.j){J.jt.setMotorSpeed(0);J.jt.setMaxMotorTorque(J.jt.getMaxMotorTorque()*0.15)}}
}
function headH(a){return a.moveT>0?a.headSum/a.moveT:a.b.head.getPosition().y}
function lifeFit(a){return a.age+(a.alive?a.hp*5:0)}
// فكرة علي: كل عقل عنده كذا روح بالجيل. التقييم = معدل عمره بكل أرواحه، فاللي يتعلم من غلطه (بالألم) يطلع أحسن.
function fitness(a){const L=a.lives||[];return (L.reduce((x,y)=>x+y,0)+lifeFit(a))/(L.length+1)}
// روح جديدة: نفس العقل اللي تغير بالألم، بجسم جديد من خط البداية
function nextLife(){
  S.life=(S.life||0)+1; S.t=0; S.storm=-C.STORMGAP;
  S.pop=S.pop.map((a,i)=>{const b=makeAgent(a.brain,a.id);b.w=a.w;b.lives=[...(a.lives||[]),lifeFit(a)];b.champ=a.champ;return b});
}
// شلون يمشي: على رجلين، على أربع (مثل القرد)، يزحف، لو ما مشى
function style(a){
  if(a.best<2||a.moveT<3) return 'still';
  if(a.torsoT/a.moveT>0.35) return 'crawl'; // قاعد أو يزحف (الطيز لو الجذع على الأرض)
  if(a.handT/a.moveT>0.25) return 'four';
  if(a.airT/a.moveT>0.12) return 'run';
  return 'two';
}

// عقل من عالم v0.5 الأول (26 حاسة) ← هسه (29): الحواس الجديدة تبدي بأوزان صغيرة
// الطفل: كل عصبون بالعقل (وصلاته الداخلة والطالعة) ياخذه كامل من الأب لو من الأم، حتى ما تتخربط المهارة.
// وشوية طفرات صغيرة.
function child(fa,mo){
  const NI=C.NI,NH=C.NH,NO=C.NO;
  fa=fixLen(fa); mo=fixLen(mo); const o=new Array(NW+1), from=[]; let k=0;
  for(let j=0;j<NH;j++){const p=Math.random()<0.5?fa:mo;from.push(p);for(let i=0;i<=NI;i++,k++)o[k]=p[k]}
  for(let j=0;j<NO;j++){o[k]=(Math.random()<0.5?fa:mo)[k];k++;for(let i=0;i<NH;i++,k++)o[k]=from[i][k]}
  o[NW]=(Math.random()<0.5?fa:mo)[NW];
  for(let i=0;i<NW;i++) if(Math.random()<C.MRATE) o[i]+=gauss()*C.MSIZE;
  if(Math.random()<0.3) o[NW]+=gauss()*0.3; // جين التعلم بالألم
  return o;
}
function upgrade(b,oldNI,oldNH){
  if(b.length===NW||b.length===NW+1) return fixLen(b.slice());
  oldNH=oldNH||14;
  const oldNO=(b.length-(oldNI+1)*oldNH)/(oldNH+1);
  if(oldNI===C.NI&&oldNH===C.NH&&oldNO===C.NO) return b.slice();
  const out=[]; let k=0, sm=()=>0; // الحواس والعضلات الجديدة تبدي بصفر حتى الأجداد يمشون مثل ما تعلموا، والتغييرات تجي بالتطور
  for(let j=0;j<C.NH;j++){
    if(j<oldNH){out.push(b[k++]);for(let i=0;i<oldNI;i++)out.push(b[k++]);}else{out.push(sm());for(let i=0;i<oldNI;i++)out.push(sm());}
    for(let i=oldNI;i<C.NI;i++)out.push(sm());
  }
  for(let j=0;j<C.NO;j++){
    if(j<oldNO){out.push(b[k++]);for(let i=0;i<oldNH;i++)out.push(b[k++]);}else{out.push(0);for(let i=0;i<oldNH;i++)out.push(sm());}
    for(let i=oldNH;i<C.NH;i++)out.push(sm());
  }
  out.push(0);
  return out;
}
function newWorld(ancestors){
  const mode=ancestors&&ancestors.mode||'ring';
  S={v:9,mode,gen:1,t:0,hist:[],firsts:{},log:[],level:+((typeof process!=='undefined'&&process.env.LEVEL)||0),hard:0};
  if(ancestors&&(ancestors.length||ancestors.brains)){
    const A=(ancestors.brains||ancestors).map(b=>upgrade(b,ancestors.ni||26,ancestors.nh||14)), P=A.slice(0,C.POP);
    while(P.length<C.POP) P.push(A[P.length%A.length].map(w=>Math.random()<C.MRATE?w+gauss()*C.MSIZE:w));
    spawnGen(P); S.fromAnc=true;
    if(RUN()) say('مضمار الركض 🏃: أحفاد الناس اللي تعلموا المشي، وعاصفة ثلج وراهم. اللي تلحكه يتجمد',true); else say('أول جيل هنا: أحفاد ناس تعلموا يمشون واگفين بعالم بلا جدار ولا نار. هسه العالم تغيّر عليهم 🧱🔥',true);
  } else {
    spawnGen(Array.from({length:C.POP},randBrain));
    say('أول جيل: 30 جسم بإيدين ورجلين وراس، على الثلج. عقولهم عشوائية وما يعرفون شي 🧊',true);
  }
}
function spawnGen(brains){
  S.t=0; S.life=0; S.doorA=Math.random()*6.283; S.storm=-C.STORMGAP;
  // كل الجيل يبدي بنفس البعد ونفس الميلان عن النص (بس كل واحد من جهة)، حتى المقارنة بيناتهم عادلة وما يلعب الحظ
  S.startR=C.START+(Math.random()*2-1); S.startOff=(Math.random()*2-1)*(0.5+lvl()*Math.PI); // الباب بمكان جديد كل جيل، فلازم يدورون عليه بعيونهم
  S.pop=brains.map((b,i)=>makeAgent(b,i));
  if(S.gen>1) S.pop[0].champ=true;
}
function say(m,big){S.log.unshift({g:S.gen,m,big:!!big});if(S.log.length>60)S.log.length=60;S.logDirty=true}
const SN={run:'يركض 🏃',two:'على رجلين 🧍',four:'على أربع 🐒',crawl:'على طيزه 🍑',still:'ما مشى'};
function endGen(){
  const P=S.pop,n=P.length;
  const reached=RUN()?P.filter(a=>a.alive).length:P.filter(a=>a.reached).length, sorted=[...P].sort((p,q)=>fitness(q)-fitness(p));
  const styles={run:0,two:0,four:0,crawl:0,still:0}; for(const a of P) styles[style(a)]++;
  const bestD=Math.max(...P.map(a=>a.best)), champStyle=style(sorted[0]);
  const movers=P.filter(a=>style(a)!=='still'), up=movers.length?movers.reduce((s,a)=>s+headH(a),0)/movers.length:0;
  const vTop=Math.max(...P.map(a=>a.age>0?a.best/a.age:0));
  S.hist.push({r:reached/n,d:bestD,st:styles,up,v:vTop,sv:RUN()?stormV():0});
  if(S.hist.length>400) S.hist.shift();
  const F=S.firsts;
  if(!F.move&&bestD>3){F.move=S.gen;say(`💡 أول واحد تحرك أكثر من 3 متر (${SN[style(P.find(a=>a.best===bestD))]})`,true)}
  if(RUN()){ if(!F.reach&&reached>0){F.reach=S.gen;say('🌬️ أول واحد نجا من العاصفة لآخر عمره!',true)} if(!F.run&&styles.run>0){F.run=S.gen;say('🏃 أول واحد ركض! (رجلينه الثنين بالهوا بين خطوة وخطوة)',true)} }
  else if(!F.reach&&reached>0){F.reach=S.gen;say(`🌿 أول واحد وصل للأرض الدافية! وصل ${SN[style(P.find(a=>a.reached))]}`,true)}
  if(!RUN()&&!F.half&&reached>=n/2){F.half=S.gen;say('🧭 نصهم صاروا يوصلون للدافي',true)}
  if(!RUN()&&!F.most&&reached>=n*0.9){F.most=S.gen;say('🏆 تقريباً كلهم يوصلون. تعلموا يمشون!',true)}
  // العالم يصعب إذا نصهم نجحوا، ويرجع يسهل شوية إذا علگوا هواية
  const stp=RUN()?0.05:0.1; if(reached>=n/2&&S.level<1){S.level=Math.min(1,+(S.level+stp).toFixed(2));S.hard=0;say(RUN()?`🌬️ العاصفة صارت أسرع: ${stormV().toFixed(2)} متر/ثانية (المستوى ${Math.round(S.level*20)} من 20)`:`🧱 العالم صعب شوية: الباب نزل لـ ${Math.round(doorH()*100)} سم والنار صار عرضها ${Math.round(fireW()*200)} سم (المستوى ${Math.round(S.level*10)} من 10)`,true)}
  else if(reached<n*0.05&&S.level>0){if(++S.hard>=10){S.level=Math.max(0,+(S.level-stp).toFixed(2));S.hard=0;say(`↩️ علگوا هواية، فالعالم رجع أسهل شوية (المستوى ${Math.round(S.level*10)} من 10)`)}}
  else S.hard=0;
  // نسجّل طريقة البطل إذا ثبتت 3 أجيال ورا بعض
  if(champStyle===S.prevStyle) S.styleRun=(S.styleRun||0)+1; else S.styleRun=1;
  S.prevStyle=champStyle;
  if(champStyle!=='still'&&S.styleRun===3&&champStyle!==S.lastStyle){say(S.lastStyle?`🔄 البطل غيّر طريقته: صار يمشي ${SN[champStyle]}`:`🚶 البطل صار يمشي ${SN[champStyle]}`,true);S.lastStyle=champStyle}
  if(S.gen%10===0) say(RUN()?`${reached} من ${n} نجوا من العاصفة. أبعد واحد ${bestD.toFixed(1)} متر`:`${reached} من ${n} وصلوا. أبعد واحد مشى ${bestD.toFixed(1)} متر`);
  // ===== فكرة علي: أفضل 15 (بطول العمر) يعيشون، والـ15 الأفشل ينشالون، وكل واحد من الأفضل يصير اثنين =====
  // هو نفسه يعيش جيل ثاني بنفس عقله (فما ينسون)، وطفل من أب وأم من بين الأفضل (عقله نص من هذا ونص من هذا، وبيه طفرات صغيرة).
  // كل جسم يبقى بنفس جنسه (المكان الزوجي ذكر والفردي أنثى).
  const top=sorted.slice(0,Math.floor(n/2)), next=new Array(n), free={m:[],f:[]};
  const topM=top.filter(a=>a.id%2===0), topF=top.filter(a=>a.id%2===1);
  for(let i=0;i<n;i++) free[i%2?'f':'m'].push(i);
  for(const a of top){const sx=a.id%2?'f':'m';next[free[sx].shift()]=a.brain.slice()}
  const rest=[...free.m,...free.f].sort((x,y)=>x-y), dads=topM.length?topM:top, moms=topF.length?topF:top;
  rest.forEach((slot,k)=>{const d=dads[k%dads.length], m=moms[(k+Math.floor(k/dads.length))%moms.length];next[slot]=child(d.brain,m.brain)});
  S.lastPairs={m:topM.length,f:topF.length};
  S.gen++; spawnGen(next); S.chartDirty=true;
  return true;
}
let tick=0;
const keep={};
function step(){
  const doThink=(tick++%C.THINK)===0;
  for(const a of S.pop) stepAgent(a,doThink,a.champ?keep:null);
  for(const a of S.pop) a.world.step(C.DT,8,3);
  S.t+=C.DT; if(RUN()&&S.t>2) S.storm+=stormV()*C.DT;
  if(S.t>=(RUN()?C.RUNLIFE:C.LIFE)||S.pop.every(a=>!a.alive)){if((S.life||0)<C.LIVES-1){nextLife();return false}endGen();return true}
  return false;
}
function exportState(){return {...S,pop:S.pop.map(a=>a.brain)}}
function importState(o){if(!o||o.v!==9||!o.pop)return false;const p=o.pop.map(fixLen);S=o;S.pop=null;spawnGen(p);return true}
return {bodyOf,doorH,fireW,heat,headH,C,PARTS,JOINTS,newWorld,step,endGen,fitness,style,SN,cold,exportState,importState,keep,get S(){return S},doorHalf,stormV};
}
root.IceSim=IceSim;
if(typeof module!=='undefined') module.exports=IceSim;
})(typeof window!=='undefined'?window:globalThis);
