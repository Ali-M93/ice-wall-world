// تشغيل التطور بلا متصفح (السحابة أو GitHub Actions)
// node tools/run3.mjs GENS NAME [state.json]   env: OUT (مجلد الحفظ)، MAXMIN (أقصى دقايق)، وباقي ثوابت sim3d
import loadMujoco from '@mujoco/mujoco';
import {createRequire} from 'module'; import fs from 'fs'; import path from 'path'; import {fileURLToPath} from 'url';
const require=createRequire(import.meta.url); const ROOT=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
const B=require(path.join(ROOT,'src3d/body.js')); const IceSim3D=require(path.join(ROOT,'src3d/sim3d.js'));
const mj=await loadMujoco(); const sim=IceSim3D(mj,B);
const G=+process.argv[2], W=process.argv[3]; let st=process.argv[4]?JSON.parse(fs.readFileSync(process.argv[4])):null;
const OUT=process.env.OUT||'/tmp/mj', MAXMS=(+process.env.MAXMIN||1e9)*60000; fs.mkdirSync(OUT,{recursive:true});
if(st&&st.top&&!st.pop) sim.fromAncestors(st); else if(!(st&&sim.importState(st))) sim.newWorld(); // ملف أجداد لو حالة كاملة
const LOG=process.env.LOG; const say=m=>{console.log(m); if(LOG) fs.appendFileSync(LOG,m+'\n')}; // نكتب السجل بالمسار كل مرة (git ما يقطعه)
const t0=Date.now(), R=(k,v)=>typeof v==='number'&&!Number.isInteger(v)?+v.toPrecision(5):v;
say(['NI',sim.C.NI,'NO',sim.C.NO,'NW',sim.C.NW].join(' '));
function save(){const s=sim.exportState(); s.log=(s.log||[]).slice(0,20);
  fs.writeFileSync(path.join(OUT,'state_'+W+'.json'),JSON.stringify(s,R));
  if(s.es&&s.top) fs.writeFileSync(path.join(OUT,'anc_'+W+'.json'),JSON.stringify({gen:s.gen-1,stage:s.stage,grav:s.grav,warmLv:s.warmLv||0,level:s.level||0,layout:s.layout,last:s.hist.at(-1),mean:s.es.mean,top:s.top.slice(0,14)},R))}
while(sim.S.gen<=G&&Date.now()-t0<MAXMS){ if(sim.step()){const h=sim.S.hist.at(-1);say(['gen',sim.S.gen-1,'stage',sim.S.stage,'g',h.g.toFixed(2),'lvl',sim.S.level,'life',h.life.toFixed(1),'upTop',h.upTop.toFixed(1),'upAvg',h.upAvg.toFixed(1),'best',h.best.toFixed(1),'reach',Math.round(h.reach*100)+'%','surv',Math.round(h.r*100)+'%','bestX',h.d.toFixed(1),'up',h.up.toFixed(2),JSON.stringify(h.st),Math.round((Date.now()-t0)/1000)+'s'].join(' ')); save()}}
say('done '+(sim.S.gen-1));
