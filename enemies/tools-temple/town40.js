// node mkfam.js SIMDIR land.bin OUT : a man of the biggest village becomes one of Robin's names, gets a family, points at a place and founds the family town
const [,,D,F,OUT]=process.argv,P=require('path'),fs=require('fs'),v8=require('v8'),L=require(P.resolve(D)+'/sim.js'),K=require(P.resolve(D)+'/keep.js'),C=L.C;L.sized(2);C.PEOPLES=3;C.ENMITY=0;
const o=v8.deserialize(fs.readFileSync(F));let w=L.wake(K.thaw(o.N,new Map(o.fresh)),L.rng(5));w.events=[];
const warm=(a,b,n)=>{const e=a.bonds.find(e=>e.q===b);if(e)e.v=Math.min(1,e.v+n);else{if(a.bonds.length>=8)a.bonds.pop();a.bonds.push({q:b,v:n});}};
const c=w.home.map((_,x)=>x).filter(x=>w.count[x]>8&&!L.isSee(w,x)).sort((a,b)=>w.count[b]-w.count[a])[0],V=w.live.filter(q=>q.clan===c&&!q.sky&&!q.holy&&!q.monk&&!q.merc),lead=w.leads[c],p=V.find(q=>!q.sex&&q.years>=18&&q.years<50&&q!==lead&&!q.soldier);
for(const q of V)if(q!==p&&q.spouse===p)q.spouse=null;const women=V.filter(q=>q.sex&&q.years>=18&&q.years<45&&q!==lead).slice(0,2),bigs=V.filter(q=>q.years>=15&&q.years<40&&q!==p&&q!==lead&&!women.includes(q)).slice(0,4),tiny=V.filter(q=>q.years<15).slice(0,3);
for(const q of women)if(q.spouse&&q.spouse!==p){q.spouse.wives=(q.spouse.wives||[]).filter(z=>z!==q);q.spouse.spouse=null;}
p.wives=women;p.spouse=women[0];for(const q of women){q.spouse=p;warm(q,p,.6);}p.kids=[...bigs,...tiny];for(const q of p.kids){q.dad=p;q.mom=women[0];warm(q,p,.5);}women[0].kids=p.kids.slice();
p.mask9={k:'farm',name:'أنس',c,t:w.t,end:70,n:1,heat:0,knows:false,rob:{aim:false,steady:0,wind:1,low:false,garb:{k:'hood',c:-1},mark:null,sus:0,eye:null,hunt:false,at:null,seenT:-99,loud:-99,act:null,c}};p.name='أنس';L.robBook(w).me=p;L.take(w,p);p.food=p.water=p.health=1;
const H=w.home[c];let r,s={x:H.x+55,y:H.y};for(let k=0;k<8;k++){s={x:H.x+55*Math.cos(k*.8),y:H.y+55*Math.sin(k*.8)};const z=L.site38(w,s.x,s.y);if(!z.none){s=z;break;}}
r=L.found38(w,s.x,s.y);console.log(JSON.stringify({bad:r.bad,ok:r.ok,k:r.k,n:r.n}),'led clan',p.clan,'rules',w.leads[p.clan]===p);
for(let i=0;i<300;i++){L.step(w);w.events.length=0;}const k=L.town38(w,p);console.log('town',k,'folk',w.count[k],'round',!!(w.home[k]||{}).round27,w.home[k]&&w.home[k].round27&&w.home[k].round27.off,'slips',w.did.slips||0);
const f=K.freeze(w,new Map(),0);fs.writeFileSync(OUT,v8.serialize({N:f.N,fresh:f.fresh}));
