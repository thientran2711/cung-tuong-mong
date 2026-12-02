/* DEED-DUC-FACE (EV-FACE-SVT for FOREMAN D, RV-D-31 r3 N1 + N2; law 3 «every real result on the face before the tap», law 6 «face = real effect»,
   law 4 one source, law 11 whole family; OD L2395: the option-card Được / Mất rows stay).
   Family = every choice whose tap writes a deed through deedAdd → the jcover deed hook takes Đức BAL.charge.cover.duc[tier] (covDeedN), on EVERY try:
   (R1 every «Hại người» ACT act = review/ev-face-rescan-c actCSee + its gate rcv-sab-face D — not repeated here),
   R2 Mua chuộc (bribeServ: j15 card, j10 list, jsgame serv card), R3 Dọa tố đối thực (threatServ: j15, j10), R4 Cài người hầu (plantServ: j10 PEND.plantsv),
   R5 Bày mưu (newPlot70: j70 PEND.j70start), R6 lén mua đồ cấm (illBuy: j83 own Đức + deed Đức), R7 Liếc mắt đưa tình (j22 flirt), R8 Nhận quà lén (jpet),
   R9 Bắt quỳ, vả miệng (jmline mlbeat), R10 the jsvt BẤT KÍNH of the OPEN talk («Hỏi chuyện», j15 + j10 + j42) — piece only when it WILL apply
   (master at the same place, not greeted this buổi), numbers = the real oán / thiện cảm change; R11 Đức clamp (Đức 1 → −1, Đức 0 → no piece, real 0);
   R12 illBuy maid refused → no deed, no Đức (deedUndo gives the hook's Đức back); R13 «Kèm X oán ta» of Dọa tố carries its size (pvOan, RV-D-31 N2).
   For each road: the face's Đức (number in the tốn / kèm part) = the Đức the tap really took (sum of the hook's d.dc on the deeds of that tap, and
   the whole S.duc change where the road has no other Đức). node dev/test/deed-duc-face.js [index.html] ; VP=ipad for iPad. LIVE (no piece) must FAIL.
   EV-FACE-SVT-FIX (RV-D-35 FAIL 1–2 + N2 / N3): DRAWN rows (kitParse / dilLine / optLine): a SURE Đức stands in the Tốn row, exact, never as marks (OD L2677);
   R5 the real pick (chooseM) of «Bày mưu» takes only the plot deed's Đức, drawn Tốn = plot + strike; R6b the illAsk dialog option; R7b flirt = an OUTCOME
   (go runs on success only: win Δ = the mark in the Kèm under Thành, lose 0); R14 «Xin đồng minh» 4 answers (deed + Đức only when the item is handed over);
   R14c an NPC asking her (the NPC's deed only when she hands it over); R15 the witness door (covWitOpts / covHint) clamped = the real covWitDo drop;
   D-S6: nhẹ / nặng sure deed Đức in Tốn exact on the row line, the DRAWN row and the door CARD row (kit ton), win and lose; vừa = outcome mark only. */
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
  const out=[],SP=[];
  /* the hook's number, read the same way on every build (LIVE has no covDeedN: the cover table by tier, as the LIVE hook takes it) */
  const CDN=k=>typeof covDeedN==="function"?covDeedN(k):((typeof covOwnDuc==="function"&&covOwnDuc(k))?0:(covB().duc[covTier(k)]||0)),CDS=k=>{const n=CDN(k);return n<0?Math.max(n,-Math.max(0,+S.duc||0)):0},CDX=k=>{const n=CDS(k);return n?`Đức ${balSg(n)}`:""};
  /* EV-FACE-SVT-FIX (RV-D-35 F2): the DRAWN kit rows — Tốn shows exact numbers («Đức 2»), Được / Kèm / Bại marks («Đức −−») (OD L2677) */
  const TT=h=>String(h||"").replace(/<span class="krl">([^<]*)<\/span>/g," ⟦$1⟧ ").replace(/<span class="kl">([^<]*)<\/span>/g," ⟦$1⟧ ").replace(/<[^>]+>/g," ").replace(/−/g,"-").replace(/\s+/g," ");
  const rowsOf=h=>{const L=[];for(const part of TT(h).split("⟦").slice(1)){const m=part.match(/^([^⟧]*)⟧(.*)$/);if(m)L.push({l:m[1].trim().toLowerCase(),v:m[2]})}return L};
  const tonDuc=h=>{let n=0;for(const r of rowsOf(h))if(r.l==="tốn"){const m=r.v.match(/Đức\s*-?(\d+)/);if(m)n-=+m[1]}return n};
  const marksDuc=h=>rowsOf(h).filter(r=>r.l!=="tốn"&&/Đức\s*-+(?!\s*\d)/.test(r.v)).map(r=>r.l);
  /* one tap: Đức taken by the deed hook (d.dc of the deeds written) and the whole S.duc change */
  /* hook = the Đức of the deed hook's own ducAdd calls (why = the deed's text), measured the same way on LIVE and on the branch */
  const tap=(run)=>{const D=[],C=[];const d0=deedAdd,c0=ducAdd;deedAdd=function(){const d=d0.apply(this,arguments);if(d)D.push(d);return d};ducAdd=function(p,n,w){const b=+p.duc||0;const r=c0.apply(this,arguments);if(p===S)C.push({w,n:(+p.duc||0)-b});return r};const u0=S.duc;let err="";
   try{run()}catch(e){err=String(e&&e.message||e)}finally{deedAdd=d0;ducAdd=c0}const X=new Set(D.filter(d=>(S.wrongs||[]).includes(d)).map(d=>d.x));return{hook:C.filter(c=>X.has(c.w)).reduce((s,c)=>s+c.n,0),whole:Math.round((S.duc||0)-u0),deeds:D.length,err}};
  const keep={roll,agTry,agSoft};const unforce=()=>{roll=keep.roll;agTry=keep.agTry;agSoft=keep.agSoft};
  const vs=()=>liveRivals(true).filter(v=>v.alive&&!v.out&&!sameHouse(S,v));
  const road=(name,face,run,o)=>{o=o||{};const r={name,dronly:o&&o.dronly};try{S.duc=o.duc!=null?o.duc:60;S.bac=Math.max(S.bac||0,2000);S.suc=Math.max(S.suc||0,80);S.khac=99;
    const f=typeof face==="function"?face():face;r.face=T(f).slice(0,260);r.fd=fDuc(f);if(o.dr){try{r.dr=o.dr(f);r.drT=tonDuc(r.dr);r.drM=marksDuc(r.dr)}catch(e){r.drT="ERR "+e;r.drM=[]}}const t=tap(()=>{r.ret=run()});if(o.ranIf&&!o.ranIf(r.ret)){r.skip="act did not run ("+T(r.ret).slice(0,60)+")"}r.hook=t.hook;r.whole=t.whole;r.deeds=t.deeds;r.err=t.err}catch(e){r.err=String(e&&e.message||e)}finally{unforce()}out.push(r);return r};
  /* R1 (every «Hại người» ACT act with a deed weight) = review/ev-face-rescan-c (actCSee, its gate rcv-sab-face D): not repeated here */
  const fam1=[];
  /* R2 / R3 servant covert acts: j10 list + j15 card face */
  const sv=()=>{for(const v of vs())for(const s of (v.staff||[]))if(s&&!s.out&&s.spyFor==null)return s;return null};
  let bump=0;const card15=s=>{try{const q0=S.logSeq;S.logSeq=(S.logSeq||0)+1e6+(++bump)/* a fresh jamove memo stamp each read */;try{return amOldBtns({kind:"serv",sid:s.sid,name:s.name})}finally{S.logSeq=q0}}catch(e){return[]}};
  {const s=sv();if(s){const B=card15(s).find(b=>b.n==="Mua chuộc");const d=document.createElement("div");d.innerHTML=staffHTML();const b10=d.querySelector(`button[data-sv="mua"][data-sid="${s.sid}"]`);
    road("R2 Mua chuộc (j15 card)",B?B.x:"",()=>{bribeServ(S,s)},{dr:f=>kitParse(f)});
    const s2=sv();if(s2&&b10)road("R2 Mua chuộc (j10 list)",b10.innerHTML,()=>{bribeServ(S,s2)});
    const s3=sv();if(s3){const c=typeof sgPop==="function"?null:null;let L="";try{const P=sgPopOf?sgPopOf({j:"serv",sid:s3.sid}):null;L=P?P.line("Vững"):""}catch(e){}
     if(!L){try{L=SG.cards&&0}catch(e){}}if(L)road("R2 Mua chuộc (jsgame card)",L,()=>{bribeServ(S,s3)})}}}
  {const s=sv();if(s){s.lover=s.lover||"x";S.knowDT=(S.knowDT||[]).concat([s.sid]);const B=card15(s).find(b=>b.n==="Dọa tố đối thực");const d=document.createElement("div");d.innerHTML=staffHTML();const b10=d.querySelector(`button[data-sv="doa"][data-sid="${s.sid}"]`);
    const r=road("R3 Dọa tố đối thực (j15 card)",B?B.x:"",()=>{threatServ(S,s)});
    /* R13: Kèm «X oán ta» carries a size (kit marks / number) */
    r.oanSized=B?/oán ta\s*[+−-]/.test(T(B.x).replace(/−/g,"-"))||/oán ta \+/.test(T(B.x)):false;
    const s2=sv();if(s2&&b10){s2.lover=s2.lover||"x";S.knowDT.push(s2.sid);road("R3 Dọa tố đối thực (j10 list)",b10.innerHTML,()=>{threatServ(S,s2)})}
    /* the tmRefuse road (servant's own choice off): the «sthreat» deed is written → Đức */
    const s4=sv();if(s4&&typeof p3CnvOn==="function"){s4.lover=s4.lover||"x";S.knowDT.push(s4.sid);const pc=p3CnvOn;p3CnvOn=()=>false;try{road("R3 Dọa tố đối thực (tmRefuse road, j15)",()=>(card15(s4).find(b=>b.n==="Dọa tố đối thực")||{}).x||"",()=>threatServ(S,s4),{ranIf:x=>!!x,dr:f=>kitParse(f)})}finally{p3CnvOn=pc}}}}
  /* R4 Cài người hầu (PEND.plantsv → plantServ) */
  {const pl0=typeof PT==="object"?PT.landing:0;if(typeof PT==="object")PT.landing=1/* the j10 face itself (jptime adds only the walk line) */;let P=null;try{P=PEND.plantsv({})}finally{if(typeof PT==="object")PT.landing=pl0}const o=P&&P.o.find(x=>x.kgt);if(o){const v=o.kgt;if(!(S.staff||[]).some(x=>x&&!x.out)){try{(S.staff=S.staff||[]).push(mkServ("maid"))}catch(e){}}/* a new life has no servant yet: one from Nội vụ phủ */const bs=bestSent,s0=(S.staff||[]).find(x=>x&&!x.out);if(!bs(S)&&s0)bestSent=p=>p===S?s0:bs(p)/* a servant free to send (the earlier roads sent hers out) */;try{road("R4 Cài người hầu",o.x,()=>{PT_off:{};const pl=PT&&PT.landing;try{if(typeof PT==="object")PT.landing=1;return plantServ(S,v)}finally{if(typeof PT==="object")PT.landing=pl}},{ranIf:x=>!!x,dr:()=>dilLine(o)})}finally{bestSent=bs}}}
  /* R5 Bày mưu (PEND.j70start, the first «Bày mưu:» road) */
  {for(const k of ["rumor","trip","poison","frame"]){const v=vs().find(x=>{try{return ACT[k].ok(S,x)}catch(e){return false}});if(!v)continue;let P=null;try{P=PEND.j70start({v:v.id,k})}catch(e){}
    const o=P&&P.o.find(x=>/^Bày mưu/.test(x.n||""));if(o){const r={name:"R5 "+o.n+" ("+k+")",sp:1};try{S.duc=60;S.bac=Math.max(S.bac||0,2000);S.suc=80;S.khac=99;r.dr=dilLine(o);r.ton=tonDuc(r.dr);r.mk=marksDuc(r.dr);
      const z=j70(),pl0=z.pl;z.pl=pl0.filter(q=>q.a!=="me");Q.length=0;Q.push({act:1,t:"x",opts:P.o});const b=S.duc;const rr=roll;roll=()=>false;try{chooseM(P.o.indexOf(o))}finally{roll=rr;Q.length=0;z.pl=pl0}r.pick=Math.round(S.duc-b);
      const st={};for(const m of ["win","lose"]){S.duc=60;const d0=S.dead;const r0=roll,a0=window.aRoll;roll=()=>m==="win";window.aRoll=()=>m==="win";try{runAct(S,v,k)}catch(e){}finally{roll=r0;window.aRoll=a0;S.dead=d0}st[m]=Math.round(S.duc-60)}r.st=st;r.plotN=CDN("plot")}catch(e){r.err=String(e)}SP.push(r);break}}}
  /* R6 illBuy: face = illWayLine of an open route; tap = illBuy on that route (route not «maid» so no order roll) */
  {const r0=(typeof ILL_WAYS==="function"?ILL_WAYS():[]).find(r=>r!=="maid"&&r!=="ally");if(r0){const R0=IROUTE[r0];const k=R0.ks[0];road("R6 Mua đồ cấm ("+r0+")",illWayLine(r0),()=>{const rr=roll;roll=()=>true;try{illBuy(S,r0,k)}finally{roll=rr}},{dr:f=>kitParse(f)});
    /* R6b the illAsk dialog option of the same road (dilLine rows; the real pick chooseM = apply(fx bạc) + go) */
    S.duc=60;Q.length=0;try{illAsk(r0)}catch(e){}const M=Q[Q.length-1];const oi=M&&M.opts?M.opts.findIndex(x=>x.n&&x.n!=="Thôi"):-1;
    if(oi>=0){const o=M.opts[oi];Q.length=0;road("R6b Mua đồ cấm, thẻ chọn ("+r0+")",o.x,()=>{Q.length=0;Q.push(M);const rr=roll;roll=()=>true;try{chooseM(oi)}finally{roll=rr;Q.length=0}},{dr:()=>dilLine(o),dronly:1})}Q.length=0}}
  /* R7 flirt */
  {let m=null;try{m=(S.men||[]).find(x=>x&&x.alive)||(typeof menAll==="function"?menAll().find(x=>x&&x.alive):null)}catch(e){}if(m){const C=manCards(S,m,"vuon").find(x=>x.id4==="manFlirt");if(C)road("R7 Liếc mắt đưa tình",C.x,()=>{C.go(true)})}
   if(m){const k0={agTry,agSoft,roll};const R7={name:"R7b Liếc mắt đưa tình (runOpt win / lose)",sp:2};try{S.duc=60;S.place="vuon";const C=manCards(S,m,"vuon").find(x=>x.id4==="manFlirt");R7.dr=optLine(C);R7.rows=rowsOf(R7.dr).map(r=>r.l);R7.ton=tonDuc(R7.dr);R7.mk=marksDuc(R7.dr);R7.want=CDS("flirt");R7.mkTxt=markTxt(CDX("flirt")).replace(/−/g,"-");R7.kemV=(rowsOf(R7.dr).find(r=>r.l==="kèm")||{}).v||"";
     for(const w of [true,false]){S.duc=60;S.khac=99;S.place="vuon";const C2=manCards(S,m,"vuon").find(x=>x.id4==="manFlirt");agTry=()=>w;agSoft=()=>false;roll=()=>w;const d0=S.duc;try{runOpt(C2)}catch(e){R7.err=String(e)}finally{agTry=k0.agTry;agSoft=k0.agSoft;roll=k0.roll}R7[w?"win":"lose"]=Math.round(S.duc-d0)}}catch(e){R7.err=String(e)}SP.push(R7)}}
  /* R8 Nhận quà lén (jpet tsbPetGift src man) */
  {let m=null;try{m=(S.men||[]).find(x=>x&&x.alive)||(typeof menAll==="function"?menAll().find(x=>x&&x.alive):null)}catch(e){}const pk=Object.keys(PET||{})[0];if(m&&pk){let P=null;try{P=PEND.tsbPetGift({src:"man",m:m.id,t:pk})}catch(e){}const o=P&&P.o.find(x=>x.n==="Nhận");if(o)road("R8 Nhận quà lén",o.x,()=>{const rr=roll;roll=()=>true;try{o.go(true)}finally{roll=rr}},{dr:()=>dilLine(o)})}}
  /* R9 Bắt quỳ, vả miệng */
  {let s=null,v=null;for(const x of vs()){const y=(x.staff||[]).find(q=>q.role==="maid"&&!q.out);if(y){s=y;v=x;break}}if(s&&typeof mlHitBtns==="function"){const pb=pbtn;let L=[];pbtn=(a,n,x)=>({a,x});try{L=mlHitBtns(s,v,"")}finally{pbtn=pb}const bt=L.find(q=>/data-mlh="beat"/.test(q.a));
    if(bt)road("R9 Bắt quỳ, vả miệng",bt.x,()=>{mlHitDo(S,v,s,"beat")},{dr:f=>kitParse(f)})}}
  /* R14 (RV-D-35 F1) «Xin đồng minh»: illBuy(S,"ally") → the holder answers (jrcv illAlly: Đưa · Nhường lại · khéo từ chối · đem chuyện đi kể); deed + Đức only when the item is handed over */
  {const QN=()=>typeof queenP==="function"?queenP():null;const v=vs().find(x=>x!==QN())/* FIX-2: the holder is not the one told (rcvQ) */;const wk=Object.keys(WILL||{})[0];if(v&&wk){const ia=illAllies,rp=rcvPick;const R14={name:"R14 Xin đồng minh",sp:3,ans:[]};try{illAllies=p=>p===S?[v]:ia(p);
    for(const ix of [0,1,2,3]){S.duc=60;used=0/* the khắc of the day (j1 can) */;S.bac=Math.max(S.bac||0,2000);v.inv=(v.inv||[]).filter(e=>e.k!==wk);invAdd(v,{k:wk});Q.length=0;illAsk("ally");const M=Q[Q.length-1];const oi=M&&M.opts?M.opts.findIndex(x=>x.n&&x.n!=="Thôi"):-1;if(oi<0){R14.err="no option";break}
     const o=M.opts[oi];if(ix===0){R14.dr=dilLine(o);R14.face=T(o.x).slice(0,600);R14.mk=marksDuc(R14.dr);R14.ton=tonDuc(R14.dr);R14.want=markTxt(CDX("illbuy")).replace(/−/g,"-")}
     rcvPick=(t,a,O)=>O[ix];const q=QN(),e0=q?evG(q,S):0,cp0=deedCap(S);const w0=(S.wrongs||[]).length,i0=S.inv.filter(e=>e.k===wk).length,d0=S.duc;Q.length=0;Q.push(M);try{chooseM(oi)}catch(e){R14.err=String(e)}finally{rcvPick=rp;Q.length=0}
     R14.ans.push({dx:(S.wrongs||[]).slice(w0).map(d=>d.k+":"+String(d.x||"").slice(0,30)).join("|"),ix,got:S.inv.filter(e=>e.k===wk).length-i0,deeds:(S.wrongs||[]).slice(w0).filter(d=>d.k==="illbuy").length/* RV-D-35: the «lén mua» deed only (invAdd of the handed item writes its own «il» possession deed, no Đức) */,dDuc:Math.round(S.duc-d0),dk:CDS("illbuy"),q:!!q,ev:q?evG(q,S)-e0:0,cap:deedCap(S)-cp0/* the evidence room the tap opens (evA is capped by the deeds: no deed → no room on a clean record) */ /* FIX-2: the chứng cứ the told one really holds */})}}catch(e){R14.err=String(e)}finally{illAllies=ia;rcvPick=rp}SP.push(R14)}}
  /* R14c (law 1): an NPC asks HER (t===S): the card waits; the NPC's «lén mua» deed is written only when she hands the item over */
  {const a=vs()[1]||vs()[0];const wk=Object.keys(WILL||{})[0];if(a&&wk){const R={name:"R14c NPC xin đồ cấm của ngươi",sp:4};try{S.inv=(S.inv||[]).filter(e=>e.k!==wk);invAdd(S,{k:wk});Q.length=0;const IB=()=>(a.wrongs||[]).filter(d=>d.k==="illbuy").length/* the «lén mua» deed only (invAdd writes its own «il» possession deed) */;const w0=(a.wrongs||[]).length,ib0=IB();illBuy(a,"ally",wk,S)/* the real NPC road (jagacts4 p4IllCard / cx4: illBuy → jtruth wrapper → rcvAsk) */;R.ask=IB()-ib0;
    const P=PEND.rcvAsk({k:"illAlly",a:key(a),x:wk});const o=P&&P.o[0];if(o){o.go()}R.give=IB()-ib0-R.ask;R.dx=(a.wrongs||[]).slice(w0).map(d=>d.k+":"+String(d.x||"").slice(0,40)).join(" | ");R.got=(a.inv||[]).some(e=>e.k===wk);
    /* FIX-2 (RV-D-35 delta F1): she answers «đem chuyện đi kể» → the NPC asker's ask deed («xin đồ cấm», not «lén mua») and the told chứng cứ really lands */
    {const q=typeof queenP==="function"?queenP():null;S.inv=(S.inv||[]).filter(e=>e.k!==wk);invAdd(S,{k:wk});Q.length=0;illBuy(a,"ally",wk,S);const w1=(a.wrongs||[]).length,ib1=IB(),e1=q&&q!==a?evG(q,a):0,cp1=deedCap(a);const P2=PEND.rcvAsk({k:"illAlly",a:key(a),x:wk});const o2=P2&&(P2.o||[])[3]/* the 4th answer = rcvSabO «đem chuyện đi kể» (PEND.rcvAsk keeps the order, drops id) */;let r2="";if(o2){const l0=log;log=function(x){r2+=T(x);return l0.apply(this,arguments)};try{o2.go()}finally{log=l0}}R.tq=!!(q&&q!==a);R.tell=IB()-ib1;R.tellDx=(a.wrongs||[]).slice(w1).map(d=>d.k+":"+String(d.x||"").slice(0,40)).join(" | ");R.tellEv=R.tq?evG(q,a)-e1:0;R.tellCap=deedCap(a)-cp1;R.tellR=r2.slice(0,200);R.tellHas=!!o2}
   }catch(e){R.err=String(e)}Q.length=0;SP.push(R)}}
  /* R16 (FIX-2, RV-D-35 S5): every «Hại người» ACT face's deed Đức (actCSee) is clamped at her Đức = the real take (ducAdd stops at 0): Đức 0 → no piece, Đức 1 → −1 at most */
  {const R={name:"R16 actCSee clamp",sp:6,rows:[]};try{const s0=S.duc;for(const k of Object.keys(ACT||{})){const n=(typeof covDucSee==="function"?covDucSee(k):0)+(typeof covSureSee==="function"?covSureSee(k):0);if(!(n<0))continue;const c=ACT[k].c||{},c0=c.duc||0;if(c0<0)continue;
     for(const du of [0,1,60]){S.duc=du;const f=((actCSee(k,c)||{}).duc||0)-c0;R.rows.push({k,du,f,want:Math.max(n,-du)})}}S.duc=s0}catch(e){R.err=String(e)}SP.push(R)}
  /* R15 (RV-D-35 N3) the witness door (covWitOpts rows + covHint card): each tier's Đức = the hook's covDeedN, clamped at her Đức (0 → no piece) = the real drop of covWitDo.
     D-S6 (OD L2677, law 3 / 11): nhẹ / nặng write the deed on EVERY try → a SURE price: the row line «tốn: Đức …», the DRAWN row (optLine → kit rows) Tốn exact,
     the door CARD row (PEND.door wrapper, kit option field ton) Tốn exact — win AND lose take it; never a Đức mark (kèm / nhưng) on those tiers.
     vừa takes Đức only when she accepts → an outcome mark in the Kèm under Thành, never in Tốn (win Δ = covDeedSee, lose 0). */
  {const W=[];for(const v of vs()){try{W.push({p:{ref:v,kind:"rival",name:v.name},id:ledgerId(v)})}catch(e){}for(const sv2 of (v.staff||[]))if(sv2&&!sv2.out)W.push({p:{sid:sv2.sid,kind:"serv",name:sv2.name},id:"s"+sv2.sid})}
   const Wok=W.filter(w=>w.id&&covPerson(w.id));if(Wok.length>=12){const ws=S.wsee;const R={name:"R15 Đối phó nhân chứng",sp:5,rows:[]};let wi=0;
    /* the door card the tap opens (PEND.door «wit», jcover wrapper) for this witness standing alone on the stage */
    const card=(w,x)=>{const c0=curPeople;try{curPeople=window.curPeople=()=>[w.p];S.visit=S.visit||{people:[]};const P=PEND.door({i:0,k:"wit"});const o=((P&&P.o)||[]).find(q=>String(q.n||"").split(" · ")[0]===COVN[x]);return o?{ton:(o.ton&&o.ton.duc)||0,hint:String(o.hint||"")}:null}catch(e){return {err:String(e)}}finally{curPeople=window.curPeople=c0}};
    try{for(const du of [60,1,0]){for(const [x,k] of [["nhe","wthreat"],["nang","wkill"],["vua","wbribe"]])for(const win of [true,false]){if(x==="vua"&&du===1)continue;const w=Wok[wi++%Wok.length]/* a fresh witness each row: a silenced / dead one leaves the door */;if(!w||!covPerson(w.id))continue;const id=w.id;S.wsee={tt:[id]};S.duc=du;S.bac=Math.max(S.bac||0,2000);S.suc=Math.max(S.suc||0,80);
      const O=covWitOpts(w.p);const o=O.find(q=>q.cov===x);const h=covHint(x,id);const cd=card(w,x);
      const xs=T(o&&o.x||"");const fm=(xs.match(/(?:^|·\s*)tốn:\s*[^·]*Đức\s*(-\d+)/)||[])[1];const xk=/(?:kèm|thành):[^·]*Đức\s*-\d/.test(xs)&&!/(?:^|·\s*)tốn:/.test(xs);
      const hm=/Đức\s*[−-]/.test(T(h))/* a Đức piece (marks «Đức −−»), not a «Đức phi» in the witness name */;let dr="",drT=0,drM=[];try{dr=optLine(o);drT=tonDuc(dr);drM=marksDuc(dr)}catch(e){drT="ERR "+e}
      const want=CDS(k),d0=S.duc;const rr=roll;roll=()=>win;try{covWitDo(S,id,x,win)}catch(e){}finally{roll=rr}
      R.rows.push({du,x,win,face:fm?+fm:0,xk,hint:hm,drT,drM,card:cd&&cd.ton,cardH:cd?/Đức\s*[−-]/.test(T(cd.hint)):null,cErr:cd&&cd.err,real:Math.round(S.duc-d0),want})}}}catch(e){R.err=String(e)}finally{S.wsee=ws}SP.push(R)}}
  /* R11 clamp: Đức 1 and Đức 0 on Mua chuộc */
  for(const du of [1,0]){const s=sv();if(!s)continue;road(`R11 Đức ${du} (Mua chuộc)`,()=>{const B2=card15(s).find(b=>b.n==="Mua chuộc");return B2?B2.x:""},()=>{bribeServ(S,s)},{duc:du,dr:f=>kitParse(f)})}
  /* R12 illBuy, maid refuses: no deed, no Đức */
  {const k=(IROUTE.maid&&IROUTE.maid.ks||[])[0];if(k&&S.maid&&typeof stf2Ord==="function"){const o0=stf2Ord;stf2Ord=()=>"refuse";try{road("R12 Mua đồ cấm, cung nữ từ chối","",()=>{const pl=typeof PT==="object"?PT.landing:0;if(typeof PT==="object")PT.landing=1/* the walk lands (jptime §buy): the order is answered here */;try{return illBuy(S,"maid",k,null,1)}finally{if(typeof PT==="object")PT.landing=pl}})}finally{stf2Ord=o0}}}
  /* R10 BẤT KÍNH of the open talk: master at the same place and not greeted → piece; real oán / thiện cảm move by the same size */
  const et=[];{const s=sv();const m=s&&ownerOf(s);if(s&&m){const fresh=()=>{for(const k of ["opz","opa","agw","agc"])try{delete m[k]}catch(e){}};const kh=j95kh();const near=x=>{const p0=svtPlace;svtPlace=(p,at)=>at||"X";return()=>{svtPlace=p0}};
    for(const mode of ["near","greeted","far"]){const S0=svtPlace;svtPlace=mode!=="far"?(p,at)=>at||"place-1":(p,at)=>p===S?"place-1":"place-2"/* far: the master stands elsewhere */;try{S.svtG=null;fresh();if(mode==="greeted")svtMet(S,m);
      const face15=(card15(s).find(b=>b.n==="Hỏi chuyện")||{}).x||"";const d=document.createElement("div");d.innerHTML=staffHTML();const b10=d.querySelector(`button[data-sv="hoi2"][data-sid="${s.sid}"]`);
      const f0=aff(m,S),o0=oan(m,S);const rr=roll;roll=()=>false/* the servant does not refuse… and no leak / witness */;s.svtK=null;let txt="";try{txt=svTalk(S,s,false)}finally{roll=rr}
      et.push({mode,f15:T(face15),f10:b10?T(b10.innerHTML):"",dAff:Math.round(aff(m,S)-f0),dOan:Math.round(oan(m,S)-o0),txt:T(txt).slice(0,140),mk:(()=>{try{const q=T(face15).match(/oán ta\s*\+?(\d+)/);const D=aff(m,S)-f0,O=oan(m,S)-o0;return q?{f:markTxt("oán ta +"+q[1]),r:markTxt("oán ta +"+Math.round(O))}:null}catch(e){return null}})()})}finally{svtPlace=S0}}}}
  return{out,et,fam1,SP,duc:BAL.charge.cover.duc}});
 for(const r of R.out){if(r.skip){console.log('skip '+r.name+': '+r.skip);continue}
  /* R6: the road's own Đức (j83 ducIllBuy) is taken beside the hook on the same try → the face prints the sum = the whole change */
  /* every road = the whole S.duc change of the tap (R6: its own ducIllBuy + the deed Đức, one sum on the face) */
  const want=r.whole;if(r.dronly){continue}ok(!r.err&&r.fd===want,`${r.name}: face Đức ${r.fd} · hook took ${r.hook} · S.duc Δ ${r.whole} · deeds ${r.deeds}${r.err?" ERR "+r.err:""} | ${r.face.slice(0,150)}`);
  if(r.oanSized!=null)ok(r.oanSized,`R13 ${r.name}: «Kèm … oán ta» carries its size`)}
 /* EV-FACE-SVT-FIX (RV-D-35 F2): a SURE Đức stands in the DRAWN Tốn row, exact, and never as marks elsewhere */
 for(const r of R.out.filter(r=>!r.skip&&r.drT!=null))ok(r.drT===r.whole&&!r.drM.length,`${r.name} DRAWN: Tốn Đức ${r.drT} = real ${r.whole} · Đức marks outside Tốn: ${r.drM.join(",")||"none"}`);
 for(const r of R.SP){if(r.sp===1){ok(!r.err&&r.pick===r.plotN,`${r.name}: the real PICK (chooseM) takes only the plot deed's Đức: ${r.pick} = covDeedN plot ${r.plotN}${r.err?" ERR "+r.err:""}`);
   ok(!r.err&&r.st&&r.st.win===r.st.lose&&r.ton===r.pick+r.st.win&&!r.mk.length,`${r.name} DRAWN Tốn Đức ${r.ton} = pick ${r.pick} + strike ${r.st&&r.st.win} (win ${r.st&&r.st.win} / lose ${r.st&&r.st.lose}) · marks outside Tốn: ${(r.mk||[]).join(",")||"none"}`)}
  if(r.sp===2){const RW=r.rows||[],ki=RW.indexOf("kèm"),hi=RW.indexOf("hỏng"),ti=RW.indexOf("thành");
   ok(!r.err&&r.win===r.want&&r.lose===0&&r.ton===0,`${r.name}: win Δ ${r.win} = covDeedSee ${r.want} · lose Δ ${r.lose} (0) · Tốn Đức ${r.ton} (0: not a sure cost)`);
   ok(ti>=0&&ki>ti&&(hi<0||ki<hi)&&String(r.kemV||"").replace(/−/g,"-").includes(r.mkTxt),`${r.name} DRAWN: «${r.mkTxt}» in the Kèm under Thành (rows ${(r.rows||[]).join(" > ")}) · kèm «${String(r.kemV||"").slice(0,80)}»`)}
 if(r.sp===6){ok(!r.err&&r.rows.length>=3,`${r.name}: ${r.rows.length/3} acts${r.err?" ERR "+r.err:""}`);const bad=r.rows.filter(x=>x.f!==x.want);ok(!bad.length,`${r.name}: face Đức = real take at Đức 0 / 1 / 60 · bad ${bad.length} ${bad.slice(0,4).map(x=>x.k+"@"+x.du+":"+x.f+"≠"+x.want).join(" ")}`)}
 if(r.sp===4){ok(!r.err&&r.ask===0&&r.give===1&&r.got,`${r.name}: deed at the ask ${r.ask} (0) · deed when she hands it over ${r.give} (1) · item with the NPC ${r.got} ${r.dx||""}${r.err?" ERR "+r.err:""}`)}
 if(r.sp===4){ok(!r.err&&r.tellHas&&r.tq&&r.tell===1&&/xin đồ cấm/.test(r.tellDx)&&!/lén mua/.test(r.tellDx)&&r.tellEv>0&&r.tellCap>=1,`${r.name} «đem chuyện đi kể» (FIX-2): ask deed ${r.tell} (1) «${r.tellDx}» · evidence room +${r.tellCap} (≥1) · the told one holds chứng cứ +${r.tellEv} (>0) · line «${r.tellR}»${r.err?" ERR "+r.err:""}`)}
  if(r.sp===5){ok(!r.err&&r.rows.length>=14,`${r.name}: ${r.rows.length} rows (nhẹ / nặng / vừa × Đức 60 / 1 / 0 × win / lose)${r.err?" ERR "+r.err:""}`);
   for(const x of r.rows){const tag=`${r.name} ${x.x} at Đức ${x.du} ${x.win?"win":"lose"}`;
    if(x.x!=="vua"){ok(x.real===x.want&&x.face===x.real&&x.drT===x.real&&!x.drM.length&&x.card===x.real&&!x.hint&&!x.cardH&&!x.cErr,`${tag}: real ${x.real} (want ${x.want}) · line tốn ${x.face} · DRAWN Tốn ${x.drT} · card Tốn ${x.card} · marks: drawn ${x.drM.join(",")||"none"} / hint ${x.hint} / card hint ${x.cardH}${x.cErr?" ERR "+x.cErr:""}`)}
    else{ok(x.real===(x.win?x.want:0)&&x.drT===0&&x.card===0&&x.hint===(x.want!==0)&&(x.want===0||x.drM.includes("kèm")),`${tag}: real ${x.real} (want ${x.win?x.want:0}) · DRAWN Tốn ${x.drT} (0) · card Tốn ${x.card} (0) · outcome mark: drawn ${x.drM.join(",")||"none"} / hint ${x.hint}`)}}}
  if(r.sp===3){ok(!r.err&&r.ans.length===4,`${r.name}: 4 answers tapped${r.err?" ERR "+r.err:""}`);
   for(const a of r.ans.filter(a=>a.ix===3))ok(a.q&&a.deeds===1&&/xin đồ cấm/.test(a.dx)&&!/lén mua/.test(a.dx)&&a.dDuc===a.dk&&a.ev>0&&a.cap>=1,`${r.name} answer «đem chuyện đi kể» (FIX-2): the ASK deed ${a.deeds} (1) «${a.dx}» · Đức Δ ${a.dDuc} (want ${a.dk}) · evidence room +${a.cap} (≥1) · the told one holds chứng cứ +${a.ev} (>0; told one present ${a.q})`);
   for(const a of r.ans.filter(a=>a.ix!==3)){const gave=a.got>0;ok(gave?(a.deeds===1&&a.dDuc===a.dk):(a.deeds===0&&a.dDuc===0),`${r.name} answer ${["Đưa","Nhường lại","khéo từ chối","đem chuyện đi kể"][a.ix]}: item ${a.got>0?"handed over":"kept"} · deeds ${a.deeds} ${a.dx} · Đức Δ ${a.dDuc} (want ${gave?a.dk:0})`)}
   ok(r.face&&r.face.replace(/−/g,"-").split(r.want).length>=3&&/đi kể[^·]*chứng cứ của ngươi/.test(r.face),`${r.name} face (FIX-2): the «kể» answer names the told chứng cứ + the ask deed Đức «${r.want}» too | ${r.face}`);
   ok(r.face&&r.face.replace(/−/g,"-").includes(r.want)&&r.ton===0,`${r.name} face: the deed Đức as an outcome of «đưa» («${r.want}»), Tốn Đức ${r.ton} | ${r.face}`)}}
 const ex=n=>R.out.some(r=>r.name.startsWith(n)&&!r.skip);
 for(const n of ["R2 ","R3 ","R4 ","R6 ","R6b ","R7 ","R8 ","R9 ","R11 ","R12 "])ok(ex(n),`road ${n.trim()} ran`);
 for(const n of ["R5 ","R7b ","R14 ","R14c ","R15 ","R16 "])ok(R.SP.some(r=>r.name.startsWith(n)),`road ${n.trim()} ran`);
 {const r=R.out.find(x=>/^R12 /.test(x.name));ok(r&&r.deeds>=1,`R12 the refused order reached the deed wrapper (deeds written ${r&&r.deeds}, kept ${r&&r.hook})`)}
 for(const e of R.et){const pc=/bất kính/.test(e.f15),p10=/bất kính/.test(e.f10);const real=e.dOan!==0||e.dAff!==0;
  ok(pc===p10&&pc===(e.mode==="near")&&real===(e.mode==="near"),`R10 Hỏi chuyện [${e.mode}]: piece j15 ${pc} j10 ${p10} · real oán ${e.dOan} thiện cảm ${e.dAff} | ${e.f15.slice(0,170)}`);
  if(e.mode==="near"){const m1=e.f15.match(/quý ta\s*(-?\d+)/),m2=e.f15.match(/oán ta\s*\+?(\d+)(?:\s*đến\s*\+?(\d+))?/);
   ok(m1&&+m1[1]===e.dAff,`R10 thiện cảm face ${m1&&m1[1]} = real ${e.dAff}`);/* the kèm row draws oán as marks (OD 26/11 ~21:55Z, L2677): the drawn band of the face = the band of the real rise (the exact number is pvOan's,
     whose rounding order is fixed on review/ev-face-rescan-b-rv31 — RV-D-25 r2 FAIL 2) */
   ok(m2&&((e.dOan>=+m2[1]&&e.dOan<=+(m2[2]||m2[1]))||(e.mk&&e.mk.f===e.mk.r)),`R10 oán face ${m2&&m2[0]} holds real ${e.dOan} (drawn ${e.mk&&e.mk.f} / real ${e.mk&&e.mk.r})`)}}
 ok(!perr.length,`page errors ${perr.length} ${perr.slice(0,2).join(' | ')}`);
 console.log(fail?`DEED-DUC-FACE FAIL ${fail}`:'DEED-DUC-FACE PASS');await b.close();srv.close();process.exit(fail?1:0)})();
