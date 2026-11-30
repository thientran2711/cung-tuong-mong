/* E2-EV-TIER7 r2 gate (RV-E2-29 items 1–2): the rd hồi law-2 guard mg67 (jstory) keeps every FEATURE (law 2 «merging removes same-tier
   duplicates only», «look-alike buttons with the same result kind merge», L2897) and every help-ask (jroad RDHP, law 6b).
   On the real build (index.html of this tree), for EVERY ARC67 hồi beat with more than 3 ways (98 beats, static):
   S  STATIC (the ways that can show together: dev/test/mg67-sets.json = dev/tools/mg67-maxshow.py over the road data, if/need pairs
      that exclude each other folded): mg67 on that list →
      S1 the returned ways are the ORIGINAL objects of b.o (identity: jroad rdHpTag / hpNo find them);
      S2 a joined group never holds a ✦ rare way, never two different endings or stance flags (only the hand-tiered pairs of MG67H, each
         read from the road text: same endings, same result kind, same kind of act, or true duplicates: same name + endings + flag);
      S3 no RDHP-tagged way is ever joined away, and every tagged way shown still yields rdHpTag ≠ null;
      S4 a beat still above 3 after the joins is listed (FOR MAIN content ruling, report e2-ev-tier7) — never force-joined.
   R  RUNTIME: the real opts67 chain (need / if filters, hpNo, j96 copies, the bạc price copy) on a booted life for every beat:
      every shown way maps to its original (src67) and every tagged one keeps its RDHP tag → «0 lost».
   Prints the before → after table (beat · ways together → buttons · joined). MUTANT MUT=copy (mg67 returns copies again) → must FAIL.
   usage: node dev/test/mg67-gate.js */
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..');const MUT=process.env.MUT||'';let HTML=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');
if(MUT==='copy'){const h=HTML.replace('return K.k.map(i=>L[i])}','return K.k.map(i=>Object.assign({},L[i]))}');if(h===HTML){console.log('FAIL mutant not applied');process.exit(2)}HTML=h}
const SETS=JSON.parse(fs.readFileSync(path.join(__dirname,'mg67-sets.json'),'utf8'));
const srv=http.createServer((q,r)=>{const p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p==='/'||p==='/index.html'){r.setHeader('Content-Type','text/html; charset=utf-8');return r.end(HTML)}
 const f=path.join(ROOT,p);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}fs.createReadStream(f).pipe(r)});
let fail=0;const ok=(c,m,x)=>{if(!c)fail++;if(!c||process.env.V)console.log((c?'ok   ':'FAIL ')+m+(x!==undefined&&!c?' '+JSON.stringify(x).slice(0,600):''));return c};
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const URL='http://127.0.0.1:'+srv.address().port+'/';const b=await chromium.launch();
 const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'});await ctx.route(u=>!/^http:\/\/127\.0\.0\.1[:/]/.test(u.href)&&/^https?:/.test(u.href),r=>r.abort());
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto(URL);await p.waitForFunction(()=>typeof start==='function'&&window.__ctmBuilt===1,null,{timeout:120000});
 const R=await p.evaluate(SETS=>{try{store.set(NL_KEY,null)}catch(e){}document.getElementById('title').hidden=true;SLOT=3;start();window.__bot=1;window.quiet=1;
  const out={S:[],R:[],H:Object.keys(MG67H).length};const tagOf=(a,bid,i)=>(window.RDHP||{})[a+':'+bid+':'+i]||null;
  for(const [a,d] of Object.entries(ARC67))for(const [bid,bb] of Object.entries(d.B||{})){if(!bb||!Array.isArray(bb.o)||bb.o.length<=3)continue;const key=a+'.'+bid;
   /* S: static */
   const set=SETS[key]||bb.o.map((o,i)=>i);const A={a,cur:bid,f:{},mg:{}};const L=set.map(i=>bb.o[i]);let O=null,err=null;try{O=mg67(A,bb,L)}catch(e){err=String(e).slice(0,200)}
   const K=A.mg[bid];const raw=o=>bb.o.indexOf(o);const nm=o=>mgNm67(A,o);
   const groups=K?K.g.map(g=>g.map(i=>raw(L[i]))):set.map(i=>[i]);const joined=groups.filter(g=>g.length>1);
   const hand=(MG67H[key]||[]).map(h=>h.slice().sort().join(','));
   const badJoin=joined.filter(g=>{if(g.some(i=>bb.o[i].rare))return true;if(hand.includes(g.slice().sort().join(',')))return false;
     return !g.every(i=>g.every(j=>mgDupe67(A,bb.o[i],bb.o[j])))});
   const handSame=joined.filter(g=>hand.includes(g.slice().sort().join(','))).every(g=>g.every(i=>JSON.stringify(bb.o[i].e||null)===JSON.stringify(bb.o[g[0]].e||null)&&(bb.o[i].f||'')===(bb.o[g[0]].f||'')&&!bb.o[i].rare));
   const tagged=set.filter(i=>tagOf(a,bid,i));const shown=(O||[]).map(raw);
   out.S.push({key,h:typeof bb.h==='string'?bb.h:'',n:L.length,names:new Set(L.map(nm)).size,after:O?O.length:null,err,orig:!!O&&O.every(o=>bb.o.includes(o)),badJoin,handSame,
    joined:joined.map(g=>g.map(i=>nm(bb.o[i]).slice(0,48)+' ['+JSON.stringify(bb.o[i].e||null)+(bb.o[i].f?' f:'+bb.o[i].f:'')+']')),
    tagLost:tagged.filter(i=>!shown.includes(i)),tagNull:(O||[]).filter(o=>tagOf(a,bid,raw(o))&&!rdHpTag(A,bid,o)).map(raw)});
   /* R: runtime, the real opts67 chain (filters on) */
   const A2={a,cur:bid,f:{},mg:{}};let O2=null;try{O2=opts67(A2,bb)}catch(e){O2=null}
   if(Array.isArray(O2)){const lost=O2.filter(o=>!o.alt67&&!o.twin&&!o.pl67).filter(o=>{const i=bb.o.indexOf(src67(o));return i<0||(tagOf(a,bid,i)&&!rdHpTag(A2,bid,o))}).map(o=>mgNm67(A2,o));
    const own=O2.filter(o=>!o.alt67&&!o.twin).length;out.R.push({key,own,lost,tags:O2.filter(o=>{const i=bb.o.indexOf(src67(o));return i>=0&&tagOf(a,bid,i)}).length})}}
  return out},SETS);
 const T=R.S;const above=T.filter(x=>x.after>3);
 for(const x of T){ok(!x.err&&x.orig,`S1 ${x.key}: original way objects`,x);ok(!x.badJoin.length&&x.handSame,`S2 ${x.key}: joins = hand-tiered pairs / true duplicates only, never ✦`,x);
  ok(!x.tagLost.length&&!x.tagNull.length,`S3 ${x.key}: help-ask tags kept`,x)}
 console.log('\nBEFORE → AFTER (static, ways that can show together → buttons):');
 for(const x of T)if(x.n>3||x.after!==x.n)console.log(`${x.key.padEnd(18)} ${String(x.n).padStart(2)} → ${x.after}${x.joined.length?'  joined: '+x.joined.map(g=>g.join(' ⊕ ')).join(' | '):''}${x.after>3?'  FOR MAIN (left unmerged)':''}`);
 const rt=R.R;const lostN=rt.reduce((n,x)=>n+x.lost.length,0),tagN=rt.reduce((n,x)=>n+x.tags,0);
 ok(lostN===0,`R: runtime opts67 on ${rt.length} beats: ${tagN} help-ask ways shown, ${lostN} lost`,rt.filter(x=>x.lost.length).slice(0,6));
 ok(R.H>=17,`MG67H hand-tiered beats: ${R.H}`);ok(errs.length===0,'0 page errors '+(errs[0]||''));
 console.log(`\nbeats >3 ways: ${T.length} · can show >3 together: ${T.filter(x=>x.n>3).length} · after: ≤3 ${T.filter(x=>x.after<=3).length} · still >3 (FOR MAIN) ${above.length}: ${above.map(x=>x.key).join(', ')}`);
 console.log(fail?`MG67 GATE: ${fail} FAIL${MUT?' (mutant '+MUT+')':''}`:`MG67 GATE: ALL PASS (${T.length} beats static, ${rt.length} runtime, ${tagN} help-ask ways, 0 lost)`);
 await b.close();srv.close();process.exit(fail?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
