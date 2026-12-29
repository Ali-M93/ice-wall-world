// node peace-why.js SIMDIR land.bin : who killed whom by year, and what each ruler at war thinks of peace, part by part
const P=require('path').resolve(process.argv[2]),L=require(P+'/sim.js'),K=require(P+'/keep.js'),C=L.C;C.PEOPLES=3;L.sized(2);process.argv.splice(2,1);
const o=require('v8').deserialize(require('fs').readFileSync(process.argv[2])),w=L.wake(K.thaw(o.N,new Map(o.fresh)),L.rng(5)),h=c=>L.headOf(w,c),f=v=>+v.toFixed(2);
console.log(process.argv[2].split('/').pop(),'people',w.home.map((_,c)=>w.count[c]?c+(h(c)!==c?'('+h(c)+')':'')+(L.isSee(w,c)?'T':'')+':'+w.count[c]:0).filter(Boolean).join(' '));
L.parleys(w);const by={};for(const d of w.deaths)if(d.cause==='enemy'){const q=d.slayer,k=Math.floor(d.diedAt/C.YEAR)+' '+d.clan+'<'+(q?q.clan+(q.exile?'x':'')+(q.beast?'b':''):'?');by[k]=(by[k]||0)+1;}console.log(' deaths',Object.entries(by).filter(e=>e[1]>1).map(e=>e.join(':')).join(' | '));
console.log(' cost',Object.entries(w.cost9||{}).map(([k,v])=>k+' '+f(v.n)+'@'+f(v.t/C.YEAR)).join(' | '));
for(const x of w.home.keys())for(const y of w.home.keys())if(x!==y&&w.count[x]&&w.count[y]&&h(x)===x&&h(y)===y&&w.foes[x][y]&&w.leads[x]){const N=w.leads[x],s=L.peaceWish(w,N,x,y);console.log('  ',x,'>',y,f(s.v),JSON.stringify(Object.fromEntries(Object.entries(s.P).map(([k,v])=>[k,f(v)]))),'ways',f(N.ways.deal),f(N.ways.war),f(N.nerve),'hate',f(w.hate[x][y]),f(w.hate[y][x]));}
const W=w.home.map((_,c)=>w.count[c]&&w.leads[c]&&h(c)===c?w.leads[c]:0).filter(Boolean);console.log(' rulers',W.map(N=>[f(N.ways.deal),f(N.ways.war),f(N.nerve)].join('/')).join('  '));
