// أرض الثلج v0.5 — قلب المحاكاة (فيزياء + عقول + تطور). يشتغل بالمتصفح وبـ node للفحص.
// احنا نبرمج الجسم والعالم بس. السلوك (شلون يمشي، على 2 لو على 4) يكتشفونه بالتطور.
(function(root){
"use strict";
function IceSim(pl){
const V=pl.Vec2;
const C={
  WARM:6, WALLX:44, START:12, POP:30, LIFE:60, DT:1/60, THINK:2,
  NI:36, NH:16, NO:18, ELITE:6, POOL:14, MRATE:0.15, MSIZE:0.35,
  DOOR:1.35, DOOR0:2.3, FIRE:0.8, HEAT:0.25, COLD:0.035, HEAD:0.08, HEAL:0.05, OSC:1.2, DENS:120, BARE:0.025, LOWAIR:1.5, EFFORT:+((typeof process!=='undefined'&&process.env.EFFORT)||2e-5)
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
const TOUCH=[['footL','toeL'],['footR','toeR'],['handL','fingL','farmL'],['handR','fingR','farmR'],['head']]; // يحس إذا لمسن الأرض

let world=null, S=null;
function gauss(){let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
const NW=(C.NI+1)*C.NH+(C.NH+1)*C.NO;
function randBrain(){return Array.from({length:NW},()=>gauss()*0.15)}
function think(w,inp,keep){
  const NI=C.NI,NH=C.NH,NO=C.NO,h=new Array(NH),o=new Array(NO);let k=0;
  for(let j=0;j<NH;j++){let s=w[k++];for(let i=0;i<NI;i++)s+=w[k++]*inp[i];h[j]=Math.tanh(s)}
  for(let j=0;j<NO;j++){let s=w[k++];for(let i=0;i<NH;i++)s+=w[k++]*h[i];o[j]=Math.tanh(s)}
  if(keep) keep.h=h;
  return o;
}
// النار بالنص: حارة كلش عليها، وتدفي شوية حواليها
// العالم يصعب بالتدريج (طلب علي): «المستوى» من 0 لـ 1. الباب يبدي أعلى من طولهم وينزل، والنار تبدي صفر وتكبر.
const lvl=()=>S?S.level||0:0;
function doorH(){return C.DOOR0-lvl()*(C.DOOR0-C.DOOR)}
function fireW(){return lvl()*C.FIRE}
function heat(x){const L=lvl();if(L<=0)return 0;const ax=Math.abs(x),fw=fireW();if(ax<fw)return 1;if(ax<fw+1.2)return 0.5*L*(1-(ax-fw)/1.2);return 0}
function cold(x){const ax=Math.abs(x);if(ax<C.WARM)return 0;return Math.min(1,0.35+0.65*(ax-C.WARM)/(C.WALLX-C.WARM))}

function buildWorld(){
  world=new pl.World({gravity:V(0,-10)});
  const g=world.createBody();
  const fx=(hw,hh,cx,cy,fr)=>g.createFixture(pl.Box(hw,hh,V(cx,cy),0),{friction:fr,filterCategoryBits:GROUND,filterMaskBits:0xFFFF});
  const sn=(C.WALLX-C.WARM)/2;
  fx(sn,0.5,-C.WARM-sn,-0.5,0.35); fx(sn,0.5,C.WARM+sn,-0.5,0.35);   // ثلج يزلگ
  fx(C.WARM,0.5,0,-0.5,1.0);                                          // أرض دافية
  fx(0.5,4,-C.WALLX-0.5,4,0.3); fx(0.5,4,C.WALLX+0.5,4,0.3);         // جدار الثلج
  // جدار بكل جهة من الدافي، بيه باب واحد واطي من تحت
  const D=doorH(), dh=(6-D)/2; fx(0.15,dh,-C.WARM,D+dh,0.3); fx(0.15,dh,C.WARM,D+dh,0.3);
}
function makeAgent(brain,id){
  const dir=Math.random()<0.5?1:-1, x0=-dir*(C.START+(Math.random()*2-1)*1.5);
  const a={id,brain,dir,x0,b:{},j:[],hp:1,alive:true,age:0,reached:false,best:0,out:new Array(C.NO).fill(0),inp:null,
    touch:[0,0,0,0,0],bare:0,headSum:0,handT:0,footT:0,torsoT:0,moveT:0,lane:id};
  for(const [n,t,w,h,x,y] of PARTS){
    const b=world.createBody({type:'dynamic',position:V(x0+dir*x,y),angularDamping:0.1});
    const f={density:C.DENS,friction:1,filterCategoryBits:BODY,filterMaskBits:GROUND};
    if(t==='box') b.createFixture(pl.Box(w/2,h/2),f);
    else {b.createFixture(pl.Box(0.04,0.05),f);b.createFixture(pl.Circle(V(0,0.16),w),f)}
    b.setUserData({a,n}); a.b[n]=b;
  }
  for(const [n,pa,ch,x,y,lo,hi,tq] of JOINTS){
    const L=dir>0?lo:-hi, H=dir>0?hi:-lo;
    const jt=world.createJoint(pl.RevoluteJoint({enableLimit:true,lowerAngle:L,upperAngle:H,enableMotor:true,maxMotorTorque:tq,motorSpeed:0},a.b[pa],a.b[ch],V(x0+dir*x,y)));
    a.j.push({jt,lo,hi,n});
  }
  return a;
}
function senses(a){
  const d=a.dir, t=a.b.torso, inp=new Array(C.NI);
  for(let i=0;i<11;i++) inp[i]=d*a.j[i].jt.getJointAngle()/2;
  for(let i=11;i<NJ;i++) inp[18+i]=d*a.j[i].jt.getJointAngle()/2; // المفاصل الجديدة بآخر الحواس (29..35)
  const v=t.getLinearVelocity();
  inp[11]=d*t.getAngle(); inp[12]=d*t.getAngularVelocity()/5; inp[13]=d*v.x/3; inp[14]=v.y/3; inp[15]=t.getPosition().y-1.31;
  for(let i=0;i<5;i++) inp[16+i]=a.touch[i]?1:-1;
  const x=t.getPosition().x;
  inp[21]=cold(x); inp[22]=a.hp; inp[23]=Math.abs(x)<C.WARM?1:0;
  inp[24]=Math.sin(S.t*C.OSC*6.283); inp[25]=Math.cos(S.t*C.OSC*6.283);
  // الجلد يحس الحرارة هنا، وشلون تتغير الحرارة والبرد لگدام
  inp[26]=heat(x); inp[27]=(heat(x+d)-heat(x))*2; inp[28]=(cold(x+d)-cold(x))*5;
  return inp;
}
const touching=b=>{for(let e=b.getContactList();e;e=e.next)if(e.contact.isTouching())return true;return false};
const SKIN=PARTS.map(p=>p[0]).filter(n=>!/^(foot|toe)/.test(n)); // كل شي عدا القدمين وأصابعهن
function readTouch(a){
  a.touch=[0,0,0,0,0];
  for(let i=0;i<5;i++) if(TOUCH[i].some(n=>touching(a.b[n]))) a.touch[i]=1;
  // الجلد اللي يلمس الثلج يبرد. القدم بس جلدها سميك
  let bare=0, sit=0;
  for(const n of SKIN){const b=a.b[n];if(touching(b)){if(Math.abs(b.getPosition().x)>=C.WARM)bare++;if(n==='torso'||n==='pelvis'||n.startsWith('thigh'))sit=1}}
  a.bare=bare;
  return sit;
}
function stepAgent(a,doThink,keep){
  if(!a.alive) return;
  const torso=readTouch(a);
  if(doThink){a.inp=senses(a);a.out=think(a.brain,a.inp,keep)}
  for(let i=0;i<NJ;i++){
    const J=a.j[i], o=a.out[i], tgt=a.dir*(o>0?o*J.hi:-o*J.lo); // 0 = الوقفة الطبيعية
    const sp=Math.max(-7,Math.min(7,8*(tgt-J.jt.getJointAngle())));
    J.jt.setMotorSpeed(sp);
  }
  const t=a.b.torso, x=t.getPosition().x, dt=C.DT;
  const hx=heat(x);
  if(hx>0) a.hp-=C.HEAT*hx*dt;                           // النار تحرگ
  if(Math.abs(x)<C.WARM){if(hx===0)a.hp=Math.min(1,a.hp+C.HEAL*dt);if(!a.reached){a.reached=true;a.reachT=a.age}}
  else { // البرد ينزل لتحت: الهوا يم الثلج أبرد، فالراس الواطي يبرد أكثر
    const hy=a.b.head.getPosition().y, low=Math.max(0,Math.min(1,1-hy/1.7));
    a.hp-=C.COLD*cold(x)*(1+C.LOWAIR*low)*dt;
  }
  if(a.touch[4]) a.hp-=C.HEAD*dt;                       // الراس يندگ بالأرض
  a.hp-=C.BARE*a.bare*dt;                               // الجلد على الثلج يبرد
  // العضلات تتعب: كل شغل (عزم × سرعة المفصل) يصرف من الصحة
  let pw=0; for(const J of a.j) pw+=Math.abs(J.jt.getMotorTorque(1/dt)*J.jt.getJointSpeed());
  a.power=pw; a.hp-=C.EFFORT*pw*dt;
  a.age+=dt;
  a.best=Math.max(a.best,a.dir*(x-a.x0));
  const sp=Math.abs(t.getLinearVelocity().x);
  if(sp>0.15){a.moveT+=dt; a.headSum+=a.b.head.getPosition().y*dt; if(a.touch[2]||a.touch[3]) a.handT+=dt; if(a.touch[0]||a.touch[1]) a.footT+=dt; if(torso) a.torsoT+=dt}
  if(a.hp<=0){a.hp=0;a.alive=false;for(const J of a.j){J.jt.setMotorSpeed(0);J.jt.setMaxMotorTorque(J.jt.getMaxMotorTorque()*0.15)}}
}
function headH(a){return a.moveT>0?a.headSum/a.moveT:a.b.head.getPosition().y}
function fitness(a){return a.age+(a.alive?a.hp*5:0)}
// شلون يمشي: على رجلين، على أربع (مثل القرد)، يزحف، لو ما مشى
function style(a){
  if(a.best<2||a.moveT<3) return 'still';
  if(a.torsoT/a.moveT>0.35) return 'crawl'; // قاعد أو يزحف (الطيز لو الجذع على الأرض)
  if(a.handT/a.moveT>0.25) return 'four';
  return 'two';
}

// عقل من عالم v0.5 الأول (26 حاسة) ← هسه (29): الحواس الجديدة تبدي بأوزان صغيرة
function upgrade(b,oldNI,oldNH){
  oldNH=oldNH||14;
  const oldNO=(b.length-(oldNI+1)*oldNH)/(oldNH+1);
  if(oldNI===C.NI&&oldNH===C.NH&&oldNO===C.NO) return b.slice();
  const out=[]; let k=0, sm=()=>gauss()*0.05;
  for(let j=0;j<C.NH;j++){
    if(j<oldNH){out.push(b[k++]);for(let i=0;i<oldNI;i++)out.push(b[k++]);}else{out.push(sm());for(let i=0;i<oldNI;i++)out.push(sm());}
    for(let i=oldNI;i<C.NI;i++)out.push(sm());
  }
  for(let j=0;j<C.NO;j++){
    if(j<oldNO){out.push(b[k++]);for(let i=0;i<oldNH;i++)out.push(b[k++]);}else{out.push(0);for(let i=0;i<oldNH;i++)out.push(sm());}
    for(let i=oldNH;i<C.NH;i++)out.push(sm());
  }
  return out;
}
function newWorld(ancestors){
  S={v:7,gen:1,t:0,hist:[],firsts:{},log:[],level:+((typeof process!=='undefined'&&process.env.LEVEL)||0),hard:0};
  if(ancestors&&ancestors.length){
    const A=ancestors.map(b=>upgrade(b,26)), P=A.slice(0,C.POP);
    while(P.length<C.POP) P.push(A[P.length%A.length].map(w=>Math.random()<C.MRATE?w+gauss()*C.MSIZE:w));
    spawnGen(P); S.fromAnc=true;
    say('أول جيل هنا: أحفاد ناس تعلموا يمشون واگفين بعالم بلا جدار ولا نار. هسه العالم تغيّر عليهم 🧱🔥',true);
  } else {
    spawnGen(Array.from({length:C.POP},randBrain));
    say('أول جيل: 30 جسم بإيدين ورجلين وراس، على الثلج. عقولهم عشوائية وما يعرفون شي 🧊',true);
  }
}
function spawnGen(brains){
  buildWorld(); S.t=0;
  S.pop=brains.map((b,i)=>makeAgent(b,i));
  if(S.gen>1) S.pop[0].champ=true;
}
function say(m,big){S.log.unshift({g:S.gen,m,big:!!big});if(S.log.length>60)S.log.length=60;S.logDirty=true}
const SN={two:'على رجلين 🧍',four:'على أربع 🐒',crawl:'على طيزه 🍑',still:'ما مشى'};
function endGen(){
  const P=S.pop,n=P.length;
  const reached=P.filter(a=>a.reached).length, sorted=[...P].sort((p,q)=>fitness(q)-fitness(p));
  const styles={two:0,four:0,crawl:0,still:0}; for(const a of P) styles[style(a)]++;
  const bestD=Math.max(...P.map(a=>a.best)), champStyle=style(sorted[0]);
  const movers=P.filter(a=>style(a)!=='still'), up=movers.length?movers.reduce((s,a)=>s+headH(a),0)/movers.length:0;
  S.hist.push({r:reached/n,d:bestD,st:styles,up});
  if(S.hist.length>400) S.hist.shift();
  const F=S.firsts;
  if(!F.move&&bestD>3){F.move=S.gen;say(`💡 أول واحد تحرك أكثر من 3 متر (${SN[style(P.find(a=>a.best===bestD))]})`,true)}
  if(!F.reach&&reached>0){F.reach=S.gen;say(`🌿 أول واحد وصل للأرض الدافية! وصل ${SN[style(P.find(a=>a.reached))]}`,true)}
  if(!F.half&&reached>=n/2){F.half=S.gen;say('🧭 نصهم صاروا يوصلون للدافي',true)}
  if(!F.most&&reached>=n*0.9){F.most=S.gen;say('🏆 تقريباً كلهم يوصلون. تعلموا يمشون!',true)}
  // العالم يصعب إذا نصهم نجحوا، ويرجع يسهل شوية إذا علگوا هواية
  if(reached>=n/2&&S.level<1){S.level=Math.min(1,+(S.level+0.1).toFixed(2));S.hard=0;say(`🧱 العالم صعب شوية: الباب نزل لـ ${Math.round(doorH()*100)} سم والنار صار عرضها ${Math.round(fireW()*200)} سم (المستوى ${Math.round(S.level*10)} من 10)`,true)}
  else if(reached<n*0.05&&S.level>0){if(++S.hard>=10){S.level=Math.max(0,+(S.level-0.1).toFixed(2));S.hard=0;say(`↩️ علگوا هواية، فالعالم رجع أسهل شوية (المستوى ${Math.round(S.level*10)} من 10)`)}}
  else S.hard=0;
  // نسجّل طريقة البطل إذا ثبتت 3 أجيال ورا بعض
  if(champStyle===S.prevStyle) S.styleRun=(S.styleRun||0)+1; else S.styleRun=1;
  S.prevStyle=champStyle;
  if(champStyle!=='still'&&S.styleRun===3&&champStyle!==S.lastStyle){say(S.lastStyle?`🔄 البطل غيّر طريقته: صار يمشي ${SN[champStyle]}`:`🚶 البطل صار يمشي ${SN[champStyle]}`,true);S.lastStyle=champStyle}
  if(S.gen%10===0) say(`${reached} من ${n} وصلوا. أبعد واحد مشى ${bestD.toFixed(1)} متر`);
  const elite=sorted.slice(0,C.ELITE), pool=sorted.slice(0,C.POOL), next=elite.map(a=>a.brain.slice());
  while(next.length<C.POP){
    const p1=pool[Math.floor(Math.random()*pool.length)].brain, p2=pool[Math.floor(Math.random()*pool.length)].brain;
    const cut=Math.random()<0.5?-1:Math.floor(Math.random()*NW);
    next.push(p1.map((w,i)=>{let v=(cut>=0&&i>cut)?p2[i]:w;if(Math.random()<C.MRATE)v+=gauss()*C.MSIZE;return v}));
  }
  S.gen++; spawnGen(next); S.chartDirty=true;
  return true;
}
let tick=0;
const keep={};
function step(){
  const doThink=(tick++%C.THINK)===0;
  for(const a of S.pop) stepAgent(a,doThink,a.champ?keep:null);
  world.step(C.DT,8,3);
  S.t+=C.DT;
  if(S.t>=C.LIFE||S.pop.every(a=>!a.alive)){endGen();return true}
  return false;
}
function exportState(){return {...S,pop:S.pop.map(a=>a.brain)}}
function importState(o){if(!o||o.v!==7||!o.pop)return false;const p=o.pop;S=o;S.pop=null;spawnGen(p);return true}
return {doorH,fireW,heat,headH,C,PARTS,JOINTS,newWorld,step,endGen,fitness,style,SN,cold,exportState,importState,keep,get S(){return S},get world(){return world}};
}
root.IceSim=IceSim;
if(typeof module!=='undefined') module.exports=IceSim;
})(typeof window!=='undefined'?window:globalThis);
