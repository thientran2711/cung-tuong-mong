/* review/d-notice-fix (owner OD 30/11 ~01:46Z L2887 NOTICE-SEQ; audit rows 1 / 5 / 6 / 10) — unit cells on the real page, her + an NPC (law 1).
   usage: node dev/test/notice-fix.js <url> [W=755] [H=1000]   (exit 1 on a FAIL / page error)   MUTATE=1 puts back the raw-state bloom / preset-rank scene → must FAIL.
   #1 conception = no bloom; the Thái y finding (pregFind) = ONE bloom; a verdict that takes her rank = ONE gloom with ITS reason (step), kmDiff adds none;
      a rank change with no step still plays (fallback); a tú nữ's preset rank change before her entry edict = no scene.
   #5 before the entry edict she / a kept girl is «Tú nữ» in rkName / meRankN / kitTitleOf / grAddr; after it the real rank.
   #6 an NPC birth with a lệch-ngày deed: the evidence line comes AFTER the birth line, one line for that person.
   #10 the kỳ notice and the «Xét phẩm» panel say the ONE rule (pbRuleTxt); no kỳ notice before entry. */
const {chromium}=require('playwright');const [,,URL,W='755',H='1000']=process.argv;const sleep=t=>new Promise(r=>setTimeout(r,t));const MUT=!!process.env.MUTATE;
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:+W,height:+H},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.on('console',m=>{if(m.type()==='error'&&/nseq/.test(m.text()))errs.push(m.text().slice(0,200))});
 await p.goto(URL,{waitUntil:'domcontentloaded'});for(let i=0;i<300;i++){if(await p.evaluate(()=>typeof start==='function'&&!!window.__ctmBuilt).catch(()=>false))break;await sleep(300)}
 await p.evaluate(()=>{window.__bot=0;window.__awoff=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;quiet=false;Q.length=0;try{closeModal()}catch(e){}});
 /* the motion layer is off for a bot (j1 screenOff): the cells run with __bot=0, scenes are counted, not watched */
 const R=await p.evaluate(async MUT=>{const out=[];const ok=(c,m)=>out.push([!!c,m]);const T=h=>String(h||"").replace(/<[^>]+>/g,"");const r0=Math.random;
  if(MUT){const s0=kmSnap;window.kmPre=()=>false;kmSnap=function(){const o=s0();o.preg=!!S.preg;o.rank=S.rank;return o}}
  const C=[];for(const k of ["kitBloom","kitGloom","kitEdict"]){const f0=window[k];window[k]=function(o){C.push([k,T(o&&(o.title||"")),T(o&&o.sub||"")]);return f0.apply(this,arguments)}}
  const on=()=>{try{return kmOn()}catch(e){return false}};const tick=()=>{try{kmDiff()}catch(e){}};const reset=()=>{C.length=0;tick();C.length=0};
  ok(on(),`motion layer on (kmOn) — the cells below need it`);
  /* #1 pregnancy: conception silent, the finding blooms once */
  reset();S.preg=1;S.fake=0;S.pregUnk=1;S.hidden=true;S.pregDisc=wk();tick();const c1=C.filter(x=>x[0]==="kitBloom").length;
  pregFind();tick();tick();const c2=C.filter(x=>x[0]==="kitBloom").length;
  ok(c1===0&&c2===1,`#1 conception → ${c1} bloom (want 0); Thái y finding → ${c2} bloom (want 1)`);S.preg=0;S.pregUnk=0;Q.length=0;
  /* #1 a verdict that takes her rank: the step plays ONE gloom with its reason */
  reset();S.rank=3;S.out=0;S.punWk=null;S.punLast=null;tick();C.length=0;Math.random=()=>0;try{punish(S,"thử lỗi bất kính",2)}finally{Math.random=r0}tick();tick();
  const g=C.filter(x=>x[0]==="kitGloom");ok(S.rank<3&&g.length===1&&/thử lỗi bất kính/.test(g[0][2]),`#1 punish giáng: rank ${S.rank}, ${g.length} gloom «${g[0]&&g[0][1]} · ${g[0]&&g[0][2]}»`);
  /* #1 fallback: a rank change no step claimed still plays once */
  reset();S.rank=2;tick();C.length=0;S.rank=3;tick();tick();ok(C.filter(x=>x[0]==="kitEdict").length===1,`#1 fallback (no step): rank 2 → 3 → ${C.filter(x=>x[0]==="kitEdict").length} edict (want 1)`);
  /* #1 + #5 before her entry edict: a preset rank change = no scene; she is «Tú nữ» */
  reset();const kc0=S.kc;S.kc=Object.assign({},kc0||{},{inPal:0});S.rank=3;tick();C.length=0;S.rank=0;tick();const pre=C.length;
  const nm=[rkName(S),meRankN(),grAddr(S,true)];
  ok(pre===0&&nm[0]==="Tú nữ"&&nm[1]==="Tú nữ"&&!/Đáp ứng|Thường tại/.test(nm[2]),`#1/#5 tú nữ at home: preset rank 3 → 0 → ${pre} scene (want 0); names ${JSON.stringify(nm)}`);
  S.kc.inPal=1;tick();C.length=0;S.rank=1;tick();const post=C.filter(x=>x[0]==="kitEdict").length;ok(rkName(S)!=="Tú nữ"&&post===1,`#5 after entry: rkName «${rkName(S)}», a later rank up plays (${post})`);S.kc=kc0;
  /* #5 a girl kept in the same selection is «Tú nữ» until the edict */
  {const v=liveRivals(true).find(x=>!x.queen);const z0=S.selx2;S.selx2={done:0,keptV:[v]};v.rank=2;const a=[kitTitleOf(v),rkName(v)];S.selx2.done=1;const b2=[kitTitleOf(v),rkName(v)];S.selx2=z0;
   ok(a[0]==="Tú nữ"&&a[1]==="Tú nữ"&&b2[1]!=="Tú nữ",`#5 kept girl before edict ${JSON.stringify(a)} · after ${JSON.stringify(b2)}`)}
  /* #5 r3 (robot, entry day 1 Đông sở): a selection girl not kept yet (p.tuNu) is «Tú nữ» in EVERY rank reader while she (kmPre) is before her edict — law 11 */
  {const v=liveRivals(true).find(x=>!x.queen);const kc0=S.kc,t0=v.tuNu,r0v=v.rank;S.kc=Object.assign({},kc0||{},{inPal:0});v.tuNu=1;v.rank=1;
   const rd=()=>{const o={};const F={rkName:()=>rkName(v),kitTitleOf:()=>kitTitleOf(v),k61Short:()=>k61Short(v),k61Title:()=>k61Title(v),k61Desc:()=>k61Desc(v),k61MaskT:()=>k61MaskT(v),kszRankName:()=>kszRankName(v)[0],kitName:()=>T(kitName(v)),rkOfFace:()=>rkOfFace("consort",v)[1],kaTitled:()=>kaTitled(`Tú nữ ${v.name} hành lễ`).replace(/^Tú nữ /,""),grLine:()=>T(greetName(S,v).line)};for(const k in F){try{o[k]=F[k]()}catch(e){o[k]="ERR"}}return o};
   const RN=RANKS.map(r=>r.n);const bad=o=>Object.entries(o).filter(([k,x])=>RN.some(n=>String(x).includes(n))).map(([k])=>k);
   const a=rd();S.kc.inPal=1;const b2=rd();S.kc=kc0;v.tuNu=t0;v.rank=r0v;
   ok(!bad(a).length&&bad(b2).length>0,`#5 r3 selection girl before her edict: readers naming a rank ${JSON.stringify(bad(a))} (want none) · after entry ${bad(b2).length} name the rank · ${JSON.stringify(a).slice(0,300)}`)}
  /* #6 an NPC birth with a lệch-ngày deed: the evidence after the birth line, one line */
  {let res=null;for(const v of liveRivals(true).filter(x=>!x.queen&&!x.out&&x.alive!==false).slice(0,8)){v.preg=8;v.fake=0;v.khInd=1;v.pregMismatch=0;v.khOd=0;v.kids=v.kids||[];const n0=(S.logs||[]).length;const rk0=RANKS[v.rank]&&RANKS[v.rank].n,vn=v.name;
    /* a drug birth at 9 months with the book on time (khRecOff 0) = «sinh non, lệch ngày» for sure */const ro=window.khRecOff;if(typeof ro==="function")window.khRecOff=()=>0;
    let pm="";Math.random=()=>0.5;try{pm=pregMonthP(v)}finally{Math.random=r0;if(ro)window.khRecOff=ro}if(pm)log(pm);for(let i=0;i<4;i++)await Promise.resolve();
    const L=(S.logs||[]).slice(0,(S.logs||[]).length-n0).map(T).reverse();const iB=L.findIndex(x=>/sinh hạ|lâm bồn|hạ sinh/.test(x)),iE=L.map((x,i)=>/có thêm chứng cứ về/.test(x)&&/lệch ngày/.test(x)?i:-1).filter(i=>i>=0);
    if(iE.length||!res)res={iB,iE,L,rk0,vn};if(iE.length)break}
   window.__nf6=res;const {iB,iE,L}=res;ok(iB>=0&&iE.length===1&&iE.every(i=>i>iB)&&L.filter(x=>/lệch ngày trong sổ Kính sự phòng/.test(x)&&/có thêm chứng cứ/.test(x)).length===1,`#6 NPC birth: birth line at ${iB}, lệch-ngày evidence lines at ${JSON.stringify(iE)} (want ONE, after) · «${iE.map(i=>L[i]).join(" ¦ ").slice(0,300)}»`)}
  /* #5 NPC side (iA 1/10 «Phi Viên Vân Khanh» before her promotion): every line of the birth comes AFTER the birth line (gifts named «Một vị Tần» before «… được tấn phong Tần»); the rank the evidence line names is her rank before the birth,
     or one a line BEFORE it announced («tấn phong <rank>») — never a rank written but not yet told */
  {const {iB,iE,L,rk0,vn}=window.__nf6;const e=iE.length?L[iE[0]]:"";const NM=RANKS.map(r=>r.n).sort((a,b)=>b.length-a.length);const hd=(e.match(/có thêm chứng cứ về (?:một vị )?([^:]*)/)||[])[1]||"";const nm=NM.find(n=>hd.startsWith(n))||"";
   const told=!nm||nm===rk0||L.slice(0,iE[0]).some(x=>x.includes("tấn phong "+nm));ok(!!e&&!!nm&&told&&iB===0,`#5 NPC birth promotion: birth line first (at ${iB}, want 0) · evidence names «${nm}» (before birth «${rk0}»; told earlier: ${told}) · «${L.slice(0,(iE[0]||0)+1).join(" ¦ ").slice(0,400)}»`)}
  /* #10 one promotion rule */
  {const t=typeof pbRuleTxt==="function"?pbRuleTxt():"";const k0=S.kc;S.kc=Object.assign({},k0||{},{inPal:0});const n0=(S.logs||[]).length;try{pbNotice()}catch(e){}const pre=(S.logs||[]).length-n0;S.kc=k0;
   Q.length=0;S.rank=2;S.out=0;try{tsPromoPanel(true)}catch(e){}const card=Q.find(m=>m&&m.tsk==="promo");const ex=typeof exOn==="function"&&exOn();
   ok(t&&pre===0&&(!ex||(card&&T(card.h).includes(t)&&!/cuối tháng được sắc phong/.test(T(card.h)))),`#10 rule «${t.slice(0,60)}…» · kỳ notice before entry ${pre} (want 0) · panel «${card?T(card.t):"-"}» ${card&&T(card.h).includes(t)?"reads the rule":"MISSING the rule"} (exOn ${ex})`);Q.length=0}
  return out},MUT);
 let f=0;for(const [c,m] of R){console.log((c?'PASS ':'FAIL ')+m);if(!c)f++}console.log('page errors:',errs.length,JSON.stringify(errs.slice(0,3)));if(errs.length)f++;
 console.log(f?`notice-fix: ${f} FAIL`:'notice-fix: ALL PASS');await b.close();process.exit(f?1:0)})();
