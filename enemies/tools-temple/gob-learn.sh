#!/bin/bash
# gob-learn.sh lands-dir work-dir first last [years] : rounds of gob-learn.js, four lands at once; the next round starts from the mean of the best third, moved half-way
D=$(cd "$(dirname "$0")" && pwd); K=$1; W=$2; mkdir -p $W; L=($K/*.bin)
for ((r=$3;r<=$4;r++)); do B=$W/born.json; [ -f $B ] || B=zero
 for i in 0 1 2 3; do f=${L[$(( (r*4+i) % ${#L[@]} ))]}; node $D/gob-learn.js $f $B $((r*10+i)) $W/r$r.$i.json $5 & done; wait
 node -e '
const fs=require("fs"),[W,r]=process.argv.slice(1),A=[];for(let i=0;i<4;i++)try{A.push(...JSON.parse(fs.readFileSync(`${W}/r${r}.${i}.json`)))}catch(e){}
const n=A.length,m=k=>(A.reduce((s,a)=>s+a[k],0)/n).toFixed(2),R=A.reduce((s,a)=>s+a.raids,0);A.sort((a,b)=>b.score-a.score);const T=A.slice(0,Math.ceil(n/3)),mean=k=>T[0][k].map((_,i)=>T.reduce((s,a)=>s+a[k][i],0)/T.length);let B=null;try{B=JSON.parse(fs.readFileSync(W+"/born.json"))}catch(e){}
const mix=k=>mean(k).map((v,i)=>+(B?.5*v+.5*B[k][i]:v).toFixed(3));fs.writeFileSync(W+"/born.json",JSON.stringify({eyes:mix("eyes"),mind:mix("mind")}));const q=k=>(A.reduce((s,a)=>s+a[k],0)/Math.max(1,R)).toFixed(2);console.log("round",r,"nests",n,"score",m("score"),"raids",R,"per raid: food",q("stolen"),"caught",q("caught"),"lost",q("fallen"))' $W $r
done
