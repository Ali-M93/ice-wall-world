// a summoned wyrm bites a beast while its caller's people are at war: must not throw : node shade.js SIMDIR land.bin
const fs=require('fs'),D=require('path').resolve(process.argv[2]),L=require(D+'/sim.js'),K=require(D+'/keep.js'),C=L.C;C.PEOPLES=3;L.sized(2);
const o=require('v8').deserialize(fs.readFileSync(process.argv[3])),w=L.wake(K.thaw(o.N,new Map(o.fresh)),L.rng(3));w.events=[];
const H=w.home.map((_,c)=>c).filter(c=>w.count[c]&&L.headOf(w,c)===c&&!L.isSee(w,c)),[a,b]=H;w.hate[a][b]=w.hate[b][a]=1;const S0=w.did.slips||0;let bit=0;
for(let i=0;i<150;i++){const p=w.live.find(q=>q.clan===a&&q.alive&&!q.baby&&!q.asleep&&!q.inside&&q.years>18),e=w.live.find(q=>q.clan===b&&q.alive&&!q.baby&&q.years>18&&!q.inside);if(!p)continue;const g=w.beasts.find(g=>g.hp>0);if(g){g.x=p.x+4;g.y=p.y;g.hid=g.doze=false;g.hp=Math.max(g.hp,1);}w.shades=[{shade:true,id:'s1',kind:'wyrm',k:'wyrm',by:p,clan:p.clan,x:p.x+4,y:p.y,h:0,v:0,z:1,size:1,top:9,hp:9,t:w.t,until:w.t+99,bite:false,prey2:g,lookT:w.t+99}];if(g)bit++;L.step(w);w.events.length=0;}
console.log(D,'at war',w.atwar,'steps with a beast',bit,'slips',(w.did.slips||0)-S0,(w.slip||'').slice(0,160));
