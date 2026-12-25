const {L,load}=require('/tmp/pl.js');const [i,y,k,Y]=process.argv.slice(2);const w=load(i,+y,3),C=L.C;
const cs=w.home.map((_,c)=>c).filter(c=>w.count[c]>=12&&w.leads[c]&&!L.isSee(w,c));let heard={},sl=0;
const snap=()=>cs.map(c=>{const P=w.live.filter(p=>p.alive&&p.clan===c);return [P.length,'f'+P.filter(p=>p.craft==='farm').length,'st'+Math.round(w.chest[c].food),'crop'+w.crops.filter(q=>q.by&&q.by.clan===c).length,'fd'+(P.reduce((a,p)=>a+p.food,0)/P.length).toFixed(2)].join(' ')}).join(' | ');
console.log(i,k,'start',snap());const t0=w.t;let q=1;
while(w.t-t0<288*(+Y||1.05)){if(k!=='none'&&w.n%200===0)for(const c of cs)if(!heard[c]&&w.leads[c]){const e=L.whisper(w,c,k);if(e){sl++;if(e.yes)heard[c]=1;if(sl<14)console.log(c,e.yes,e.why)}}
L.step(w);for(const e of w.events)if(e.k==='heard')console.log('judged',e.what,e.n);w.events=[];if(w.t-t0>72*q){console.log(k,'s'+q,snap());q++}}
