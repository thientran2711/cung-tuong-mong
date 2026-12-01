/* DEED-DUC-FACE (EV-FACE-SVT for FOREMAN D, RV-D-31 r3 N1 + N2; law 3 «every real result on the face before the tap», law 6 «face = real effect»,
   law 4 one source, law 11 whole family; OD L2395: the option-card Được / Mất rows stay).
   Family = every choice whose tap writes a deed through deedAdd → the jcover deed hook takes Đức BAL.charge.cover.duc[tier] (covDucN), on EVERY try:
   R1 every «Hại người» ACT act with a deed weight (BAL.charge.actW) and no Đức of its own (face: j17 actLine → jsgame sgLine / j15 / j25),
   R2 Mua chuộc (bribeServ: j15 card, j10 list, jsgame serv card), R3 Dọa tố đối thực (threatServ: j15, j10), R4 Cài người hầu (plantServ: j10 PEND.plantsv),
   R5 Bày mưu (newPlot70: j70 PEND.j70start), R6 lén mua đồ cấm (illBuy: j83 own Đức + deed Đức), R7 Liếc mắt đưa tình (j22 flirt), R8 Nhận quà lén (jpet),
   R9 Bắt quỳ, vả miệng (jmline mlbeat), R10 the jsvt BẤT KÍNH of the OPEN talk («Hỏi chuyện», j15 + j10 + j42) — piece only when it WILL apply
   (master at the same place, not greeted this buổi), numbers = the real oán / thiện cảm change; R11 Đức clamp (Đức 1 → −1, Đức 0 → no piece, real 0);
   R12 illBuy maid refused → no deed, no Đức (deedUndo gives the hook's Đức back); R13 «Kèm X oán ta» of Dọa tố carries its size (pvOan, RV-D-31 N2).
   For each road: the face's Đức (number in the tốn / kèm part) = the Đức the tap really took (sum of the hook's d.dc on the deeds of that tap, and
   the whole S.duc change where the road has no other Đức). node dev/test/deed-duc-face.js [index.html] ; VP=ipad for iPad. LIVE (no piece) must FAIL. */
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..');const FILE=process.argv[2]||'index.html';
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p==='/')p='/'+FILE;const f=path.join(ROOT,p);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}fs.createReadStream(f).pipe(r)});
let fail=0;const ok=(c,m)=>{if(!c)fail++;console.log((c?'ok   ':'FAIL ')+m)};
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const b=await chromium.launch();const g=await b.newPage({viewport:process.env.VP==='ipad'?{width:1180,height:820}:{width:755,height:1000}});
 const perr=[];g.on('pageerror',e=>perr.push(String(e.message||e)));
 await g.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
 await g.goto(`http://127.0.0.1:${srv.address().port}/`);await g.waitForFunction(()=>typeof start==='function'&&typeof ACT==='object'&&typeof deedAdd==='function',null,{timeout:120000});
 const R=await g.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById("title").hidden=true;
  for(let i=0;i<12;i++){try{nlNew()}catch(e){}start();if(!isSrv()&&liveRivals(true).filter(v=>v.alive&&!v.out&&(v.staff||[]).length>=2).length>=2)break}
  const T=s=>String(s||"").replace(/<[^>]+>/g," ").replace(/−/g,"-").replace(/\s+/g," ");
  /* the face's deed Đức: the Đức number outside the hỏng / bại / bị-lộ parts */
  const fDuc=f=>{let n=0;for(const seg of T(f).split(" · ")){if(!/^\s*(tốn|kèm)/.test(seg))continue;const m=seg.match(/Đức\s*(-\d+)/);if(m)n+=+m[1]}return n};
  const out=[];
  /* one tap: Đức taken by the deed hook (d.dc of the deeds written) and the whole S.duc change */
  /* hook = the Đức of the deed hook's own ducAdd calls (why = the deed's text), measured the same way on LIVE and on the branch */
  const tap=(run)=>{const D=[],C=[];const d0=deedAdd,c0=ducAdd;deedAdd=function(){const d=d0.apply(this,arguments);if(d)D.push(d);return d};ducAdd=function(p,n,w){const b=+p.duc||0;const r=c0.apply(this,arguments);if(p===S)C.push({w,n:(+p.duc||0)-b});return r};const u0=S.duc;let err="";
   try{run()}catch(e){err=String(e&&e.message||e)}finally{deedAdd=d0;ducAdd=c0}const X=new Set(D.filter(d=>(S.wrongs||[]).includes(d)).map(d=>d.x));return{hook:C.filter(c=>X.has(c.w)).reduce((s,c)=>s+c.n,0),whole:Math.round((S.duc||0)-u0),deeds:D.length,err}};
  const keep={roll,agTry,agSoft};const unforce=()=>{roll=keep.roll;agTry=keep.agTry;agSoft=keep.agSoft};
  const vs=()=>liveRivals(true).filter(v=>v.alive&&!v.out&&!sameHouse(S,v));
  const road=(name,face,run,o)=>{o=o||{};const r={name};try{S.duc=o.duc!=null?o.duc:60;S.bac=Math.max(S.bac||0,2000);S.suc=Math.max(S.suc||0,80);S.khac=99;
    const f=typeof face==="function"?face():face;r.face=T(f).slice(0,260);r.fd=fDuc(f);const t=tap(()=>{r.ret=run()});if(o.ranIf&&!o.ranIf(r.ret)){r.skip="act did not run ("+T(r.ret).slice(0,60)+")"}r.hook=t.hook;r.whole=t.whole;r.deeds=t.deeds;r.err=t.err}catch(e){r.err=String(e&&e.message||e)}finally{unforce()}out.push(r);return r};
  /* R1 ACT acts with a deed and no own Đức */
  const fam1=[];{const W=BAL.charge.actW;for(const k in ACT){if(W[k]==null||covOwnDuc(k))continue;
    /* the face of EVERY act of the family (target or not): its tốn Đức = the hook's number at her Đức (covDucN, clamped) */
    {const v0=vs()[0];S.duc=60;let f="";try{f=sgLine(v0,k,"Vững",fmt(ACT[k].c||{}))}catch(e){}fam1.push({k,fd:fDuc(f),want:Math.max(BAL.charge.cover.duc[covTier(k)],-60)})}
    const v=vs().find(x=>{try{return ACT[k].ok(S,x)}catch(e){return false}});if(!v){out.push({name:"R1 "+k,skip:"no target"});continue}
    road("R1 "+ACT[k].n+" ("+k+")",()=>sgLine(v,k,"Vững",fmt(ACT[k].c||{})),()=>runAct(S,v,k),{ranIf:x=>!!x})}}
  /* R2 / R3 servant covert acts: j10 list + j15 card face */
  const sv=()=>{for(const v of vs())for(const s of (v.staff||[]))if(s&&!s.out&&s.spyFor==null)return s;return null};
  let bump=0;const card15=s=>{try{const q0=S.logSeq;S.logSeq=(S.logSeq||0)+1e6+(++bump)/* a fresh jamove memo stamp each read */;try{return amOldBtns({kind:"serv",sid:s.sid,name:s.name})}finally{S.logSeq=q0}}catch(e){return[]}};
  {const s=sv();if(s){const B=card15(s).find(b=>b.n==="Mua chuộc");const d=document.createElement("div");d.innerHTML=staffHTML();const b10=d.querySelector(`button[data-sv="mua"][data-sid="${s.sid}"]`);
    road("R2 Mua chuộc (j15 card)",B?B.x:"",()=>{bribeServ(S,s)});
    const s2=sv();if(s2&&b10)road("R2 Mua chuộc (j10 list)",b10.innerHTML,()=>{bribeServ(S,s2)});
    const s3=sv();if(s3){const c=typeof sgPop==="function"?null:null;let L="";try{const P=sgPopOf?sgPopOf({j:"serv",sid:s3.sid}):null;L=P?P.line("Vững"):""}catch(e){}
     if(!L){try{L=SG.cards&&0}catch(e){}}if(L)road("R2 Mua chuộc (jsgame card)",L,()=>{bribeServ(S,s3)})}}}
  {const s=sv();if(s){s.lover=s.lover||"x";S.knowDT=(S.knowDT||[]).concat([s.sid]);const B=card15(s).find(b=>b.n==="Dọa tố đối thực");const d=document.createElement("div");d.innerHTML=staffHTML();const b10=d.querySelector(`button[data-sv="doa"][data-sid="${s.sid}"]`);
    const r=road("R3 Dọa tố đối thực (j15 card)",B?B.x:"",()=>{threatServ(S,s)});
    /* R13: Kèm «X oán ta» carries a size (kit marks / number) */
    r.oanSized=B?/oán ta\s*[+−-]/.test(T(B.x).replace(/−/g,"-"))||/oán ta \+/.test(T(B.x)):false;
    const s2=sv();if(s2&&b10){s2.lover=s2.lover||"x";S.knowDT.push(s2.sid);road("R3 Dọa tố đối thực (j10 list)",b10.innerHTML,()=>{threatServ(S,s2)})}
    /* the tmRefuse road (servant's own choice off): the «sthreat» deed is written → Đức */
    const s4=sv();if(s4&&typeof p3CnvOn==="function"){s4.lover=s4.lover||"x";S.knowDT.push(s4.sid);const pc=p3CnvOn;p3CnvOn=()=>false;try{road("R3 Dọa tố đối thực (tmRefuse road, j15)",()=>(card15(s4).find(b=>b.n==="Dọa tố đối thực")||{}).x||"",()=>threatServ(S,s4),{ranIf:x=>!!x})}finally{p3CnvOn=pc}}}}
  /* R4 Cài người hầu (PEND.plantsv → plantServ) */
  {const pl0=typeof PT==="object"?PT.landing:0;if(typeof PT==="object")PT.landing=1/* the j10 face itself (jptime adds only the walk line) */;let P=null;try{P=PEND.plantsv({})}finally{if(typeof PT==="object")PT.landing=pl0}const o=P&&P.o.find(x=>x.kgt);if(o){const v=o.kgt;if(!(S.staff||[]).some(x=>x&&!x.out)){try{(S.staff=S.staff||[]).push(mkServ("maid"))}catch(e){}}/* a new life has no servant yet: one from Nội vụ phủ */const bs=bestSent,s0=(S.staff||[]).find(x=>x&&!x.out);if(!bs(S)&&s0)bestSent=p=>p===S?s0:bs(p)/* a servant free to send (the earlier roads sent hers out) */;try{road("R4 Cài người hầu",o.x,()=>{PT_off:{};const pl=PT&&PT.landing;try{if(typeof PT==="object")PT.landing=1;return plantServ(S,v)}finally{if(typeof PT==="object")PT.landing=pl}},{ranIf:x=>!!x})}finally{bestSent=bs}}}
  /* R5 Bày mưu (PEND.j70start, the first «Bày mưu:» road) */
  {for(const k of ["rumor","trip","poison","frame"]){const v=vs().find(x=>{try{return ACT[k].ok(S,x)}catch(e){return false}});if(!v)continue;let P=null;try{P=PEND.j70start({v:v.id,k})}catch(e){}
    const o=P&&P.o.find(x=>/^Bày mưu/.test(x.n||""));if(o){road("R5 "+o.n+" ("+k+")",o.x,()=>{o.go()});break}}}
  /* R6 illBuy: face = illWayLine of an open route; tap = illBuy on that route (route not «maid» so no order roll) */
  {const r0=(typeof ILL_WAYS==="function"?ILL_WAYS():[]).find(r=>r!=="maid"&&r!=="ally");if(r0){const R0=IROUTE[r0];const k=R0.ks[0];road("R6 Mua đồ cấm ("+r0+")",illWayLine(r0),()=>{const rr=roll;roll=()=>true;try{illBuy(S,r0,k)}finally{roll=rr}})}}
  /* R7 flirt */
  {let m=null;try{m=(S.men||[]).find(x=>x&&x.alive)||(typeof menAll==="function"?menAll().find(x=>x&&x.alive):null)}catch(e){}if(m){const C=manCards(S,m,"vuon").find(x=>x.id4==="manFlirt");if(C)road("R7 Liếc mắt đưa tình",C.x,()=>{C.go(true)})}}
  /* R8 Nhận quà lén (jpet tsbPetGift src man) */
  {let m=null;try{m=(S.men||[]).find(x=>x&&x.alive)||(typeof menAll==="function"?menAll().find(x=>x&&x.alive):null)}catch(e){}const pk=Object.keys(PET||{})[0];if(m&&pk){let P=null;try{P=PEND.tsbPetGift({src:"man",m:m.id,t:pk})}catch(e){}const o=P&&P.o.find(x=>x.n==="Nhận");if(o)road("R8 Nhận quà lén",o.x,()=>{const rr=roll;roll=()=>true;try{o.go(true)}finally{roll=rr}})}}
  /* R9 Bắt quỳ, vả miệng */
  {let s=null,v=null;for(const x of vs()){const y=(x.staff||[]).find(q=>q.role==="maid"&&!q.out);if(y){s=y;v=x;break}}if(s&&typeof mlHitBtns==="function"){const pb=pbtn;let L=[];pbtn=(a,n,x)=>({a,x});try{L=mlHitBtns(s,v,"")}finally{pbtn=pb}const bt=L.find(q=>/data-mlh="beat"/.test(q.a));
    if(bt)road("R9 Bắt quỳ, vả miệng",bt.x,()=>{mlHitDo(S,v,s,"beat")})}}
  /* R11 clamp: Đức 1 and Đức 0 on Mua chuộc */
  for(const du of [1,0]){const s=sv();if(!s)continue;road(`R11 Đức ${du} (Mua chuộc)`,()=>{const B2=card15(s).find(b=>b.n==="Mua chuộc");return B2?B2.x:""},()=>{bribeServ(S,s)},{duc:du})}
  /* R12 illBuy, maid refuses: no deed, no Đức */
  {const k=(IROUTE.maid&&IROUTE.maid.ks||[])[0];if(k&&S.maid&&typeof stf2Ord==="function"){const o0=stf2Ord;stf2Ord=()=>"refuse";try{road("R12 Mua đồ cấm, cung nữ từ chối","",()=>{const pl=typeof PT==="object"?PT.landing:0;if(typeof PT==="object")PT.landing=1/* the walk lands (jptime §buy): the order is answered here */;try{return illBuy(S,"maid",k,null,1)}finally{if(typeof PT==="object")PT.landing=pl}})}finally{stf2Ord=o0}}}
  /* R10 BẤT KÍNH of the open talk: master at the same place and not greeted → piece; real oán / thiện cảm move by the same size */
  const et=[];{const s=sv();const m=s&&ownerOf(s);if(s&&m){const fresh=()=>{for(const k of ["opz","opa","agw","agc"])try{delete m[k]}catch(e){}};const kh=j95kh();const near=x=>{const p0=svtPlace;svtPlace=(p,at)=>at||"X";return()=>{svtPlace=p0}};
    for(const mode of ["near","greeted","far"]){const S0=svtPlace;svtPlace=mode!=="far"?(p,at)=>at||"place-1":(p,at)=>p===S?"place-1":"place-2"/* far: the master stands elsewhere */;try{S.svtG=null;fresh();if(mode==="greeted")svtMet(S,m);
      const face15=(card15(s).find(b=>b.n==="Hỏi chuyện")||{}).x||"";const d=document.createElement("div");d.innerHTML=staffHTML();const b10=d.querySelector(`button[data-sv="hoi2"][data-sid="${s.sid}"]`);
      const f0=aff(m,S),o0=oan(m,S);const rr=roll;roll=()=>false/* the servant does not refuse… and no leak / witness */;s.svtK=null;let txt="";try{txt=svTalk(S,s,false)}finally{roll=rr}
      et.push({mode,f15:T(face15),f10:b10?T(b10.innerHTML):"",dAff:Math.round(aff(m,S)-f0),dOan:Math.round(oan(m,S)-o0),txt:T(txt).slice(0,140),mk:(()=>{try{const q=T(face15).match(/oán ta\s*\+?(\d+)/);const D=aff(m,S)-f0,O=oan(m,S)-o0;return q?{f:markTxt("oán ta +"+q[1]),r:markTxt("oán ta +"+Math.round(O))}:null}catch(e){return null}})()})}finally{svtPlace=S0}}}}
  return{out,et,fam1,duc:BAL.charge.cover.duc}});
 for(const r of R.out){if(r.skip){console.log('skip '+r.name+': '+r.skip);continue}
  /* R6: the road's own Đức (j83 ducIllBuy) is taken beside the hook on the same try → the face prints the sum = the whole change */
  /* R1: the act may take its own Đức on success (tyrob «Đức −4» in its thành row) → the tốn Đức = the hook's; every other road = the whole S.duc change */
  const want=/^R1 /.test(r.name)?r.hook:r.whole;ok(!r.err&&r.fd===want,`${r.name}: face Đức ${r.fd} · hook took ${r.hook} · S.duc Δ ${r.whole} · deeds ${r.deeds}${r.err?" ERR "+r.err:""} | ${r.face.slice(0,150)}`);
  if(r.oanSized!=null)ok(r.oanSized,`R13 ${r.name}: «Kèm … oán ta» carries its size`)}
 const ex=n=>R.out.some(r=>r.name.startsWith(n)&&!r.skip);
 for(const n of ["R1 ","R2 ","R3 ","R4 ","R5 ","R6 ","R7 ","R8 ","R9 ","R11 ","R12 "])ok(ex(n),`road ${n.trim()} ran`);
 {const r=R.out.find(x=>/^R12 /.test(x.name));ok(r&&r.deeds>=1,`R12 the refused order reached the deed wrapper (deeds written ${r&&r.deeds}, kept ${r&&r.hook})`)}
 {const bad=R.fam1.filter(x=>x.fd!==x.want);ok(R.fam1.length>=12&&!bad.length,`R1 face of every family act (${R.fam1.length}: ${R.fam1.map(x=>x.k).join(",")}) carries the hook's Đức · off ${bad.map(x=>x.k+" "+x.fd+"≠"+x.want).join(",")||"none"}`)}
 ok(R.out.filter(r=>/^R1 /.test(r.name)&&!r.skip).length>=6,`R1 ACT acts tapped ≥ 6 (${R.out.filter(r=>/^R1 /.test(r.name)&&!r.skip).length})`);
 for(const e of R.et){const pc=/bất kính/.test(e.f15),p10=/bất kính/.test(e.f10);const real=e.dOan!==0||e.dAff!==0;
  ok(pc===p10&&pc===(e.mode==="near")&&real===(e.mode==="near"),`R10 Hỏi chuyện [${e.mode}]: piece j15 ${pc} j10 ${p10} · real oán ${e.dOan} thiện cảm ${e.dAff} | ${e.f15.slice(0,170)}`);
  if(e.mode==="near"){const m1=e.f15.match(/quý ta\s*(-?\d+)/),m2=e.f15.match(/oán ta\s*\+?(\d+)(?:\s*đến\s*\+?(\d+))?/);
   ok(m1&&+m1[1]===e.dAff,`R10 thiện cảm face ${m1&&m1[1]} = real ${e.dAff}`);/* the kèm row draws oán as marks (OD 26/11 ~21:55Z, L2677): the drawn band of the face = the band of the real rise (the exact number is pvOan's,
     whose rounding order is fixed on review/ev-face-rescan-b-rv31 — RV-D-25 r2 FAIL 2) */
   ok(m2&&((e.dOan>=+m2[1]&&e.dOan<=+(m2[2]||m2[1]))||(e.mk&&e.mk.f===e.mk.r)),`R10 oán face ${m2&&m2[0]} holds real ${e.dOan} (drawn ${e.mk&&e.mk.f} / real ${e.mk&&e.mk.r})`)}}
 ok(!perr.length,`page errors ${perr.length} ${perr.slice(0,2).join(' | ')}`);
 console.log(fail?`DEED-DUC-FACE FAIL ${fail}`:'DEED-DUC-FACE PASS');await b.close();srv.close();process.exit(fail?1:0)})();
