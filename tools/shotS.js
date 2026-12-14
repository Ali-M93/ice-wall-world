// node shotS.js state.json out-prefix secs...
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
const st=fs.readFileSync(process.argv[2],'utf8'), pre=process.argv[3], times=process.argv.slice(4).map(Number);
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']}); const p=await b.newPage({viewport:{width:1100,height:700}});
const errs=[]; p.on('pageerror',e=>errs.push(e.message));
const M='/tmp/pk/node_modules/';
await p.route(/three\.min\.js/,r=>r.fulfill({path:M+'three/build/three.min.js',contentType:'text/javascript'}));
await p.route(/OrbitControls/,r=>r.fulfill({path:M+'three/examples/js/controls/OrbitControls.js',contentType:'text/javascript'}));
await p.route(/planck\.min\.js/,r=>r.fulfill({path:M+'planck/dist/planck.min.js',contentType:'text/javascript'}));
await p.addInitScript(s=>{localStorage.setItem('iceWallWorld.v5',s)},st);
await p.goto('file:///home/user/ice-wall-world/index.html');
await p.evaluate(()=>{__iw.speed=0});
let t=0;
for(const T of times){await p.evaluate(n=>{for(let i=0;i<n;i++)__iw.sim.step()},Math.round((T-t)*60));t=T;await p.waitForTimeout(400);await p.screenshot({path:`${pre}_${T}.png`})}
console.log('errs',errs);await b.close();})();
