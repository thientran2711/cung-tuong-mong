/* RESULT-OUTCOME scan (owner 29/11 ~19:35Z, iPad: «Khung báo Kết quả mà không thấy kết quả được mất gì vậy, thấy tốn bạc là có báo,
   còn thành hay bại hay kết quả thế nào không thấy là sao»; laws 3 / 11).
   Runs EVERY act card she can press through the real button path act(i) → runOpt → result card (j63 resultShow): the Hành sự deck (deal: X + pool),
   the direct place acts (directActs), and the talk options of every person kind at every place (talkOpts). Each act runs on a fresh copy of one save
   with a weather change forced into the same khắc (the owner's case: «Trời bỗng đổ mưa rào.» rode the bribe's span).
   Fault per act (count must be 0 after the fix):
     weatherSen  the result sentence is a weather line (jwxk wxkLine) or a walking line («Đến …», «Ngươi gặp …») that rode the span, not the act
     rolledNoSeal the act rolled (THÀNH / BẠI) but the box shows no seal stamp (j93 kitResultFx img.kmseal) — owner 29/11 19:37Z: the verdict IS the stamp
     noSen       the result card has neither an outcome sentence nor a Được / Người ấy row (nothing tells what the act did); a BẠI stamp + its Mất row, or the kit «Ghi chú: ta không được gì, cũng không mất gì» (a «có khi …» act that brought nothing this time), counts as told
     noPromise   the act worked (seal not BẠI) and the card promised Được words (a.x, the j19 Thành cell) that the result card does not show
     falseGain    Được shows the card's promise although the act's own go / fail changed nothing (RV-206 r2 (1))
     badItem      a Được / Mất item that is a label «được:», a time price «tốn / N khắc», an odds word, a sign mark «++ / −−», a cut clause (RV-206 (2)–(6))
     dupItem      the same item twice in Được / Mất
   usage: node dev/test/result-outcome-scan.js <url> [WxH] */
const {chromium}=require('playwright');const fs=require('fs');
/* the promise filter = the game's own (j2 kaPromiseW + KA_ODDSW), passed in so the LIVE build is measured by the same rule */
const J2=fs.readFileSync(require('path').join(__dirname,'../build/j2.js'),'utf8');const PWSRC=J2.slice(J2.indexOf('const KA_ODDSW'),J2.indexOf('/* the state under go / fail'));const [,,URL,SIZE]=process.argv;
(async()=>{const [W,H]=(SIZE||"1180x820").split("x").map(Number);const b=await chromium.launch();
 const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:W<1100,isMobile:W<1100,serviceWorkers:'block',reducedMotion:'reduce'});
 const p=await ctx.newPage();p.setDefaultTimeout(300000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof runOpt==='function'&&typeof wxkDay==='function');await p.waitForTimeout(2500);
 await p.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<200;i++){try{nlNew()}catch(e){}start();if(S&&!isSrv())break}});
 const R=await p.evaluate((PWSRC)=>{document.querySelectorAll(".kroul,#kroul").forEach(e=>e.remove());Q.length=0;window.__bot=false;
  const T=h=>String(h||"").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
  const WXRX=/^(Trời bỗng đổ|Giông tố đã tạnh|Tuyết ngừng rơi|Mưa đã tạnh|Trời nổi|Mây kéo đến|Tuyết rơi dày|Tuyết bắt đầu rơi|Trời đổ |Bên ngoài, )/;
  /* the SURE words of the card's promise (same rule as j2 kaPromiseW; written here too so the LIVE build is measured the same way) */
  const PW=new Function("plain",PWSRC+";return kaPromiseW")(T);
  /* the state under the act's own go / fail, logs left out — measured here independently (instrumented go / fail); opening the panel it promised (Q grows) counts as done */
  const SK=()=>{try{return JSON.stringify(S,(k,v)=>k==="logs"||k==="logSeq"?undefined:v)}catch(e){return null}};
  /* a Được / Mất item that is not a gain words: a label, a time price, an odds word, a sign mark, a cut clause */
  const ITEMBAD=[["label",/^(được|thành)\s*:/i],["time",/(^|\s)tốn\s*:|(^|\s)\d+\s*khắc(\s|$)/i],["odds",/(^|[\s,.;:(])(Mong manh|Hiểm|Khó lường|Tùy duyên|Có cơ|Rất vững|khả năng)(?=$|[\s,.;:)])/i],["sign",/[+−]{2,}|(^|\s)[+−](?=[\s,.;)]|$)/],["cut",/\s(được|đúng|là|của)$/i]];
  /* a line that rode the span BEFORE the act's own line (walking to the place, who she met on the way) */
  const WALKRX=/^(Đến |Ngươi gặp )/;
  const base=ser();const fresh=()=>{deser(base);Q.length=0;const M=document.getElementById('modal');if(M)M.hidden=true;S.bac=Math.max(S.bac,900);S.suc=Math.max(S.suc,90);S.dead=false;S.buoi=0;used=0};
  /* the options: the deck, the direct acts, every person kind's talk options */
  fresh();const L=[];const seen=new Set();const add=(src,a)=>{if(!a||!a.n)return;const k=src+"|"+a.n;if(seen.has(k))return;seen.add(k);L.push({src,n:a.n})};
  try{deal();(deck||[]).forEach(a=>add("deck",a))}catch(e){}
  try{directActs().forEach(a=>add("direct",a))}catch(e){}
  const persons=()=>{const P=[{kind:"ksp"},{kind:"th"},{kind:"maid"},{kind:"ty"},{kind:"peddler"},{kind:"emp"}];const q=typeof queenP==="function"&&queenP();if(q&&q!==S)P.push({kind:"hh",ref:q});(rivals||[]).filter(v=>v.alive&&!v.queen&&!v.out).slice(0,2).forEach(v=>P.push(rp(v)));return P};
  for(const pp of persons()){try{talkOpts(pp).forEach(a=>add("talk:"+pp.kind,a))}catch(e){}}
  const find=(it)=>{if(it.src==="deck"){deal();return (deck||[]).find(a=>a.n===it.n)}if(it.src==="direct")return directActs().find(a=>a.n===it.n);const kd=it.src.slice(5);const pp=persons().find(x=>x.kind===kd);return pp&&talkOpts(pp).find(a=>a.n===it.n)};
  const forceWx=()=>{try{const D=wxkDay();if(!D)return;const k=wxkNow(),sea=wxkSea(),st=wxStates(sea).map(w=>w[0]);const cur=D.s[k],nx=st.find(n=>n!==cur&&wxkRow(sea,n))||cur;for(let i=k;i<D.s.length;i++)D.s[i]=nx;D.u=[];for(let i=k;i<D.s.length;i++)D.u.push(i);S.wx=Object.assign({},S.wx,{b:cur,n:cur});wxkM(D).sk=-1}catch(e){}};/* the next wxSync inside the act (spend) logs the real jwxk line */
  const out=[];
  for(const it of L){fresh();let a=null;try{a=find(it)}catch(e){}if(!a){out.push({...it,skip:"gone"});continue}
   a=Object.assign({},a);delete a.b;a.done=0;a.lock=false;if(!canPay(a)){out.push({...it,skip:"cannot pay"});continue}
   let did=false;for(const f of ["go","fail"])if(typeof a[f]==="function"){const g=a[f];a[f]=function(){const k0=SK(),q0=Q.length;const r=g.apply(this,arguments);did=did||SK()!==k0||Q.length>q0;return r}}
   deck=[a];forceWx();window.kaLastResult=null;window.__lastOk=null;const t0=document.getElementById("rtoast");if(t0)t0.classList.remove("on");
   const wx0=S.logSeq||0,st0=RKEYS.map(([k])=>S[k]||0).join(",");let err="";const viaTalk=it.src.startsWith("talk:")&&typeof a.run==="function";
   /* a talk option with its own run() is played the real way: the person on the stage, talk(i) (j2) — runOpt never calls run */
   try{if(viaTalk){const kd=it.src.slice(5),pp=persons().find(x=>x.kind===kd);const i=talkOpts(pp).findIndex(x=>x.n===it.n);S.visit={k:S.place||"home",people:[pp],talked:false,tk:{},msg:"",cap:{}};popIdx=0;window.__lastOk=null;talk(i)}else act(0)}catch(e){err=String(e.message||e).slice(0,80)}
   const tt=document.getElementById("rtoast");const stamp=!!(tt&&tt.querySelector("img.kmseal"));const rolled=window.__lastOk!=="sure"&&window.__lastOk!=null;
   const K=window.kaLastResult;const promise=did?PW(String(a.x||"").split(/ · kèm: /)[0].split(/ · hỏng: /)[0]):"",promiseAll=PW(String(a.x||"").split(/ · kèm: /)[0].split(/ · hỏng: /)[0]);
   const wxLine=S.logs.slice(0,Math.max(0,(S.logSeq||0)-wx0)).map(h=>T(String(h).replace(/<span class="ld">[^<]*<\/span>/,""))).find(x=>WXRX.test(x))||"";
   const ran=RKEYS.map(([k])=>S[k]||0).join(",")!==st0||S.logs.slice(0,Math.max(0,(S.logSeq||0)-wx0)).some(h=>{const x=T(String(h).replace(/<span class="ld">[^<]*<\/span>/,""));return x&&!WXRX.test(x)&&!WALKRX.test(x)&&!/^Trong cung: /.test(x)});/* «Trong cung: Bạc a → b» = the scan's own bạc top-up, reconciled */
   if(!K){out.push({...it,skip:err||"no card"});continue}
   if(!ran){out.push({...it,skip:"nothing ran in this span (a picker / a button the talk option hands on)"});continue}
   const items=[].concat(...K.rows.map(r=>r.items)).join(" | ").toLowerCase();const sen=T(K.sentence||"");
   const GI=[].concat(...K.rows.filter(r=>r.k==="duoc"||r.k==="mat").map(r=>r.items)).map(x=>T(x));const bad=[];for(const x of GI)for(const [nm,rx] of ITEMBAD)if(rx.test(x))bad.push(nm+":"+x.slice(0,40));
   const PP=new Set((promiseAll||"").split(" · ").map(x=>x.toLowerCase()));const dupAll=GI.filter((x,i)=>GI.findIndex(y=>y.toLowerCase()===x.toLowerCase())!==i);
   /* dupItem = a repeat this branch can cause (a promise piece); other repeats (KAK knowledge lines of masked people, RESULT-GON's kaKnowSince) are listed as info kakDup */
   const dup=dupAll.filter(x=>PP.has(x.toLowerCase())),kakDup=dupAll.filter(x=>!PP.has(x.toLowerCase()));
   const falseGain=!did&&!!promiseAll&&promiseAll.split(" · ").some(pc=>GI.some(x=>x.toLowerCase()===pc.toLowerCase()));
   const f={rolledNoSeal:rolled&&!(/^(THÀNH|BẠI|BỎ DỞ)$/.test(K.seal)&&(K.seal==="BỎ DỞ"||stamp)),weatherSen:!!sen&&(WXRX.test(sen)||WALKRX.test(sen)),noSen:!sen&&!K.rows.some(r=>r.k==="duoc"||r.k==="note"||r.k==="tgt")&&!(K.seal==="BẠI"&&K.rows.some(r=>r.k==="mat")),falseGain,badItem:bad.length?bad.join(", "):"",dupItem:dup.length?dup.join(", ").slice(0,60):"",kakDup:kakDup.length?kakDup.join(", ").slice(0,60):"",noPromise:!viaTalk&&K.seal!=="BẠI"&&K.seal!=="BỎ DỞ"&&!!promise&&!items.includes(promise.toLowerCase())&&!sen.toLowerCase().includes(promise.toLowerCase())};
   out.push({...it,seal:K.seal,sen:sen.slice(0,70),rows:K.rows.map(r=>r.label+": "+r.items.join(" · ")).join(" / ").slice(0,140),promise:promise.slice(0,60),wx:!!wxLine,...f})}
  return out},PWSRC);
 const run=R.filter(r=>!r.skip),c=k=>run.filter(r=>r[k]).length;
 for(const r of R){if(r.skip){console.log(`SKIP ${r.src} «${r.n}» (${r.skip})`);continue}const bad=["rolledNoSeal","weatherSen","noSen","noPromise","falseGain","badItem","dupItem"].filter(k=>r[k]);
  console.log(`${bad.length?"FAULT "+bad.join("+"):"ok   "} ${r.src} «${r.n}» [${r.seal}] sen=«${r.sen}» ${r.rows}${r.promise?` promise=«${r.promise}»`:""}${r.badItem?` BAD[${r.badItem}]`:""}${r.dupItem?` DUP[${r.dupItem}]`:""}${r.kakDup?` (info kakDup[${r.kakDup}])`:""}${r.wx?" (wx in span)":""}`)}
 console.log(`\nacts run ${run.length} · skipped ${R.length-run.length} · weather in span ${c("wx")}`);
 console.log(`falseGain ${c("falseGain")} · badItem ${c("badItem")} · dupItem ${c("dupItem")} · rolledNoSeal ${c("rolledNoSeal")} · weatherSen ${c("weatherSen")} · (info kakDup ${c("kakDup")}) · noSen ${c("noSen")} · noPromise ${c("noPromise")} · page errors ${errs.length}${errs.length?" "+errs.slice(0,3).join(" | "):""}`);
 const total=c("falseGain")+c("badItem")+c("dupItem")+c("rolledNoSeal")+c("weatherSen")+c("noSen")+c("noPromise");console.log(total?`RESULT-OUTCOME FAULTS ${total}`:"RESULT-OUTCOME OK");
 await b.close();process.exit(total?1:0)})();
