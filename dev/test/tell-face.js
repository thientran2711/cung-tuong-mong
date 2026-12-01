/* TELL-FACE (EV-FACE-B-FIX for RV-D-25, law 3 «every real result on the face before the tap and in the after-tap line» + law 6 + law 11):
   the whole family «a refused servant tells her master» (every road whose refusal runs jagknow spyLearn: master's thiện cảm −aff AND oán
   +BAL.ag.know.tm.learn.oan, + the chứng cứ the road adds). For each road the test forces the refusal AND the tell, runs the REAL code path, and checks:
   (a) FACE before the tap names thiện cảm AND oán (and chứng cứ where the road adds one); the face's thiện cảm number = the real change; the real oán
       rise lies inside the face's oán range;
   (b) the AFTER-tap line names the real thiện cảm AND oán change (and chứng cứ), number for number.
   Roads: R1 «Tai mắt: ngỏ lời» (tmRiskAdd on any card → tmTry → tmRefuse), R2 «Cài tai mắt» (jagacts3 P3C.eyes → tmNo), R3 «Dọa tố đối thực» (j10
   threatServ → tmRefuse; face j15 / j10), R4 «Mua chuộc» (jsgame sgJob serv → bribeServ → jagstf2 «Từ chối, bẩm chủ» → spyLearn), R5 j7 «Thử lòng trước»,
   R6 j70 «Bày mưu: mua cung nữ …» (acc tsv → newPlot70 refusal → evA + spyLearn), + a source check of the face sites that need a person card (j15 / j10 / j7 / j70).
   EV-FACE-B-FIX-2: R3a = the DEFAULT «black» road at runtime (drawn j15 + j10 faces, odds = measured share, Mặc kệ missed / kept taps), R5 runtime.
   node dev/test/tell-face.js [index.html] ; LIVE (no oán on any of these faces) must FAIL. */
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..');const FILE=process.argv[2]||'index.html';
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p==='/')p='/'+FILE;const f=path.join(ROOT,p);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}fs.createReadStream(f).pipe(r)});
let fail=0;const ok=(c,m)=>{if(!c)fail++;console.log((c?'ok   ':'FAIL ')+m)};
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const b=await chromium.launch();const g=await b.newPage({viewport:process.env.VP==='ipad'?{width:1180,height:820}:{width:755,height:1000}})/* VP=ipad: iPad landscape 1180x820, else Fold 755x1000 (law 12) */;
 const perr=[];g.on('pageerror',e=>perr.push(String(e.message||e)));
 await g.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
 await g.goto(`http://127.0.0.1:${srv.address().port}/`);await g.waitForFunction(()=>typeof start==='function'&&typeof spyLearn==='function'&&typeof tmRefuse==='function',null,{timeout:120000});
 const R=await g.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById("title").hidden=true;
  for(let i=0;i<12;i++){try{nlNew()}catch(e){}start();if(!isSrv()&&liveRivals(true).filter(v=>v.alive&&!v.out&&(v.staff||[]).length>=2).length>=2)break}
  const T=s=>String(s||"").replace(/<[^>]+>/g,"").replace(/−/g,"-");
  const LOG=[];const l0=log;log=function(x){LOG.push(T(x));return l0.apply(this,arguments)};
  const out=[];const keep={roll,agTry,agSoft};
  const nw=npcWhy;/* only the TELL is forced (tmRefuse's «tmTell» choice); every other roll stays the game's own */
  const force=()=>{agTry=()=>false;agSoft=()=>false;npcWhy=function(k,c,f){return k==="tmTell"?true:nw.apply(this,arguments)}};
  const unforce=()=>{roll=keep.roll;agTry=keep.agTry;agSoft=keep.agSoft;npcWhy=nw};
  /* a fresh day for the master (joanpace daily caps opz / opa): each road is read on its own, as a player meets it */
  const fresh=m=>{for(const k of ["opz","opa","agw","agc"])try{delete m[k]}catch(e){}};
  const masters=()=>liveRivals(true).filter(v=>v.alive&&!v.out&&(v.staff||[]).filter(s=>s.spyFor==null).length);
  const servOf=m=>(m.staff||[]).find(s=>s.spyFor==null&&!s.out);
  /* one road: face text, real run, after line, deltas */
  const road=(name,face,run,m)=>{fresh(m);const r={name};try{if(typeof face==="function")face=face();r.face=T(face);const f0=aff(m,S),o0=oan(m,S),e0=typeof evG==="function"?evG(m,S):0;LOG.length=0;force();let a="";try{a=T(run()||"")}finally{unforce()}
    r.after=(a+" "+LOG.join(" ")).trim();r.d=Math.round(aff(m,S)-f0);r.n=Math.round(oan(m,S)-o0);r.e=typeof evG==="function"?Math.round(evG(m,S)-e0):0;r.m=NM(m)}catch(e){r.err=String(e&&e.message||e)}out.push(r)};
  let M=masters();
  /* R1 «Tai mắt: ngỏ lời n người» — any card face holding the promise (the one showModal pass) → tmTry → tmRefuse */
  {const m=M[0];const s=servOf(m);/* only her as candidate: the asked one is s */const cands=tmCands;tmCands=()=>[s];
   road("R1 Tai mắt: ngỏ lời",()=>(typeof tmRiskAdd==="function"?tmRiskAdd:x=>x)("thành: Tai mắt: ngỏ lời 1 người"),()=>{tmTry(S,"gain");return""},m);tmCands=cands}
  M=masters();
  /* R2 «Cài tai mắt» (jagacts3 P3C.eyes) — face x, fail → tmNo */
  {const s=tmBest(S);const m=s&&ownerOf(s);if(m){S.bac=Math.max(S.bac||0,999);let A;road("R2 Cài tai mắt",()=>(A=P3C.eyes(S)).x,()=>A.fail(),m)}}
  M=masters();
  /* R3 «Dọa tố đối thực» (j10 threatServ) — face = the j15 card's text (source-checked below), live string = tellMarks(owner) */
  {const m=M[1]||M[0];const s=servOf(m);if(s){s.lover=s.lover||"x";
   /* live: the servant's own choice (jagacts3 p3Cnv «black») — nobody tells her master about HER → the face must claim no tell (law 6) */
   const own=typeof p3CnvOn==="function"&&p3CnvOn(s);

   /* the tmRefuse road (servant's own choice off) */
   const pc=p3CnvOn;p3CnvOn=()=>false;try{road("R3b Dọa tố đối thực (tmRefuse road)",()=>`hỏng: ${s.name} không chịu, có thể bẩm lại với chủ${typeof doaTellX==="function"?doaTellX(s):""}`,()=>threatServ(S,s),m)}finally{p3CnvOn=pc}
   /* R3a on ANOTHER servant (R3b's tap leaves its own marks on s: oán, memory) */
   {const s3=(m.staff||[]).find(x=>x!==s&&x.spyFor==null&&!x.out)||(masters().find(v=>v!==m)||{staff:[]}).staff.find(x=>x.spyFor==null&&!x.out);if(s3){const s=s3,m=ownerOf(s3);s.lover=s.lover||"x";const own=typeof p3CnvOn==="function"&&p3CnvOn(s);
   /* EV-FACE-B-FIX-2 R3a RUNTIME (RV-D-25 r2 FAIL 1): the DRAWN faces of the default game (j15 person card via staffTabHTML + j10 Cung nhân list staffHTML),
      then the real tap (threatServ, the jagacts3 «black» road) with the servant's pick forced to «Mặc kệ» and its roll missed / kept, and unforced picks
      (the face's odds = the real share of «Nghe lời») */
   const r3={name:"R3a Dọa tố (default road: servant's own choice)",own,black:1};try{S.knowDT=(S.knowDT||[]).filter(x=>x!==s.sid).concat([s.sid]);
    /* j15's card acts are moved onto the person's stage pop-up (jamove ACT-MOVE: the captured card → amBtnsOf → the kit hand reads its raw string) */
    let f15="";try{const q0=S.logSeq;S.logSeq=(S.logSeq||0)+1e6/* a fresh stamp: jamove's memo must re-read the card after knowDT changed */;let B;try{B=amOldBtns({kind:"serv",sid:s.sid,name:s.name}).find(b=>b.n==="Dọa tố đối thực")}finally{S.logSeq=q0}
     if(B){r3.x15=T(B.x);f15=T(typeof kitParse==="function"?kitParse(B.x).replace(/<\/(div|span|b|i)>/g," "):B.x).replace(/\s+/g," ")}}catch(e){f15="err "+e.message}
    const d10=document.createElement("div");d10.innerHTML=staffHTML();const b10=d10.querySelector(`button[data-sv="doa"][data-sid="${s.sid}"]`);const vf=x=>{try{return typeof VP==="object"&&VP.fix?VP.fix(x):x}catch(e){return x}}/* RV-D-31: the DRAWN words (j84 VP.fix runs on the page text: «Chủ tin» → «Ta tin cậy» outside maid mode) */;r3.f15=vf(f15);r3.f10=vf(b10?T(b10.innerHTML):"");
    r3.share=typeof doaOdds==="function"?doaOdds(s):null;r3.word=r3.share!=null?word(r3.share):"";
    const O=cnvBlackOpts(s,S,m);let ob=0;const N=1500;for(let i=0;i<N;i++){if(stf2Pick(s,O,"probe").id==="obey")ob++}r3.emp=Math.round(100*ob/N);
    const tapIgn=miss=>{const pk=window.mindPick,at=agTry,f0=aff(m,S),o0=oan(m,S),l0=+s.loyal||0,kd=(m.knowDT||[]).slice(),sp=s.spyFor,out0=s.out;fresh(m);
     mindPick=(L,x)=>{const t=L.find(y=>y[0]&&y[0].id==="ignore");return t?t[0]:pk(L,x)};agTry=o=>!miss;let a="";
     try{LOG.length=0;a=T(threatServ(S,s)||"")+" "+LOG.join(" ")}finally{mindPick=pk;agTry=at}
     const R={after:(x=>{try{return typeof VP==="object"&&VP.fix?VP.fix(x):x}catch(e){return x}})(a.trim()),d:Math.round(aff(m,S)-f0),n:Math.round(oan(m,S)-o0),dl:Math.round((+s.loyal||0)-l0),kn:(m.knowDT||[]).includes(s.sid),spy:s.spyFor,tgk:!!s.out&&!out0};
     m.knowDT=kd;s.loyal=l0;s.spyFor=sp;if(!out0&&s.out){s.out=out0}return R};
    /* RV-D-31: the Chủ tin piece = the real drop at a low Chủ tin (stfAp clamps at 0): Chủ tin 0 → no piece, 4 → −4 */
    {const l00=s.loyal,rl=roll;try{roll=()=>false/* the Tân Giả khố roll held off: an exiled servant leaves the house and the next probe reads another road */;r3.lo=[0,4].map(v=>{s.loyal=v;const bk=doaBlack(s),f=T(doaFailX(s));const mm=f.match(/thiện cảm với .+? -(\d+)/);const R=tapIgn(true);return{v,black:bk,face:mm?-mm[1]:0,real:R.dl}})}finally{s.loyal=l00;roll=rl}}
    r3.kept=tapIgn(false);r3.miss=tapIgn(true);}catch(e){r3.err=String(e&&e.stack||e).slice(0,300)}out.push(r3);}}}}
  M=masters();
  /* R4 «Mua chuộc» (jsgame sgJob serv line → bribeServ → stf2 «Từ chối, bẩm chủ») */
  {const m=M[0];const s=servOf(m);if(s){S.bac=Math.max(S.bac||0,999);const J=sgJob({j:"serv",sid:s.sid});
   const pk=window.mindPick;mindPick=(L,x)=>{const t=L.find(y=>y[0]&&y[0].id==="tell");return t?t[0]:pk(L,x)};
   try{road("R4 Mua chuộc",()=>J?J.line("Có cơ"):"",()=>bribeServ(S,s),m)}finally{mindPick=pk}}}
  /* R5 j7 «Thử lòng trước» (EV-FACE-B-FIX-2: RUNTIME, was source-only) — the event card PEND.eunuch for a real servant of another palace, his roll missed */
  {const m=masters()[0];const s=servOf(m);if(s&&PEND.eunuch){let op=null;const card=()=>{const c=PEND.eunuch({sid:s.sid,o:50});op=c&&c.o.find(o=>o.n==="Thử lòng trước");return op?op.x:""};card();
   if(op){const D0=S.danh;road("R5 j7 Thử lòng trước",card/* read after road()'s fresh day */,()=>{const r0=roll;roll=()=>false;try{op.go()}finally{roll=r0}return""},m);const L=out[out.length-1];L.dn=Math.round(S.danh-D0);L.fdn=(L.face.match(/Danh (-\d+)/)||[])[1]}
   else out.push({name:"R5 j7 Thử lòng trước",err:"no card / option"})}}
  /* R6 j70 «Bày mưu: mua cung nữ …» (acc tsv) — face piece, newPlot70 refusal → ownfail card text */
  {const v=masters().find(x=>(x.staff||[]).length);let mk=null,rr=null;for(const k in M70){const r=M70[k].R.find(y=>y.acc==="tsv");if(r){mk=k;rr=r;break}}
   if(v&&rr){const face=()=>typeof tellMarks==="function"?`người ấy có thể không nhận mà kể với chủ: ${tellMarks(v,null,BAL.eff.j70.evNewPlot70)}`:"";let p=null;
    road("R6 j70 mua cung nữ",face,()=>{const tm=tmOdds;tmOdds=()=>5;try{p=newPlot70(S,v,mk,rr.id,"own")}finally{tmOdds=tm}let t="";
      try{if(p&&p.pend==="ownfail"){const d=PEND.j70({id:p.id,s:"ownfail"});t=d&&d.t||""}}catch(e){t="err "+e.message}return t},v)}}
  /* R7 (EV-FACE-B-FIX-2, the R4 / R6 flake made deterministic): the face's oán (tellMarks → pvOan own) vs the real spyLearn rise, every living master ×
     a sweep of the oán carry (x.spc «oan:me», the fraction oanAdd's pace keeps between rises) — the old preview rounded n × nết before the pace (±1) */
  {const R7={name:"R7 oán face = real over carries",r7:1,n:0,bad:[]};for(const m of liveRivals(true).filter(v=>v.alive&&!v.out)){for(const c of [-.49,-.3,-.1,0,.1,.3,.49]){fresh(m);m.spc=m.spc||{};m.spc["oan:me"]=c;
    const f=T(typeof tellMarks==="function"?tellMarks(m):"");const mm=f.match(/oán ngươi \+(\d+)(?: đến \+(\d+))?/);const o0=oan(m,S);spyLearn(m,S);const d=Math.round(oan(m,S)-o0);R7.n++;
    if(!mm?d!==0:(d<+mm[1]||d>+(mm[2]||mm[1])))R7.bad.push(`${NM(m)} carry ${c}: face «${mm?mm[0]:"none"}» real +${d}`)}}out.push(R7)}
  /* R8 (RV-D-31): the daily cap half of pvOan own (joanpace opUpSee) — R7 runs on a fresh day only, so a preview that ignored BAL.oanPace.day passed it
     (reviewer mutation «opUpSee returns s» = PASS). Every living master × oán already gained today (opz «me» [day, used, buổi, 0]) × 3 carries. */
  {const R8={name:"R8 oán face = real under the daily cap",r8:1,n:0,cut:0,bad:[]};const D=BAL.oanPace.day;for(const m of liveRivals(true).filter(v=>v.alive&&!v.out)){for(const u of [0,D/2,D-9,D-6,D-3,D-1.5,D-.5,D])for(const c of [-.3,0,.3]){fresh(m);const [w,b]=opNow();m.opz={me:[w,u,b,0]};m.spc=m.spc||{};m.spc["oan:me"]=c;
    const f=T(typeof tellMarks==="function"?tellMarks(m):"");const mm=f.match(/oán ngươi \+(\d+)(?: đến \+(\d+))?/);const o0=oan(m,S);spyLearn(m,S);const d=Math.round(oan(m,S)-o0);R8.n++;if(mm&&+mm[1]<BAL.ag.know.tm.learn.oan)R8.cut++;
    if(!mm?d!==0:(d<+mm[1]||d>+(mm[2]||mm[1])))R8.bad.push(`${NM(m)} used ${u} carry ${c}: face «${mm?mm[0]:"none"}» real +${d}`)}}out.push(R8)}
  return {out,stf2:stf2On()}});
 const num=(s,re)=>{const m=String(s||"").match(re);return m?+m[1]:null};
 for(const r of R.out){console.log(JSON.stringify(r).slice(0,900));
  if(r.err){ok(false,`${r.name}: ran (${r.err})`);continue}
  if(r.r8){ok(r.n>=40&&r.cut>0&&!r.bad.length,`${r.name}: ${r.n} tells (${r.cut} below the base step), ${r.bad.length} off${r.bad.length?" — "+r.bad.slice(0,4).join(" | "):""}`);continue}
  if(r.r7){ok(r.n>=20&&!r.bad.length,`${r.name}: ${r.n} tells, ${r.bad.length} off${r.bad.length?" — "+r.bad.slice(0,4).join(" | "):""}`);continue}
  if(r.black&&r.lo)for(const q of r.lo)ok(q.black&&q.face===q.real,`${r.name}: Chủ tin ${q.v} (black road ${q.black}) — face Chủ tin ${q.face} = real ${q.real} (RV-D-31)`);
  if(r.black){/* the default road: no tell about HER on any drawn face; «Mặc kệ» named with its real outcome; odds = the real share; tap = face */
   ok(r.own,`${r.name}: the servants' own choice is ON in a fresh game (${r.own})`);
   for(const [n,f] of [["j15 person card",r.f15],["j10 Cung nhân list",r.f10]]){ok(!!f,`${r.name}: ${n} face drawn («${(f||"").slice(-260)}»)`);
    ok(f&&!/bẩm lại với chủ/.test(f),`${r.name}: ${n} promises no tell to her master`);
    ok(f&&/mặc kệ/.test(f)&&/thiện cảm với .+? (-\d+|[−-]+)/.test(f)&&!/Ta tin cậy|Chủ tin/.test(f)&&/Tân Giả khố/.test(f),`${r.name}: ${n} names «Mặc kệ» and its real outcome (thiện cảm với <chủ> as drawn, never «Ta tin cậy», Tân Giả khố)`);
    ok(f&&f.includes(r.word),`${r.name}: ${n} odds word «${r.word}» (share ${r.share}) on the face`)}
   ok(Math.abs(r.share-r.emp)<=6,`${r.name}: face odds = the real «Nghe lời» share (face ${r.share}, measured ${r.emp} of 1500 picks)`);
   const fc=+((r.x15||"").match(/thiện cảm với .+? (-\d+)/)||[])[1];
   ok(r.miss&&r.miss.d===0&&r.miss.n===0,`${r.name}: Mặc kệ missed — nothing told about HER (her master thiện cảm ${r.miss&&r.miss.d}, oán ${r.miss&&r.miss.n})`);
   ok(r.miss&&r.miss.kn&&r.miss.dl===fc,`${r.name}: Mặc kệ missed — her master learns the servant's affair, servant thiện cảm với her master ${r.miss&&r.miss.dl} = face ${fc}`);
   ok(r.miss&&new RegExp("thiện cảm với .+? "+r.miss.dl).test(r.miss.after)&&!/Ta tin cậy|Chủ tin/.test(r.miss.after),`${r.name}: after-line names it («${r.miss&&r.miss.after.slice(0,200)}»)`);
   ok(r.kept&&r.kept.d===0&&r.kept.n===0&&!r.kept.kn&&r.kept.dl===0&&/không ai nói ra/.test(r.kept.after),`${r.name}: Mặc kệ kept — nobody speaks («${r.kept&&r.kept.after.slice(0,160)}»)`);continue}
  ok(/thiện cảm/.test(r.face)&&/oán/.test(r.face),`${r.name}: face names thiện cảm AND oán («${r.face.slice(-140)}»)`);
  ok(r.d<0||r.n>0,`${r.name}: the tell really happened (thiện cảm ${r.d}, oán ${r.n}, chứng cứ ${r.e})`);
  const fd=num(r.face,/thiện cảm (-\d+)(?! đến)/);ok(fd===r.d||r.d===0,`${r.name}: face thiện cảm ${fd} = real ${r.d}`);
  const fo=r.face.match(/oán ngươi \+(\d+)(?: đến \+(\d+))?/);const lo=fo?+fo[1]:null,hi=fo?+(fo[2]||fo[1]):null;
  ok(fo&&(r.n===0||(r.n>=lo&&r.n<=hi)),`${r.name}: real oán +${r.n} inside the face's oán +${lo}…+${hi}`);
  if(r.fdn!=null||r.dn!=null)ok(+r.fdn===r.dn,`${r.name}: face Danh ${r.fdn} = real ${r.dn}`);
  if(r.e)ok(/chứng cứ/.test(r.face),`${r.name}: face names the chứng cứ the road adds (+${r.e})`);
  const ad=num(r.after,/thiện cảm (-\d+)/),an=num(r.after,/oán (?:ngươi )?\+(\d+)/);
  ok((r.d===0||ad===r.d)&&(r.n===0||an===r.n),`${r.name}: after-tap line names the real change thiện cảm ${r.d} (${ad}) / oán +${r.n} (${an}) — «${r.after.slice(0,220)}»`)}
 ok(R.out.length>=7,`${R.out.length} roads run`);
 /* source check: the face sites that need a person card / an event draw carry the shared piece (tellMarks / bribeTellX) */
 const src=f=>fs.readFileSync(path.join(ROOT,'dev/build',f),'utf8');
 const SC=[["j15.js",/có thể mách chủ\$\{typeof bribeTellX/,"j15 Mua chuộc"],["j15.js",/hỏng: \$\{typeof doaFailX/,"j15 Dọa tố (one face, doaFailX)"],["j10.js",/hỏng: có thể mách chủ: "\+bribeTellX/,"j10 list Mua chuộc"],["j10.js",/hỏng: "\+doaFailX\(s\)/,"j10 list Dọa tố (one face, doaFailX)"],
  ["j7.js",/biết chuyện: \$\{typeof tellMarks/,"j7 Thử lòng trước face"],["j7.js",/đi bán\$\{typeof spyToldTxt/,"j7 Thử lòng trước after"],["j70.js",/kể với chủ: \$\{tellMarks\(v/,"j70 tsv face"],["j70.js",/p\.tld\[2\]/,"j70 ownfail after"],
  ["jagacts3.js",/mách chủ: \$\{typeof tellMarks/,"jagacts3 Cài tai mắt"],["jsgame.js",/mách chủ: \$\{typeof bribeTellX/,"jsgame Mua chuộc"],["jagstf2.js",/mách chủ\$\{typeof spyToldTxt/,"jagstf2 bribe tell after"],["j29.js",/mách chủ\$\{typeof spyToldTxt/,"j29 bribe tell after"]];
 for(const [f,re,n] of SC)ok(re.test(src(f)),`source: ${n} (${f})`);
 ok(!perr.length,'0 page errors '+perr.slice(0,2).join(' | '));
 await b.close();srv.close();console.log(fail?`tell-face: FAIL ${fail}`:'tell-face: PASS');process.exit(fail?1:0)})();
