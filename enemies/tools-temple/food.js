// where the food comes from and goes, and what farmers do with their day: node food.js SIMDIR land.bin YEARS
const [,,dir,f,Y]=process.argv,fs=require('fs'),L=require(require('path').resolve(dir)+'/sim.js'),K=require(require('path').resolve(dir)+'/keep.js'),C=L.C;C.PEOPLES=3;L.sized(true);require('../../bank/mind.js');
const o=require('v8').deserialize(fs.readFileSync(f)),w=K.thaw(o.N,new Map(o.fresh));L.wake(w,L.rng(1));const see=L.seeOf(w);const t0=w.t,s0=w.sown,e0=w.eaten;
const X={},add=(k,n=1)=>X[k]=(X[k]||0)+n;let live=new Set(w.crops),treefruit=0,rs=0,rn=0,rot=0,rip=0,full=0,left=0;const seas=[0,0,0,0],sc=[0,0,0,0],st=[0,0,0,0],byc={};let tr=new Map(w.trees.map(t=>[t,t.fruit]));
const why={};
while(w.t<t0+C.YEAR*Y){L.step(w);w.events.length=0;
 const now=new Set(w.crops);for(const c of w.crops){if(!live.has(c)&&!c.meat){seas[w.season]++;rs+=c.rate*C.RIPEN;rn++;const k=c.by&&c.by.craft||'none';byc[k]=(byc[k]||0)+1;}if(c.ripe&&!c.q9){c.q9=1;if(!c.meat){rip++;full+=c.fruit;}}c.f9=c.fruit;}
 for(const c of live)if(!now.has(c)){if(!c.ripe)add('goneUnripe');else if(c.f9>0){if(c.age>C.ROT-.2)left+=c.f9;else add('taken',c.f9);}}live=now;
 for(const t of w.trees){const b=tr.get(t)??0;if(t.fruit<b)treefruit+=b-t.fruit;tr.set(t,t.fruit);}
 if(w.n%50===0){sc[w.season]+=w.crops.length;st[w.season]++;if(w.dark<.4)for(const p of w.live){if(p.craft!=='farm'||!L.ripe(p)||p.sky||p.soldier&&!p.local)continue;const H=w.home[p.clan],d=Math.hypot(p.x-H.x,p.y-H.y);const k=p.asleep?'asleep':p.food<.3||p.water<.3?'inneed':p.sowT>0?'sowing':p.seeds<=0?'noseed':p.job&&p.job.act===10?(p.spot?'atspot':'walkfield'):p.job?'job'+p.job.act:p.noField>w.t?(d>40?'nofieldFar':'nofieldHome'):p.mason?'mason':p.clears||p.lights||p.paler?'crew':p.tired>.95?'tired':p.homeward||p.called?'called':p.parched||p.scared?'fear':d>40?'nojobFar':'nojobHome';why[k]=(why[k]||0)+1;}}}
const n=w.live.length*Y,T=Object.values(why).reduce((a,b)=>a+b,0);
console.log(f,dir.split('/').pop(),'pop',w.live.length,'per head/yr: sown',((w.sown-s0)/n).toFixed(1),'ripened',(rip/n).toFixed(1),'fruit grown',(full/n).toFixed(1),'rotted',(left/n).toFixed(1),'trees',(treefruit/n).toFixed(1),'eaten',((w.eaten-e0)/n).toFixed(1),'need',(C.HUNGER*C.YEAR/C.FRUIT_FOOD).toFixed(1),'rate',(rs/rn).toFixed(2),JSON.stringify(X),'sown by season',seas.join(),'standing',sc.map((v,i)=>v/st[i]|0).join(),JSON.stringify(byc));
console.log(' farmers',Object.entries(why).sort((a,b)=>b[1]-a[1]).map(([k,v])=>k+' '+(100*v/T).toFixed(0)).join(', '));
