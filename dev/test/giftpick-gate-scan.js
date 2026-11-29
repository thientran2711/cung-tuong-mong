/* giftpick-gate-scan (F-GIFTPICK, law 3 honest locks + law 11 family scan; flight seats s21m iPad seed 2026112591 ×3, s2o Fold seed 2026112595 ×1):
   «Gửi quà mừng · Tốn món quà 1» was OFFERED while the gift picker it opens could give nothing (every piece locked / no servant free /
   confirm never usable) → a dead grid, no reason, the plaque offered again. ONE gate: every opener of an item pick dialog must agree with
   the picker itself.
   For each state × opener: OFFERED (the opener open) vs USABLE (pieces the picker really lets her pick: same per-piece rule as the grid,
   jgpick kipLocked + tsDis + unmet Cần + lk). FAIL rows:
     DEAD   = offered but 0 usable (the bug), or the rendered grid has no enabled confirm on any tile
     HIDDEN = closed with no reason, or closed while usable > 0 and the reason is not the khắc / bạc / sức rule
   Openers (family = every opener of PEND giftpick{v} / plantpick{v} / giftto{t} / tsgiftpick{v,k}):
     «Gửi quà mừng» (jts tsLeNpcCard) · «Tặng quà» (j2 talkOpts rival) · «Cài đồ vào rương nàng» (j2 talkOpts chest) · act card gift / plant
     (j15 rvGroups) · «Đồ trong rương» / «Tác phẩm» (jts PEND.tsgift) · «Dâng quà trong rương» (jamove amEmpMore) · «Dâng lễ vật» (j2 talkOpts th)
     · «Dâng quà lên Hoàng thượng / Thái hậu» (jgift courtMeet).
   States: fresh · servant busy (every free servant sent away carrying a gift) · chest only tainted pieces · chest empty · out of khắc.
   usage: node dev/test/giftpick-gate-scan.js [url|root] [WxH]   (default: file:// of this worktree's index.html, 1180x820)   exit 1 on FAIL */
const {chromium}=require('playwright');const path=require('path');
const arg=process.argv[2]||path.resolve(__dirname,'../..');const URL=/^(https?|file):/.test(arg)?arg:'file://'+path.resolve(arg,'index.html');
const [W,H]=(process.argv[3]||'1180x820').split('x').map(Number);
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:W,height:H},serviceWorkers:'block'});const p=await ctx.newPage();await p.addInitScript(s=>{let a=s>>>0;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},+(process.env.SEED||2026112595));/* a fixed life per state (seat s2o seed) */
 const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
 const STATES=['fresh','servant busy','only tainted','chest empty','out of khắc'];const rows=[];
 for(const st of STATES){
  await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function',null,{timeout:180000});await p.waitForTimeout(2500);
  await p.evaluate(()=>{try{kitRoulette=function(){}}catch(e){}SLOT=3;document.getElementById('title').hidden=true;
   for(let i=0;i<60;i++){try{store.set(NL_KEY,null)}catch(e){}try{start()}catch(e){}if(typeof S!=='undefined'&&S&&!(typeof isSrv==='function'&&isSrv()))break}});
  await p.waitForTimeout(2500);/* the new game settles (intro cards, first render) before the state is set */
  const r=await p.evaluate(async st=>{const W8=ms=>new Promise(r=>setTimeout(r,ms));
   try{render()}catch(e){}await W8(400);/* the first render hands out the entry chest (Nội vụ phủ) — before the state, never after */
   document.querySelectorAll('.kroul,#kroul,#kroulw').forEach(e=>e.remove());Q.length=0;const M=document.getElementById('modal');M.hidden=true;S.rank=Math.max(S.rank,2);S.bac=500;used=0;S.suc=Math.max(S.suc||0,60);
   const v=liveRivals(true).find(x=>!x.queen&&!(typeof sameHouse==='function'&&sameHouse(S,x)))||liveRivals(true)[0];
   for(const k of ["tramngoc","vongngoc","sonphan"])if(IT[k])S.inv.push({k,from:"me"});
   if(st!=='servant busy'&&typeof bestSent==='function'&&!bestSent(S)){try{S.staff=S.staff||[];const x=mkServ('maid');if(x)S.staff.push(x)}catch(e){}}/* every other state: one servant free (the game's own hire), so only the state under test differs */
   if(st==='servant busy'){for(let n=0;n<12&&typeof bestSent==='function'&&bestSent(S);n++){const d=PEND.giftpick({v:v.id});const o=d&&d.o&&d.o.find(o=>o.ik!=null&&!o.lock);if(!o)break;o.go()}}
   if(st==='only tainted'){const t=Object.keys(TAINT||{})[0];S.inv=S.inv.filter(e=>e.h);for(const k of ["tramngoc","sonphan"])if(IT[k])S.inv.push({k,from:"me",t})}
   if(st==='chest empty')S.inv=S.inv.filter(e=>e.h);
   if(st==='out of khắc')used=BAL.time.khac;
   const inv0=S.inv.length,nh0=S.inv.filter(e=>e&&!e.h).length;
   try{KMS=S;KMSNAP=kmSnap()}catch(e){}Q.length=0;M.hidden=true;
   const canPick=c=>!!(c&&c.ik!=null&&S.inv[c.ik]&&!(c.lock||c.tsDis||c.off||(c.need&&c.need.some(n=>n&&!n.ok))||(c.fx&&c.fx.bac&&S.bac+c.fx.bac<0)||(typeof c.lk==="function"&&c.lk())));
   const usable=(pid,pp)=>{try{const d=PEND[pid](Object.assign({},pp));return d&&d.o?d.o.filter(canPick).length:0}catch(e){return -1}};
   const txt=h=>String(h||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
   const fromHtml=(html,sel)=>{const d=document.createElement('div');d.innerHTML=html;const x=d.querySelector(sel);if(!x)return null;return{off:!!x.disabled,why:txt((x.querySelector('.kwhy')||{}).innerHTML||(x.disabled?x.innerText:''))}};
   const out=[];const add=(op,pid,pp,o)=>{out.push(Object.assign({op,pid,pp:JSON.stringify(pp),use:usable(pid,pp)},o))};
   /* 1 «Gửi quà mừng» */
   try{const q0=Q.length;tsLeNpcCard(v,Math.min(7,(v.rank||1)+1),"",false);const m=Q.splice(q0)[0];const o=m&&(m.opts||[]).find(o=>o.n==="Gửi quà mừng");
    add('Gửi quà mừng','giftpick',{v:v.id},o?{off:!!o.tsDis,why:o.tsDis?(o.need||[]).filter(n=>!n.ok).map(n=>n.t).join('; '):''}:{absent:1})}catch(e){add('Gửi quà mừng','giftpick',{v:v.id},{err:String(e).slice(0,120)})}
   /* 2 «Tặng quà» / 3 «Cài đồ vào rương nàng» / «Dâng lễ vật» (talkOpts) */
   for(const [op,P,pid,pp] of [['Tặng quà',{kind:'rival',ref:v,name:v.name},'giftpick',{v:v.id}],['Cài đồ vào rương nàng',{kind:'chest',ref:v,name:v.name},'plantpick',{v:v.id,here:1}],['Dâng lễ vật',{kind:'th',name:'Thái hậu'},'giftto',{t:'th'}]]){
    try{const A=talkOpts(P)||[];const o=A.find(a=>a&&a.n===op);add(op,pid,pp,o?{off:!!o.lock,why:o.lock?txt(o.t):''}:{absent:1})}catch(e){add(op,pid,pp,{err:String(e).slice(0,120)})}}
   /* 4 act cards (j15 rvGroups) */
   try{const i=rivals.indexOf(v);const G=rvGroups(v,i);const html=G.map(g=>(g[1]||[]).join('')).join('');
    for(const [k,pid] of [['gift','giftpick'],['plant','plantpick']]){const x=fromHtml(html,`[data-a="${k}"]`);add('act card '+k,pid,{v:v.id},x||{absent:1})}}catch(e){add('act card','giftpick',{v:v.id},{err:String(e).slice(0,120)})}
   /* 5 Biếu quà làm lành pieces */
   try{const d=PEND.tsgift({L:[v.id]});for(const [re,k] of [[/^Đồ trong rương|món đồ/i,'it'],[/^Tác phẩm/i,'wk']]){const o=(d&&d.o||[]).find(o=>re.test(o.n));add('Biếu quà · '+(o?o.n:k),'tsgiftpick',{v:v.id,k},o?{off:!!o.tsDis,why:o.tsDis?(o.need||[]).filter(n=>!n.ok).map(n=>n.t).join('; '):''}:{absent:1})}}catch(e){add('Biếu quà','tsgiftpick',{v:v.id,k:'it'},{err:String(e).slice(0,120)})}
   /* 6 Dâng quà (amEmpMore, courtMeet) */
   /* «Dâng quà trong rương» (jamove amEmpMore) lives inside the jamove closure (not reachable here): same gate as courtMeet, read in code */
   for(const t of ['emp','th']){try{const h=courtMeet(t);const x=fromHtml(Array.isArray(h)?h.join(''):h,`[data-kgmgive="${t}"]`);add('Dâng quà lên '+(t==='emp'?'Hoàng thượng':'Thái hậu'),'giftto',{t},x||{absent:1})}catch(e){add('Dâng quà lên '+t,'giftto',{t},{err:String(e).slice(0,120)})}}
   /* the rendered picker (grid / ring) and its confirm: real taps in giftpick-rt.js (this scan reads the picker's own rule, the one the grid and ring use) */
   return {st,inv0,nh0,inv:S.inv.length,invNH:0,sent:typeof bestSent==='function'&&bestSent(S)?bestSent(S).name:null,out}},st);
  const okSt=r.st==='servant busy'?!r.sent:r.st==='only tainted'?r.inv0>0:r.st==='chest empty'?r.nh0===0:true;if(!okSt){console.log('STATE NOT SET: '+r.st);rows.push({st:r.st,op:'(state)',offered:false,why:'',use:0,v:'ERR state not set'})}
  console.log(`state «${r.st}»: chest ${r.inv0} (${r.nh0} not hidden) · free servant ${r.sent||'none'}`);
  for(const o of r.out){const off=!!o.off,offered=!o.absent&&!o.err&&!off;let v='ok';
   const timeWhy=/khắc|Sức|bạc/i.test(o.why||'');
   if(o.err)v='ERR '+o.err;else if(o.absent)v='n/a (not on this surface)';else if(o.gridErr)v='ERR grid: '+o.gridErr;
   else if(offered&&o.use===0)v='DEAD';
   else if(off&&!o.why)v='HIDDEN (closed, no reason)';
   else if(off&&o.use>0&&!timeWhy)v='HIDDEN (closed, usable '+o.use+')';
   rows.push({st:r.st,op:o.op,offered,why:o.why||'',use:o.use,v})}
 }
 console.log(`giftpick-gate-scan ${URL} ${W}x${H}`);console.log('| state | opener | offered | reason when closed | picker usable | verdict |');console.log('|---|---|---|---|---|---|');
 let bad=0;for(const x of rows){const f=/^(DEAD|HIDDEN|ERR)/.test(x.v);if(f)bad++;console.log(`| ${x.st} | ${x.op} | ${x.offered?'yes':'no'} | ${x.why.slice(0,70)} | ${x.use} | ${f?'**'+x.v+'**':x.v} |`)}
 if(errs.length){console.log('page errors',errs.slice(0,5));bad++}
 console.log(bad?`FAIL: ${bad} opener row(s) disagree with their picker`:`PASS: every opener agrees with its picker (${rows.length} rows)`);await b.close();process.exit(bad?1:0)})();
