/* BAC-TON scan (owner 29/11 ~19:48Z «Mấy cái tốn bạc là phải hiện rõ tốn bao nhiêu bạc, tôi nói rồi mà»; OD 26/11 ~22:00Z/~22:02Z «tốn gì vẫn ghi rõ, được mất thì không rõ»; law 11).
   Plays the game (endTurn × N + every PEND builder + every act picker, as marks-choice-scan) and renders every choice card for real; for every option card
   (#modal button.ka + the Hành sự hand / plaques on the page) it reads the VISIBLE rows and flags:
     PAY   a payment (Bạc / Sức / Hồi môn with a minus or loss marks) shown in a THÀNH / ĐƯỢC row (a price hidden as an outcome, e.g. «Bạc −− khi thành»);
     FREE  «Tốn: không» on a card whose option pays something the moment she picks it (negative economic fx / «tốn: …» part / a «thành: … Bạc -N» price);
     NOTE  (listed, not failed) an ĐƯỢC / THÀNH item that is a busy note or a hint, not a gain («đang đi …», «về ngày mai», «trong Tư trang có … thì …»).
   usage: node dev/test/ton-exact-scan.js <page url|file> [N turns] [WxH@dpr]   — exit 1 when PAY or FREE > 0 */
const {chromium}=require('./lib/dlgs-off').pw('off');const path=require('path');
const [PAGE0,N0,SZ]=process.argv.slice(2);const N=+N0||40;const sleep=t=>new Promise(r=>setTimeout(r,t));
const PAGE=/^(https?|file):/.test(PAGE0)?PAGE0:'file://'+path.resolve(PAGE0);
(async()=>{const [wh,dpr]=(SZ||"1180x820@1").split("@");const [W,H]=wh.split("x").map(Number);const b=await chromium.launch();
 const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:+(dpr||1),hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});const p=await ctx.newPage();p.setDefaultTimeout(120000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await ctx.addInitScript(require('./lib/qdrain').init);/* window.__bot: jdayq holds no card (headless) */
await p.route(/\.(mp3|ogg)$/,r=>r.fulfill({status:404,body:''}));
 await p.goto(PAGE,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function');await sleep(2500);
 await p.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById("title").hidden=true;start()});
 for(let i=0;i<40;i++){await p.waitForFunction(()=>typeof S!=="undefined"&&S&&S.name,null,{timeout:90000});if(!(await p.evaluate(()=>isSrv())))break;await p.evaluate(()=>{S=null;try{nlNew()}catch(e){}start()})}
 {const R=require('./lib/roulette');R.assertIdle(await R.passNewLifePopups(p),'ton-exact-scan')}
 await sleep(800);await p.evaluate(()=>{document.querySelectorAll('#kroul,#kroulw,#klife,.klife').forEach(e=>e.remove());Q.length=0;const md=document.getElementById('modal');md.hidden=true;md.className='modal';try{NLP=null}catch(e){}S.bac=300;S.suc=80;S.th=Math.max(S.th||0,40);render()});
 const R=await p.evaluate(async(N)=>{const W=t=>new Promise(r=>setTimeout(r,t));const pay=[],free=[],note=[],seen=new Set();let dialogs=0,cards=0;
  const T=s=>String(s||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
  const PAY=/(^|[^\p{L}])(Bạc|Sức|Hồi môn)\s*([−-]\s?\d|[−-]{1,3}(?![\p{L}\d]))/u;
  const ECON=new Set(["bac","suc","duc","danh","tamco","sung","hoimon"]);
  const NOTE=/đang đi|về ngày mai|mai mới về|trong Tư trang có .* thì|chưa về|đang bận/i;
  const rowsOf=bt=>[...bt.querySelectorAll('.kr')].filter(r=>!r.classList.contains('kofold')&&r.offsetParent!==null).map(r=>({cls:r.className,lab:T((r.querySelector('.krl')||{}).textContent),items:[...r.querySelectorAll(':scope > .krv > .ef')].map(e=>{const a=getComputedStyle(e,'::after').content;return T(e.textContent)+(a&&a!=='none'&&a!=='normal'?a.replace(/^"|"$/g,''):'')})}));
  const optPays=o=>{if(!o)return false;try{if(o.fx&&typeof o.fx==="object"&&Object.entries(o.fx).some(([k,v])=>ECON.has(k)&&typeof v==="number"&&v<0))return true;const x=typeof o.x==="string"?o.x:"";if(/(^|·)\s*tốn:\s*(?!\s|không)/i.test(T(x)))return true;if(/thành:[^·]*\b(Bạc|Sức)\s*[-−]\s?\d/.test(T(x)))return true}catch(e){}return false};
  const card=(bt,o,where)=>{cards++;const rs=rowsOf(bt);const n=T((bt.querySelector('.kan')||bt).textContent).slice(0,40);
   for(const r of rs){if(/^(Thành|Được)$/.test(r.lab))for(const it of r.items){if(PAY.test(it)){const k=where+"|"+n+"|"+it;if(!seen.has(k)){seen.add(k);pay.push([where,n,r.lab+": "+it])}}if(NOTE.test(it)){const k="n|"+where+"|"+it;if(!seen.has(k)){seen.add(k);note.push([where,n,r.lab+": "+it.slice(0,90)])}}}}
   const ton=rs.find(r=>r.lab==="Tốn");if(ton&&ton.items.length===1&&/^không$/i.test(ton.items[0])&&optPays(o)){const k="f|"+where+"|"+n;if(!seen.has(k)){seen.add(k);free.push([where,n,"fx="+JSON.stringify(o.fx||{})+" x="+T(o.x||"").slice(0,80)])}}};
  const scan=(m,where)=>{const M=document.getElementById('modal');if(M.hidden)return;M.querySelectorAll('button.ka').forEach(bt=>{const o=m&&m.opts&&bt.dataset.m!=null?m.opts[+bt.dataset.m]:null;card(bt,o,where)})};
  const show=async(m,where)=>{if(!m||!m.opts||!m.opts.length)return;dialogs++;const md=document.getElementById('modal');
   /* the game may put its own card in front (new-life «Nhập cung», a held day card): drop it and show ours again, as a player would after closing it */
   window.__e68off=1;try{EVCLD=1}catch(e){}/* evcPaint (jevc day cap) would hold it for a later day; */ /* evGate (j68 spacing of optional events) would drop / hold the card: the scan shows each one once */
   for(let t=0;t<4;t++){Q.length=0;Q.push(m);md.className='modal';try{showModal()}catch(e){return}await W(t?150:60);if(!md.hidden&&Q[0]===m)break}
   if(md.hidden||Q[0]!==m){window.__mh=(window.__mh||0)+1;if(!window.__mhx)window.__mhx=[where,Q.length,Q[0]&&Q[0].t]}else scan(m,where+" · "+T(m.t).slice(0,40));Q.length=0;md.hidden=true;window.__e68off=0;try{EVCLD=0}catch(e){}};
  const hand=where=>{document.querySelectorAll('button.ka').forEach(bt=>{if(bt.closest('#modal'))return;if(bt.offsetParent===null)return;card(bt,null,where+" hand")})};
  const sm0=showModal;try{for(let i=0;i<N;i++){if(!S||S.dead){start();await W(60)}Q.length=0;try{endTurn()}catch(e){}
   const L=Q.slice();for(const m of L)await show(m,"turn"+i);Q.length=0;document.getElementById('modal').hidden=true;try{render()}catch(e){}hand("turn"+i);if(i%10===9)await W(20)}}finally{}
  for(const id of Object.keys(PEND)){if(typeof KIT_ACT_PIDS!=="undefined"&&KIT_ACT_PIDS.has(id))continue;try{Q.length=0;const d=mkP(id,{o:40,s:5,q:3,vp:0,o1:40,o2:50});if(d&&d.o&&d.o.length){pushDil(d,id);await show(Q[0],"PEND "+id)}}catch(e){}}
  if(typeof KIT_ACT_PIDS!=="undefined")for(const id of KIT_ACT_PIDS){try{Q.length=0;const d=mkP(id,{});if(d&&d.o&&d.o.length){pushDil(d,id);await show(Q[0],"ACT "+id)}}catch(e){}}
  /* the two reported cards, always (they need a state the random walk may not reach) */
  try{Q.length=0;await show(eitReDialog(),"eitRe")}catch(e){}
  try{if(S.maid&&typeof cyBase==="function"){S.tuan=cyBase(S).t;S.preg=0;S.fake=0;Q.length=0;const d=mkP("cyrep");if(d){pushDil(d,"cyrep");await show(Q[0],"PEND cyrep(forced)")}}}catch(e){}
  return {pay,free,note,dialogs,cards,mh:window.__mh,mhx:window.__mhx,se:window.__smErr,dlg:!!document.querySelector(".kdlgscene,.kmscene")}},N);
 console.log(JSON.stringify({sz:SZ||"1180x820@1",dialogs:R.dialogs,cards:R.cards,mh:R.mh,mhx:R.mhx,se:R.se,dlg:R.dlg,PAY_in_result_row:R.pay.length,FREE_ton_with_payment:R.free.length,NOTE_in_gain_row:R.note.length,errs:errs.slice(0,3)},null,1));
 R.pay.forEach(x=>console.log('  PAY ',x.join(' :: ')));R.free.forEach(x=>console.log('  FREE',x.join(' :: ')));R.note.forEach(x=>console.log('  NOTE',x.join(' :: ')));
 await b.close();process.exit(R.pay.length||R.free.length?1:0)})().catch(e=>{console.error(e);process.exit(1)});
