import loadMujoco from '@mujoco/mujoco';
import {createRequire} from 'module'; import fs from 'fs'; const require=createRequire(import.meta.url);
const B=require('/home/user/ice-wall-world/src3d/body.js'); const IceSim3D=require('/home/user/ice-wall-world/src3d/sim3d.js');
const mj=await loadMujoco(); const sim=IceSim3D(mj,B);
const G=+process.argv[2], W=process.argv[3]; let st=process.argv[4]?JSON.parse(fs.readFileSync(process.argv[4])):null;
if(!(st&&sim.importState(st))) sim.newWorld();
const t0=Date.now();
console.log('NI',sim.C.NI,'NO',sim.C.NO,'NW',sim.C.NW);
while(sim.S.gen<=G){ if(sim.step()){const h=sim.S.hist.at(-1);console.log('gen',sim.S.gen-1,'stage',sim.S.stage,'g',h.g.toFixed(2),'lvl',sim.S.level,'life',h.life.toFixed(1),'upTop',h.upTop.toFixed(1),'upAvg',h.upAvg.toFixed(1),'best',h.best.toFixed(1),'reach',Math.round(h.reach*100)+'%','surv',Math.round(h.r*100)+'%','bestX',h.d.toFixed(1),'up',h.up.toFixed(2),JSON.stringify(h.st),Math.round((Date.now()-t0)/1000)+'s'); fs.writeFileSync('/tmp/mj/state_'+W+'.json',JSON.stringify(sim.exportState()))}}
