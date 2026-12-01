/* KIT §98.1 ACT CARD test (KK93; OWNER 29/11 ~20:33Z/~20:36Z/~20:37Z): on the Dư đồ ring (Ngự hoa viên, real consorts), the act plaques of a person show AT REST
   (no tap, no lift) the same rows as the Hành sự card: odds word (rolled acts) · Tốn · Được/Thành (green) · Mất/Bại (red). Fold 755x1000 + iPad 1180x820.
   PASS = every plaque at rest has a VISIBLE sub line (small, height > 0, inside the plaque box: never cut); every act whose source card has a Được/Thành row shows it on the plaque
   (same first item as the card's own kit rows, law 4 one core); no plaque box overlaps another; no page error.  KMUT=1 → the old «hidden at rest» CSS → must FAIL.
   usage: node dev/test/kit-act-card.js <dev/index.html> [shotdir] */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const boot=require('./kit-ring-boot.js');const [,,SRC,OUT]=process.argv;if(OUT)fs.mkdirSync(OUT,{recursive:true});
let FILE=path.resolve(SRC);if(process.env.KMUT==='1'){let s=fs.readFileSync(FILE,'utf8');const n0=s.length;s=s.replace('.kpk .kfoc-b.kpk-b .kfoc-t small{grid-column:1/-1;grid-row:2;display:block;','.kpk .kfoc-b.kpk-b .kfoc-t small{grid-column:1/-1;grid-row:2;display:none!important;');if(s.length===n0)throw new Error('KMUT anchor');FILE=FILE.replace(/\.html$/,'-kmut.html');fs.writeFileSync(FILE,s)}
/* the plaque shows the card's first item (its first clause at rest): the page's wording pass rewrites pronouns / names on screen («ngươi»→«ta», «nàng»→«nàng ta», a name gets its title) — compare the words */
const W=t=>String(t).replace(/\u2060/g,"").replace(/\u00a0/g," ").toLowerCase().replace(/^(được|thành|mất|bại)\s+/,"").replace(/[,.:;·()]/g," ").split(/\s+/).filter(w=>w&&!/^(ta|ngươi|nàng)$/.test(w));
const sim=(shown,core)=>{const a=W(shown),b=W(core.split(", ")[0]);if(!b.length)return true;return b.filter(w=>a.includes(w)).length>=Math.ceil(b.length*.6)};
const ix=(a,b)=>Math.max(0,Math.min(a.r,b.r)-Math.max(a.l,b.l))*Math.max(0,Math.min(a.b,b.b)-Math.max(a.t,b.t));
(async()=>{const b=await chromium.launch();let fail=0;
for(const wh of (process.env.SIZES||"755x1000,1180x820").split(",")){const [W,H]=wh.split("x").map(Number);
 const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:+process.env.DSF||1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block',reducedMotion:'reduce'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 const ck=(ok,msg)=>{console.log(`${wh} ${ok?"ok  ":"FAIL"} ${msg}`);if(!ok)fail++};
 await boot(p,{url:'file://'+FILE});let boards=0;
 for(let si=0;si<(+process.env.SLOTS||3);si++){
  await p.evaluate(()=>{try{kitRing.cur&&kitRing.cur.back&&kitRing.cur.back()}catch(e){}});await p.waitForTimeout(600);
  const fr=await p.evaluate(si=>{const R=kitRing.cur;if(!R)return null;const s=R.slots[si];if(!s||!s.__g)return null;const e=s.__g.members[0].el.getBoundingClientRect();return {x:e.left+e.width/2,y:e.top+e.height*.45,n:s.__g.members.length}},si);if(!fr)continue;
  await p.mouse.click(fr.x,fr.y);await p.waitForTimeout(2200);
  if(!(await p.$('.kpk .kpk-b')))continue;
  /* a group: the first board picks a person → tap the first person plaque, then the act board */
  let m=await p.evaluate(()=>[...document.querySelectorAll('.kpk .kpk-b')].length);
  if(fr.n>1){const fr2=await p.evaluate(()=>{const R=kitRing.cur,s=R.slots[R.sel];const e=s.__g.members[0].el.getBoundingClientRect();return {x:e.left+e.width/2,y:e.top+e.height*.4}});await p.mouse.click(fr2.x,fr2.y);await p.waitForTimeout(2200)}
  const r=await p.evaluate(()=>{const R=e=>{const b=e.getBoundingClientRect();return {l:b.left,t:b.top,r:b.right,b:b.bottom,h:b.height}};
   /* LC51-B (test fix, LC51 «rows at rest: (none)» on «Nói với …»): measure the plaques of the CURRENT board only (kitPick.current().el) — the nav list below reads that board's acts; a second board still in the DOM (a re-yield) read against the other board's act list was the flaky FAIL */const P0=kitPick.current&&kitPick.current(),root=P0&&P0.el&&P0.el.isConnected?P0.el:document;return [...root.querySelectorAll('.kpk-n')].map(n=>{const k=n.querySelector('.kpk-b'),sm=k.querySelector('.kfoc-t small'),cs=sm&&getComputedStyle(sm);const kb=R(k),sb=sm?R(sm):null;
    const id=String(k.dataset.id);return {id,n:(k.querySelector('.kfoc-t b')||{}).textContent,up:n.classList.contains('kpk-up'),away:n.classList.contains('kpk-away'),box:kb,sm:sb,vis:!!sm&&cs.display!=='none'&&cs.visibility!=='hidden'&&+cs.opacity>0&&sb.h>4,
     line:sm?sm.textContent.replace(/\s+/g," ").trim():"",g:sm?[...sm.querySelectorAll('.ef.g')].map(e=>e.textContent.trim()):[],rr:sm?[...sm.querySelectorAll('.ef.r')].map(e=>e.textContent.trim()):[]}})});
  if(!r.length)continue;boards++;
  if(OUT)await p.screenshot({path:`${OUT}/${wh}-slot${si}.png`});
  console.log(`${wh}       slot ${si}: ${r.length} plaques (${r.filter(x=>x.up).length} lifted by the opening tap; checked at rest = the others)`);
  /* KEEPER B-KIT-ROWS-10 (test fix): plaques and acts are matched by data-id = act id, never by the shown name (the wording pass adds a rank title on screen: «Nói với Hoàng hậu …» ≠ act «Nói với …» → nav plaque read as an act card = the state-dependent «rows at rest: (none)» FAIL); a plaque stepped aside (.kpk-away, ONE VERTICAL RULE, hidden) is not «at rest» and covers nothing */
  /* B-RV-1 (3): a GROUP board («Đứng nghe» / «Nói với …») holds navigation plaques with no source card (no rows by design) — they are not act cards: skip them here */
  const nav=await p.evaluate(()=>{const P=kitPick.current&&kitPick.current();if(!P)return [];const g=P.groups.find(g=>g.k===P.group)||P.groups[0];return g.acts.filter(a=>{const C=kitFocus.core(a);return !a.src&&!a.line&&!C.word&&!C.ton.length&&!C.g.length&&!C.r.length&&!C.proof}).map(a=>String(a.id))});/* a plaque the row core reads nothing from = a navigation plaque */
  for(const x of r.filter(x=>!x.up&&!x.away&&!nav.includes(x.id))){ck(x.vis&&x.line.length>0,`  «${x.n}» rows at rest: ${x.line||"(none)"}`);
   if(x.sm)ck(x.sm.b<=x.box.b+1&&x.sm.t>=x.box.t-1&&x.sm.r<=x.box.r+1,`  «${x.n}» rows inside the plaque (never cut) sm.b ${x.sm.b.toFixed(0)} ≤ box.b ${x.box.b.toFixed(0)}`)}
  const lap=[];for(let i=0;i<r.length;i++)for(let j=i+1;j<r.length;j++)if(!r[i].away&&!r[j].away&&ix(r[i].box,r[j].box)>1)lap.push(r[i].n+"×"+r[j].n);ck(!lap.length,`slot ${si}: no plaque overlaps (${lap.join(",")||0})`);
  const core=await p.evaluate(()=>{/* law 4: the plaque's first green item = the first Được/Thành item the kit row core reads from the act's own source card */const P=kitPick.current&&kitPick.current();if(!P)return null;const g=P.groups.find(g=>g.k===P.group)||P.groups[0];return g.acts.map(a=>{const C=kitFocus.core(a);return {id:String(a.id),n:a.n,g:C.g[0]||"",r:C.r[0]||"",src:!!(a.src||a.line)}})});
  if(core)for(const c of core){const x=r.find(y=>y.id===c.id);if(!x)continue;if(x.up||x.away)continue;if(c.g)ck(x.g.some(t=>sim(t,c.g)),`  «${c.n}» Được = card «${c.g}» (${x.g.join("|")||"none"})`);if(c.r)ck(x.rr.some(t=>sim(t,c.r)),`  «${c.n}» Mất = card «${c.r}» (${x.rr.join("|")||"none"})`)}
 }
 /* KK89b cap: a vòng nhóm group slot hangs 1 + members ≤ cap plaques → up to 8 (Fold) / 13 (iPad); with act-card rows at rest the board must still sit whole inside the ring layer, no overlap */
 {const N=W<1100?8:13;const g=await p.evaluate(N=>{try{kitPick.destroy()}catch(e){}const R=kitRing.cur,host=R&&R.L||document.getElementById("stage");const L=["tốn: 1 khắc · được: nàng quý ngươi +","Có cơ · tốn: 1 khắc · thành: Danh +, nàng ghen + · hỏng: nàng oán ngươi ++","tốn: Bạc -30 · được: nàng nhận lễ"];
   kitPick.open({host,acts:Array.from({length:N},(_,i)=>({id:"x"+i,n:i?"Nói với Quý phi "+i:"Đứng nghe",line:L[i%3]})),dismiss:false});return new Promise(r=>setTimeout(()=>{const h=host.getBoundingClientRect(),B=[...document.querySelectorAll('.kpk .kpk-b')].map(e=>{const b=e.getBoundingClientRect();return {l:b.left,t:b.top,r:b.right,b:b.bottom}}),sm=[...document.querySelectorAll('.kpk .kpk-b')].map(e=>{const s=e.querySelector('small'),k=e.getBoundingClientRect();return s?s.getBoundingClientRect().bottom-k.bottom:0});
   r({n:B.length,out:B.filter(b=>b.l<h.left-1||b.r>h.right+1||b.t<h.top-1||b.b>h.bottom+1).length,cut:sm.filter(x=>x>1).length,lap:B.some((a,i)=>B.some((c,j)=>j>i&&Math.max(0,Math.min(a.r,c.r)-Math.max(a.l,c.l))*Math.max(0,Math.min(a.b,c.b)-Math.max(a.t,c.t))>1)),h:Math.round(B[0].b-B[0].t)})},1800))},N);
  if(OUT)await p.screenshot({path:`${OUT}/${wh}-group${N}.png`});ck(g.n===N&&!g.out&&!g.cut&&!g.lap,`group board ${N} plaques (cap): inside the layer, rows never cut, no overlap ${JSON.stringify(g)}`);await p.evaluate(()=>{try{kitPick.destroy()}catch(e){}})}
 ck(boards>0,`boards seen ${boards}`);ck(!errs.length,`page errors ${JSON.stringify(errs)}`);await ctx.close()}
await b.close();console.log(fail?`FAIL ${fail}`:"PASS");process.exit(fail?1:0)})();
