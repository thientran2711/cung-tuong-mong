/* KIT §101 / K-FACE-RCV family test — «flip back words» (FOREMAN D RV-D-4 obs b, B-KIT-ROWS-8; law 3 / 7 / 11).
   Fault: the kit hint reader (jk2b kitHintNamed / kitNamedW / kitNamedSign, K-FACE-RCV) read a RELATION clause about HER
   («Đáp ứng X thiện cảm -3» = X's liking for her, j68 relTok) as «a clause about a named other person»: the sign came from the
   line's label (a no-odds line is «thành» → a liking going DOWN stood under «Được») and the amount became a word («thiện cảm -ba»).
   Checks (whole group):
     A. every relTok form (rv / sv / maid / kid / man / th / emp / doc / eun) × amount ±3, ±12 × label thành / (none) / hỏng / kèm:
        kitHintSign = the sign of its own number; no phrase level holds a sign followed by a number word («-ba») or a raw signed number;
     B. K-FACE-RCV cases keep their meaning: a rival's stat drop is her gain, a named person's «bị xét tội» under thành is her gain;
     C. every option of every j68 event (EV6, all templates that build): kitHint at levels 0..2 — no «-<number word>» anywhere, and
        no relation piece with a minus in the good («Được» / «Thành») part;
     E. (K-NAMED-REL-MARK) a NAMED person of every kind × «<Tên> thiện cảm ±n» (+ the j70 «(ngươi mắc nợ ân)» form) × lv 0–2: marks only, sign = her side;
        «thiện cảm 0» = no result → the piece goes (RV-D-13);
     D. one real card (gossipTea «Khéo cáo mệt»): the hand's enlarged card (kitHandBigBuild = the flipped back) — Được has no
        «thiện cảm −», Mất has it, no «-ba».
   usage: node dev/test/kit-named-rel.js <url> [WxH]   (serve the built root: python3 -m http.server)   exit 1 on a fail */
const [,,BASE,VP='755x1000']=process.argv;const path=require('path');
const {chromium}=require(path.join(__dirname,'lib/dlgs-off')).pw('off');
(async()=>{const b=await chromium.launch();const [W,H]=VP.split('x').map(Number);
 const c=await b.newContext({viewport:{width:W,height:H},serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{window.__nlInner=1;window.__e68off=1});
 await p.goto(BASE,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&window.kitHandBigBuild&&window.kitHint,null,{timeout:0});await p.waitForTimeout(1500);
 await p.addStyleTag({content:'#kroul,#kroulw{display:none!important}'});
 const R=await p.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();document.getElementById('title').hidden=true;
  for(let i=0;i<200;i++){try{nlNew()}catch(e){}start();if(!isSrv())break}
  Q.length=0;document.getElementById('modal').hidden=true;document.querySelectorAll('[id^=kroul],#dawn,.kmov').forEach(e=>e.remove());render();
  const WORD=/[-−+]\s?(không|một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười)(?![\p{L}])/u,RAW=/[-−+]\s?\d/;const out={A:[],B:[],C:{opts:0,bad:[]}};
  /* A: relTok forms */
  const v=liveRivals(true)[0],sv=(S.staff||[])[0]||S.maid,kidO={name:"Vĩnh Kỳ",alive:true};
  const acts=[["rv",A6("rv",v.id)],["maid",S.maid?{k:"maid",n:S.maid.name,o:S.maid}:null],["kid",{k:"kid",n:"Vĩnh Kỳ",o:kidO}],["man",{k:"man",n:"Thẩm Mặc",o:{}}],["th",{k:"th",n:"Thái hậu"}],["emp",{k:"emp",n:"Hoàng thượng"}],["eun",{k:"eun",n:"Tô Bồi Thịnh",o:{af:{}}}]];
  for(const [k,a] of acts){if(!a)continue;for(const n of [-3,3,-12,12]){const P=kaPlain(relTok(a,n));if(!P)continue;
   for(const l of ["thành","","hỏng","kèm"]){const sg=kitHintSign(P,l);const ph=kitHintPhrase(P,sg,"",1,l)||[];const ph2=kitHintPhrase(P,sg,v.name,2,l)||[];const all=[...ph,...ph2].join(" | ");
    const ok=sg===Math.sign(n)&&!WORD.test(all)&&!RAW.test(all);out.A.push({k,n,l,P,sg,ph:all,ok})}}}
  /* B: K-FACE-RCV meanings kept */
  const B=[[`${v.name} Sức -20`,"thành",1],[`${v.name} Sức -20`,"",1],[`${v.name} bị xét tội`,"thành",1],[`${v.name} bị xét tội`,"hỏng",-1],[`${v.name} giữ nguyên phẩm vị`,"hỏng",-1]];
  for(const [P,l,want] of B){const sg=kitHintSign(P,l);const ph=(kitHintPhrase(P,sg,"",1,l)||[]).join(" | ");out.B.push({P,l,sg,want,ph,ok:sg===want&&!WORD.test(ph)&&!RAW.test(ph)})}
  /* C: every j68 event option */
  const relPiece=/(thiện cảm|quyến luyến|cảm kích|nể ngươi|mếch lòng|với ngươi)\s*[-−]/;
  for(const s of E68){let pp=null;try{for(let k=0;k<6&&!pp;k++)pp=s.pp()}catch(e){}if(!pp)continue;pp.vi=0;let d=null;try{d=mkP("e68"+s.id,pp)}catch(e){}if(!d||!d.o)continue;
   for(const o of d.o){out.C.opts++;for(const lv of [0,1,2]){let h="";try{h=kitHint(o,null,lv).hint||""}catch(e){continue}const good=h.split(/\s(?:nhưng|hỏng thì)\s|,\s(?=(?:Mong manh|Hiểm|Khó lường|Tùy duyên|Có cơ|Vững|Rất vững)\b)/)[0];
    if(WORD.test(h)||relPiece.test(good))out.C.bad.push({ev:s.id,o:o.n,lv,h,x:kaPlain(o.x||"")})}}}
  /* E (K-NAMED-REL-MARK, FOREMAN D relay EV-FACE-NUM + RV-D-13): a NAMED person of every kind (rival, her men, staff, servant, a rival's staff) × «<Tên> thiện cảm ±n»
     (small / big, + the j70 «Nhờ <Tần> để ý giúp» Kèm form «… (ngươi mắc nợ ân)») × lv 0–2: marks only (no digit, no number words), sign = her side (a rival liking her
     more is her gain too); the 0 form («thiện cảm 0») = no result → the piece goes */
  out.E=[];{const ppl=[];const add=(kind,x)=>{if(x&&x.name&&!ppl.some(q=>q.n===x.name))ppl.push({kind,n:x.name})};
   (rivals||[]).slice(0,2).forEach(x=>add('rival',x));(S.men||[]).slice(0,2).forEach(x=>add('man',x));(S.staff||[]).slice(0,1).forEach(x=>add('staff',x));(S.srvs||[]).slice(0,1).forEach(x=>add('servant',x));
   (rivals||[]).forEach(r=>(r.staff||[]).slice(0,1).forEach(x=>add('rival staff',x)));
   for(const q of ppl.slice(0,8))for(const [op,a,tail] of [['+',4,''],['+',40,''],['−',15,''],['-',25,''],['-',3,' (ngươi mắc nợ ân)'],['',0,' (ngươi mắc nợ ân)']]){const P=`${q.n} thiện cảm ${op}${a}${tail}`;
    const f=[0,1,2].map(lv=>{try{const sg0=kitHintSign(P,"kèm");const r=kitHintPhrase(P,sg0,"",lv,"kèm");return r?r[lv]:null}catch(e){return 'ERR '+e}});const sg=kitHintSign(P,"kèm");
    let ok;if(a===0)ok=f.every(t=>!t);else ok=sg===(op==='+'?1:-1)&&f.every(t=>{const x=String(t||'');return x&&!/\d/.test(x)&&!WORD.test(x)&&!x.includes(kitNumVi(String(a)))&&/[+−]/.test(x)});
    out.E.push({kind:q.kind,P,f,sg,ok})}}
  return out});
 /* D: the real card's flipped back */
 const D=await p.evaluate(async()=>{const s=E68I.gossipTea;let pp=null;for(let k=0;k<30&&!pp;k++)pp=s.pp();if(!pp)pp={a0:liveRivals(true)[0].id};pp.vi=0;const d=mkP("e68gossipTea",pp);document.querySelectorAll('.kmrew,[id^=kmrew]').forEach(e=>e.remove());Q.length=0;document.getElementById('modal').hidden=true;pushDil(d,FAM6[s.fam]);showModal();
  for(let k=0;k<40&&document.getElementById("mt").textContent!==FAM6[s.fam];k++)await new Promise(r=>setTimeout(r,250));await new Promise(r=>setTimeout(r,300));
  let bs=[];for(let k=0;k<40;k++){bs=[...document.querySelectorAll('#mb .opts > button')];if(bs.length)break;await new Promise(r=>setTimeout(r,250))}const bt=bs.find(x=>/Khéo cáo mệt/.test(x.textContent));if(!bt)return{err:'no card',n:bs.length,mt:document.getElementById('mt').textContent,q:Q.map(m=>m.t),hid:document.getElementById('modal').hidden,body:document.body.className};const z=document.createElement('div');kitHandBigBuild(bt,z);
  const row=c=>[...z.querySelectorAll(c)].map(r=>r.textContent.replace(/\s+/g,' ').trim()).join(' | ');return{duoc:row('.kr-duoc,.kr-thanh'),mat:row('.kr-mat,.kr-mat2,.kr-bai'),all:z.textContent.replace(/\s+/g,' ')}});
 const WORD=/[-−+]\s?(không|một|hai|ba|bốn|năm|sáu|bảy|tám|chín|mười)(?![\p{L}])/u;
 const Dok=!D.err&&!/thiện cảm\s*[-−]/.test(D.duoc)&&/thiện cảm\s*[-−]/.test(D.mat)&&!WORD.test(D.all);
 const aF=R.A.filter(x=>!x.ok),bF=R.B.filter(x=>!x.ok);
 console.log(`A relTok forms: ${R.A.length} cases, FAIL ${aF.length}`);aF.slice(0,12).forEach(x=>console.log('  FAIL A',JSON.stringify(x)));
 console.log(`B K-FACE-RCV kept: ${R.B.length} cases, FAIL ${bF.length}`);bF.forEach(x=>console.log('  FAIL B',JSON.stringify(x)));
 console.log(`C j68 options: ${R.C.opts}, FAIL ${R.C.bad.length}`);R.C.bad.slice(0,12).forEach(x=>console.log('  FAIL C',JSON.stringify(x)));
 const eF=R.E.filter(x=>!x.ok);console.log(`E named thiện cảm (every person kind × 6 forms × lv 0–2): ${R.E.length} cases, FAIL ${eF.length}`);eF.slice(0,12).forEach(x=>console.log('  FAIL E',JSON.stringify(x)));
 console.log(`D gossipTea «Khéo cáo mệt» flipped back: ${Dok?'PASS':'FAIL'} ${JSON.stringify(D)}`);
 console.log(`page errors: ${errs.length}`);errs.slice(0,3).forEach(e=>console.log('  ',e));
 const fail=aF.length+bF.length+R.C.bad.length+eF.length+(R.E.length?0:1)+(Dok?0:1)+errs.length;console.log(`SUMMARY kit-named-rel ${VP}: ${fail?'FAIL':'PASS'} (A ${aF.length} · B ${bF.length} · C ${R.C.bad.length} · E ${eF.length}/${R.E.length} · D ${Dok?0:1} · err ${errs.length})`);
 await b.close();process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(1)});
