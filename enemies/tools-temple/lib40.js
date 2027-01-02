const P=require('path'),fs=require('fs'),v8=require('v8');
module.exports=(D,F,seed=5)=>{const L=require(P.resolve(D)+'/sim.js'),K=require(P.resolve(D)+'/keep.js'),C=L.C;L.sized(2);C.PEOPLES=3;C.ENMITY=0;const open=o=>{const w=L.wake(K.thaw(o.N,new Map(o.fresh)),L.rng(seed));w.events=[];return w;};
const pack=w=>{const f=K.freeze(w,new Map(),0);return {N:f.N,fresh:f.fresh};};const say=(...a)=>console.log(...a.map(x=>typeof x==='object'?JSON.stringify(x):x));
const S={L,K,C,say,open,pack,w:open(v8.deserialize(fs.readFileSync(F))),save:(w,f)=>fs.writeFileSync(f,v8.serialize(pack(w))),again:w=>open(v8.deserialize(v8.serialize(pack(w)))),
run:(w,n,each,kinds=/robin|handover|family|found/)=>{for(let i=0;i<n;i++){each&&each(i);L.step(w);for(const e of w.events)if(kinds.test(e.k))say('  *',w.t.toFixed(0),e.k,e.how||'',e.a&&e.a.name||'',e.b&&e.b.name||'',e.clan,e.why||'');w.events=[];}},
clear:(w,p,r=22)=>{for(const q of w.live)if(q!==p&&Math.hypot(q.x-p.x,q.y-p.y)<r){q.x=q.px=p.x+r+3;q.asleep=true;}},
hood:(w,p)=>{for(const q of w.live)if(q!==p&&Math.hypot(q.x-p.x,q.y-p.y)<25)q.asleep=true;const r=L.maskOff(w);return !!p.rob;}};return S;};
