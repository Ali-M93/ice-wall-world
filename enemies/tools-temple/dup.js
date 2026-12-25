// top-level names declared twice, including the ones after a comma in one const
const ts=require('vm'),fs=require('fs');const src=fs.readFileSync(process.argv[2],'utf8').replace(/^function (\w+)/gm,'const $1 = function').replace(/^async function (\w+)/gm,'const $1 = async function');
try{new ts.Script('(async()=>{'+src.replace(/^(const (\w+) = (async )?function[^\n]*)/gm,'$1')+'\n})').runInThisContext;new ts.Script(src);console.log('ok')}catch(e){console.log(e.message)}
