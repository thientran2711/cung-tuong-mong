/* Shared test helper: get past the first-run screens of a fresh new game like a player does.
   1) new-game roulette overlay (#kroul / #kroulw): tap "Bỏ qua" (.krskip)
   2) first-run download screen (#kload): tap "Vào cung ngay" ([data-kl=go]) when it is offered (it is offered
      when the pictures cannot be downloaded, e.g. offline sandbox)
   Usage:
     const {dismissRoulette,autoDismissRoulette}=require('./lib/roulette');
     await autoDismissRoulette(ctx);   // once per context/page, before page.goto: keeps tapping those buttons in the background
     await dismissRoulette(page);      // right after start(): wait for the overlays, tap, wait until they are gone
   The loading placeholder #kroulw has no button: it is waited out (the roulette replaces it).
   3) a side-line dialogue scene (jdlgs) is tapped through (autoDismissRoulette adds lib/dlgs-off.js AUTOTAP; passNewLifePopups taps it). */
const DLG=require('./dlgs-off.js');
const {keepNotesSeen}=require('./notes-seen');
const BUSY=()=>!!(document.getElementById('kroul')||document.getElementById('kroulw')||document.querySelector('#kload:not(.out)'));
async function dismissRoulette(page,opt){
  const o=Object.assign({wait:4000,max:45000},opt||{});
  const t0=Date.now();let tapped=false,quietSince=0;
  while(Date.now()-t0<o.max){
    const busy=await page.evaluate(BUSY);
    if(!busy){if(!quietSince)quietSince=Date.now();if(Date.now()-quietSince>(tapped?500:o.wait))break;await page.waitForTimeout(100);continue}
    quietSince=0;
    for(const sel of ['#kroul .krskip','#kload [data-kl="go"]']){
      const b=page.locator(sel);
      if(await b.count()&&await b.first().isVisible()){try{await b.first().tap({timeout:2000})}catch(e){try{await b.first().click({timeout:2000})}catch(e2){}}tapped=true}
    }
    await page.waitForTimeout(100);
  }
  return tapped;
}
/* background auto-tap (the long-standing test convention), for scripts that call start() many times */
async function autoDismissRoulette(target){
  await target.addInitScript(()=>{
    /* a fresh browser profile = first-run: the game starts a ~1 GB picture download (#kload). Tests must not download it:
       the bulk requests (marked ctmload / x-ctm-load) fail like an offline phone, the screen then offers "Vào cung ngay"
       and the tap below enters the game, exactly the player path. */
    const f0=window.fetch;window.fetch=function(u,o){try{const url=String(u&&u.url||u);const h=o&&o.headers;
      if(/ctmload=1/.test(url)||(h&&(h['x-ctm-load']||(h.get&&h.get('x-ctm-load')))))return Promise.reject(new TypeError('test: first-run download blocked'))}catch(e){}return f0.apply(this,arguments)};
    setInterval(()=>{document.querySelectorAll('.krskip,#kload [data-kl="go"]').forEach(b=>b.click())},300)});
  /* rv27: a wiped storage keeps the «Điều mới trong cung» record (lib/notes-seen.js) */
  await keepNotesSeen(target);
  /* a side-line dialogue scene (jdlgs) is tapped through like a player (lib/dlgs-off.js AUTOTAP): a bot that pressed on under it
     left DLGS.playing on and every later card hidden (review/sideline-dlg F3) */
  await DLG.autoTap(target);
}
/* contest / mini-game result: a podium (#kpodov, tap its "Tiếp") may sit over the result card, and the card has no visible
   "Đã hiểu" button: a player closes it with the kit ✕ (.kit-x[data-kitx=ov]), which presses #kg82ok for them. */
/* reward moments (.kmov, e.g. the chest #kmrew): a player taps the chest to open it, then "Nhận" ([data-km-close]) */
async function clearMoments(page){
  for(let i=0;i<10&&await page.locator('.kmov').count();i++){
    const t=page.locator('.kmov [data-km-close]');
    if(await t.count()&&await t.first().isVisible())await t.first().tap({timeout:3000}).catch(()=>{});
    else await page.locator('.kmov').last().tap({timeout:3000,position:{x:200,y:300}}).catch(()=>{});
    await page.waitForTimeout(700);
  }
}
async function closeResult(page){
  for(let i=0;i<12;i++){
    await clearMoments(page);
    if(!await page.locator('#kpodov').count())break;
    const n=page.locator('.kpod-next').first();
    if(await n.count()&&await n.isVisible())await n.tap({timeout:5000}).catch(()=>{});else await page.locator('.kpod-stage').first().tap({timeout:3000}).catch(()=>{});
    await page.waitForTimeout(700);
  }
  await clearMoments(page);
  const x=page.locator('#kg82 .kit-x[data-kitx="ov"],#kg82 .kit-x[data-kitx="kgback"]');
  await x.first().waitFor({state:'visible',timeout:8000}).catch(()=>{});
  if(await x.count()&&await x.first().isVisible())await x.first().tap({timeout:8000});
  else await page.evaluate(()=>{const o=document.getElementById('kg82ok');if(o)o.click()});
}
/* passNewLifePopups = THE ONE shared new-life pass of the test harness (B-RING-2 job 2, 02/12; B-FRAME-1 11ac69b5 tut-replay fix made shared, law 11):
   from a fresh start() to a LIVE, IDLE kiếp. A player taps through the new-life popups (identity card «Nhận thân phận», «Vào cung ngay», notices …):
   1) the #modal card's primary button by text (o.pri), else its ✕; 2) a KIT 81 scene's ONE .kmend; 3) a side-line dialogue scene (lib/dlgs-off);
   4) (new) the opening's stage talk / choice hand / result card outside #modal: a visible button in .kscn / .khand / .kmov (o.pri first, else the first).
   Since the opening PLAYS the 3 tú-nữ days (jselxday, selxDaysOn()), the pass then ENDS them the ui-tour way (o.opening 'end', default): S.selx2 days off + done,
   o.buoi buổi passed (default 3: the day-one card is pushed again until its buổi is over), queue emptied, #modal hidden, scene layers removed, render().
   o.opening 'play' keeps the opening (a test of the opening itself). Only the playable opening is force-ended; a card the pass cannot tap (loop hit max, or a card with no button) returns stuck:true + title and idle:false, nothing is hidden or dequeued. Returns {taps, opening:'none'|'ended'|'kept', idle, stuck, title} so a caller can assert it. */
async function passNewLifePopups(page,opt){
  const o=Object.assign({max:40,pri:['Nhận thân phận','Vào cung ngay','Vào cung','Đã hiểu','Tiếp','Nhận việc','Tạ ơn','Nhận','Đóng','Lui'],opening:'end',buoi:3},opt||{});
  await dismissRoulette(page);let taps=0;
  const pick=async loc=>{const bt=await page.locator(loc).all();const vis=[];for(const x of bt)if(await x.isVisible().catch(()=>false))vis.push(x);
   for(const t of o.pri)for(const x of vis)if((((await x.textContent().catch(()=>''))||'').trim()).startsWith(t))return x;return null};
  let hitMax=true,quiet=0,noHit=0;
  for(let i=0;i<o.max;i++){
    if(await DLG.tap(page)==='x'){taps++;await page.waitForTimeout(250);continue}
    const st=await page.evaluate(()=>({q:Q.length,m:!document.getElementById('modal').hidden,sc:!!document.querySelector('.kscn button,.khand button,.kmov:not(.km-out) button')}));
    if(!st.q&&!st.m&&!st.sc){/* a tap can push the next card a beat later (the day-one card): empty must hold over a settle before it counts as passed */if(++quiet>=2){hitMax=false;break}await page.waitForTimeout(700);continue}quiet=0;
    /* B-NEWLIFE-4: the act's RESULT toast holds the next card by design (jverdict.js result-first, RF.held; «Tiếp» on screen, hit-testable) — a player taps «Tiếp». */
    const rt=page.locator('.rtoast.kres-hold .kres-next:visible').first();
    if(await rt.count()){await rt.tap({timeout:3000}).catch(()=>{});taps++;await page.waitForTimeout(500);continue}
    const km=page.locator('.kmend:visible').first();
    if(await km.count()){await km.tap({timeout:3000}).catch(()=>{});taps++;await page.waitForTimeout(700);continue}
    let hit=st.m?await pick('#modal button'):null;
    if(!hit&&st.m)for(const x of await page.locator('#modal button').all()){if(await x.isVisible()&&/mclose|kit-x/.test(((await x.getAttribute('class'))||'')+' '+((await x.getAttribute('id'))||''))/* B-NEWLIFE-3: class AND id (was class||id: «Theo ma ma» #mclose class «main kbtn» was never found → stuck on Tiền truyện 4/4, origin cnv) */){hit=x;break}}
    if(!hit&&st.sc){/* B-NEWLIFE-3: only a button a finger can reach — a scene bubble («Theo ma ma») can sit over the choice hand; tapping the covered card failed 40x (word-clear-wit stuck «Ngươi bắt gặp»). Free = the element at its centre is itself. */
      const free=async x=>x.evaluate(el=>{const r=el.getBoundingClientRect();const e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return !!e&&(e===el||el.contains(e))}).catch(()=>false);
      const all=await page.locator('.kscn button:visible,.khand button:visible,.kmov:not(.km-out) button:visible').all();const fr=[];for(const x of all)if(await free(x))fr.push(x);
      for(const t of o.pri){for(const x of fr)if((((await x.textContent().catch(()=>''))||'').trim()).startsWith(t)){hit=x;break}if(hit)break}
      if(!hit&&fr.length)hit=fr[0]}
    if(!hit&&!st.m&&!st.q){hitMax=false;break}
    if(hit){noHit=0;await hit.tap({timeout:3000}).catch(()=>{});taps++}
    else if(++noHit>=3){/* a card with nothing the pass can tap: the OPENING's own choice card (its hand is what the force-end below ends) or a stuck card (reported, never hidden) */
      if(o.opening==='end'&&await page.evaluate(()=>{try{return typeof selxDaysOn==='function'?!!selxDaysOn():!!(S&&S.selx2&&S.selx2.days)}catch(e){return false}}).catch(()=>false))hitMax=false;
      break}
    await page.waitForTimeout(700);
  }
  /* what is still on screen when the loop ends: a card the pass could not tap through = STUCK (B-RV-13 REVIEW 1: never report a life as passed when it was not) */
  const left=await page.evaluate(()=>{const t=[];try{Q.forEach(m=>t.push(String(m&&(m.t||(m.kit&&m.kit.title))||'?').slice(0,60)));
    const md=document.getElementById('modal');if(md&&!md.hidden){const h=md.querySelector('h1,h2,h3,.kit-t,.kt,.mt');t.push('#modal:'+String((h||md).textContent||'').replace(/\s+/g,' ').trim().slice(0,60))}
    document.querySelectorAll('.kscn button,.khand button,.kmov:not(.km-out) button').forEach(b=>{if(b.offsetParent!==null)t.push('btn:'+String(b.textContent||'').trim().slice(0,30))})}catch(e){t.push('?')}return t}).catch(()=>['?']);
  const on0=await page.evaluate(()=>{try{return typeof selxDaysOn==='function'?!!selxDaysOn():!!(S&&S.selx2&&S.selx2.days)}catch(e){return false}}).catch(()=>false);
  /* STUCK = the loop hit `max`, or a card is up while the life is NOT in its playable opening. A card up WHILE the opening is on is the opening's own
     (its day card is pushed again right after a tap) and is what the force-end below removes. */
  const stuck=hitMax||(!!left.length&&!on0);
  const r=stuck?'none':await page.evaluate(([mode,nb])=>{let op='none';try{const on=typeof selxDaysOn==='function'?selxDaysOn():!!(S&&S.selx2&&S.selx2.days);
    /* force-end ONLY the playable opening (selxDaysOn()); a life that is not in its opening days is left exactly as the player left it */
    if(on&&mode==='play')op='kept';else if(on&&mode==='end'){op='ended';
     if(S.selx2){S.selx2.done=1;S.selx2.days=0}if(S.selx)S.selx.done=1;Q.length=0;for(let i=0;i<nb;i++){try{nextBuoi()}catch(e){}Q.length=0}
     const m=document.getElementById('modal');if(m)m.hidden=true;document.querySelectorAll('.kscn,#rtoast,.kmov,.kroul,#kroul,#kroulw').forEach(e=>e.remove());document.body.classList.remove('kscn-on','kdlg-on');render()}}catch(e){}
    return op},[o.opening,o.buoi]);
  await page.waitForTimeout(600);
  const idle=!stuck&&await page.evaluate(()=>!Q.length&&document.getElementById('modal').hidden&&!(typeof selxDaysOn==='function'&&selxDaysOn())).catch(()=>false);
  /* B-NEWLIFE-3: a game card can be pushed ~1.5 s AFTER the queue went empty (LIVE c9f2eca8: «Điều mới trong cung» / «Việc tháng» → tut-replay «replay did not start»): idle must hold over a longer settle, else pass again (max 3 rounds) */
  if(idle&&!(o._d>=4)){await page.waitForTimeout(2200);
   const late=await page.evaluate(()=>!!Q.length||!document.getElementById('modal').hidden||!!document.querySelector('.kscn button,.khand button,.kmov:not(.km-out) button')).catch(()=>false);
   if(late){const r2=await passNewLifePopups(page,Object.assign({},opt||{},{_d:(o._d||0)+1,opening:'end'}));return Object.assign({},r2,{taps:taps+r2.taps,opening:r==='none'?r2.opening:r})}}
  return {taps,opening:r,idle,stuck,title:stuck?left.join(' | '):''};
}
/* assertIdle(res,who): a caller that needs a passed life exits 1 with the card title when the pass was stuck / not idle (B-RV-13 REVIEW 1, B-NEWLIFE-1) */
function assertIdle(res,who){if(res&&!res.stuck&&res.idle)return;console.error((who||'passNewLifePopups')+': new-life pass NOT idle '+JSON.stringify(res||null));process.exit(1)}
/* takeTrays: a reward tray on screen («Mâm thưởng … · Chạm để mở») is ALIVE, not stuck: tap it open + «Nhận» (clearMoments) until none is left
   (a closed game may post its own tray a moment later) → how many rounds it took (0 = none was up). Gates that judge «nothing on screen / Sang buổi
   greyed» call it first (next-dead, q-softlock; B-KIT-PK-2 job 6 family, B-RV-10 1/10) */
async function takeTrays(page){let n=0;for(let i=0;i<6;i++){if(!(await page.locator('.kmov:not(.km-out)').count()))break;n++;await clearMoments(page);await page.waitForTimeout(800)}return n}
/* newLife = THE ONE new-life entry of the test harness (B-NEWLIFE-2 job 2, law 11: no two copies of "get a life that is ready to test").
   via:'player' (default) — the life was started the player's way (real taps / start() through Luân hồi): the pass taps the new-life popups and ends the playable opening
                            (passNewLifePopups, opt as there); returns {via,taps,opening,idle,stuck,title}.
   via:'sync'             — the test needs the world at once and does not test the popups: lib/boot-life bootLife (start() with __nlInner, waits for S/places/people);
                            returns {via,stuck:!ok,idle:ok,title:why,boot}. Same stuck/idle contract: stuck:true + title, idle:false when the life is not ready. */
async function newLife(page,o){o=o||{};const via=o.via||'player';
 if(via==='sync'){const b=await require('./boot-life').bootLife(page,o);return {via,taps:0,opening:'none',idle:!!b.ok,stuck:!b.ok,title:b.ok?'':String(b.why||'?'),boot:b}}
 return Object.assign({via},await passNewLifePopups(page,o))}
module.exports={newLife,passNewLifePopups,assertIdle,dismissRoulette,autoDismissRoulette,closeResult,clearMoments,takeTrays};
