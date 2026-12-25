const dir='/home/user/guild/enemies',fs=require('fs'),L=require(dir+'/sim.js'),C=L.C;const K=JSON.parse(fs.readFileSync(dir+'/taught_e3.json')).keep,G=L.upgrade(L.unpack(K[Object.keys(K).pop()][0]),L.rng(1)),i=+process.argv[2]||1,N=+process.argv[3]||10,w=L.makeWorld(700000001+i*7919);L.founders(G,L.rng(i+1)).forEach(x=>L.addPerson(w,x));
while(w.t<C.YEAR*4.6||w.dark>.1){L.step(w);w.events.length=0}
const c=L.seeOf(w),O=w.temple,h=()=>w.live.filter(p=>p.holy&&p.alive);console.log('knights',h().length);
// beasts
const n0=w.beasts.length;for(let k=0;k<4;k++){const b=w.beasts[k];if(b){b.x=O.x+14*Math.cos(k);b.y=O.y+14*Math.sin(k);b.size=Math.max(b.size,1);b.raid=true}}const ids=w.beasts.slice(0,4);console.log('beasts',ids.map(b=>(b.kind||'ice')+b.hp.toFixed(1)).join());let t0=w.t;while(w.t<t0+40){L.step(w);w.events.length=0}console.log('after 40s',ids.map(b=>(b.kind||'ice')+b.hp.toFixed(1)+(w.beasts.includes(b)?'':'dead')).join(),h().map(p=>p.health.toFixed(2)).join());
while(w.dark>.05)L.step(w);
const A=w.live.filter(p=>p.alive&&p.clan!==c&&L.adult(p)&&!p.baby).sort((a,b)=>b.brawn-a.brawn).slice(0,N);const a=A[0].clan;for(const p of A){p.clan=a;p.spear=1;p.steel.spear=true;p.health=1;p.food=1;p.water=1;p.soldier=true;p.asleep=false;p.skill.fight=.5;p.x=O.x+9+w.r()*3;p.y=O.y+w.r()*6-3;p.inside=null}
w.hate[a][c]=w.hate[c][a]=1;w.calm[a][c]=w.calm[c][a]=0;t0=w.t;let once=0;while(w.t<t0+(+process.argv[4]||50)){for(const p of A)if(p.alive){p.soldier=true;if(p.a){p.a.attack=true}}L.step(w);w.events.length=0;w.hate[a][c]=w.hate[c][a]=1;w.calm[a][c]=w.calm[c][a]=0}
console.log('hostile',L.hostile(w,a,c),'attackers left',A.filter(p=>p.alive).length+'/'+N,'health',A.filter(p=>p.alive).map(p=>p.health.toFixed(1)).join(),'knights',h().map(p=>p.health.toFixed(2)).join());
