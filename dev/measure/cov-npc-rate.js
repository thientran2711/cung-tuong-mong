/* cov-npc-rate.js (E2-FINISH, BAL.charge.cover.npc): N years of tuần (endTurn), first option on every card, new life on death or a stuck turn; counts NPC covWitDo by tier + witness killings by kind. usage: node dev/measure/cov-npc-rate.js dev/index.html [years=2] [seed=1] ['{"wit":12}' = BAL.charge.cover.npc override] → JSON */
const {chromium}=require('playwright');const path=require('path');const [,,U0,Y0,SD,OV]=process.argv;
const URL=/^(https?|file):/.test(U0)?U0:'file://'+path.resolve(U0);const YEARS=+Y0||2,SEED=+SD||1;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/^https?:\/\//,r=>r.abort());
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&window.__ctmBuilt,null,{timeout:90000});
 await p.evaluate(([SEED,OV])=>{if(OV)Object.assign(BAL.charge.cover.npc,JSON.parse(OV));let s=SEED>>>0||1;Math.random=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
  window.__wbFresh=()=>{localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;window.__bot=1;quiet=true;Q.length=0;try{deal()}catch(e){}};
  window.__wbFresh();const C=window.__cv={tuan:0,lives:1,do:{},ok:{},kill:{consort:0,maid:0,srv:0,her:0},turns:0,cand:0,rivSum:0,consDeath:{},wit:0,stuck:0,errs:0};
  const wd0=covWitDo;covWitDo=function(a,id,x,ok){const w=covPerson(id);const before=w&&(w.alive!==false&&!w.dead);const r=wd0.apply(this,arguments);if(a!==S){C.do[x]=(C.do[x]||0)+1;
    const after=w&&(w.alive!==false&&!w.dead);if(x==="nang"&&before&&!after){if(w===S)C.kill.her++;else if(w.rel!=null)C.kill.consort++;else if(/^mu:/.test(id))C.kill.maid++;else C.kill.srv++}}return r};
  const nt0=covNpcTurn;covNpcTurn=function(){C.turns++;for(const v of liveRivals(true)){const ids=[...new Set([].concat(...Object.values(v.wsee||{})))].filter(id=>covSaw(v,id).length&&covPerson(id));if(ids.length)C.cand++}C.rivSum+=liveRivals(true).length;return nt0.apply(this,arguments)}},[SEED,OV||""]);
 for(let y=0;y<YEARS;y++){await p.evaluate(()=>{const C=window.__cv;let n=0;while(n<36){if(!S||S.dead||S.over){C.lives++;try{for(const d of (S.mort&&S.mort.dl)||[])if(d.g==="consort")C.consDeath[d.c]=(C.consDeath[d.c]||0)+1}catch(e){}window.__wbFresh()}Q.length=0;S.mg=0;const w0=wk();
   try{endTurn()}catch(e){C.errs++}
   for(let i=0;i<6&&Q.length;i++){const m=Q.shift();try{const o=(m.opts||[]).find(o=>o&&!o.off&&!o.dis);if(o&&o.go)o.go()}catch(e){}}Q.length=0;
   if(wk()===w0){C.stuck++;if(++C.st1>8){C.st1=0;S.dead=1}continue}C.st1=0;n++;C.tuan++;if(S.logs&&S.logs.length>40)S.logs.length=40}})}
 const r=await p.evaluate(()=>{const C=window.__cv;try{for(const d of (S.mort&&S.mort.dl)||[])if(d.g==="consort")C.consDeath[d.c]=(C.consDeath[d.c]||0)+1}catch(e){}C.years=+(C.tuan/36).toFixed(2);C.rivAvg=+(C.rivSum/Math.max(1,C.turns)).toFixed(1);return C});
 r.seed=SEED;r.pageErrorN=errs.length;console.log(JSON.stringify(r));await b.close()})();
