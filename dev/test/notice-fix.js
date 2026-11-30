/* review/d-notice-fix (owner OD 30/11 ~01:46Z L2887 NOTICE-SEQ; audit rows 1 / 5 / 6 / 10) — unit cells on the real page, her + an NPC (law 1).
   usage: node dev/test/notice-fix.js <url> [W=755] [H=1000]   (exit 1 on a FAIL / page error)   MUTATE=1 puts back the raw-state bloom / preset-rank scene → must FAIL.
   #1 conception = no bloom; the Thái y finding (pregFind) = ONE notice: the found card headed «Có tin vui» (CA-E3), no separate bloom; a verdict that takes her rank = ONE gloom with ITS reason (step), kmDiff adds none;
      a rank change with no step still plays (fallback); a tú nữ's preset rank change before her entry edict = no scene.
   #5 before the entry edict she / a kept girl is «Tú nữ» in rkName / meRankN / kitTitleOf / grAddr; after it the real rank.
   #6 an NPC birth with a lệch-ngày deed: the evidence line comes AFTER the birth line, one line for that person.
   #10 the kỳ notice and the «Xét phẩm» panel say the ONE rule (pbRuleTxt); no kỳ notice before entry. */
const {chromium}=require('playwright');const [,,URL,W='755',H='1000']=process.argv;const sleep=t=>new Promise(r=>setTimeout(r,t));const MUT=process.env.MUTATE||'';
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:+W,height:+H},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.on('console',m=>{if(m.type()==='error'&&/nseq/.test(m.text()))errs.push(m.text().slice(0,200))});
 await p.goto(URL,{waitUntil:'domcontentloaded'});for(let i=0;i<300;i++){if(await p.evaluate(()=>typeof start==='function'&&!!window.__ctmBuilt).catch(()=>false))break;await sleep(300)}
 await p.evaluate(()=>{window.__bot=0;window.__awoff=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;quiet=false;Q.length=0;try{closeModal()}catch(e){}});
 /* the motion layer is off for a bot (j1 screenOff): the cells run with __bot=0, scenes are counted, not watched */
 const R=await p.evaluate(async MUT=>{const out=[];const ok=(c,m)=>out.push([!!c,m]);const T=h=>String(h||"").replace(/<[^>]+>/g,"");const r0=Math.random;
  if(MUT==='old'){window.kmPre=function(){return !!((S.kc&&!S.kc.inPal)||(S.selx2&&!S.selx2.done))}}/* MUTATE=old: the RV-E2-12 FAIL 1 kmPre → the road cells must FAIL */
  else if(MUT){const s0=kmSnap;window.kmPre=()=>false;kmSnap=function(){const o=s0();o.preg=!!S.preg;o.rank=S.rank;return o}}
  const C=[];for(const k of ["kitBloom","kitGloom","kitEdict"]){const f0=window[k];window[k]=function(o){C.push([k,T(o&&(o.title||"")),T(o&&o.sub||"")]);return f0.apply(this,arguments)}}
  const on=()=>{try{return kmOn()}catch(e){return false}};const tick=()=>{try{kmDiff()}catch(e){}};const reset=()=>{C.length=0;tick();C.length=0};
  ok(on(),`motion layer on (kmOn) — the cells below need it`);
  /* #1 pregnancy: conception silent; the finding = ONE notice — E2-PREG-TAPS (CA-E3, law 2 core ≤2 taps): the found card carries «Có tin vui» as its header, no separate bloom */
  reset();S.preg=1;S.fake=0;S.pregUnk=1;S.hidden=true;S.pregDisc=wk();tick();const c1=C.filter(x=>x[0]==="kitBloom").length;
  pregFind();tick();tick();const c2=C.filter(x=>x[0]==="kitBloom").length;
  const fc=(Q.find(x=>x&&/^Có tin vui/.test(x.t||""))||{}).t||"";ok(c1===0&&c2===0&&!!fc,`#1 conception → ${c1} bloom (want 0); Thái y finding → ${c2} separate bloom (want 0) + found card «${fc}» (want «Có tin vui …»)`);S.preg=0;S.pregUnk=0;Q.length=0;
  /* #1 a verdict that takes her rank: the step plays ONE gloom with its reason */
  reset();S.rank=3;S.out=0;S.punWk=null;S.punLast=null;tick();C.length=0;Math.random=()=>0;try{punish(S,"thử lỗi bất kính",2)}finally{Math.random=r0}tick();tick();
  const g=C.filter(x=>x[0]==="kitGloom");ok(S.rank<3&&g.length===1&&/thử lỗi bất kính/.test(g[0][2]),`#1 punish giáng: rank ${S.rank}, ${g.length} gloom «${g[0]&&g[0][1]} · ${g[0]&&g[0][2]}»`);
  /* #1 fallback: a rank change no step claimed still plays once */
  reset();S.rank=2;tick();C.length=0;S.rank=3;tick();tick();ok(C.filter(x=>x[0]==="kitEdict").length===1,`#1 fallback (no step): rank 2 → 3 → ${C.filter(x=>x[0]==="kitEdict").length} edict (want 1)`);
  /* #1 + #5 before her entry edict, PER ENTRY ROAD (E2-NOTICE-FIX-4, RV-E2-12 FAIL 1 + 2): a preset rank change = no scene; at home she keeps jkc's word (OD L104
     «Tiểu thư», never «Tú nữ»), a tú nữ is «Tú nữ»; once the road's own edict is written (3-day Z.done / direct-hòa thân X.kept / cnv) — and in an OLD SAVE of such a
     life (S.selx2 without done, JSON round trip) — the real rank name, a later rank up plays ONE kitEdict and the kỳ notice may speak (kmPre false) */
  const st0={kc:S.kc,selx:S.selx,selx2:S.selx2,origin:S.origin,srv:S.srv,rank:S.rank};const put=o=>{for(const k of ["kc","selx","selx2","origin","srv"])S[k]=o[k]};
  const ROAD=(nm,pre,post,want)=>{reset();put(pre);S.rank=3;tick();C.length=0;S.rank=0;tick();const sc=C.length;const n1=[rkName(S),meRankN(),kitTitleOf(S)];const p1=kmPre();
   put(post);tick();C.length=0;S.rank=1;tick();const up=C.filter(x=>x[0]==="kitEdict").length;const n2=rkName(S),p2=kmPre();
   const sv=JSON.parse(JSON.stringify({kc:S.kc,selx:S.selx,selx2:S.selx2,origin:S.origin,srv:S.srv}));put(sv);const p3=kmPre(),n3=rkName(S);
   ok(sc===0&&p1&&want(n1)&&!p2&&up===1&&n2!=="Tú nữ"&&!p3&&n3!=="Tú nữ",`#1/#5 ${nm}: before edict ${sc} scene (want 0), kmPre ${p1}, names ${JSON.stringify(n1)} · after edict kmPre ${p2}, rkName «${n2}», rank up → ${up} edict (want 1) · old save kmPre ${p3} «${n3}»`)};
  const O=S.origin||{};const RN=RANKS.map(r=>r.n);
  ROAD("home (tiểu thư)",{kc:Object.assign({},st0.kc||{},{inPal:0,kd:undefined})},{kc:Object.assign({},st0.kc||{},{inPal:1,kd:undefined})},n=>n.every(x=>x!=="Tú nữ"&&!RN.includes(x))&&n[0]==="Tiểu thư");
  ROAD("3-day tú nữ",{selx:{done:1,tier:2,step:1},selx2:{v:1,days:3},origin:Object.assign({},O,{k:"tt"})},{selx:{done:1,tier:2,step:1},selx2:{v:1,days:0,done:1},origin:Object.assign({},O,{k:"tt"})},n=>n.every(x=>x==="Tú nữ"));
  ROAD("direct / hòa thân",{selx:{},selx2:{v:1},origin:Object.assign({},O,{k:"cc"})},{selx:{done:1,kept:true,tier:2,step:1},selx2:{v:1,pod:[]},origin:Object.assign({},O,{k:"cc"})},n=>n.every(x=>x==="Tú nữ"));
  /* cung nữ (cnv): never a tú nữ — S.selx2 {v} lives on with no done (jkc2 nlAccept); risen → her rank edict plays */
  {reset();put({selx:{done:1,tier:1},selx2:{v:1},origin:Object.assign({},O,{k:"cnv"}),srv:Object.assign({},st0.srv||{rk:0},{risen:0})});tick();const p1=kmPre(),n1=rkName(S);C.length=0;
   S.srv.risen=1;S.rank=0;tick();const ed=C.filter(x=>x[0]==="kitEdict").length;const sv=JSON.parse(JSON.stringify({selx:S.selx,selx2:S.selx2,origin:S.origin,srv:S.srv}));Object.assign(S,sv);const p3=kmPre();
   const n0=(S.logs||[]).length;S.pbV=1;let pk=0;try{const P=pbSt();P.kn=null;pbNotice();pk=1}catch(e){}
   ok(!p1&&n1!=="Tú nữ"&&ed===1&&!p3,`#1/#5 cnv (cung nữ): kmPre ${p1} (want false), rkName «${n1}» · risen → ${ed} edict (want 1) · old save kmPre ${p3} · pbNotice ran ${pk} (${(S.logs||[]).length-n0} lines, may be 0 off-kỳ)`)}
  put(st0);S.rank=st0.rank;reset();
  /* #5 a girl kept in the same selection is «Tú nữ» until the edict */
  {const v=liveRivals(true).find(x=>!x.queen);const z0=S.selx2;S.selx2={done:0,keptV:[v]};v.rank=2;const a=[kitTitleOf(v),rkName(v)];S.selx2.done=1;const b2=[kitTitleOf(v),rkName(v)];S.selx2=z0;
   ok(a[0]==="Tú nữ"&&a[1]==="Tú nữ"&&b2[1]!=="Tú nữ",`#5 kept girl before edict ${JSON.stringify(a)} · after ${JSON.stringify(b2)}`)}
  /* #5 r3 (robot, entry day 1 Đông sở): a selection girl not kept yet (p.tuNu) is «Tú nữ» in EVERY rank reader while she (kmPre) is before her edict — law 11 */
  {const v=liveRivals(true).find(x=>!x.queen);const kc0=S.kc,x0=S.selx,z0=S.selx2,t0=v.tuNu,r0v=v.rank;S.kc=null;S.selx={};S.selx2={v:1};v.tuNu=1;v.rank=1;/* E2-NOTICE-FIX-4: the tú nữ stage (rankStage "tunu"), not home */
   const rd=()=>{const o={};const F={rkName:()=>rkName(v),kitTitleOf:()=>kitTitleOf(v),k61Short:()=>k61Short(v),k61Title:()=>k61Title(v),k61Desc:()=>k61Desc(v),k61MaskT:()=>k61MaskT(v),kszRankName:()=>kszRankName(v)[0],kitName:()=>T(kitName(v)),rkOfFace:()=>rkOfFace("consort",v)[1],kaTitled:()=>kaTitled(`Tú nữ ${v.name} hành lễ`).replace(/^Tú nữ /,""),grLine:()=>T(greetName(S,v).line)};for(const k in F){try{o[k]=F[k]()}catch(e){o[k]="ERR"}}return o};
   const RN=RANKS.map(r=>r.n);const bad=o=>Object.entries(o).filter(([k,x])=>RN.some(n=>String(x).replace(/[Tt]ần thiếp|[Tt]hần thiếp/g,"").includes(n))).map(([k])=>k);/* «Tần thiếp» = her self-address, not the rank Tần */
   const a=rd();S.selx={done:1,kept:true,tier:2};const b2=rd();S.kc=kc0;S.selx=x0;S.selx2=z0;v.tuNu=t0;v.rank=r0v;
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
  {const {iB,iE,L,rk0,vn}=window.__nf6;const e=iE.length?L[iE[0]]:"";const NM=RANKS.map(r=>r.n).sort((a,b)=>b.length-a.length);const hd=(e.match(/có thêm chứng cứ về (?:một vị )?([^:]*)/)||[])[1]||"";const nm=NM.find(n=>hd.toLowerCase().includes(n.toLowerCase()))||"";/* E2-NOTICE-FIX-4: a phong hiệu before the rank («Trinh quý nhân …») */
   const told=!nm||nm===rk0||L.slice(0,iE[0]).some(x=>x.toLowerCase().includes("tấn phong "+nm.toLowerCase()));ok(!!e&&!!nm&&told&&iB===0,`#5 NPC birth promotion: birth line first (at ${iB}, want 0) · evidence names «${nm}» (before birth «${rk0}»; told earlier: ${told}) · «${L.slice(0,(iE[0]||0)+1).join(" ¦ ").slice(0,400)}»`)}
  /* #10 per ENTRY ROAD (E2-NOTICE-FIX-4, RV-E2-12 FAIL 1 «pbNotice never speaks»): after each road's edict — 3-day, hòa thân / direct (old-save shape: S.selx2 without
     done), cnv risen (old-save shape S.selx2 {v}) — a year of tuần brings her kỳ notice; at home (kc, not entered) none */
  {const O=S.origin;const st1={kc:S.kc,selx:S.selx,selx2:S.selx2,origin:S.origin,srv:S.srv,rank:S.rank,pbV:S.pbV,pb:S.pb,month:S.month,year:S.year,tuan:S.tuan};const res={};
   const RD={"3-day":{kc:null,srv:null,selx:{done:1,tier:2,step:1},selx2:{v:1,days:0,done:1},origin:Object.assign({},O,{k:"tt"})},"hòa thân":{kc:null,srv:null,selx:{done:1,kept:true,tier:2,step:1},selx2:{v:1,pod:[]},origin:Object.assign({},O,{k:"nc"})},
    "cnv risen":{kc:null,srv:{rk:0,risen:1},selx:{done:1,tier:1},selx2:{v:1},origin:Object.assign({},O,{k:"cnv"})},"home":{kc:Object.assign({},st1.kc||{},{inPal:0}),srv:null,selx:null,selx2:null,origin:O}};
   for(const k in RD){Object.assign(S,{rank:1,out:0,pbV:1,pb:null},JSON.parse(JSON.stringify(RD[k])));let n=0;const L0=log;log=function(h){if(/kỳ sắc phong/.test(T(h)))n++};
    try{for(let i=0;i<48;i++){S.tuan=i%4;if(i%4===0&&i){S.month++;if(S.month>12){S.month=1;S.year++}}try{pbNotice()}catch(e){}}}finally{log=L0}res[k]=n}
   Object.assign(S,st1);ok(res["3-day"]>0&&res["hòa thân"]>0&&res["cnv risen"]>0&&res.home===0,`#10 kỳ notices over a year per road ${JSON.stringify(res)} (want >0 after each edict, 0 at home)`)}
  /* #10 one promotion rule */
  {const t=typeof pbRuleTxt==="function"?pbRuleTxt():"";const k0=S.kc;S.kc=Object.assign({},k0||{},{inPal:0});const n0=(S.logs||[]).length;try{pbNotice()}catch(e){}const pre=(S.logs||[]).length-n0;S.kc=k0;
   Q.length=0;S.rank=2;S.out=0;try{tsPromoPanel(true)}catch(e){}const card=Q.find(m=>m&&m.tsk==="promo");const ex=typeof exOn==="function"&&exOn();
   ok(t&&pre===0&&(!ex||(card&&T(card.h).includes(t)&&!/cuối tháng được sắc phong/.test(T(card.h)))),`#10 rule «${t.slice(0,60)}…» · kỳ notice before entry ${pre} (want 0) · panel «${card?T(card.t):"-"}» ${card&&T(card.h).includes(t)?"reads the rule":"MISSING the rule"} (exOn ${ex})`);Q.length=0}
  return out},MUT);
 let f=0;for(const [c,m] of R){console.log((c?'PASS ':'FAIL ')+m);if(!c)f++}console.log('page errors:',errs.length,JSON.stringify(errs.slice(0,3)));if(errs.length)f++;
 console.log(f?`notice-fix: ${f} FAIL`:'notice-fix: ALL PASS');await b.close();process.exit(f?1:0)})();
