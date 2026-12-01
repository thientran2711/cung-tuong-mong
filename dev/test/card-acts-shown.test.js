/* SHOWN = APPLIED gate for the rare card-acts (RV-E2-43 item 1; law 3 «every choice's real result is clear before and after», law 4, law 11 the whole
   line family). For EVERY card-act (CV, all ids — unit 2 cards too once jcardv2.js is in) × every tier her state allows × win AND loss, her play,
   and every card an NPC holder plays (on her where it aims at a person):
   (a) every number the RESULT LINE prints (the engine's record CV_REC: [who, key, n]) = the change that REALLY happened, measured by this test on the
       world before/after the tap — her stats + mood bar, every consort's stats, chứng cứ both ways, house heads' quý ngươi / thế lực, her maid's and
       servants' lòng trung, thiện cảm between every pair, the overheard tham-ô proof;
   (b) the watched stats of her and the target (Sủng, Danh, Đức, Sức, Tâm cơ, Thái hậu, Tâm) never move without the line printing it (the card's
       Tốn — the kit's cost row — is the only other change allowed);
   (c) the FACE before the tap prints the same numbers: a.see (Thành + Kèm) on a win, a.seeL (Bại) on a loss = the line's records, both ways;
   (d) each recorded number is in the text (face line / result line).
   On a build without the engine records (874448b0 … 5fb03019) every case FAILS (no CV_REC / a.see): old FAIL → new PASS.
   usage: node dev/test/card-acts-shown.test.js [dev/index.html]   (exit 1 on a fail) */
const {chromium}=require('playwright');const path=require('path');
const URL='file://'+path.resolve(process.argv[2]||path.join(__dirname,'../index.html'));
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 p.setDefaultTimeout(300000);await p.route(/^https?:/,r=>r.abort());
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof cvCards==='function');
 const R=await p.evaluate(()=>{const out=[];const ok=(c,m)=>out.push([!!c,m]);
  SLOT=2;document.getElementById('title').hidden=true;for(const o of ["tt"].concat(ORIGINS.map(o=>o.k))){window.__forceOrigin=o;start();if(!isSrvRoad()&&!(typeof isKc==="function"&&isKc()))break}window.__forceOrigin=null/* a consort life (a servant / khuê các road has no Hành sự deck) */;Q.length=0;window.__bot=1;
  const R0=Math.random;const force=w=>{Math.random=()=>w?0:0.999};const free=()=>{Math.random=R0};
  const has=typeof CV_REC!=="undefined";ok(has,"engine records the printed numbers (CV_REC)");
  const KS=["sung","danh","duc","suc","tamco","th","hh","sac","tai"],WATCH=["sung","danh","duc","suc","tamco","th","tam"];
  const kOf=p=>p===S?"me":String(p.id);
  const people=()=>[S].concat(rivals.filter(v=>v&&!(v.alive&&!v.out)),rivals.filter(v=>v&&v.alive&&!v.out))/* two people may share an id (a gone one and a newcomer): the living one is written last, so the key reads her */;
  const snap=()=>{const M={};const P=people();for(const p of P){for(const k of KS)M[kOf(p)+"|"+k]=+(p===S?S[k]:p[k])||0}
   try{M["me|tam"]=window.__moodOff?0:+mbS().v||0}catch(e){M["me|tam"]=0}
   try{M.__gen=((MOOD_N.pushes||{}).ok||0)+((MOOD_N.pushes||{}).fail||0)}catch(e){M.__gen=0}/* the LIVE push every rolled act gives (jmood runOpt: ok / fail) — the game-wide rule, not the card's */
   const wit=(h,t)=>{try{const W=h.ewc&&h.ewc[key(t)];return W?Object.values(W).reduce((a,L)=>a+(Array.isArray(L)?L.length:0),0):0}catch(e){return 0}};
   for(const v of P)for(const w of P)if(v!==w){M[kOf(v)+"|ev:"+kOf(w)]=evG(v,w)+wit(v,w)/* pieces + nhân chứng (jcharge: a seen deed gives a witness) */;try{M[kOf(v)+"|rel:"+kOf(w)]=aff(v,w)}catch(e){}}
   try{const T=trS();for(const c of CLANS){const h=T.H[c];if(!h)continue;M["me|af:"+c]=(h.af&&h.af.me)||0;M["me|pow:"+c]=h.pow||0}
    for(const a of P)for(const t of P)M[kOf(a)+"|de:"+kOf(t)]=((T.de[key(a)]||{})[key(t)])||0}catch(e){}
   M["me|loy:maid"]=S.maid?S.maid.loyal||0:0;M.__maid=S.maid;for(const s of (S.staff||[]).concat(S.cvTgk||[]))if(s&&s.sid!=null)M["me|loy:"+s.sid]=s.loyal||0;return M};
  const sum=(L,w,k)=>(L||[]).filter(r=>r[0]===w&&r[1]===k).reduce((a,r)=>a+r[2],0);
  const rich=P=>{Object.assign(P,{sung:60,th:60,hh:60,bac:999,tamco:60,suc:90,danh:60,duc:50,doctor:1});if(P===S){S.rank=Math.max(S.rank,6);S.month=+FEST.newyear.m;try{const T=trS();for(const c of CLANS)if(T.H[c]&&T.H[c].dadOf!=="me"){T.H[c].af=T.H[c].af||{};T.H[c].af.me=40}}catch(e){}}else P.rank=Math.max(P.rank,6)};
  const caseOn=t=>{if(t!==S&&!CLANS.includes(t.clan))t.clan=CLANS[1];S.cvImpPk={turn:S.turn,a:CLANS.find(c=>c!==tdHouse(t===S?S:t))||CLANS[0],t:t===S?"me":t.id}};
  const ids=Object.keys(CV);let cases=0;
  let LAST="";const setup=(id,v)=>{if(!cdOf(S))throw new Error(`no deck (srv road ${isSrvRoad()}, dead ${S.dead}, out ${S.out}) after ${LAST}`);LAST=id;const d=cdOf(S);d.kho=d.kho.filter(t=>!CV[t.id]);const t=cdTok(S,id,{n:"thử"});t.at="hand";rich(S);S.dead=false;S.out=false;S.fate="";S.confined=0;S.cutPay=0;S.preg=0;S.fake=0;Q.length=0;
   if(!S.maid)S.maid=newMaid("Thử",60);S.maid.loyal=50;
   for(const w of liveRivals(false)){w.sung=40;w.danh=40;w.suc=70}
   if(v){v.ev=3;v.ill={k:Object.keys(ILL)[0],m:3};v.alive=true;v.out=false;v.preg=0;v.fake=0;v.cvFakeW=null;v.dadT=true;v.suc=70}
   if(id==="th_tay"||id==="keu_oan")S.confined=2;if(id==="tin_nha")S.rank=Math.max(S.rank,6);if(v&&id==="nghe_len")caseOn(v);if(v&&id==="trao_thuoc"){v.preg=2;v.fake=0}
   if(v&&id==="mach_an"){v.preg=1;v.fake=1;v.pregWk=wk()}/* the giả thai case: the proof must be real (RV-E2-43 3) */
   if(id==="an_dien"){const w=liveRivals(false).find(x=>x!==v&&!x.queen);if(w){w.out=true;w.coldFrom=w.rank}}
   if(id==="mat_chi"&&typeof cv2Mc==="function"){S.heir=null;const sw=v=>({name:"Thử hoàng tử "+(v?"B":"A"),alive:true,age:6,sex:"m",bt:S.turn-72});if(MC==="rival"){const w=liveRivals(false).find(x=>x!==v&&!x.queen);if(w){const k=sw(w);w.kids=w.kids||[];w.kids.push(k);S.heir={k,v:w}}}else if(MC==="own"||!cv2Mc()){const k=sw(null);S.kids.push(k);S.heir={k,v:null}}}
   if(id==="doi_bat"){const k={name:"Thử nhi",alive:true,age:2,sex:"m"};S.kids.push(k);rtS().ng=null;rtNgSet(k,"emp",false)}
   return t};
  const txtHas=(t,r)=>{if(/^(ev:|de:|pow:|af:|loy:|rel:)/.test(r[1]))return new RegExp("[+-]"+Math.abs(r[2])+"\\b").test(t)||(r[1].startsWith("ev:")&&new RegExp("\\+"+r[2]+"\\b").test(t));
   const N=r[1]==="tam"?"Tâm":(NAMES[r[1]]||r[1]);const n=(r[2]>0?"\\+":"-")+Math.abs(r[2]);return new RegExp(N.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+" "+n+"\\b").test(t)||new RegExp("thiện cảm "+n+"\\b").test(t)||new RegExp("mất Sức "+Math.abs(r[2])+"\\b").test(t)};
  const check=(tag,M0,M1,rec,cost,whoW,face,faceTxt,line,cw)=>{cases++;cw=cw||"me";
   /* (a) every printed number = the real change */
   const keys=new Set((rec||[]).map(r=>r[0]+"|"+r[1]));
   for(const kk of keys){const [w,k]=kk.split("|");if(k==="loy:maid"&&M1.__maid!==M0.__maid)continue;const mk=/^(pow:|af:)/.test(k)?"me|"+k:kk/* a house's number: one per house */;const want=(M1[mk]||0)-(M0[mk]||0)-(kk==="me|tam"?(M1.__gen||0)-(M0.__gen||0):0)-((w===cw&&cost[k])||0),got=sum(rec,w,k);
    ok(want===got,`${tag}: line ${w} ${k} ${got>0?"+":""}${got} = really ${want>0?"+":""}${want}${want===got?"":" ("+M0[mk]+"→"+M1[mk]+") same-id "+rivals.filter(z=>String(z.id)===w).map(z=>z.name+(z.alive?"":"†")+(z.out?"o":"")+"="+z.sung).join("/")+" rec "+JSON.stringify(rec)+" «"+line.slice(0,60)+"»"}`)}
   /* (b) nothing unshown on the watched stats of her and the target */
   for(const w of whoW)for(const k of WATCH){const kk=w+"|"+k;if(keys.has(kk))continue;const want=(M1[kk]||0)-(M0[kk]||0)-(kk==="me|tam"?(M1.__gen||0)-(M0.__gen||0):0)-((w===cw&&cost[k])||0);if(want)ok(false,`${tag}: ${w} ${k} moved ${want} but the line prints nothing`)}
   /* (c) face = line */
   if(face){const rf=(rec||[]).filter(r=>r[3]!=="pun")/* the feeling a punishment leaves (LIVE jemo → mood) is printed after the tap; the face names it in words */;const fk=new Set(face.map(r=>r[0]+"|"+r[1]));for(const kk of new Set([...fk,...rf.map(r=>r[0]+"|"+r[1])])){const [w,k]=kk.split("|");const f=sum(face,w,k),g=sum(rf,w,k);ok(f===g,`${tag}: face ${w} ${k} ${f} = line ${g}`)}
    for(const r of face)ok(txtHas(faceTxt,r),`${tag}: face text shows ${r.join(" ")} «${faceTxt.slice(0,140)}»`)}
   if(line)for(const r of (rec||[]))ok(txtHas(line,r),`${tag}: line text shows ${r.join(" ")} «${line.slice(0,160)}»`)};
  /* HER play */
  let MC=null;const herPlay=IDS=>{for(const id of IDS){const v0=liveRivals(false).find(x=>!sameHouse(S,x)&&!x.queen);
   for(const win of [true,false]){setup(id,v0);const C0=cvCards().filter(a=>a.cv===id);
    for(const a0 of C0){if(a0.lock)continue;if(!win&&a0.o>=100)continue;if(id==="dem_ra"&&a0.cvT==="nặng")continue/* the life ends / LIVE rtCaughtEsc (its own lines) — checked in card-acts.test.js */;if(id==="cai_trang")continue;
     setup(id,v0);const a=cvCards().find(z=>z.cv===id&&z.n===a0.n);if(!a||a.lock)continue;
     const x=CV[id].tgt?CV[id].tgt(S):null;const whoW=["me"].concat(x&&x!==S&&x.id!=null?[String(x.id)]:[]);
     const face=win?a.see:a.seeL,faceTxt=String(win?a.x||"":a.lx||"");const cost=Object.assign({},a.c||{});
     const F0=JSON.stringify(snap(),(k,v)=>k==="__maid"?undefined:v);cvCards();ok(F0===JSON.stringify(snap(),(k,v)=>k==="__maid"?undefined:v),`${id} «${a.n}»: building the face writes nothing (a pure peek)`);
     const M0=snap();const ls=S.logSeq||0;if(typeof CV_REC!=="undefined")CV_REC=null;force(win);try{runOpt(a)}catch(e){ok(false,`${id} run ${e}`)}free();const M1=snap();
     const line=(S.logs||[]).slice(0,Math.max(1,(S.logSeq||0)-ls)).join(" ").replace(/<[^>]+>/g,"");
     const rec=typeof CV_REC!=="undefined"?CV_REC:undefined;ok(Array.isArray(rec),`${id} «${a.n}» ${win?"win":"loss"}: line records`);ok(Array.isArray(face),`${id} «${a.n}» ${win?"win":"loss"}: face records`);
     check(`${id} «${a.n}» ${win?"win":"loss"}`,M0,M1,rec,cost,whoW,face,faceTxt,line)}}}
  };herPlay(ids);
  /* r4 (RV-E2-48 6): #17 both real outcomes of the mật chỉ — the named son is a rival's (thiện cảm with his mother) / her own (Tâm) */
  for(const m of ["rival","own"]){MC=m;herPlay(["mat_chi"])}MC=null;
  /* an NPC holder plays (law 1): the numbers in the line she reads are real too */
  for(const id of ids){if(id==="cai_trang")continue;const v=liveRivals(false).find(x=>!sameHouse(S,x)&&!x.queen)||liveRivals(false)[0];
   for(const win of [true,false]){setup(id,null);rich(v);v.alive=true;v.out=false;v.preg=0;v.fake=0;v.confined=id==="keu_oan"?2:0;v.cutPay=0;v.sung=id==="dem_ra"?10:60;v.kids=(v.kids||[]).filter(k=>!k.alive);
    S.ill={k:Object.keys(ILL)[0],m:3};S.preg=0;v.ghen=100;try{oanAdd(v,S,60)}catch(e){}v.evm=v.evm||{};v.evm[key(S)]=3;if(id==="nghe_len")caseOn(S);
    const dv=cdOf(v);dv.kho=dv.kho.filter(t=>!CV[t.id]);const t=cdTok(v,id,{n:"thử"});t.at="hand";
    let cost={};try{const x=CV[id].tgt?CV[id].tgt(v):null,i=CV[id].npc?CV[id].npc(v,x):0;cost=(CV[id].T[i]&&CV[id].T[i][3](v,x))||{}}catch(e){}
    const M0=snap();if(typeof CV_REC!=="undefined")CV_REC=null;let ln="";force(win);try{ln=cvNpc(v,t)}catch(e){ok(false,`${id} npc ${e}`)}free();const M1=snap();
    if(!ln&&(typeof CV_REC==="undefined"||!CV_REC))continue;/* nothing played (no need met) */
    const rec=typeof CV_REC!=="undefined"?CV_REC:undefined;ln=String(ln).replace(/<[^>]+>/g,"");
    check(`NPC ${id} ${win?"win":"loss"}`,M0,M1,rec||[],cost,[String(v.id),"me"],null,"",ln,String(v.id))}}
  /* RV-E2-46 (e2) the face sandbox leaves NO state behind beyond the stats: jnet's crossed-level memory S.netX — Thái hậu at her «ghét» edge, faces
     built (as the game always does), then the real loss of «Thái hậu nhắc khéo»: her real crossing line must still show */
  {setup("th_tay",liveRivals(false).find(x=>!sameHouse(S,x)&&!x.queen));const gh=netTh("th","ghet");S.th=gh+3;S.netX=S.netX||{};S.netX["th>me"]=0;
   const A=cvCards(),nx=S.netX["th>me"];ok(nx===0,`faces leave S.netX["th>me"] as it was (0 → ${nx})`);const a=A.find(z=>z.cv==="th_tay"&&z.cvT==="nhẹ");
   if(a){const ls=S.logSeq||0;a.fail();const L=(S.logs||[]).slice(0,Math.max(1,(S.logSeq||0)-ls)).join(" ").replace(/<[^>]+>/g,"");ok(/Thái hậu (thở dài|từ nay)/.test(L),`the real Thái hậu crossing line shows after the face (th ${S.th}) «${L.slice(-90)}»`)}}
  /* (e2b) a derived deed (jtruth deedSync → deedOnce) met on the dry copy keeps no once-key: the real deed is still written later (law 6a) */
  {const L=liveRivals(false);for(const w of L){w.scandal=1;w.dkeys=(w.dkeys||[]).filter(k=>k!=="sc");w.wrongs=(w.wrongs||[]).filter(x=>!/tư thông/.test(JSON.stringify(x)))}
   setup("mat_tau",L.find(x=>!sameHouse(S,x)&&!x.queen));for(const id of ids){if(id==="mat_tau")continue;const t=cdTok(S,id,{n:"thử"});t.at="hand"}for(const w of L){w.dkeys=(w.dkeys||[]).filter(k=>k!=="sc");w.wrongs=(w.wrongs||[]).filter(x=>!/tư thông/.test(JSON.stringify(x)))}cvCards();
   const lost=L.filter(w=>(w.dkeys||[]).includes("sc")&&!(w.wrongs||[]).some(x=>/tư thông/.test(JSON.stringify(x))));ok(!lost.length,`faces keep no deed once-key without its deed (${lost.map(w=>w.name).join(", ")||"none"})`);for(const w of L)w.scandal=0}
  /* (e3) a rival's deck first opened inside a face is not kept (it would be drawn with the sandbox's fixed random) */
  {const v=liveRivals(false).find(x=>!x.queen);const keep=v.cd;delete v.cd;cvSbx();try{cdOf(v)}catch(e){}cvEnd();ok(!v.cd,"a deck born inside the face sandbox is dropped");v.cd=keep}
  /* (e4) an NPC caught at the gate (✓7 nặng): the line names what really happened — never a vague «bị trị tội» when she was spared (giáng + cấm túc) */
  {let n=0,bad=[];for(let i=0;i<40;i++){const L=liveRivals(false).filter(x=>!x.queen);const v=L[i%L.length];v.rank=Math.max(v.rank,6);const r0=v.rank,c0=v.confined||0;const ln=cvNpcCaught(v);
    if((v.rank<r0||(v.confined||0)>c0)&&!v.out&&v.alive!==false){n++;if(!/giáng|cấm túc/.test(ln))bad.push(ln)}v.alive=true;v.dead=false;v.out=false;v.rank=r0;v.confined=0}
   ok(!bad.length,`NPC caught + spared names giáng / cấm túc (${n} spared of 40) ${bad[0]||""}`)}
  /* (e4b) r4 (RV-E2-48 7, law 11): #19 «Cải trang theo quân» NPC caught — the line she reads names the real outcome too (same ✓7 path cvNpcCaught) */
  {let n=0,bad=[];for(let i=0;i<40;i++){const L=liveRivals(false).filter(x=>!x.queen);const v=L[i%L.length];v.rank=Math.max(v.rank,6);const r0=v.rank;const ls=S.logSeq||0;try{CV.cai_trang.T[0][8](v)}catch(e){bad.push(String(e))}
    const ln=(S.logs||[]).slice(0,Math.max(1,(S.logSeq||0)-ls)).map(x=>String(x).replace(/<[^>]+>/g,"")).find(x=>/cải trang/.test(x))||"(no line)";n++;if(!/(bị ban chết|giáng|cấm túc|lãnh cung)/.test(ln))bad.push(ln);v.alive=true;v.dead=false;v.out=false;v.rank=r0;v.confined=0}
   ok(!bad.length,`#19 NPC caught names giáng / cấm túc / lãnh cung / ban chết (${n} runs) ${bad[0]||""}`)}
  /* (e5) r4 (RV-E2-48 1, law 3 + 11): the card-act lines that come out of a WRAPPED LIVE act (not the card tap) — #14 kim bạc in the poison acts
     (BAL.cd.hm.poisonK, ACT[k].f): the number printed = the evidence that really landed (cvEvA: deedCap, witnesses), both ways (an NPC poisons her guarded
     bowl / she poisons a guarded NPC), with room and at the cap. Measured on the world: the kim step alone (cv2KimCatch, wrapped here) and never more
     than the whole act moved (works on a build without cv2KimCatch: old FAIL → new PASS). */
  {const PK=BAL.cd.hm.poisonK;const wit=(h,t)=>{try{const W=h.ewc&&h.ewc[key(t)];return W?Object.values(W).reduce((a,L)=>a+(Array.isArray(L)?L.length:0),0):0}catch(e){return 0}};const E=(h,t)=>evG(h,t)+wit(h,t);
   const K0=window.cv2KimCatch;let kim=null;if(typeof K0==="function")window.cv2KimCatch=function(t,a){const b=E(t,a);const r=K0.apply(this,arguments);kim={real:E(t,a)-b,txt:r};return r};
   const L=liveRivals(false).filter(x=>!x.queen&&!sameHouse(S,x));let n5=0;
   for(const k of PK)for(const her of [true,false])for(const full of [false,true]){if(!ACT[k]||typeof ACT[k].f!=="function"){ok(false,`(e5) ACT.${k} missing`);continue}
    setup("kim_bac",null);const a=her?L[0]:S,t=her?S:L[1];if(!a||!t)continue;Object.assign(a===S?S:a,{alive:true,out:false,dead:false});if(t!==S)Object.assign(t,{alive:true,out:false,dead:false,preg:0});
    (t===S?S:t).cvKim=S.turn+BAL.cva.kim.m;const cap=(()=>{try{return deedCap(a)}catch(e){return 0}})();if(t===S)a.ev=full?Math.max(cap,BAL.cva.kim.ev):0;else{t.evm=t.evm||{};t.evm[key(S)]=full?Math.max(cap,BAL.cva.kim.ev):0}
    const b0=E(t,a);kim=null;const ls=S.logSeq||0;let r="";Math.random=()=>0;try{r=ACT[k].f(a,t)}catch(e){r="";ok(false,`(e5) ${k} run ${e}`)}finally{Math.random=R0}const tot=E(t,a)-b0;
    const txt=(String(r||"")+" "+(S.logs||[]).slice(0,Math.max(0,(S.logSeq||0)-ls)).join(" ")).replace(/<[^>]+>/g,"");const m=txt.match(/Kim bạc đổi màu[^.]*?(?:chứng cứ \+(\d+)|(không có thêm chứng cứ mới))/);
    const tag=`(e5) ${k} ${her?"NPC → her bowl":"her → NPC bowl"} ${full?"at the cap":"with room"}`;if(!m){ok(false,`${tag}: no kim bạc line «${txt.slice(0,120)}»`);continue}n5++;const shown=m[1]?+m[1]:0;
    ok(shown<=tot,`${tag}: line +${shown} ≤ the whole act's real evidence change +${tot}`);if(typeof K0==="function")ok(kim&&kim.real===shown,`${tag}: line +${shown} = the kim step really +${kim&&kim.real}`);else ok(false,`${tag}: no engine step cv2KimCatch (line printed BAL +${BAL.cva.kim.ev})`);
    S.dead=false;S.out=false;S.fate="";S.ill=null;S.suc=90;Q.length=0}
   if(typeof K0==="function")window.cv2KimCatch=K0;ok(n5>=4,`(e5) kim bạc lines checked: ${n5}`)}
  ok(cases>=30,`cases run: ${cases}`);
  return out});
 let bad=0;for(const [g,m] of R){if(!g)bad++;if(!g||process.env.V)console.log((g?"PASS ":"FAIL ")+m)}
 console.log(`${R.length-bad}/${R.length} PASS · page errors ${errs.length}`);if(errs.length)console.log(errs.slice(0,5));await b.close();process.exit(bad||errs.length?1:0)})();
