const txt=s=>p.evaluate(s=>document.querySelector(s).innerText.replace(/\n+/g,' | '),s);
await run(2);await E(()=>{const W=__life.W,q=W.robin9.me;if(W.led&&W.led.p!==q)Life.free1(W);}); if(!await E(()=>!!__life.W.led)){await E(()=>document.getElementById('play').click()); await run(1); console.log(await tap('#playbox button','روبن، عايش'));} await run(2);
await E(()=>{const W=__life.W,h=Life.home10(W);if(h)h.up=0;}); 
for(let i=0;i<2;i++){console.log(await tap('#pad button','ابني')); await run(1); console.log(await tap('#sheet button','طوّر بيتي')); await run(1); console.log('SHEET',await txt('#sheet')); await shot('s'+i+process.env.TAG);
 if(i===0){console.log(await tap('#sheet button','ابنيه')); await run(15); console.log('NEED',await txt('#need14')); await shot('b'+process.env.TAG);
 await E(()=>{const W=__life.W,h=Life.home10(W),p=W.led.p;h.up=Life.upNeed(h,Life.grade40(h)+1)-1;h.iron40=99;p.stone=9;p.x=h.x+3.5;p.y=h.y;}); for(let k=0;k<12;k++){await run(10);if(await E(()=>!__life.W.led.cmd))break;} console.log('AFTER',await txt('#hint'),await txt('#leadbox'),await E(()=>Life.grade40(Life.home10(__life.W))),await E(()=>document.getElementById('log').innerText.slice(0,300)));}}
