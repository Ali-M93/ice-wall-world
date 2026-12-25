const { chromium } = require('/opt/node-tools/node_modules/playwright'), fs = require('fs'),http=require('http'), T = '/tmp/web/x/package/',D='/home/user/ice-wall-world/enemies/';
(async()=>{const NEW='/home/user/out-e52/';global.DD='/home/user/out-e52/';const sv=http.createServer((q,r)=>{const f=(global.DD||D)+(q.url==='/'?'index.html':q.url.slice(1));try{const b=fs.readFileSync(f);r.setHeader('content-type',f.endsWith('js')?'text/javascript':'text/html');r.end(b)}catch(e){r.statusCode=404;r.end()}}).listen(8123);
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']}),p=await b.newPage({viewport:{width:1000,height:820},deviceScaleFactor:1});const errs=[];p.on('pageerror',e=>errs.push(e.message+(e.stack||'').slice(0,300)));p.on('console',m=>{if(m.type()==='warning'&&!/GL|GPU|flatShading/.test(m.text()))errs.push('W '+m.text().slice(0,400))});
await p.route(/cdnjs|jsdelivr|googleapis|gstatic/,r=>{const u=r.request().url();if(u.includes('three.min.js'))return r.fulfill({body:fs.readFileSync(T+'build/three.min.js'),contentType:'text/javascript'});if(u.includes('OrbitControls'))return r.fulfill({body:fs.readFileSync(T+'examples/js/controls/OrbitControls.js'),contentType:'text/javascript'});return r.abort()});
await p.addInitScript(()=>{window.requestAnimationFrame=f=>1});
const boot=async()=>{await p.goto('http://localhost:8123/');await p.waitForFunction(()=>window.__life&&!__life.opening,null,{timeout:20000,polling:200})};
const st=()=>p.evaluate(()=>{const W=__life.W;__life.frame(window.__c=(window.__c||1e4)+130);return [W.t.toFixed(1),W.people.length,W.people.filter(p=>p.alive).length,W.houses.length,W.people.filter(p=>p.alive).slice(0,4).map(p=>p.name).join(),document.getElementById('log').children.length,document.getElementById('keepsay').textContent.slice(0,40),document.getElementById('hint').textContent].join(' | ')});
const pic=async f=>{await p.evaluate(()=>{for(let i=0;i<3;i++)__life.frame(window.__c=(window.__c||1e4)+130);scrollTo(0,0)});await p.screenshot({path:'/tmp/web/'+f+'.jpg',type:'jpeg',clip:{x:0,y:0,width:1000,height:560},timeout:90000})};

const mem="self.__db=JSON.parse(localStorage.getItem('fakedb')||'{}');self.claude={use:async n=>n!=='db'?null:{doc:p=>({get:async()=>({exists:p in __db,data:()=>__db[p]}),set:async v=>{__db[p]=v;localStorage.setItem('fakedb',JSON.stringify(__db))}}),collection:c=>({get:async()=>({docs:Object.keys(__db).filter(k=>k.startsWith(c+'/')).map(k=>({id:k.split('/').pop(),data:()=>__db[k],exists:true}))})})}}";
if(process.argv[2]==='db')await p.addInitScript(mem);

await boot();await p.evaluate(async()=>{for(let i=0;i<600;i++)__life.tick();await __life.keepLand()});console.log('e34 land',await st());
global.DD=NEW;await boot();console.log('e35 opens it',await st());
await p.click('#play');await p.locator('#playbox button').first().click();
const kn=()=>p.evaluate(()=>{const W=__life.W,L=W.led;return JSON.stringify([L&&L.p.name,L&&L.p.body&&!!L.p.body.sword,W.people.filter(p=>p.knight).length,document.getElementById('scene').className,document.querySelectorAll('.tag').length,W.people.length])});
console.log('knight',await kn());await p.evaluate(async()=>{for(let i=0;i<300;i++)__life.tick();await __life.keepLand()});await pic('kn');console.log('saved with him',await st());
await boot();console.log('reopened',await st(),await kn());await p.evaluate(()=>{for(let i=0;i<300;i++)__life.tick()});console.log('goes on',await st(),await kn());
await p.click('#play');const n=await p.locator('#playbox button').count();await p.locator('#playbox button').nth(n-1).click();console.log('one',await kn());
await p.evaluate(()=>{const q=__life.W.led.p;q.health=-1;for(let i=0;i<5;i++)__life.tick()});await st();console.log('dies',await kn(),await st());
await p.click('#play');await p.locator('#playbox button').first().click();await p.evaluate(()=>{const q=__life.W.led.p;q.hpWas=0;q.health=-1;for(let i=0;i<3;i++)__life.tick()});await st();console.log('beaten',await kn(),await st());
await p.click('#fresh');console.log('fresh',await st());console.log('errs',errs);await b.close();sv.close()})();
