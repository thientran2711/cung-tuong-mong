/* dev/test/lib/pend-open.js — THE one way a card scan (kit-conform / pic-scroll-scan / end-fit-scan, law 11) opens PEND cards on a MAIN life.
   Why (B-KIT-PK-5 TICKET, JOB 7): after start() a main life shows its opening screens (the new-day host #dawn — kitNewDay title card + the Tuần lục
   book —, the life picture cover #klife, the identity card «Thân phận kiếp này», the entry card «Nhập cung»). While #dawn is on screen jdayq (dqDawn,
   DIALOG-ORDER) HOLDS every card the game posts; a panel case can also leave a kit layer on top (a kit item reveal .kmov.kfgain «Nhận») and jdayq holds
   the cards behind it (dqActEl). pushDil + showModal then leaves Q[0] queued and #modal hidden; the scans read only a VISIBLE #modal, so every
   main-life PEND card read as «nothing» (v MISSING / no frame) and was never counted → 0 main-life cards measured, a false PASS for every review
   that leaned on these scans (LIVE e070cba6 Fold: shown 0 · held 277).
   Fix = the real game path, as a player: tap the opening / the layer away first (lib/coop-clear tap: the dawn picture → its button, kit scenes,
   reveals, roulette …; the life cover's «Vào»; the opening cards by the first-run priority list with a REAL tap, a single-road card by its one road),
   never hide or remove a host by hand. Then every card is opened and WAITED for until #modal really shows it (real condition, no fixed timer);
   a card that stays hidden is reported with what holds it.
   API (node side, p = playwright page):
     await clearOpen(p[, ms][, keepQ]) → {ms, taps, left}   left = '' when nothing holds the day queue, else JSON of what still holds
                                       keepQ = true: only layers are tapped (the card under test stays)
     await openShown(p, openFn, id[, ms]) → 'shown' | 'none' (the card cannot be built / the game dropped it) | 'held:<json>' (queued, never shown)
        openFn(id) runs IN the page and returns true when it queued a card (the scan's own PEND[id] + pushDil + showModal loop)
     tally(list)                       → {shown, held, none, heldIds}   list = [[id, openShown result], …]
   Shown in another way (not a #modal frame, nothing for a frame scan to measure; listed by id, never tapped): «scene» = a jdfv person-view encounter
   (Q[0].dfSeen, DF.encM: #modal hidden by design once her figure loaded), «ring» = the jkring people ring; «dropped» = a game gate took it out of Q
   (j68 evGate: event budget / same-template cooldown — traced on «embezzle», B-RV-16 REVIEW 9). Proof switch PO_NOCLEAR=1 = no player clear (the LIVE harness).
   Exit rule used by the scans: a held main-life card or 0 shown main-life cards = exit 1 (never a silent PASS). */
const CC=require('./coop-clear');const sleep=t=>new Promise(r=>setTimeout(r,t));
const HOLD=()=>{const v=e=>!!e&&!e.hidden&&e.getBoundingClientRect().width>0&&getComputedStyle(e).display!=='none';
 const kl=document.getElementById('klife'),M=document.getElementById('modal');let a=false;try{const e=typeof dqActEl==='function'?dqActEl():null;if(e)a=(e.id||'')+'.'+String(e.className||e.tagName).split(' ').slice(0,2).join('.')}catch(x){}
 return{dawn:typeof dqDawn==='function'?!!dqDawn():false,act:a,klife:v(kl),nlp:typeof NLP!=='undefined'&&!!NLP,modal:v(M)&&!!M.querySelector('.dlg'),q:typeof Q!=='undefined'?Q.length:0}};
/* the life cover's «Vào» (slow pictures) */
const STEP=()=>{const v=e=>!!e&&!e.hidden&&e.getBoundingClientRect().width>0&&getComputedStyle(e).display!=='none';
 const g=document.querySelector('#klife [data-klife]');if(g&&v(g)){g.click();return'klife'}return''};
/* a card of the life's opening: a REAL tap on its button by the priority list of the first-run tests (lib/firstrun-probe.js), never element.click()
   (the identity card answers the pointer only); a card with ONE open road (the entry «Nhập cung» card) — the player takes that road */
const PRI=['Nhận thân phận','Vào cung ngay','Đã hiểu','Tiếp theo','Tiếp','Đóng','Lui'];
async function tapPri(p){try{if(!(await p.evaluate(()=>{const M=document.getElementById('modal');return !!M&&!M.hidden&&typeof Q!=='undefined'&&Q.length>0})))return'';
 const ok=async x=>await x.isVisible().catch(()=>false)&&!(await x.isDisabled().catch(()=>true))&&!/kdis/.test((await x.getAttribute('class').catch(()=>''))||'');
 const bt=await p.locator('#modal button').all();
 for(const t of PRI)for(const x of bt){if(!(await ok(x)))continue;const tx=((await x.textContent().catch(()=>''))||'').trim();if(tx.startsWith(t)){await x.tap().catch(()=>x.click().catch(()=>{}));return'card:'+t}}
 const L=[];for(const x of await p.locator('#modal .opts .opt').all())if(await ok(x))L.push(x);if(L.length===1){await L[0].tap().catch(()=>L[0].click().catch(()=>{}));return'card:one road'}
 const c=p.locator('#modal #mclose').first();if(await c.isVisible().catch(()=>false)){await c.tap().catch(()=>c.click().catch(()=>{}));return'card:close'}}catch(e){}return''}
async function clearOpen(p,ms=60000,keepQ=false){const t0=Date.now();let taps=0,h=null;
 if(process.env.PO_NOCLEAR)return{ms:0,taps:0,left:'PO_NOCLEAR (proof switch: the scan without the player clear = the LIVE harness)'};
 while(Date.now()-t0<ms){if(keepQ){let w='';try{w=await p.evaluate(WHERE)}catch(e){}if(w==='scene'||w==='ring'||w==='modal')return{ms:Date.now()-t0,taps,left:''}}/* the card under test is on screen in its own way: nothing to tap away (a coop-clear tap would answer it) */
  if(await CC.tap({p})==='x'){taps++;await sleep(150);continue}
  let s='';try{s=await p.evaluate(STEP)}catch(e){}if(s){taps++;await sleep(300);continue}
  /* cleared = nothing that HOLDS the day queue is on screen (new-day host, an activity layer, the life cover) and no identity card is pending (j52 NLP);
     a plain card left on top is the scan's to clear (Q.length = 0), as before */
  try{h=await p.evaluate(HOLD)}catch(e){h={err:String(e.message||e).slice(0,80)}}
  if(h&&!h.err&&!h.dawn&&!h.act&&!h.klife&&(keepQ||!h.nlp))return{ms:Date.now()-t0,taps,left:''};
  if(!keepQ){s=await tapPri(p);if(s){taps++;await sleep(300);continue}}await sleep(250)}
 return{ms:Date.now()-t0,taps,left:JSON.stringify(h)}}
/* where the card under test is now (in page; window.__poCard = the card the scan queued):
   'modal' = #modal shows a frame · 'scene' = jdfv plays it as the person-view ENCOUNTER (Q[0].dfSeen, DF.encM — #modal hidden by design, figure loaded)
   · 'ring' = jkring shows it as the people ring (kitRing.cur.o.modal) · 'gone' = it left Q without either (a gate / dedupe / auto-resolve) · 'queued' */
const WHERE=()=>{try{const M=document.getElementById('modal'),c=window.__poCard;if(M&&!M.hidden&&M.querySelector('.dlg'))return'modal';
 const D=window.DF;if(c&&c.dfSeen&&D&&D.encM===c)return'scene';const R=window.kitRing&&kitRing.cur;if(R&&R.o&&R.o.modal)return'ring';
 if(c&&typeof Q!=='undefined'&&!Q.includes(c))return'gone';return'queued'}catch(e){return'queued'}};
async function openShown(p,openFn,id,ms=(4000+1500)){let q=false;try{q=await p.evaluate(openFn,id)}catch(e){q=false}if(!q)return'none';
 try{await p.evaluate(()=>{window.__poCard=Q[0]})}catch(e){}/* the card the scan's showModal put first */
 let tried=0,t1=0;const t0=Date.now();
 for(;;){let w='queued';try{w=await p.evaluate(WHERE)}catch(e){}
  if(w==='modal')return'shown';
  /* shown, but not as a #modal frame (the frame scans have nothing to measure): listed by id, never tapped */
  if(w==='scene'||w==='ring')return w;
  if(w==='gone')return'dropped:left the queue unshown (a game gate: j68 evGate event budget / repeat cooldown → EVHOLD or evDropInfo; clash / dedupe filters)';
  const el=Date.now()-t0;
  /* a visitor card waits for her face ≤ BAL.df.faceWaitMs (jdfv __dfWait / jgreet __fcW): waited for; any other hold does not clear by waiting */
  let fw=false;if(el>600)try{fw=await p.evaluate(()=>!!(Q[0]&&(Q[0].__dfWait===1||Q[0].__fcW===1)))}catch(e){}
  if(!tried&&el>600&&!fw){tried=1;/* a layer a case left on top (a kit reveal «Nhận», a scene): a player taps it away, then the waiting card shows (showModal once more = what the day queue does) */
   const c=await clearOpen(p,8000,true);t1=Date.now();if(c.taps||!c.left){try{await p.evaluate(()=>{if(Q.length)showModal()})}catch(e){}continue}}
  /* a REAL hold only: the card is still queued (Q holds it) and #modal stays hidden */
  if(el>ms||(tried&&!fw&&Date.now()-t1>600)){let h='';try{h=JSON.stringify(Object.assign(await p.evaluate(HOLD),{t:await p.evaluate(()=>(Q[0]&&String(Q[0].t||'')||'').slice(0,30))}))}catch(e){}return'held:'+h}
  await sleep(100)}}
function tally(L){const o={shown:0,held:0,none:0,scene:0,ring:0,dropped:0,heldIds:[],otherIds:[]};for(const [id,r] of L){if(r==='shown')o.shown++;else if(r==='none')o.none++;else if(r==='scene'||r==='ring'){o[r]++;o.otherIds.push(id+' '+r)}else if(r.startsWith('dropped:')){o.dropped++;o.otherIds.push(id+' '+r)}else{o.held++;o.heldIds.push(id+' '+r.slice(5))}}return o}
module.exports={clearOpen,openShown,tally,HOLD,STEP,tapPri,PRI,WHERE};
