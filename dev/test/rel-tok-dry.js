/* REL-TOK-DRY (EV-FACE-RESCAN-2, law 3 «the face = what the tap gives» + law 4, LUẬT SỬA CẢ NHÓM): the relation tokens a card prints BEFORE the tap
   (j72 q72Tok — Khéo từ chối «tốn: Hoàng hậu với ngươi n», q72 offers / list; j68 relTok — every EV6 card's thiện cảm row) must print the number the
   tap really lands: Hoàng hậu = apply({hh}) (jcmood mood step, stat pace, the Empress's affAdd chain with the daily ghét cap), Thái hậu = apply({th})
   (mood + pace), a consort's fall = relAdd → affAdd (daily ghét cap), a man's cảm kích = af += n/2. 0 lands ⇒ no token.
   Each kind is tapped 8× in one day (the cap bites after the first few): token number (0 when no token) === the real change, every time.
   node dev/test/rel-tok-dry.js [index.html] ; a build without the dry run (LIVE 705128c6) must FAIL. */
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..');const FILE=process.argv[2]||'index.html';
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p==='/')p='/'+FILE;const f=path.join(ROOT,p);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}fs.createReadStream(f).pipe(r)});
let fail=0;const ok=(c,m)=>{if(!c)fail++;console.log((c?'ok   ':'FAIL ')+m)};
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const b=await chromium.launch();const g=await b.newPage({viewport:{width:755,height:1000}});
 const perr=[];g.on('pageerror',e=>perr.push(String(e.message||e)));
 await g.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
 await g.goto(`http://127.0.0.1:${srv.address().port}/`);await g.waitForFunction(()=>typeof start==='function'&&typeof q72Tok==='function'&&typeof relTok==='function',null,{timeout:120000});
 const R=await g.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById("title").hidden=true;
  for(let i=0;i<12;i++){try{nlNew()}catch(e){}start();if(!isSrv()&&S.rank>=1&&typeof queenP==="function"&&queenP()&&queenP()!==S&&!S.thDead&&liveRivals(true).filter(v=>v!==queenP()).length)break}
  window.quiet=1;const out={};const num=t=>{const m=String(t||"").replace(/<[^>]+>/g,"").trim().match(/([+\-−]?\d+)\s*$/);return m?+m[1].replace("−","-"):0};
  const run=(name,tok,rel,now,n)=>{const L=[];for(let i=0;i<8;i++){const t=tok(n);const sh=num(t);const b0=now();rel(n);const d=Math.round(now()-b0);L.push([sh,d,String(t||"").replace(/<[^>]+>/g,"")])}out[name]=L};
  const q=queenP(),v=liveRivals(true).find(x=>x!==q&&x.alive&&!x.out);
  try{S.hh=10}catch(e){}try{S.th=10}catch(e){}
  run("q72 Hoàng hậu −3 (Khéo từ chối)",n=>q72Tok({k:"hh",n:"Hoàng hậu",o:q},n),n=>q72Rel({k:"hh",n:"Hoàng hậu",o:q},n),()=>S.hh,-3);
  run("q72 Hoàng hậu +4",n=>q72Tok({k:"hh",n:"Hoàng hậu",o:q},n),n=>q72Rel({k:"hh",n:"Hoàng hậu",o:q},n),()=>S.hh,4);
  run("j68 Thái hậu −4",n=>relTok({k:"th",n:"Thái hậu"},n),n=>relDo({k:"th",n:"Thái hậu"},n),()=>S.th,-4);
  run("j68 Thái hậu +5",n=>relTok({k:"th",n:"Thái hậu"},n),n=>relDo({k:"th",n:"Thái hậu"},n),()=>S.th,5);
  try{const C=cmSt();C.th.lv=3;C.hh.lv=0}catch(e){}/* a cross Thái hậu, a warm Hoàng hậu: the jcmood step (×1.3 fall / ×1.25 rise) must be in the token too */
  run("j68 Thái hậu −4, mood lv 3",n=>relTok({k:"th",n:"Thái hậu"},n),n=>relDo({k:"th",n:"Thái hậu"},n),()=>S.th,-4);
  run("q72 Hoàng hậu +4, mood lv 0",n=>q72Tok({k:"hh",n:"Hoàng hậu",o:q},n),n=>q72Rel({k:"hh",n:"Hoàng hậu",o:q},n),()=>S.hh,4);
  try{const C=cmSt();C.th.lv=1;C.hh.lv=1}catch(e){}
  if(v)run(`j68 phi tần ${v.name} −6`,n=>relTok({k:"rv",o:v,n:v.name},n),n=>relDo({k:"rv",o:v,n:v.name},n),()=>aff(v,S),-6);
  if(v)run(`q72 phi tần thất thế ${v.name} −5`,n=>q72Tok({k:"fallen",o:v,n:v.name},n),n=>q72Rel({k:"fallen",o:v,n:v.name},n),()=>aff(v,S),-5);
  const man={af:0};run("j68 nam nhân cảm kích +6",n=>relTok({k:"man",o:man,n:"Hắn"},n),n=>relDo({k:"man",o:man,n:"Hắn"},n),()=>man.af,6);
  window.quiet=0;return out});
 for(const k in R){const L=R[k];console.log(k,JSON.stringify(L.map(x=>x.slice(0,2))));
  const bad=L.filter(([sh,d])=>sh!==d);ok(!bad.length,`${k}: token = real change in all 8 taps (${bad.length} off: ${JSON.stringify(bad.slice(0,2))})`)}
 ok(Object.keys(R).length>=8,`${Object.keys(R).length} kinds run (queen, Thái hậu, a consort, a man)`);
 ok(!perr.length,'0 page errors '+perr.slice(0,2).join(' | '));
 await b.close();srv.close();console.log(fail?`rel-tok-dry: FAIL ${fail}`:'rel-tok-dry: PASS');process.exit(fail?1:0)})();
