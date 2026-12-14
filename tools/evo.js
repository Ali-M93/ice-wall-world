const pl=require('planck'); const IceSim=require('../src/sim.js');
const sim=IceSim(pl); sim.newWorld(); const G=+process.argv[2]||40; const t0=Date.now();
while(sim.S.gen<=G){ if(sim.step()){const h=sim.S.hist[sim.S.hist.length-1];console.log('gen',sim.S.gen-1,'reach',Math.round(h.r*100)+'%','bestD',h.d.toFixed(1),JSON.stringify(h.st),Math.round((Date.now()-t0)/1000)+'s')}}
console.log(sim.S.log.filter(l=>l.big).map(l=>l.g+': '+l.m).reverse().join('\n'));
require('fs').writeFileSync('/tmp/pk/state_'+(process.argv[3]||'a')+'.json',JSON.stringify(sim.exportState()));
