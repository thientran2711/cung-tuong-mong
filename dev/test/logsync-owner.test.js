/* E2-LOGSYNC-FAMILY owner test (law 3 + 11): node dev/test/logsync-owner.test.js <url of a built index.html>
   The Sổ ghi is HER book. jlogsync may read / rewrite only HER stat tokens; every other person's number is printed by its line builder
   with the owner marker (j1 lwOf / lwOther / sgOf → U+2063) and must stay as written = that person's REAL change.
   For each builder of the family (the scan table in dev/handover/reports/e2-logsync-family.md) two runs in one window:
   NPC run — she first writes her own line with a WRONG stated delta on the same stat («Thử: Danh -5» while apply takes 3, so
   jlogsync must rewrite HER token: the RV-E2-59 setting), then the builder runs for a living NPC; after lsSync:
     (a) every marked token of the builder's line = that NPC's real change of the stat (law 3: the NPC's real number),
     (b) the builder's NPC token text is still in the Sổ ghi as written (not rewritten),
     (c) her chain: replaying the unmarked tokens of the window gives her header value for every stat (her own line was corrected).
   HER run — the same builder for her (p = S): (c) again + her token of a stat that really moved is unmarked (read as hers).
   On a build without the marker (LIVE) lwOf is stubbed as identity: the RV-E2-59 line reproduces the fault (NPC «Danh -8» shown changed). */
const {chromium}=require('playwright');
const URL=process.argv[2];if(!URL){console.error('usage: node dev/test/logsync-owner.test.js <url>');process.exit(2)}
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.goto(URL,{waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>typeof start==='function'&&typeof deser==='function',null,{timeout:120000});await p.waitForTimeout(1200);
 await p.evaluate(()=>{try{localStorage.clear()}catch(e){}const t=document.getElementById('title');if(t)t.hidden=true;start()});
 await p.waitForFunction(()=>typeof S!=='undefined'&&S&&S.logs,null,{timeout:120000});await p.waitForTimeout(800);
 const R=await p.evaluate(()=>{
  const LW="⁣",marker=typeof lwOf==="function";const lwO=marker?lwOf:(q,s)=>s;
  const K={sac:"Sắc",tai:"Tài",tamco:"Tâm cơ",duc:"Đức",danh:"Danh",sung:"Sủng",bac:"Bạc",suc:"Sức"};
  const strip=x=>String(x).replace(/^<span class="ld">[^<]*<\/span>/,"").replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ");
  const toks=t=>{const o=[];for(const k in K){const re=new RegExp(`(?<![\\p{L}\\d])${K[k]}:?\\s+(?:(-?\\d+)\\s*→\\s*(-?\\d+)|([+\\-−])(\\d+))`,"gu");let m;while((m=re.exec(t)))o.push({k,raw:m[0],mk:t[m.index-1]===LW,d:m[1]!=null?(+m[2])-(+m[1]):(m[3]==="+"?1:-1)*(+m[4])})}return o};
  const rivalsL=()=>(typeof liveRivals==="function"?liveRivals(true):rivals).filter(v=>v&&v!==S&&v.alive!==false);
  const itemK=()=>Object.keys(IT).find(k=>IT[k]&&IT[k].pr>=20&&!IT[k].h);
  const veilK=()=>{try{return Object.keys(IT).find(k=>/mạng/i.test(IT[k].n||"")&&IT[k].pr>0)||itemK()}catch(e){return itemK()}};
  const C=[
   {n:"RV-E2-59 line (rtNgBack form: «X mang tội vu cáo phi tần: Sủng · Danh»)",k:"danh",run:q=>{const a=q===S?{}:null;ap(q,{sung:-10,danh:-8});return `${q===S?"Ta":q.name} mang tội vu cáo phi tần: ${lwO(q,`${statTxt("sung",-10)} · ${statTxt("danh",-8)}`)}.`}},
   {n:"jroute rtNgBack (real backlash line; only on builds that hold it — review/e2-backlash-parity)",k:"danh",need:()=>typeof rtNgBack==="function",run:q=>{const m=q===S?rivalsL()[1]:S;return rtNgBack(q,m,false)}},
   {n:"j9 trip (vấp ngã: Danh)",k:"danh",run:q=>{const a=q===S?rivalsL()[1]:S;return trip(a,q)}},
   {n:"jbalcore stealFail (giành đêm hỏng: Sủng)",k:"sung",run:q=>stealFail(q,null,"feign")},
   {n:"jrash rashGive (nổi mẩn: Sắc)",k:"sac",run:q=>rashGive(q,2,"ăn phải món lạ")},
   {n:"j8 sellItem (bán đồ: Bạc)",k:"bac",run:q=>{q.inv=q.inv||[];q.inv.push({k:itemK()});return sellItem(q,q.inv.length-1)}},
   {n:"jveil vlBuyNvp (đặt mua: Bạc)",k:"bac",run:q=>vlBuyNvp(q,veilK())},
   {n:"j1 sgOf (Sủng of p)",k:"sung",run:q=>{ap(q,{sung:4});return `${q===S?"Ngươi":q.name} được ngài để ý (${sgOf(q,4)}).`}},
   {n:"jpoison pgEffect docngam (Sức)",k:"suc",run:q=>pgEffect(q===S?rivalsL()[1]:S,q,"docngam")},
   {n:"jpoison pgEffect phanhuy (Sắc)",k:"sac",run:q=>pgEffect(q===S?rivalsL()[1]:S,q,"phanhuy")},
  ];
  const out=[];const rnd=Math.random;
  for(const c of C){for(const who of ["npc","her"]){
   const q=who==="her"?S:rivalsL()[0];if(!q){out.push({n:c.n,who,skip:"no rival"});continue}if(c.need&&!c.need()){out.push({n:c.n,who,skip:"not in this build"});continue}
   try{if(q!==S){q.danh=50;q.sung=50;q.sac=60;q.suc=80}q.bac=Math.max(q.bac||0,600);
    lsSync("Thử");const seq0=S.logSeq||0,start=lsSnap(),nb={};for(const k in K)nb[k]=q[k]||0;
    if(who==="npc"){log(`Thử: ${K[c.k]} -5`);apply({[c.k]:-3})}/* her own line with a WRONG stated delta on the same stat (jlogsync must correct HER token, not the NPC's) */
    Math.random=()=>0.001;let r;try{r=c.run(q)}finally{Math.random=rnd}
    const nA={};for(const k in K)nA[k]=(q[k]||0)-nb[k];
    const already=r&&S.logs.slice(0,(S.logSeq||0)-seq0).some(x=>String(x).includes(String(r).slice(0,30)));if(r&&!already)log(r);
    lsSync("Thử");
    const n=(S.logSeq||0)-seq0,L=S.logs.slice(0,n).reverse(),P=L.map(strip);
    const raw=strip(r||""),rt=toks(raw).filter(t=>t.k===c.k||true);
    const hv=k=>typeof rkVal==="function"?rkVal(k):(S[k]||0);/* LE-3: header = the bar's value (LIVE F-PNUM rkVal: Sắc = effSac), the same reader jlogsync lsSnap uses */const R0=lsReplay(L,start);const chain=Object.keys(K).filter(k=>R0.v[k]!==hv(k)).map(k=>`${k}: replay ${R0.v[k]} ≠ header ${hv(k)}`);
    const res={n:c.n,who,line:raw.slice(0,200),shown:P.join(" ⏎ ").slice(0,400),chain};
    if(who==="npc"){const mine=rt.filter(t=>t.k in nA&&nA[t.k]);res.npcReal=Object.fromEntries(Object.entries(nA).filter(([,v])=>v));
     res.a=mine.filter(t=>!t.mk||t.d!==nA[t.k]).map(t=>`${t.raw}${t.mk?"":" (unmarked)"} vs real ${t.k} ${nA[t.k]}`);
     const all=P.join("\n");res.b=mine.filter(t=>!all.includes(t.raw)).map(t=>`${t.raw} rewritten`);
     res.ok=!res.a.length&&!res.b.length&&!chain.length}
    else{/* her token of a stat that REALLY moved must be unmarked (read as hers); a face mark that moves no stat («Sắc -10 khi chưa khỏi») may be marked */
     res.herReal=Object.fromEntries(Object.entries(nA).filter(([,v])=>v));res.a=rt.filter(t=>t.mk&&nA[t.k]).map(t=>`${t.raw} marked but her ${t.k} moved ${nA[t.k]}`);
     res.ok=!chain.length&&!res.a.length}
    out.push(res)}catch(e){out.push({n:c.n,who,err:String(e).slice(0,200)})}}}
  /* RV-E2-63: Tuần lục (j87 wkeTokens) reads the same Sổ ghi lines: a marked number of someone else never lands on HER page (who "me") */
  if(marker&&typeof wkeTokens==="function"){const pp=kpPeople();for(const r of out.slice()){if(r.who!=="npc"||!r.line||r.line.indexOf(LW)<0)continue;
   const bad=wkeTokens(r.line,pp).filter(t=>(t.all.indexOf(LW)>=0||(t.seg&&t.seg[t.at-1]===LW))&&(t.who==="me"||(S.emp&&t.who===S.emp&&t.row==="sung"))).map(t=>t.all);
   out.push({n:"Tuần lục wkeTokens · "+r.n,who:"tl",ok:!bad.length,chain:[],shown:bad.length?"her page: "+bad.join(" · "):""})}}
  return{marker,out}});
 await b.close();
 let fail=0;for(const r of R.out){const tag=r.skip?"SKIP":r.err?"ERR ":r.ok?"PASS":"FAIL";if(!r.skip&&!r.ok)fail++;
  console.log(`${tag} ${r.who.padEnd(3)} ${r.n}`);if(r.err)console.log("   err:",r.err);
  if(r.who==="npc"&&!r.err&&!r.skip)console.log(`   npc real ${JSON.stringify(r.npcReal)} · line «${r.line}»${r.a&&r.a.length?" · (a) "+r.a.join("; "):""}${r.b&&r.b.length?" · (b) "+r.b.join("; "):""}`);
  if(r.chain&&r.chain.length)console.log("   (c) her chain:",r.chain.join("; "));
  if(!r.ok&&r.shown)console.log("   shown:",r.shown)}
 console.log(`LOGSYNC OWNER ${fail?"FAIL":"PASS"} · marker ${R.marker?"on":"off (LIVE)"} · cases ${R.out.length} · fail ${fail} · page errors ${errs.length}${errs.length?" "+errs[0]:""}`);
 process.exit(fail||errs.length?1:0)})().catch(e=>{console.error(e);process.exit(1)});
