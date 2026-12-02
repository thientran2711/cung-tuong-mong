/* E2-SUMMONS scan (law 11, whole family): every SENDER ROAD that can put a summons / invitation / request / order in front of HER
   (a card that waits for her answer and can be refused or expire). Static: every call site of the receiver entries in dev/build/*.js
   (rcvAsk(k,…) · rcvCard(pid,…) · helpAsk · rcvJudge · ptOrdAdd · pushDil(mkP("cnvOrd")) · ptErrFrame) → its receiver card (pid / RCVK kind).
   Live (optional, with the page): node dev/test/e2-summons-scan.js [dev/index.html] → per card kind: raw answers → drawn buttons (ev3Fold),
   deadline behaviour (BAL.sm.on 1 vs 0). Prints a markdown table. usage: node dev/test/e2-summons-scan.js [dev/index.html] */
const fs=require('fs');const path=require('path');const D=path.join(__dirname,'../build');
const rows=[];for(const f of fs.readdirSync(D).filter(f=>/^j.*\.js$/.test(f)).sort()){const L=fs.readFileSync(path.join(D,f),'utf8').split('\n');
 L.forEach((l,i)=>{const add=(road,card)=>rows.push({road,card,at:`${f}:${i+1}`});let m;
  const re1=/rcvAsk\(\s*(?:"([A-Za-z]+)"|([a-z][^,]*\?[^,]*))/g;while((m=re1.exec(l))){if(/function rcvAsk/.test(l.slice(Math.max(0,m.index-9),m.index+7)))continue;add('rcvAsk',m[1]?'RCVK.'+m[1]:'RCVK.'+(m[2].match(/"(\w+)"/g)||[]).map(x=>x.replace(/"/g,'')).join('/'))}
  const re2=/rcvCard\(\s*"(\w+)"/g;while((m=re2.exec(l)))add('rcvCard','PEND.'+m[1]);
  if(/\bhelpAsk\(/.test(l)&&!/function helpAsk/.test(l))add('helpAsk','PEND.rcvHelp');
  if(/\brcvJudge\(/.test(l)&&!/function rcvJudge/.test(l))add('rcvJudge','PEND.rcvJudge');
  const re3=/ptOrdAdd\(\s*"(\w+)"/g;while((m=re3.exec(l)))add('ptOrdAdd','PEND.'+m[1]);
  if(/mkP\("cnvOrd"/.test(l))add('order','PEND.cnvOrd');})}
const by={};for(const r of rows){(by[r.card]=by[r.card]||[]).push(r.at)}
const out=['| Receiver card | Sender sites (file:line) |','|---|---|'];for(const k of Object.keys(by).sort())out.push(`| ${k} | ${[...new Set(by[k])].join(', ')} |`);
console.log(`STATIC: ${rows.length} sender call sites → ${Object.keys(by).length} receiver cards\n`+out.join('\n'));
if(!process.argv[2])process.exit(0);
(async()=>{const {chromium}=require('./lib/dlgs-off').pw('off');const U0=process.argv[2];const URL=/^(https?|file):/.test(U0)?U0:'file://'+path.resolve(U0);
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:755,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route(/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/,r=>r.abort());
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==="function"&&typeof BAL==="object",null,{timeout:90000});
 const R=await p.evaluate(()=>{const o={rows:[]};localStorage.clear();document.getElementById('title').hidden=true;
  /* a consort life (RCVK kinds) and a maid life (orders): each card built for HER, raw answers, drawn buttons, tiers */
  const draw=(pid,d)=>{const c={t:"t",h:d.t,opts:d.o.slice(),pid};const raw=d.o.length;ev3Fold(c);return{raw,n:c.opts.length,tiers:c.opts.map(x=>x.tier).join(""),names:c.opts.map(x=>String(x.n).replace(/<[^>]*>/g,"")).join(" · "),must:!!c.mustChoose}};
  for(const road of ["consort","maid"]){for(let k=0;k<60;k++){window.__nlInner=1;start();window.__nlInner=0;if((road==="maid")===isSrv()&&!S.out)break}Q.length=0;
   const m=isSrv()?srvM():null;const A=liveRivals(true).filter(v=>v.alive&&!v.out&&v!==m);window.__j95boff=1;
   for(const k of Object.keys(RCVK)){let best=null;for(const a of A){let x=null;if(k==="mediate"){const f=A.find(y=>y!==a);x=f?key(f):null}
     else if(k==="facJoin"){const f=facOf(S);x=f?f.id:null}else if(k==="pmPlay"||k==="pmDuel"){try{x=pmX(a,S,k==="pmPlay"?"play":"duel")}catch(e){}}else if(k==="rougeBorrow"){try{x=lxMiss(a)[0]}catch(e){}}
     let d=null;try{d=PEND.rcvAsk({k,a:key(a),x})}catch(e){}if(d){best=d;break}}
    o.rows.push(Object.assign({road,card:"RCVK."+k},best?draw("rcvAsk",best):{raw:"-",n:"-",note:"not buildable in this life (its own condition)"}))}
   if(A[0]){const d=PEND.rcvHelp({a:A[0].id});if(d)o.rows.push(Object.assign({road,card:"PEND.rcvHelp"},draw("rcvHelp",d)))}
   if(isSrv()&&A[0]){const d=PEND.cnvOrd({k:"spy",t:A[0].id});if(d)o.rows.push(Object.assign({road,card:"PEND.cnvOrd"},draw("cnvOrd",d)));S.srv.err={b:bid(),k:"vuon",n:"Hái hoa"};const e=ptErrCard();if(e)o.rows.push(Object.assign({road,card:"err (Việc chủ sai)"},draw("err",e)))}
   window.__j95boff=0}
  /* deadline: one order of each kind waits past its due, BAL.sm.on 0 (before) vs 1 (after) */
  /* FIX r2 (OD L1916 kept): first tick after it arrives = the once-card (with ✕), then ✕, then the deadline = Từ chối + cost + one line */const dl=on=>{BAL.sm.on=on;S.srv&&(S.srv.err={b:bid(),k:"vuon",n:"Hái hoa"});S.ordQ=[];Q.length=0;try{ptErrFrame()}catch(e){}const t0=S.tin;ptTick();const c=Q[Q.length-1];const card=Q.length,x=c?kitCancelIx(c)>=0:false;if(c){const i=kitCancelIx(c);Q.length=0;if(i>=0&&c.opts[i].go)c.opts[i].go()}const n0=S.logSeq||0;for(const z of S.ordQ)z.due=ptNow();ptTick();const L=(S.logs||[]).slice(0,(S.logSeq||0)-n0).map(l=>String(l).replace(/<[^>]*>/g,"")).filter(l=>/quá hạn|Quá hạn/.test(l));return{card,x,tin:S.tin-t0,line:L.length}};
  if(isSrv()){o.dl={before:dl(false),after:dl(true)}}BAL.sm.on=true;return o});
 const T=['| Road | Card | Answers before (raw) | Buttons after (drawn) | Tiers | Delivery | Names after |','|---|---|---|---|---|---|---|'];
 for(const r of R.rows)T.push(`| ${r.road} | ${r.card} | ${r.raw} | ${r.n} | ${r.tiers||""} | ${r.n==="-"?"":"once-card + ✕"} | ${r.names||r.note||""} |`);
 console.log('\nLIVE\n'+T.join('\n'));console.log('\nDEADLINE (maid, «Việc chủ sai» past due): before (BAL.sm.on=0)',JSON.stringify(R.dl&&R.dl.before),' after',JSON.stringify(R.dl&&R.dl.after));
 const bad=R.rows.filter(r=>typeof r.n==="number"&&(r.n>3||new Set(String(r.tiers).split('')).size!==String(r.tiers).length));const dlBad=!(R.dl&&R.dl.after&&R.dl.after.card===1&&R.dl.after.x&&R.dl.after.tin<0&&R.dl.after.line===1);console.log(bad.length||dlBad?'FAIL '+bad.map(r=>r.card).join(',')+(dlBad?' deadline':''):'SCAN PASS (every buildable receiver card ≤ 3, one per tier; deadline: once-card with ✕ → Từ chối + cost + ONE line)');if(errs.length)console.log('page errors',errs.slice(0,3));
 await b.close();process.exit(bad.length||errs.length?1:0)})();
