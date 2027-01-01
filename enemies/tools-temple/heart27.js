// found the town (fam file), then Ali orders his house in the middle and builds it up
const fs=require('fs'),v8=require('v8'),L=require('/home/user/ice-wall-world/enemies/sim.js'),K=require('/home/user/ice-wall-world/enemies/keep.js'),C=L.C;L.sized(2);C.PEOPLES=3;C.ENMITY=0;const o=v8.deserialize(fs.readFileSync(process.argv[2]));const w=L.wake(K.thaw(o.N,new Map(o.fresh)),L.rng(1));const c=w.home.findIndex((h,i)=>h.round27&&!h.round27.off&&w.count[i]),Z=w.home[c].round27,p=w.robin9.me;console.log('clan',c,'me',!!p,p&&p.clan,'led',w.led&&w.led.p===p,'lead',w.leads[c]===p,'hall',!!w.halls[c]);
{const H=w.halls[c];if(H&&H.hall!==undefined){w.houses=w.houses.filter(h=>h!==H);w.halls[c]=null;for(const q of w.live)if(q.mason===H)q.mason=null;}}
if(!w.led||w.led.p!==p)console.log('lead',L.lead?(L.lead(w,p),!!w.led):'no lead');const t0=Date.now(),ev=new Set();let st=0;
for(let i=0;i<9000&&Date.now()-t0<45000;i++){L.step(w);for(const e of w.events)if(e.k==='round27'&&!ev.has(e.how)){ev.add(e.how);console.log((i/720).toFixed(1)+'d',e.how);}w.events=[];const h=Z.heart;if(!h)continue;if(!st){st=1;console.log('site',h.x-Z.x,h.parts+'/'+L.need(h),JSON.stringify(L.view27(w,c).home.slice(0,2)));}
if(st===1&&w.led&&!w.led.cmd&&!L.whole(h)&&i%50===0){if(w.led.msg)console.log(i,w.led.msg,h.parts);L.order(w,'house',h.x,h.y,h);}
if(st===1&&L.whole(h)){st=2;w.led.cmd=null;console.log('whole',(i/720).toFixed(1),'fam',h.fam===p,'hall',w.halls[c]===h,'home10',L.home10(w)===h,'hadHall',w.home[c].hadHall);L.order(w,'house',h.x,h.y,h);w.led.cmd.up=true;}
if(st===2&&h.tier>0){console.log('tier1',(i/720).toFixed(1));st=3;break;}}
console.log(st,w.led&&w.led.msg,Z.heart&&Z.heart.parts,'made',Z.made.map(q=>q.got).join(''),'slips',w.did.slips,w.slip&&w.slip.slice(0,400));
