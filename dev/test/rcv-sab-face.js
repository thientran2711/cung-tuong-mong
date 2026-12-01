/* RCV-SAB-FACE (EV-FACE-RESCAN-3, law 3 «the face = what the tap gives» + law 4 + LUẬT SỬA CẢ NHÓM): two hidden costs, whole family each, forced.
   (A) every act where SHE is the asker of a jrcv receiver-choice ask (rcvAsk / helpAsk with p === S, an NPC receiver): the receiver may pick the 4th answer
       «đem chuyện đi kể» (jrcv rcvSabO) → her Danh − BAL.rcv.help.danh. Discovery: every option of topicOpts(v) and every ACT[k] is tapped once with rcvPick
       forced to «sab»; an option that reached rcvAsk / helpAsk as the asker is a family member → its face must print «Danh -n» with n = the real change.
       + lxBorrowCard (Mượn son phấn). (j10 / j14 faction buttons and j83 «Xin đồng minh» use the same rcvSabAdd: checked by the source grep at the end.)
   (B) «Giao cho người làm» (jsgame PEND.sgpick) of every scheme act: tapped as a sent act with every roll lost → every Đức the tap takes must be in Tốn
       (the jcover deed hook takes cover.duc[tier] from acts with no own Đức; LIVE printed «không tốn bạc» / «Bạc -40» only).
   node dev/test/rcv-sab-face.js [index.html]  → LIVE 269f21d2 must FAIL, the branch PASS. */
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..');const FILE=process.argv[2]||'index.html';
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p==='/')p='/'+FILE;const f=path.join(ROOT,p);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}fs.createReadStream(f).pipe(r)});
let fail=0;const ok=(c,m)=>{if(!c)fail++;console.log((c?'ok   ':'FAIL ')+m)};
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const b=await chromium.launch();const g=await b.newPage({viewport:{width:755,height:1000}});
 const perr=[];g.on('pageerror',e=>perr.push(String(e.message||e)));
 await g.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
 await g.goto(`http://127.0.0.1:${srv.address().port}/`);await g.waitForFunction(()=>typeof start==='function'&&typeof rcvAsk==='function'&&typeof sgJob==='function',null,{timeout:120000});
 const R=await g.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById("title").hidden=true;
  for(let i=0;i<12;i++){try{nlNew()}catch(e){}start();if(!isSrv()&&S.rank>=1&&liveRivals(true).length>=3)break}
  window.quiet=1;const plain=h=>String(h==null?"":h).replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
  const A=[],B=[];
  /* ---- (A) ---- */
  const pk0=rcvPick,ra0=rcvAsk,ha0=helpAsk;let hit=0;
  rcvPick=(t,a,O)=>(O||[]).find(o=>o&&o.id==="sab")||(O||[])[0];
  rcvAsk=function(k,p,t){if(p===S&&t&&t!==S)hit=k;return ra0.apply(this,arguments)};helpAsk=function(p,t){if(p===S&&t&&t!==S)hit="help";return ha0.apply(this,arguments)};
  const tap=(name,face,run)=>{const d0=S.danh;hit=0;try{run()}catch(e){}const d=S.danh-d0;if(hit)A.push({name,k:hit,face:plain(face),d});S.danh=60;S.bac=999;S.suc=80;S.k=99};
  try{
   const L=liveRivals(true).filter(v=>v.alive&&!v.out&&!(typeof sameHouse==="function"&&sameHouse(S,v)));
   for(const v of L.slice(0,5)){
    /* a foe holding oán so «Hòa giải» is offered */try{const x=L.find(y=>y!==v);if(x&&typeof oanAdd==="function")oanAdd(v,x,40)}catch(e){}
    S.danh=60;S.bac=999;S.suc=80;
    let O=[];try{O=topicOpts(v)||[]}catch(e){}
    for(const o of O){if(!o||typeof o.run!=="function")continue;tap(`topic «${o.n}» → ${v.name}`,o.x,()=>o.run())}
    for(const k in ACT){const a=ACT[k];let okk=false;try{okk=a.ok(S,v)}catch(e){}if(!okk)continue;let x="";try{x=[a.xw?a.xw(S,v):"",a.x||""].join(" · ")}catch(e){}
     if(!/đem chuyện đi mách|đi kể/.test(x)&&!["ally","blockf"].includes(k))continue;/* only acts that route to an ask (keeps the harm acts untouched) */
     tap(`ACT ${k} «${a.n}» → ${v.name}`,x,()=>runAct(S,v,k))}
    if(typeof lxBorrowCard==="function"){try{const c=lxBorrowCard(S,v);if(c&&!c.lock)tap(`«${c.n}» → ${v.name}`,c.x,()=>c.run())}catch(e){}}}
  }finally{rcvPick=pk0;rcvAsk=ra0;helpAsk=ha0}
  /* ---- (B) ---- */
  const v=liveRivals(true).find(x=>x.alive&&!x.out);const r0=window.roll;
  for(const k of Object.keys(SG.K)){if(!ACT[k])continue;let okk=false;try{okk=ACT[k].ok(S,v)}catch(e){}if(!okk)continue;/* an act the target cannot take (no grown son …) does nothing */const d=PEND.sgpick({j:"act",v:v.id,k});if(!d)continue;const o=d.o.find(x=>x.n==="Giao cho người làm");if(!o)continue;
   S.duc=60;S.bac=999;S.confined=0;const f=plain(o.x);const ton=(f.match(/tốn:([^·]*(?:·\s*(?:Bạc|Đức)[^·]*)*)/)||["",""])[1];const dm=ton.match(/Đức\s*[-−](\d+)/);const shown=dm?-dm[1]:0;
   const b0=S.duc;window.roll=()=>false;try{const J=sgJob({j:"act",v:v.id,k});fzRun(0,k,()=>sgSendRun(J,()=>runAct(S,v,k)))}catch(e){}finally{window.roll=r0}
   B.push({k,ton:ton.trim(),shown,real:S.duc-b0})}
  return {A,B}});
 const seen=new Set(R.A.map(x=>x.k));
 for(const x of R.A){if(!x.d){ok(true,`A ${x.name} [${x.k}]: no Danh change (receiver had no «kể» answer)`);continue}
  const m=x.face.match(/Danh\s*[-−](\d+)/g)||[];const has=m.some(s=>+s.replace(/\D/g,"")===-x.d);ok(has,`A ${x.name} [${x.k}]: real Danh ${x.d} · face ${has?"names it":"MISSING"} · «${x.face.slice(0,140)}»`)}
 ok(R.A.length>=3,`A family members reached: ${R.A.length} (${[...seen].join(", ")})`);
 for(const x of R.B)ok(x.shown===x.real,`B «Giao cho người làm» ${x.k}: Tốn «${x.ton}» Đức ${x.shown} · real Đức ${x.real}`);
 ok(R.B.length>=6,`B scheme acts checked: ${R.B.length}`);
 /* the button / card surfaces not tapped above use the same helper (source check, branch only) */
 const src=f=>{try{return fs.readFileSync(path.join(ROOT,'dev/build',f),'utf8')}catch(e){return""}};
 for(const [f,n] of [["j10.js",3],["j14.js",1],["j83.js",1],["jration.js",1],["jshelf.js",1],["jtwoway.js",1],["j9.js",1],["j8.js",1],["jecon.js",1]])ok((src(f).match(/rcvSabAdd\(/g)||[]).length>=n,`source ${f}: rcvSabAdd ×${n}`);
 ok(!perr.length,`page errors ${perr.length}${perr.length?": "+perr.slice(0,3).join(" | "):""}`);
 console.log(fail?`RESULT FAIL ${fail}`:'RESULT PASS');await b.close();srv.close();process.exit(fail?1:0)})();
