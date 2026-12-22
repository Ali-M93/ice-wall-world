// جسم بشري مبسّط بـ3D لـ MuJoCo: عظام (كبسولات)، مفاصل بنفس مدى الإنسان، وعضلات حقيقية بأزواج متقابلة (وحدة تسحب وحدة ترجع).
// العضلة بس تسحب، وقوتها تتغير حسب طولها وسرعتها، وتحتاج وقت حتى تشتغل وترتاح (MuJoCo muscle).
// الأوتار: سبرنگ بالركبة والچاحل يخزن الطاقة.
// فكرة علي: الرجل ما تستقيم كلش (مثل كل الحيوانات): الركبة أقل شي 15° منثنية، ووترها مرتاح على 30°، والچاحل مرتاح مايل لگدام شوية.
// فما يكدرون يقفلون الرجل عصاية وحدة، ولازم يستعملون الركبة. الجلد: حساس لمس بكل جزء.
// الذكر والأنثى: الأنثى أقصر 7%، أخف، حوضها أعرض وچتافها أضيق، وعضلاتها أضعف 25%.
(function(root){
const SEX={m:{s:1,hip:0.095,sh:0.19,mass:1,str:1},f:{s:0.93,hip:0.105,sh:0.165,mass:1,str:0.75}};
// [اسم المفصل، المحور، أقل، أكثر، قوة السحب للموجب (نيوتن.متر)، قوة السحب للسالب]
// الموجب: الثني لگدام بالورك/الچتف/المرفق، الركبة لورا، الچاحل يدفع الأرض (أصابع لتحت)
// عظام مجوفة مثل الطيور (الكائن المجنح): الجسم أخف بالنص حتى الأجنحة تكدر ترفعه
const BONE=0.5;
function J(name,axis,lo,hi,tpos,tneg,stiff,ref){return {name,axis,lo,hi,tpos,tneg,stiff:stiff||0,ref:ref||0}}
function bodyXML(id,sex,x0,y0,o){
  o=o||{}; const WINGS=!!o.wings, ws=o.wingScale||1; // فكرة علي: جناح صغير حقيقي من هسه (ws<1) يكبر بعدين، حتى العقل يتعود عليه // الأجنحة (قرار علي): نشيلها هسه، ونرجعها بعد ما يتعلمون المشي والركض
  const S=SEX[sex], s=S.s, k=S.str, d=BONE*1000*S.mass, p=`a${id}_`;
  const f=v=>(+(v*s).toFixed(4));
  const joints=[]; const sites=[];
  const jx=(j)=>{joints.push(j);const st=j.stiff?` stiffness="${j.stiff*s*s}" springref="${j.ref}"`:'';return `<joint name="${p+j.name}" type="hinge" axis="${j.axis}" range="${j.lo} ${j.hi}" damping="${(2*s).toFixed(2)}" armature="0.02"${st}/>`};
  const cap=(n,ft,r)=>{const fr=ft.map(f).join(' ');sites.push(p+n);return `<geom name="${p+n}" type="capsule" fromto="${fr}" size="${f(r)}" density="${d}"/><site name="${p+n}_s" type="capsule" fromto="${fr}" size="${f(r)+0.01}" rgba="0 0 0 0"/>`};
  const sph=(n,pos,r)=>{sites.push(p+n);return `<geom name="${p+n}" type="sphere" pos="${pos.map(f).join(' ')}" size="${f(r)}" density="${d}"/><site name="${p+n}_s" type="sphere" pos="${pos.map(f).join(' ')}" size="${f(r)+0.01}" rgba="0 0 0 0"/>`};
  const box=(n,pos,sz)=>{sites.push(p+n);return `<geom name="${p+n}" type="box" pos="${pos.map(f).join(' ')}" size="${sz.map(f).join(' ')}" density="${d}"/><site name="${p+n}_s" type="box" pos="${pos.map(f).join(' ')}" size="${sz.map(v=>f(v)+0.01).join(' ')}" rgba="0 0 0 0"/>`};
  const P=v=>v.map(f).join(' ');
  // المخالب (فكرة علي): تمسك الثلج، احتكاكها أعلى من الجلد
  const clawG=(n,pos,sz)=>{sites.push(p+n);return `<geom name="${p+n}" type="box" pos="${pos.map(f).join(' ')}" size="${sz.map(f).join(' ')}" density="${d}" friction="1.3 0.02 0.01"/><site name="${p+n}_s" type="box" pos="${pos.map(f).join(' ')}" size="${sz.map(v=>f(v)+0.01).join(' ')}" rgba="0 0 0 0"/>`};
  // الذيل (فكرة علي): يعادلهم، جزئين بمفاصل لفوگ وجوه ولليمين واليسار، ومغطى بفرو (ما يبرد على الثلج)
  // الأجنحة (فكرة علي): على الظهر ورا الچتاف. ترفرف (لفوگ وجوه)، تنسحب لگدام ولورا، وتلف (تميل الريش).
  // الهوا حقيقي: محرك MuJoCo يحسب قوة الهوا على الجناح حسب سرعته وميلانه، فإذا رفرف بقوة يرتفع.
  const wing=(L)=>{const sg=L?1:-1,n=L?'L':'R';
    const wpos=P([-0.02,sg*1.2*ws,0]), wsz=`${f(0.5*ws)} ${f(1.2*ws)} 0.012`;
    const js=jx(J('wgF'+n,`${sg} 0 0`,-55,80,450*k*ws,600*k*ws))+jx(J('wgS'+n,`0 0 ${-sg}`,-45,45,60*k*ws,60*k*ws))+jx(J('wgT'+n,`0 ${sg} 0`,-45,45,40*k*ws,40*k*ws));
    const bone=cap('wbone'+n,[0,0,0,0,sg*1.15*ws,0],0.025).replace(`density="${d}"`,'density="250"'); sites.push(p+'wing'+n);
    return `
        <body name="${p}wing${n}" pos="${P([-0.12,sg*0.1,0.16])}">
          ${js}
          ${bone}
          <geom name="${p}wing${n}" type="ellipsoid" pos="${wpos}" size="${wsz}" density="25" fluidshape="ellipsoid"/>
          <site name="${p}wing${n}_s" type="ellipsoid" pos="${wpos}" size="${f(0.5*ws+0.01)} ${f(1.2*ws+0.01)} 0.025" rgba="0 0 0 0"/>
        </body>`};
  const tail=()=>`
    <body name="${p}tail1" pos="${P([-0.1,0,0.1])}">
      ${jx(J('tlF','0 1 0',-40,60,40*k,40*k))}${jx(J('tlS','0 0 1',-50,50,30*k,30*k))}
      ${cap('tail1',[0,0,0,-0.32,0,0.03],0.045)}
      <body name="${p}tail2" pos="${P([-0.34,0,0.032])}">
        ${jx(J('tl2F','0 1 0',-50,50,15*k,15*k))}${jx(J('tl2S','0 0 1',-50,50,12*k,12*k))}
        ${cap('tail2',[0,0,0,-0.30,0,0.02],0.032)}
      </body>
    </body>`;
  const leg=(L)=>{const sg=L?1:-1,n=L?'L':'R';return `
    <body name="${p}thigh${n}" pos="${P([0,sg*S.hip/s,-0.05])}">
      ${jx(J('hipF'+n,'0 -1 0',-30,120,160*k,250*k))}${jx(J('hipA'+n,`${sg} 0 0`,-25,45,130*k,150*k))}${jx(J('hipR'+n,'0 0 1',-40,40,60*k,60*k))}
      ${cap('thigh'+n,[0,0,0,0,0,-0.40],0.065)}
      <body name="${p}shin${n}" pos="${P([0,0,-0.43])}">
        ${jx(J('knee'+n,'0 1 0',15,145,130*k,260*k,40,30))}
        ${cap('shin'+n,[0,0,0,0,0,-0.39],0.048)}
        <body name="${p}foot${n}" pos="${P([0,0,-0.43])}">
          ${jx(J('ankF'+n,'0 1 0',-30,50,220*k,70*k,60,-15))}${jx(J('ankI'+n,`${sg} 0 0`,-25,25,40*k,40*k))}
          ${box('foot'+n,[0.055,0,-0.02],[0.11,0.045,0.025])}
          <body name="${p}toe${n}" pos="${P([0.165,0,-0.02])}">
            ${jx(J('toe'+n,'0 1 0',-45,20,25*k,25*k))}
            ${box('toe'+n,[0.03,0,0],[0.03,0.045,0.02])}
            ${clawG('claw'+n,[0.068,0,-0.012],[0.012,0.045,0.014])}
          </body>
        </body>
      </body>
    </body>`};
  // فكرة علي: إيد تمسك الأشياء: إبهام بمفصل يتقابل ويا الأصابع (يسكرون على بعض)، وجلد الكف والأصابع خشن يمسك
  const grip=g=>g.replace(`density="${d}"`,`density="${d}" friction="1.2 0.02 0.01"`);
  const arm=(L)=>{const sg=L?1:-1,n=L?'L':'R';return `
    <body name="${p}uarm${n}" pos="${P([0,sg*S.sh/s,0.22])}">
      ${jx(J('shF'+n,'0 -1 0',-50,180,90*k,90*k))}${jx(J('shA'+n,`${sg} 0 0`,-10,150,80*k,80*k))}${jx(J('shR'+n,'0 0 1',-60,90,40*k,40*k))}
      ${cap('uarm'+n,[0,0,0,0,0,-0.27],0.042)}
      <body name="${p}farm${n}" pos="${P([0,0,-0.29])}">
        ${jx(J('elb'+n,'0 -1 0',0,145,60*k,50*k))}${jx(J('pro'+n,'0 0 1',-80,80,10*k,10*k))}
        ${cap('farm'+n,[0,0,0,0,0,-0.24],0.035)}
        <body name="${p}hand${n}" pos="${P([0,0,-0.26])}">
          ${jx(J('wr'+n,'0 -1 0',-70,70,15*k,15*k))}
          ${grip(cap('hand'+n,[0,0,-0.01,0,0,-0.08],0.03))}
          <body name="${p}fing${n}" pos="${P([0.01,0,-0.10])}">
            ${jx(J('fg'+n,'0 -1 0',0,100,8*k,8*k))}
            ${grip(cap('fing'+n,[0,0,0,0,0,-0.07],0.022))}
          </body>
          <body name="${p}thumb${n}" pos="${P([0.03,0,-0.03])}">
            ${jx(J('th'+n,'0 1 0',-20,80,6*k,6*k))}
            ${grip(cap('thumb'+n,[0,0,0,0.02,0,-0.05],0.014))}
          </body>
        </body>
      </body>
    </body>`};
  const xml=`
  <body name="${p}pelvis" pos="${x0} ${y0} ${f(0.97)}">
    <freejoint name="${p}root"/>
    ${cap('pelvis',[0,-S.hip/s-0.02,0,0,S.hip/s+0.02,0],0.09)}
    <body name="${p}abd" pos="${P([0,0,0.1])}">
      ${jx(J('waF','0 -1 0',-25,80,200*k,220*k))}${jx(J('waS','1 0 0',-30,30,150*k,150*k))}${jx(J('waT','0 0 1',-35,35,70*k,70*k))}
      ${cap('abd',[0,0,0,0,0,0.14],0.10)}
      <body name="${p}chest" pos="${P([0,0,0.17])}">
        ${cap('chest',[0,-S.sh/s+0.05,0.12,0,S.sh/s-0.05,0.12],0.12)}
        <body name="${p}head" pos="${P([0,0,0.3])}">
          ${jx(J('nkF','0 -1 0',-60,50,30*k,30*k))}${jx(J('nkY','0 0 1',-80,80,20*k,20*k))}${jx(J('nkS','1 0 0',-40,40,20*k,20*k))}
          ${cap('neck',[0,0,-0.04,0,0,0.06],0.05)}${sph('head',[0.01,0,0.15],0.105)}
        </body>
        ${arm(true)}${arm(false)}${WINGS?wing(true)+wing(false):''}
      </body>
    </body>
    ${leg(true)}${leg(false)}${tail()}
  </body>`;
  const NEWJ=['toeL','toeR','wrL','wrR','fgL','fgR','shRL','shRR','proL','proR','nkS','tlF','tlS','tl2F','tl2S',...(WINGS?['wgFL','wgSL','wgTL','wgFR','wgSR','wgTR']:[]),'thL','thR'], NEWP=['toeL','toeR','fingL','fingR','clawL','clawR','tail1','tail2',...(WINGS?['wboneL','wingL','wboneR','wingR']:[]),'thumbL','thumbR'];
  const geoms=sites.slice();
  const jc=[...joints.filter(j=>!NEWJ.includes(j.name)),...NEWJ.map(n=>joints.find(j=>j.name===n))];
  const sc=[...sites.filter(x=>!NEWP.includes(x.slice(p.length))),...NEWP.map(n=>p+n)];
  return {xml,joints:jc,sites:sc,geoms};
}
const MOMENT=0.05; // ذراع العضلة (متر): القوة = العزم / الذراع
// الحائط الدائري (طلب علي 22/12): يتولدون وظهرهم عليه، فما عدهم إلا يروحون لگدام صوب الدافي
// (يجي بعد الأجسام حتى أرقام الأجسام والحساسات ما تتغير)
function ringWall(R){let g='';const N=96,h=1.2,w=Math.PI*R/N+0.02;for(let i=0;i<N;i++){const a=2*Math.PI*i/N;
  g+=`<geom name="wall${i}" type="box" size="0.1 ${w.toFixed(3)} ${h/2}" pos="${((R+0.1)*Math.cos(a)).toFixed(3)} ${((R+0.1)*Math.sin(a)).toFixed(3)} ${h/2}" euler="0 0 ${(a*180/Math.PI).toFixed(2)}" contype="0" conaffinity="1" rgba="0.75 0.85 0.95 1"/>`}
  return g}
function worldXML(sexes,opt){
  opt=opt||{}; const gap=opt.gap||(opt.wings&&(opt.wingScale||1)>0.5?5:2), n=sexes.length;
  let bodies='', acts='', sens='', meta=[];
  sexes.forEach((sx,i)=>{
    const b=bodyXML(i,sx,0,((i-(n-1)/2)*gap).toFixed(2),opt); bodies+=b.xml;
    for(const j of b.joints){
      const nm=`a${i}_${j.name}`;
      const r0=j.lo*Math.PI/180*MOMENT, r1=j.hi*Math.PI/180*MOMENT, lr=(a,b)=>`lengthrange="${Math.min(a,b).toFixed(4)} ${Math.max(a,b).toFixed(4)}"`;
      const fast=/^wg/.test(j.name)?' vmax="10" timeconst="0.005 0.015"':''; // عضلة الجناح سريعة مثل الطيور
      acts+=`<muscle name="${nm}+" joint="${nm}" gear="${-MOMENT}" force="${(j.tpos/MOMENT).toFixed(0)}" ${lr(-r0,-r1)}${fast}/>`; // يسحب للموجب
      acts+=`<muscle name="${nm}-" joint="${nm}" gear="${MOMENT}" force="${(j.tneg/MOMENT).toFixed(0)}" ${lr(r0,r1)}${fast}/>`;  // يسحب للسالب
    }
    for(const st of b.sites) sens+=`<touch name="${st}_t" site="${st}_s"/>`;
    meta.push({sex:sx,joints:b.joints.map(j=>j.name),parts:b.sites.map(s=>s.slice(`a${i}_`.length)),geoms:b.geoms.map(s=>s.slice(`a${i}_`.length))});
  });
  const xml=`<mujoco model="ice">
  <compiler angle="degree" autolimits="true"><lengthrange useexisting="true" mode="muscle"/></compiler>
  <option timestep="${opt.dt||0.005}" integrator="implicitfast" density="1.2" viscosity="0.00002"/>
  <default><geom contype="1" conaffinity="0" friction="${opt.fr||0.6} 0.02 0.01" condim="3"/><muscle ctrllimited="true" ctrlrange="0 1"/></default>
  <worldbody>
    <geom name="floor" type="plane" size="500 90 0.1" pos="200 0 0" contype="0" conaffinity="1"/>
    ${bodies}
    ${opt.wall?ringWall(opt.wall):''}
  </worldbody>
  <actuator>${acts}</actuator>
  <sensor>${sens}</sensor>
</mujoco>`;
  return {xml,meta};
}
const api={bodyXML,worldXML,SEX,MOMENT};
if(typeof module!=='undefined') module.exports=api; else root.IceBody=api;
})(typeof window!=='undefined'?window:globalThis);
