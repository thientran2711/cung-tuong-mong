/* night-sublink-scan (E2-NIGHT-SUBLINK, law 11 whole family; CA-E1 + law 2 no multi-step chain): every door that shows her night pillow set —
   ksp (tablet), nfsum (ngự giá đổi ý), ctnsum (đứng đầu hội thi), prep (old save), night1 (old save «Hầu chuyện»), amNight (a maid's call),
   nightScene (his visit «Thắp đèn hầu rượu» / plots / co-op) — and reports per door: the set (cards without the sublink), whether the Nặng
   card is ONE tap on a named person (twT + the name on its face) and whether «Đổi người» rides it (subOf = the Nặng index).
   usage: node dev/test/night-sublink-scan.js <url>   prints one table row per door + SCAN PASS/FAIL (exit 1 on FAIL) */
const {chromium}=require('playwright');const [,,URL]=process.argv;
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:755,height:1000},reducedMotion:'reduce',serviceWorkers:'block'})).newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(0);
 await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof PEND==='object'&&typeof NSTART==='object',null,{timeout:0});await p.waitForTimeout(2500);
 const R=await p.evaluate(()=>{
  const fresh=()=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}try{localStorage.clear()}catch(e){}SLOT=3;window.__bot=1;document.getElementById('title').hidden=true;
   for(let i=0;i<60;i++){start();if(!isSrv()&&!(typeof isKc==="function"&&isKc())&&!(window.cycOn&&cycOn(S)))break}Q.length=0;S.preg=0;S.pregUnk=0;S.hidden=false;S.fake=0;S.sung=50;S.bac=200;S.ntk=null;S.ntTry=null;
   const L=liveRivals(false).filter(x=>x&&x!==S).slice(0,3);S.met=S.met||{};for(const x of L){S.met[x.id]=wk();try{k61Know(x,"gap",true,2)}catch(e){}}};
  const look=(door,mk)=>{fresh();let d=null,err="";try{d=mk()}catch(e){err=String(e).slice(0,120)}
   /* old-save cards (prep / night1) reach the set one screen later: follow the first option until a pillow set shows */
   for(let g=0;g<3&&d&&d.o&&!d.o.some(o=>o&&o.tier==="nặng");g++){const n0=Q.length;try{d.o[0].go&&d.o[0].go()}catch(e){err=String(e).slice(0,120)}const m=Q[0];d=m&&Q.length>=n0&&m.opts?{o:m.opts}:null}
   const O=(d&&d.o)||[],C=O.filter(o=>o&&o.subOf==null),iN=O.findIndex(o=>o&&o.tier==="nặng"),N=O[iN],iS=O.findIndex(o=>o&&o.subOf!=null);
   const who=N&&N.twT!=null?(liveRivals(false).find(x=>x.id===N.twT)||{}).name:null;const fx=N?String(N.x||"").replace(/<[^>]+>/g,""):"";
   return{door,set:C.map(o=>o.n).join(" / "),nang:!!N,oneTap:!!who,named:!!who&&fx.includes(who),who:who||"",link:iS>=0&&O[iS].subOf===iN&&O[iS].sub==="Đổi người",cards:C.length,err}};
  const mkQ=(pid,pp)=>()=>{const x=mkP(pid,pp||{});return x?{o:x.o}:null};
  const T=[look("ksp (tablet)",mkQ("ksp")),look("nfsum (ngự giá đổi ý)",()=>PEND.nfsum({})),look("ctnsum (đầu hội thi)",()=>{S.ctn={who:"me",t:"hội thi"};return mkQ("ctnsum")()}),
   look("prep (old save)",mkQ("prep")),look("night1 (old save Hầu chuyện)",()=>{const x=mkP("night1",{q:2,vp:0});pushFront(x,"x");return {o:Q[0].opts}}),
   look("amNight (maid's call = night2 src am)",()=>PEND.night2({src:"am",amT:"Tổng quản Càn Thanh cung đến truyền."})/* PEND.amNight needs a maid life (isSrv); its screen IS this call */),look("nightScene (visit / plot / co-op)",()=>{nightScene();return Q[0]?{o:Q[0].opts}:null})];
  return T});
 let bad=0;console.log("| door | set (cards) | Nặng one tap on | face names her | «Đổi người ›» link | cards |");console.log("|---|---|---|---|---|---|");
 for(const r of R){const ok=!r.nang||(r.oneTap&&r.named&&r.link&&r.cards<=3);if(!ok)bad++;console.log(`| ${r.door} | ${r.set||"—"} | ${r.nang?(r.oneTap?r.who:"no (picker)"):"no Nặng"} | ${r.named?"yes":"no"} | ${r.link?"yes":"no"} | ${r.cards}${r.err?" · err "+r.err:""} |`)}
 if(errs.length){console.log("page errors",errs.slice(0,5));bad++}
 console.log(bad?"SCAN FAIL":"SCAN PASS");await b.close();process.exit(bad?1:0)})();
