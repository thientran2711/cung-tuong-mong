const {chromium}=require('playwright');const {autoDismissRoulette}=require('/home/user/wt/psp/dev/test/lib/roulette.js');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'});await autoDismissRoulette(ctx);
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('http://127.0.0.1:8731/index.html',{waitUntil:'domcontentloaded',timeout:180000});await p.waitForFunction(()=>typeof start==='function'&&typeof ttwRisk==='function',null,{timeout:180000});await p.waitForTimeout(1500);
 const build=await p.evaluate(()=>JSON.stringify(window.CTM_BI));console.log('build',build);
 for(const duc of [0,40,80,120,200]){
 const r=await p.evaluate(duc=>{window.__bot=1;localStorage.clear();document.getElementById('title').hidden=true;for(let i=0;i<60;i++){try{nlNew()}catch(e){}start();if(!isSrv())break}Q.length=0;
  S.rank=3;S.duc=duc;const v=liveRivals(true).find(x=>!x.queen&&!x.out);
  // give v a grown son as heir
  let kid=null;try{kid=(v.kids=v.kids||[]);}catch(e){}
  const son={name:'Hoàng tử Thử',sex:'m',age:10,alive:true,fond:0};v.kids.push(son);S.heir={k:son,v};
  const rk=ttwRisk();const o3=od(j3SpareB(v)+ttwPz());const warnO=BAL.mort.ttw.warnO;
  const pushed=[];const q0=Q.push;Q.push=function(...a){a.forEach(m=>pushed.push(m&&m.t));return q0.apply(this,a)};
  // one month: does the warning come?
  try{ttwMonth()}catch(e){pushed.push('ERR '+e.message)}
  const warned=pushed.includes('Lời đồn hậu sự');Q.length=0;
  // the day: force the spare roll to fail
  const R0=Math.random;Math.random=()=>0.999;let end='';try{emperorDies('')}catch(e){end='ERR '+e.message}Math.random=R0;
  return {duc,warnO,ttwRiskO:rk&&rk.o,dayOdds:o3,warnedThisMonth:warned,dead:!!S.dead,why:S.dead?(S.mort&&S.mort.cause)||S.dieWhy||document.body.innerText.match(/lụa trắng[^.]*/)?.[0]:'',end}},duc);
 console.log(JSON.stringify(r))}
 console.log('errs',errs.slice(0,3));await b.close()})();
