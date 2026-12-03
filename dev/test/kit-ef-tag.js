/* kit-ef-tag (K-EF-TAG, B-KIT-D-5 JOB E; keeper 19 find; KIT K-EF-UNIT «info rows (kitRows, j79) tag their stat items the same way (kaEfTag)»)
   kaEfTag sat INSIDE kaRows' body (a nested function declaration) → undefined at the top level → j79 kitRows' `typeof kaEfTag==="function"` guard
   skipped it: a pre-built «<span class="ef g">Bạc +5</span>» stat item in an info row never got .kef1 (could split «Bạc» / «+5» at a line end).
   usage: node dev/test/kit-ef-tag.js [index.html] [WxH]
   1 kaEfTag is a top-level function
   2 kitRows: every pre-built ef STAT item (kaUnit) carries .kef1, is nowrap and sits on ONE line in a narrow info box (150..320 px)
   3 a pre-built ef WORD item (not a unit) is not tagged; a kchip / kname item is untouched
   4 kaRows / kaRowH (option rows) unchanged in kind: their stat items carry .kef1 as before (kit-ef-unit covers the real cards) */
const {chromium}=require('playwright');const path=require('path');
const URL0=process.argv[2]||'index.html';const URL=/^(https?|file):/.test(URL0)?URL0:'file://'+path.resolve(URL0);
const [VW,VH]=(process.argv[3]||'755x1000').split('x').map(Number);
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:VW,height:VH}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
 const r=await p.evaluate(()=>{const o={};o.top=typeof kaEfTag==='function';
  const ST=['<span class="ef g">Bạc +5</span>','<span class="ef r">Tâm cơ -3</span>','<span class="ef n">2 khắc</span>','<span class="ef g">Sức 80→98 (+18)</span>'];
  const WD=['<span class="ef n">một lời hỏi han của cung nữ thân cận</span>'];const CH='<span class="kchip">Thử</span>';
  const host=document.createElement('div');host.className='kpanel';host.style.cssText='position:fixed;left:8px;top:8px;z-index:99999;background:#fff';document.body.appendChild(host);
  o.w=[];for(const w of [150,200,260,320]){host.style.width=w+'px';host.innerHTML=kitRows([['Được',ST.concat(WD)],['Kèm',[CH]]]);
   const items=[...host.querySelectorAll('.krv>.ef')];const st=items.filter(e=>/Bạc|Tâm cơ|khắc|Sức/.test(e.textContent));
   const one=e=>{const R=[...e.getClientRects()];return R.length===1||R.every(x=>Math.abs(x.bottom-R[0].bottom)<2)};
   o.w.push({w,stat:st.length,kef1:st.filter(e=>e.classList.contains('kef1')).length,nowrap:st.filter(e=>getComputedStyle(e).whiteSpace==='nowrap').length,oneLine:st.filter(one).length,
    word:items.filter(e=>/hỏi han/.test(e.textContent)&&e.classList.contains('kef1')).length,chip:host.querySelectorAll('.kchip.kef1').length})}
  host.remove();
  /* option rows (kaRowH through kaRows): stat items keep .kef1 */
  try{const h=kaRowH('duoc','Được',[{h:'Bạc +5',old:'g'},{h:'Tâm cơ -3',old:'r'}],'t');const d=document.createElement('div');d.innerHTML=h;o.opt=[...d.querySelectorAll('.ef')].map(e=>e.classList.contains('kef1'))}catch(e){o.opt='err '+e.message}
  return o});
 ok(r.top,'1 kaEfTag is a top-level function (was nested in kaRows → undefined)',r.top);
 ok(r.w.every(x=>x.stat===4&&x.kef1===4&&x.nowrap===4&&x.oneLine===4),'2 kitRows: every pre-built ef stat item has .kef1, nowrap, one line (150..320 px)',r.w);
 ok(r.w.every(x=>x.word===0&&x.chip===0),'3 a word item / a kchip is not tagged',r.w.map(x=>[x.word,x.chip]));
 ok(Array.isArray(r.opt)&&r.opt.length&&r.opt.every(Boolean),'4 option rows (kaRowH) stat items keep .kef1',r.opt);
 ok(!errs.length,'5 no page errors',errs.slice(0,3));
 console.log(`${VW}x${VH}: ${res.filter(x=>!x).length?'FAIL '+res.filter(x=>!x).length:'PASS'} ${res.filter(Boolean).length}/${res.length}`);
 await b.close();process.exit(res.every(Boolean)?0:1)})();
