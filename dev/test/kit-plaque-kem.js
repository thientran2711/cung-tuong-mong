/* review/kit-plaque-kem — KIT UNIT «opt-model / card rows / plaque: Kèm + Tốn pieces» (B-KIT-PK, FOREMAN D KIT REQUESTS 01/12):
   K-RANGE-NOTE-KEM (17:18Z): kitOptModel read kitLineRange's note «(khả năng từ … đến …; một trong: …)» as red KÈM pieces (split at «; » / «, »).
   K-TON-LATER (17:21Z): a price paid later «Bạc -P khi ra tay» / «Sức -s khi ra tay» / «Bạc -P chỉ khi mưu thành» showed as a Kèm MARK («Bạc −−»), not an exact Tốn.
   K-PLAQUE-KEM (17:35Z): the plaque face (§98.20b, kitFaceOf → faceHTML) folded the card's Kèm pieces into Mất.
   Whole family (law 11), Fold 755x1000 + iPad 1180x820, on the real game:
   A. range / ways notes: every kitLineRange line the life makes (every live rival × every tier door, ONE.tierRows; the KLR cache) + a shape matrix
      (7×7 odds ranges × «một trong» / «ra một trong» notes × a member's own bracketed side chance) →
      A1 a kitOptModel item holds a bracket piece / «khả năng từ» / «một trong:»   A2 the note is missing from M.notes   A3 the card's Kèm row (kaRows) holds it
   B. later prices: (Bạc | Sức | Hồi môn) × («khi ra tay» | «khi ra tay, chỉ khi mưu thành» | «chỉ khi người ấy nhận») × (kèm | thành | unlabelled) × (rolled | sure) →
      B1 the card Tốn lacks the exact piece (or swallowed the rest of the list: a «, » list about «nàng» is kept whole, K-KP21(2))   B2 the piece (or a «chỉ khi …» orphan) sits in Được / Mất / Kèm   B3 the drawn card shows marks («Bạc −») for it
      B4 kitOptModel reads it as a loss (not «tốn»)   B5 the plaque face (host writes its own Tốn = time only, as jdf) lacks it in Tốn or holds it in Mất
   C. plaque Kèm: every kit card with a Kèm row on screen (every place's act tab + every person pop-up card, every tab) + the RCVK «kèm ngay» shape →
      C1 a Kèm piece (not green, not a road piece) missing from the face's Kèm row   C2 a Kèm-only piece in the face's Mất   C3 the drawn face has no .kr-kem row
   usage: node dev/test/kit-plaque-kem.js <url of the ROOT index.html> [WxH]   exit 1 on a FAIL (REPORT_ONLY=1 → exit 0, the before/after table)
   KMUT=1: the same run with the fixes put back in the page (kitWholeParen → false, KA_PAY_LATER → never, kitFaceOf folds Kèm into Mất) → must FAIL. */
const {chromium}=require('playwright');const [,,URL,SZ]=process.argv;const sleep=t=>new Promise(r=>setTimeout(r,t));
const VPS=SZ?[SZ]:['755x1000','1180x820'];let fails=0;
async function run(sz){const [W,H]=sz.split('x').map(Number);const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,serviceWorkers:'block'});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.addInitScript(sd=>{let s=sd;Math.random=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646}},+(process.env.SEED||4242));
 await p.goto(URL,{waitUntil:'domcontentloaded'});for(let i=0;i<300;i++){if(await p.evaluate(()=>typeof start==='function'&&!!window.__ctmBuilt).catch(()=>false))break;await sleep(300)}
 await p.evaluate(()=>{window.__bot=1;window.__kpcard=1;window.__awoff=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;quiet=false});await sleep(1000);
 const R=await p.evaluate(async(KMUT)=>{const sleep=t=>new Promise(r=>setTimeout(r,t));const T=e=>(e?e.textContent:"").replace(/\s+/g," ").trim(),P=h=>String(h||"").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
  if(KMUT){try{window.kitWholeParen=kitWholeParen=()=>false}catch(e){}window.KA_PAY_LATER=/$^/;const f0=kitFaceOf;window.kitFaceOf=kitFaceOf=function(b){const o=f0(b);o.mat=o.mat.concat(o.kem||[]);o.kem=[];o.tonX=[];return o}}
  const C={A:0,A1:0,A2:0,A3:0,Areal:0,B:0,B1:0,B2:0,B3:0,B4:0,B5:0,C:0,Creal:0,C1:0,C2:0,C3:0},BAD=[];const bad=(k,s)=>{C[k]++;if(BAD.length<40)BAD.push(k+" "+s)};
  const div=h=>{const d=document.createElement("div");d.innerHTML=h;return d};
  const card=line=>{const d=div(`<button class="kcard" data-ka="1">${kitParse(line)}</button>`);return d.firstChild};
  /* ---------- A ---------- */
  const lines=new Set();
  S.rank=Math.max(S.rank,4);S.bac=600;S.duc=60;S.danh=60;S.tamco=40;S.suc=100;
  try{try{window.k61Named=k61Named=function(){return true}}catch(e){}const L=liveRivals(true).filter(x=>!x.queen).slice(0,4);for(const v of L){try{v.ev=Math.max(v.ev||0,3);evA(S,v,3)}catch(e){}try{k61Meet(v,"talk",3)}catch(e){}}
   for(const pl of places().map(x=>x.k).slice(0,5)){try{used=0;S.buoi=0;Q.length=0;popIdx=null;tab='act';window.__accStay=1;goTo(pl);render()}catch(e){continue}await sleep(100);
    try{if(S.visit&&Array.isArray(S.visit.people))for(const v of L)if(!S.visit.people.some(x=>x&&x.ref===v))S.visit.people.push({kind:"rival",ref:v,name:v.name})}catch(e){}
    const PP=curPeople();for(let i=0;i<PP.length;i++){const pp=PP[i];let A=[];try{A=doorFold(pp,doorRaw(pp))}catch(e){continue}
     for(const d of A){if(!d||!d.door||d.one!=="tier")continue;const r=DOOR.byK(d.door);if(!r)continue;let RR=[];try{const {L:M}=ONE.members(doorPP(pp,i,d.door),r);RR=ONE.tierRows(r,M,"x")}catch(e){continue}for(const x of RR)if(x&&x.x)lines.add(String(x.x))}}}}catch(e){BAD.push("A sweep "+e.message.slice(0,80))}
  try{if(typeof KLR!=="undefined")for(const v of KLR.values())if(v)lines.add(String(v))}catch(e){}
  const real=[...lines].filter(l=>/\(([^()]*)\)/.test(P(kitLineOf(l))));C.Areal=real.length;
  const OD=KIT_ODDS.slice();const shapes=[];
  for(let a=0;a<OD.length;a++)for(let z=a;z<OD.length;z++)for(const nt of ["một trong: Dâng trà, hầu điểm tâm, Lĩnh đồ ở Nội vụ phủ","ra một trong: Hắt nước, Hắt trà, Quạt mực",""])for(const side of [0,1])
   shapes.push(kitLineRange([`${OD[z]} · tốn: 2 khắc · thành: Dâng trà, Ân tình +1 · kèm: bị bắt nạt, Sức -2`,`${OD[a]} · tốn: 3 khắc, Sức -3 · thành: Lĩnh đồ, Bạc +3${side?" (quen một người mới: khả năng rất cao)":""} · kèm: bị bắt nạt`],nt?{note:nt}:{}));
  /* the test's OWN reader: the top-level « · » segments of a line that are ONE bracket from first to last character */
  const whole=t=>{t=t.trim();if(t[0]!=="("||t[t.length-1]!==")")return false;let d=0;for(let i=0;i<t.length;i++){if(t[i]==="(")d++;else if(t[i]===")"){d--;if(!d&&i<t.length-1)return false}}return !d};
  const segs=t=>{const o=[];let d=0,c="";for(let i=0;i<t.length;i++){const ch=t[i];if(ch==="(")d++;if(ch===")")d--;if(!d&&t.startsWith(" · ",i)){o.push(c);c="";i+=2;continue}c+=ch}o.push(c);return o};
  const unbal=t=>(t.match(/\(/g)||[]).length!==(t.match(/\)/g)||[]).length;
  for(const l0 of real.concat(shapes)){const l=kitLineOf(l0);const notes=segs(P(l)).map(x=>x.trim()).filter(whole);if(!notes.length)continue;C.A++;const inner=notes.map(n=>n.slice(1,-1));
   let M;try{M=kitOptModel({x:l})}catch(e){bad("A1","kitOptModel threw "+e.message.slice(0,60));continue}
   const outside=segs(P(l)).filter(x=>!whole(x.trim())).join(" · ");const it=M.items.find(x=>unbal(x.p)||x.p.length>3&&inner.some(n=>n.includes(x.p))&&!outside.includes(x.p));if(it)bad("A1",`«${it.l}: ${it.p.slice(0,70)}» from «${P(l).slice(-90)}»`);
   for(const n of notes)if(!M.notes.some(x=>P(x)===n))bad("A2",`note «${n.slice(0,70)}» not in M.notes`);
   const Rw=kaRows(kaModelStr(l));const k=Rw.kem.concat(Rw.mat).find(x=>unbal(P(x.h))||inner.some(n=>n===P(x.h)||n.includes(P(x.h))&&/khả năng|một trong/.test(P(x.h))));if(k)bad("A3",`card Kèm/Mất «${P(k.h).slice(0,70)}»`)}
  /* ---------- B ---------- */
  for(const st of ["Bạc","Sức","Hồi môn"])for(const tail of ["khi ra tay","khi ra tay, chỉ khi mưu thành","chỉ khi người ấy nhận"])for(const lab of ["kèm","thành",""])for(const rolled of [1,0]){
   const n=st==="Sức"?3:25,pc=`${st} -${n} ${tail}`,R70=t=>`<span class="r">${t}</span>`;
   const line=`${rolled?"Có cơ · ":""}tốn: 2 khắc · thành: <span class="g">chuẩn bị 2 tuần</span>${lab==="thành"?", "+R70(pc):""}${rolled?" · hỏng: không mất gì":""}${lab==="kèm"?` · kèm: ${R70("dấu vết: tóc rơi")}, ${R70(pc)}, ${R70("Lan có thể phát hiện: mưu khó thành hơn, có khi nàng nắm 1 chứng cứ")}`:lab===""?` · ${R70(pc)}`:""}`;C.B++;
   const want=`${st} ${n} ${tail}`;const Rw=kaRows(kaModelStr(line));const pt=x=>P(markTxt(x.h,"ton"));
   if(!Rw.ton.some(x=>pt(x)===want)||Rw.ton.some(x=>/dấu vết|phát hiện/.test(pt(x))))bad("B1",`${lab||"·"} ${rolled?"roll":"sure"} «${pc}»: Tốn «${Rw.ton.map(pt).join(" · ")}»`);
   for(const k of ["duoc","mat","kem"]){const x=Rw[k].find(x=>new RegExp(`^${st}\\s*[-−]|^chỉ khi`).test(P(x.h)));if(x)bad("B2",`${lab||"·"} «${pc}» → ${k} «${P(x.h)}»`)}
   const cb=card(line);const tonT=T(cb.querySelector(".kr-ton .krv"));if(!tonT.includes(want)||new RegExp(st+"\\s*[−-]+(\\s|$)").test(T(cb)))bad("B3",`${lab||"·"} «${pc}»: drawn «${T(cb).slice(0,110)}»`);
   const M=kitOptModel({x:line});const mi=M.items.find(x=>x.p.startsWith(`${st} -${n}`));if(!mi||mi.l!=="tốn")bad("B4",`${lab||"·"} «${pc}»: opt-model «${mi?mi.l+": "+mi.p:"(none)"}»`);
   const F=kitFaceOf(cb);const fh=div(kitFocus.face(Object.assign({},F,{ton:"2 khắc",word:F.word})));const ft=T(fh.querySelector(".kr-ton .krv")),fm=T(fh.querySelector(".kr-mat .krv"));
   if(!ft.includes(want)||fm.includes(st+" "))bad("B5",`${lab||"·"} «${pc}»: plaque Tốn «${ft}» · Mất «${fm}»`)}
  /* ---------- C ---------- */
  const chk=(b,where)=>{const kp=[...b.querySelectorAll(".kr-kem .krv .ef")].filter((e,i,A)=>!A.some(x=>x!==e&&x.contains(e))).filter(e=>!/\bg\b/.test(e.className)).map(T).filter(t=>t&&!KIT_FACE_ROAD.test(t));if(!kp.length)return;C.C++;
   const lossT=new Set([...b.querySelectorAll(".kr-mat .krv .ef, .kr-bai .krv .ef")].map(T));const F=kitFaceOf(b);const kt=(F.kem||[]).map(x=>x.t),mt=F.mat.map(x=>x.t);
   const miss=kp.filter(t=>!kt.includes(t));if(miss.length)bad("C1",`${where}: Kèm «${miss.join(", ").slice(0,70)}» not in the face Kèm`);
   const inM=kp.filter(t=>mt.includes(t)&&!lossT.has(t));if(inM.length)bad("C2",`${where}: Kèm «${inM.join(", ").slice(0,70)}» in the face Mất`);
   const fh=div(kitFocus.face(F));if(!fh.querySelector(".kr-kem"))bad("C3",`${where}: drawn face has no Kèm row`)};
  chk(card(`Có cơ · tốn: 1 khắc · kèm ngay: <span class="r">Lan có thể đem chuyện đi kể: Danh −−</span> · thành: <span class="g">Ân tình +2</span> · hỏng: không mất gì`),"RCVK «Nhờ giúp đỡ» shape");
  chk(card(`tốn: 2 khắc · thành: Dâng trà · kèm: bị bắt nạt, Sức -2`),"sure kèm shape");
  for(const pl of places().map(x=>x.k)){try{Q.length=0;popIdx=null;tab='act';window.__accStay=1;goTo(pl);render()}catch(e){continue}await sleep(200);
   document.querySelectorAll('button[data-ka="1"]').forEach(b=>{if(b.querySelector(".kr-kem")){C.Creal++;chk(b,`${pl} «${T(b.querySelector(".kan")).slice(0,30)}»`)}});
   const idx=[...new Set([...document.querySelectorAll('[data-p]')].map(e=>+e.dataset.p))].slice(0,6);
   for(const i of idx){try{popIdx=i;renderStage()}catch(e){continue}await sleep(350);let pc=document.querySelector('#popw .pc');if(!pc)continue;const nt=Math.max(1,pc.querySelectorAll('.pctabs [data-pct]').length);
    for(let t=0;t<nt;t++){if(nt>1){const tb=[...document.querySelectorAll('#popw .pctabs [data-pct]')][t];tb&&tb.click();await sleep(300)}
     document.querySelectorAll('#popw button[data-ka="1"]').forEach(b=>{if(b.querySelector(".kr-kem")){C.Creal++;chk(b,`${pl} pop ${i} «${T(b.querySelector(".kan")).slice(0,30)}»`)}})}
    popIdx=null;try{renderStage()}catch(e){}}}
  return {C,BAD}},!!process.env.KMUT);
 await b.close();const C=R.C;const F=["A1","A2","A3","B1","B2","B3","B4","B5","C1","C2","C3"].filter(k=>C[k]);
 console.log(`${sz}: A lines ${C.A} (real ${C.Areal}) · A1 ${C.A1} A2 ${C.A2} A3 ${C.A3} | B shapes ${C.B} · B1 ${C.B1} B2 ${C.B2} B3 ${C.B3} B4 ${C.B4} B5 ${C.B5} | C cards ${C.C} (real ${C.Creal}) · C1 ${C.C1} C2 ${C.C2} C3 ${C.C3} | errors ${errs.length} → ${F.length||errs.length?"FAIL":"PASS"}`);
 R.BAD.slice(0,14).forEach(x=>console.log("  "+x));errs.slice(0,3).forEach(e=>console.log("  pageerror "+e));
 if(C.A<20||C.B<50||C.C<2){console.log("  FAIL: family floor (A ≥ 20, B ≥ 50, C ≥ 2)");fails++}if(F.length||errs.length)fails++}
(async()=>{for(const v of VPS)await run(v);console.log(fails?"FAIL":"ALL PASS");process.exit(fails&&!process.env.REPORT_ONLY?1:0)})();
