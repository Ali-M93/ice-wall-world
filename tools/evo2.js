// continue from state file for more gens
const pl=require('planck'); const IceSim=require('../src/sim.js');const fs=require('fs');
const sim=IceSim(pl); const f=process.argv[2]; sim.importState(JSON.parse(fs.readFileSync(f))); const G=+process.argv[3];
while(sim.S.gen<=G){ if(sim.step()){const h=sim.S.hist[sim.S.hist.length-1];console.log('gen',sim.S.gen-1,'reach',Math.round(h.r*100)+'%','bestD',h.d.toFixed(1),JSON.stringify(h.st)); if(sim.S.gen%10===0)fs.writeFileSync(f,JSON.stringify(sim.exportState()))}}
fs.writeFileSync(f,JSON.stringify(sim.exportState()));
