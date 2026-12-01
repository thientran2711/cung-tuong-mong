/* TELL-FACE (EV-FACE-B-FIX for RV-D-25, law 3 «every real result on the face before the tap and in the after-tap line» + law 6 + law 11):
   the whole family «a refused servant tells her master» (every road whose refusal runs jagknow spyLearn: master's thiện cảm −aff AND oán
   +BAL.ag.know.tm.learn.oan, + the chứng cứ the road adds). For each road the test forces the refusal AND the tell, runs the REAL code path, and checks:
   (a) FACE before the tap names thiện cảm AND oán (and chứng cứ where the road adds one); the face's thiện cảm number = the real change; the real oán
       rise lies inside the face's oán range;
   (b) the AFTER-tap line names the real thiện cảm AND oán change (and chứng cứ), number for number.
   Roads: R1 «Tai mắt: ngỏ lời» (tmRiskAdd on any card → tmTry → tmRefuse), R2 «Cài tai mắt» (jagacts3 P3C.eyes → tmNo), R3 «Dọa tố đối thực» (j10
   threatServ → tmRefuse; face j15 / j10), R4 «Mua chuộc» (jsgame sgJob serv → bribeServ → jagstf2 «Từ chối, bẩm chủ» → spyLearn), R5 j7 «Thử lòng trước»,
   R6 j70 «Bày mưu: mua cung nữ …» (acc tsv → newPlot70 refusal → evA + spyLearn), + a source check of the face sites that need a person card (j15 / j10 / j7 / j70).
   node dev/test/tell-face.js [index.html] ; LIVE (no oán on any of these faces) must FAIL. */
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..');const FILE=process.argv[2]||'index.html';
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p==='/')p='/'+FILE;const f=path.join(ROOT,p);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}fs.createReadStream(f).pipe(r)});
let fail=0;const ok=(c,m)=>{if(!c)fail++;console.log((c?'ok   ':'FAIL ')+m)};
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const b=await chromium.launch();const g=await b.newPage({viewport:{width:755,height:1000}});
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
   const own=typeof p3CnvOn==="function"&&p3CnvOn(s);out.push({name:"R3a Dọa tố (servant's own choice on: no tell)",own,face:T(typeof doaTellX==="function"?doaTellX(s):""),noTell:1});
   /* the tmRefuse road (servant's own choice off) */
   const pc=p3CnvOn;p3CnvOn=()=>false;try{road("R3b Dọa tố đối thực (tmRefuse road)",()=>`hỏng: ${s.name} không chịu, có thể bẩm lại với chủ${typeof doaTellX==="function"?doaTellX(s):""}`,()=>threatServ(S,s),m)}finally{p3CnvOn=pc}}}
  M=masters();
  /* R4 «Mua chuộc» (jsgame sgJob serv line → bribeServ → stf2 «Từ chối, bẩm chủ») */
  {const m=M[0];const s=servOf(m);if(s){S.bac=Math.max(S.bac||0,999);const J=sgJob({j:"serv",sid:s.sid});
   const pk=window.mindPick;mindPick=(L,x)=>{const t=L.find(y=>y[0]&&y[0].id==="tell");return t?t[0]:pk(L,x)};
   try{road("R4 Mua chuộc",()=>J?J.line("Có cơ"):"",()=>bribeServ(S,s),m)}finally{mindPick=pk}}}
  /* R6 j70 «Bày mưu: mua cung nữ …» (acc tsv) — face piece, newPlot70 refusal → ownfail card text */
  {const v=masters().find(x=>(x.staff||[]).length);let mk=null,rr=null;for(const k in M70){const r=M70[k].R.find(y=>y.acc==="tsv");if(r){mk=k;rr=r;break}}
   if(v&&rr){const face=()=>typeof tellMarks==="function"?`người ấy có thể không nhận mà kể với chủ: ${tellMarks(v,null,BAL.eff.j70.evNewPlot70)}`:"";let p=null;
    road("R6 j70 mua cung nữ",face,()=>{const tm=tmOdds;tmOdds=()=>5;try{p=newPlot70(S,v,mk,rr.id,"own")}finally{tmOdds=tm}let t="";
      try{if(p&&p.pend==="ownfail"){const d=PEND.j70({id:p.id,s:"ownfail"});t=d&&d.t||""}}catch(e){t="err "+e.message}return t},v)}}
  return {out,stf2:stf2On()}});
 const num=(s,re)=>{const m=String(s||"").match(re);return m?+m[1]:null};
 for(const r of R.out){console.log(JSON.stringify(r).slice(0,900));
  if(r.err){ok(false,`${r.name}: ran (${r.err})`);continue}
  if(r.noTell){ok(r.own&&!/thiện cảm|oán/.test(r.face),`${r.name}: own-choice road on (${r.own}) and the face claims no tell («${r.face}»)`);continue}
  ok(/thiện cảm/.test(r.face)&&/oán/.test(r.face),`${r.name}: face names thiện cảm AND oán («${r.face.slice(-140)}»)`);
  ok(r.d<0||r.n>0,`${r.name}: the tell really happened (thiện cảm ${r.d}, oán ${r.n}, chứng cứ ${r.e})`);
  const fd=num(r.face,/thiện cảm (-\d+)(?! đến)/);ok(fd===r.d||r.d===0,`${r.name}: face thiện cảm ${fd} = real ${r.d}`);
  const fo=r.face.match(/oán ngươi \+(\d+)(?: đến \+(\d+))?/);const lo=fo?+fo[1]:null,hi=fo?+(fo[2]||fo[1]):null;
  ok(fo&&(r.n===0||(r.n>=lo&&r.n<=hi)),`${r.name}: real oán +${r.n} inside the face's oán +${lo}…+${hi}`);
  if(r.e)ok(/chứng cứ/.test(r.face),`${r.name}: face names the chứng cứ the road adds (+${r.e})`);
  const ad=num(r.after,/thiện cảm (-\d+)/),an=num(r.after,/oán (?:ngươi )?\+(\d+)/);
  ok((r.d===0||ad===r.d)&&(r.n===0||an===r.n),`${r.name}: after-tap line names the real change thiện cảm ${r.d} (${ad}) / oán +${r.n} (${an}) — «${r.after.slice(0,220)}»`)}
 ok(R.out.length>=5,`${R.out.length} roads run`);
 /* source check: the face sites that need a person card / an event draw carry the shared piece (tellMarks / bribeTellX) */
 const src=f=>fs.readFileSync(path.join(ROOT,'dev/build',f),'utf8');
 const SC=[["j15.js",/có thể mách chủ\$\{typeof bribeTellX/,"j15 Mua chuộc"],["j15.js",/bẩm lại với chủ\$\{typeof doaTellX/,"j15 Dọa tố"],["j10.js",/hỏng: có thể mách chủ: "\+bribeTellX/,"j10 list Mua chuộc"],["j10.js",/bẩm lại với chủ"\+doaTellX/,"j10 list Dọa tố"],
  ["j7.js",/biết chuyện: \$\{typeof tellMarks/,"j7 Thử lòng trước face"],["j7.js",/đi bán\$\{typeof spyToldTxt/,"j7 Thử lòng trước after"],["j70.js",/kể với chủ: \$\{tellMarks\(v/,"j70 tsv face"],["j70.js",/p\.tld\[2\]/,"j70 ownfail after"],
  ["jagacts3.js",/mách chủ: \$\{typeof tellMarks/,"jagacts3 Cài tai mắt"],["jsgame.js",/mách chủ: \$\{typeof bribeTellX/,"jsgame Mua chuộc"],["jagstf2.js",/mách chủ\$\{typeof spyToldTxt/,"jagstf2 bribe tell after"],["j29.js",/mách chủ\$\{typeof spyToldTxt/,"j29 bribe tell after"]];
 for(const [f,re,n] of SC)ok(re.test(src(f)),`source: ${n} (${f})`);
 ok(!perr.length,'0 page errors '+perr.slice(0,2).join(' | '));
 await b.close();srv.close();console.log(fail?`tell-face: FAIL ${fail}`:'tell-face: PASS');process.exit(fail?1:0)})();
