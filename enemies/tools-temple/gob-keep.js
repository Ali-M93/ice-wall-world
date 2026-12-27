// node gob-keep.js seed years b|s out.bin [simdir] : a new land lived without goblins up to that year, kept in a file for gob.js and gob-learn.js
const [,,seed,Y,size,out,dir=__dirname+'/..']=process.argv,fs=require('fs'),v8=require('v8'),L=require(dir+'/sim.js'),K0=require(__dirname+'/../keep.js'),C=L.C;L.sized(size!=='s');C.PEOPLES=3;C.ENMITY=0;C.GOBLINS=false;
const K=JSON.parse(fs.readFileSync(__dirname+'/../taught_e3.json')).keep,G=L.upgrade(L.unpack(K[Object.keys(K).pop()][0]),L.rng(1)),i=+seed,w=L.makeWorld(700000001+i*7919);L.founders(G,L.rng(i+1)).forEach(x=>L.addPerson(w,x));
while(w.t<C.YEAR*Y){L.step(w);w.events.length=0;if(w.n%200===0)w.people=w.people.filter(p=>p.alive)}
const o=K0.freeze(w,new Map(),0);fs.writeFileSync(out,v8.serialize({N:o.N,fresh:o.fresh,size}));console.log(seed,size,'n',w.live.length,'slips',w.did.slips||0);
