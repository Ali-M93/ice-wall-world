// a cup saved and opened again in the middle of the fighting: node mid-cup.js SIMDIR land.bin
const fs=require('fs'),v8=require('v8'),P=process.argv[2],L=require(P+'/sim.js'),K=require(P+'/keep.js');L.sized(2);L.C.PEOPLES=3;
const o=v8.deserialize(fs.readFileSync(process.argv[3]));const w=L.wake(K.thaw(o.N,new Map(o.fresh)),L.rng(3));w.events=[];for(let i=0;i<5;i++)L.step(w);
const n={};for(const p of w.live.slice().sort((a,b)=>(w.leads[b.clan]===b)-(w.leads[a.clan]===a)||L.mettle(b)-L.mettle(a)))if((n[p.clan]=(n[p.clan]||0)+1)>16)p.alive=false;w.live=w.people.filter(p=>p.alive);w.beasts=[];L.ARENA.FOLK=10;
const pl=L.arenaPlace(w);w.arena={x:pl.x,y:pl.y,t:w.t,n:0,next:1e12,flag:-1,champ:null,book:[],g:null};L.callCup(w);
const t0=Date.now();while(w.arena.g&&w.arena.g.phase!=='fight'&&Date.now()-t0<70000)L.step(w);
const G=w.arena.g;console.log('phase',G&&G.phase);
const f=K.freeze(w,new Map(),0),f2=v8.deserialize(v8.serialize(f));console.log('keys',Object.keys(f).slice(0,6).join());
const q=L.wake(K.thaw(f2.N,new Map(f2.fresh)),L.rng(5));q.events=[];const H=q.arena.g;console.log('thawed',H.phase,H.teams.map(t=>t.men.length+':'+t.men.every(m=>q.people.includes(m)&&m.arena9&&m.arena9.G===H)).join(' '),'by',H.teams.every(t=>q.people.includes(t.by)));
while(q.arena.g&&Date.now()-t0<100000){L.step(q);for(const e of q.events)if(e.k==='arena')console.log(e.how);q.events.length=0}console.log('done',!q.arena.g,'flag',q.arena.flag,'slips',q.did.slips||0,'statues',(q.statues||[]).filter(s=>s.arena).length);
