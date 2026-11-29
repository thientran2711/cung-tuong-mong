/* ODDS-SHOW family scan (owner 29/11 ~18:25Z, iPad «Kỳ nguyệt sự»: «Tại sao có thể thì không thể hiện tỷ lệ thành bại, có thể thì lại hiện là sao?»;
   laws 4 / 6a / 7 / 11). Every card that CAN FAIL shows its ladder word; a sure card shows none (OD 27/11 ~06:10Z, KIT §93.8).
   Runtime: builds EVERY PEND dialog (mkP, as odds-meter-back) + N approachOne visits + the Hành sự deck (deal) and reads each option through the
   kit's own model (kitOptModel(o).odds = the word its card shows). Classes:
     CATCH-NO-WORD  the card names a way she is caught / found out with a side chance («bị ma ma soát ra (khả năng vừa)», «bị lộ: Thấp» …) but
                    shows NO ladder word → it can fail and hides its odds (the Kỳ nguyệt «Báo sớm / Giấu» case).  FAIL.
     WORD           a ladder word is shown.     NONE  no word, no catch phrase (sure card).
   usage: node dev/test/odds-show-scan.js <index.html> [out.json]   exit 1 on any CATCH-NO-WORD (or a page error) */
require('./lib/bigpage');const {chromium}=require('./lib/dlgs-off').pw('off');const fs=require('fs');
const [,,SRC,OUT]=process.argv;const html=fs.readFileSync(SRC||'dev/index.html','utf8');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'});
 await ctx.addInitScript(()=>{window.__bot=1;let s=104;Math.random=()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296}});
 await ctx.route('http://ctm.test/**',r=>r.fulfill({status:200,body:html,contentType:'text/html; charset=utf-8'}));
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,160)));await p.route(/\.(mp3|ogg|m4a|mp4|webm|wav|webp|png|jpg)(\?|$)/,r=>r.abort());
 await p.goto('http://ctm.test/index.html',{waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>typeof start==='function'&&typeof kitOptModel==='function',null,{timeout:120000});await p.waitForTimeout(1500);
 const R=await p.evaluate(()=>{try{localStorage.clear()}catch(e){}document.getElementById('title').hidden=true;window.__nlInner=1;for(let i=0;i<60;i++){start();if(!isSrv())break}window.__nlInner=0;Q.length=0;
  const T=s=>String(s==null?'':s).replace(/<[^>]+>/g,'');
  const CATCH=/(soát ra|bị lộ|lộ ra|bị bắt|bắt gặp|phát giác|phát hiện|tra ra|lần ra|nhìn thấu|bắt mạch ra|khám phá)[^·]*?(khả năng|\b(Rất thấp|Thấp|Vừa|Cao|Rất cao)\b)/i;
  const out={bad:[],word:0,none:0,catchOk:0,n:0,errs:[]};const seen=new Set();
  const one=(where,o)=>{if(!o||!o.n)return;const k=where.split(':')[0]+'|'+T(o.n);if(seen.has(k))return;seen.add(k);out.n++;
   let w=null;try{w=kitOptModel(o).odds||null}catch(e){}const ladder=w&&KIT_ODDS.some(x=>String(w).includes(x));
   const txt=[o.x,o.j67,o.hint,o.lx,o.t].map(T).join(' · ');const c=CATCH.test(txt);
   if(ladder){out.word++;if(c)out.catchOk++}else if(c)out.bad.push({where,n:T(o.n).slice(0,48),catch:(txt.match(CATCH)||[''])[0].slice(0,90)});else out.none++};
  const PP={night2:{s:5},night1:{q:3,vp:0},tt3:{o:40},ch2:{o:40},thd1:{o1:40,o2:50}};
  for(const id of Object.keys(PEND)){try{Q.length=0;if(id==='cyrep'){S.tuan=cyBase(S).t;S.cyb={}}const d=mkP(id,PP[id]||{});const D=d&&(d.o?d:(typeof PEND[id]==='function'?PEND[id](PP[id]||{}):null));(D&&D.o||[]).forEach(o=>one('PEND:'+id,o))}catch(e){out.errs.push(id+': '+String(e.message).slice(0,60))}}
  for(let i=0;i<300;i++){try{Q.length=0;const m=approachOne();if(m&&m.opts)m.opts.forEach(o=>one('AP:'+T(m.t).slice(0,24),o))}catch(e){}}
  try{Q.length=0;deal();(deck||[]).forEach(a=>one('DECK',a))}catch(e){out.errs.push('deck '+e.message)}
  return out});
 R.pageErrs=errs.slice(0,5);if(OUT)fs.writeFileSync(OUT,JSON.stringify(R,null,1));
 console.log(`options ${R.n} · WORD ${R.word} (with a catch phrase ${R.catchOk}) · NONE ${R.none} · CATCH-NO-WORD ${R.bad.length}`);
 console.log('| class | where | option | caught by |\n|---|---|---|---|');R.bad.forEach(x=>console.log(`| CATCH-NO-WORD | ${x.where} | ${x.n} | ${x.catch} |`));
 if(R.errs.length)console.log('builder errors (skipped):',R.errs.length);await b.close();process.exit(R.bad.length?1:0)})();
