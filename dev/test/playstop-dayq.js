/* review/playstop-dayq — PLAYSTOP-DAYQ (MAIN 190 flight order 28/11 18:10Z; robot digest E «hidden-queue softlock»): «Sang ngày mới» / «Chờ tin»
   greyed while the card that holds the day is HIDDEN (Q = 1–3: «Có người đến», «Nghe đồn», «Lịch tháng», «Kẻ hầu xin», «Xét phẩm cuối tháng»).
   ONE RULE under test: when the day cannot advance, the card that blocks it is ON TOP where she can see and tap it — never under another layer.
   This file: the people RING family (kitRing, KIT §104; MAIN ruling jdayq gate (c): a FOCUSED ring = an open person view). REAL taps, solo,
   Fold 755x1000 + iPad 1180x820. A card is «seen» only when a point of it is the top element (elementFromPoint), the robot's own rule.
   R1 ring open (not focused), a game card (no tap) arrives: a plain card («Nghe đồn»)      → on top (or held with the ring as the view, see R3)
   R2 ring open (not focused), a visitor «Có người đến» (encounter, opts) for someone here  → its say box / choices on top, never a .kfoc under the ring
   R3 ring FOCUSED on A (gate (c) = a person view): a plain game card arrives → held while she talks (cue «Chờ tin»); ONE tap on «Sang ngày mới»/«Chờ tin»
      → the card is on top (the ring steps back), never a dead tap
   R4 ring FOCUSED on A, a visitor for B arrives → plays on top (in the ring or after it), never under it
   Each case: the card must be on top within BAL.dayq.wake + 2 s, or after ONE real tap on #next; then she taps through and the buổi turns.
   MUTATE: KMUT=1 switches the rule off in the page (dqEncGhost / dqUnderRing / dqRingOwn → false) → R2 FAILS (LIVE 06f1c98a / b9ec6aa2 FAIL R2 the same).
   usage: node dev/test/playstop-dayq.js file:///…/index.html [shotDir]   (VP=1180x820 one device, CASES=R1,R2, KMUT=1) */
const {chromium}=require('./lib/dlgs-off').pw('off');/* road-dialogue: the road scene engine stays off so this turn drive keeps its old path (dlgs-guard-scan) */const [,,URL,OUT]=process.argv;const sleep=t=>new Promise(r=>setTimeout(r,t));
const VP=[[755,1000,2],[1180,820,2]].filter(v=>!process.env.VP||process.env.VP.split(',').includes(v[0]+'x'+v[1]));/* VP=1180x820: one device */
(async()=>{const b=await chromium.launch();let fails=0;const rows=[];
 for(const [W,H,DS] of VP){
  const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:OUT?DS:1,hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});
  await ctx.addInitScript(()=>{setInterval(()=>{document.querySelectorAll(".krskip").forEach(b=>b.click())},300)});
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.on('crash',()=>console.log('PAGE CRASH'));
  await p.route('**/assets.json',r=>r.fulfill({status:404,body:''}));
  await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&window.kitModal&&window.DQ&&DQ.stat,null,{timeout:240000});await p.waitForTimeout(2500);
  const st=()=>p.evaluate(()=>{const hid=el=>Object.getOwnPropertyDescriptor(HTMLElement.prototype,'hidden').get.call(el);const M=document.getElementById('modal');
   return {bk:(typeof wk==='function'?wk():(S.turn||0))+'.'+(S.buoi||0),buoi:S.buoi||0,used,Q:Q.map(m=>m.t),modal:!hid(M)||!!(window.DF&&DF.encM&&DF.F),mt:document.getElementById('mt').textContent,next:!document.getElementById('next').disabled,
    scene:!!document.querySelector('.kmov:not(.km-out)')||!!(window.DF&&DF.F&&!DF.encM),dawn:(()=>{const d=document.getElementById('dawn');return !!(d&&!hid(d)&&d.classList.contains('on'))})(),want:DQ.want,stat:Object.assign({},DQ.stat)}});
  /* a player tapping through whatever is on screen (morning panel, scene, card) — real taps */
  const tapAny=async()=>{const sel=await p.evaluate(()=>{const hid=el=>Object.getOwnPropertyDescriptor(HTMLElement.prototype,'hidden').get.call(el);const mark=e=>{document.querySelectorAll('[data-tt]').forEach(x=>x.removeAttribute('data-tt'));e.setAttribute('data-tt','1');return '[data-tt="1"]'};
    const dw=document.getElementById('dawn');if(dw&&!hid(dw)&&dw.classList.contains('on')){const bt=[...dw.querySelectorAll('button')].find(b=>b.offsetParent);if(bt)return mark(bt)}
    /* LIVE ≥ f009e1a6: the identity card «Thân phận kiếp này» carries the road picker (jkc «Vào cung ngay» / «Ở nhà chờ tuyển tú», data-kcp: a tap only
       re-picks the road and re-draws the card) — take the life with «Nhận thân phận» (data-nl=ok), never loop on the road button */
    {const nl=document.querySelector('#modal:not([hidden]) [data-nl=ok]');if(nl&&nl.getClientRects().length&&!nl.disabled)return mark(nl)}
    const vc=[...document.querySelectorAll('button')].find(b=>/Vào cung ngay/.test(b.textContent)&&b.offsetParent&&!b.hasAttribute('data-kcp'));if(vc)return mark(vc);
    /* a person view she opened (jdfv, not an encounter) is an activity: close it (its ✕) */
    if(window.DF&&DF.F&&!DF.encM){const x=document.querySelector('.kfoc .kfoc-x');if(x&&x.getClientRects().length)return mark(x)}
    /* a small open info card with its transparent catcher (jk4 kitCatchOn): the first tap outside only closes it */
    const kx=document.getElementById('kxcatch');if(kx&&!hid(kx)&&kx.getClientRects().length)return mark(kx);
    /* a gate scene (j93 .kmov.km-gate «Tiếp theo» / «Vào điện», new-life flow on LIVE ≥ f009e1a6) covers the screen it opens (#ov «Xét phong danh
       phận» under it): its own button first, a tap on what lies under it does nothing */
    {const g=[...document.querySelectorAll('.kmov.km-gate:not(.km-out)')].find(e=>e.getClientRects().length);if(g){const b=[...g.querySelectorAll('button')].find(b=>b.getClientRects().length&&!b.disabled);if(b)return mark(b)}}
    /* a mini-game screen (#ov: «Tuyển chọn» intro / result): skip it like the robot (Bỏ qua), else its next / close button */
    const ov=document.getElementById('ov');if(ov&&!hid(ov)){const bs=[...ov.querySelectorAll('button')].filter(b=>b.getClientRects().length&&!b.disabled);const b=bs.find(b=>/Bỏ qua/.test(b.textContent))||bs.find(b=>/Nhận|Tiếp|Xong|Đóng|Rời|Về|Thôi/.test(b.textContent))||bs[0];if(b)return mark(b)}
    /* a visitor playing in the jdfv stage scene (encounter): its say box / choice buttons, else its close */
    if(window.DF&&DF.F&&DF.encM){const f=document.querySelector('.kfoc');if(f){const bs=[...f.querySelectorAll('button,[role=button]')].filter(b=>b.getClientRects().length&&!b.disabled&&!b.classList.contains('kfoc-x'));const b=bs.find(b=>/^Thôi/.test(b.textContent.trim()))||bs[0]||f.querySelector('.kfoc-x');if(b)return mark(b);return mark(f)}}
    /* the «Luân hồi» origin roulette (jk2b #kroul, new-life flow on LIVE f009e1a6): skip it like the robot (Bỏ qua), else its next button */
    {const kr=[...document.querySelectorAll('[id^="kroul"],.kroul-ov')].find(e=>e.getClientRects().length);if(kr){const bs=[...kr.querySelectorAll('button')].filter(b=>b.getClientRects().length&&!b.disabled);const b=bs.find(b=>/Bỏ qua/.test(b.textContent))||bs.find(b=>/Tiếp|Nhận|Xong|Vào/.test(b.textContent))||bs[0];if(b)return mark(b)}}
    /* the selection scenes of a new life (jkitsel kitDialogue, «Chạm để tiếp ▸»): a tap on the line box goes on (only a box on top: a
       left-over box under the gate scene «Vào điện» is not tapped); its layer ignores button taps */
    {const top=e=>{const r=e.getBoundingClientRect();if(!r.width||!r.height)return false;const h=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return !!h&&e.contains(h)};const dv=[...document.querySelectorAll('.kdv-box')].find(top);if(dv)return mark(dv)}
    /* the cases' own queued scene (#tstkm) is tapped by the case loop, never here: tapAny tapping it raced the loop's check (K×6 iPad 1/6 «queued
       scene never played» with kmGhost 2, KMQ 0: the scene HAD played, tapAny closed it and the buổi turned before the loop looked) */
    const kc=[...document.querySelectorAll('.kmov:not(.km-out):not(#tstkm) button,#kpodov button,#kmrew button')].find(b=>b.getClientRects().length&&!b.disabled);if(kc)return mark(kc);
    const ko=document.querySelector('.kmov:not(.km-out):not(#tstkm)');if(ko&&ko.getClientRects().length)return mark(ko);
    const M=document.getElementById('modal');if(M&&!hid(M)){const o=[...M.querySelectorAll('.opt:not([disabled])')];const th=o.find(b=>/^Thôi/.test(b.textContent.trim()));if(th)return mark(th);if(o.length)return mark(o[0]);
     const c=M.querySelector('#mclose')||[...M.querySelectorAll('button')].find(b=>b.offsetParent&&!b.disabled);if(c)return mark(c)}return ''});
   if(!sel)return false;try{await p.tap(sel,{timeout:3000,force:true})}catch(e){await p.evaluate(s=>{const e=document.querySelector(s);e&&e.click()},sel)}return true};
  /* Q-SOFTLOCK owner (26/11): «nothing to tap» is only idle once the jdayq safety net (dqWake, BAL.dayq.wake ms + one 700 ms tick) has had its turn —
     a card held for a moment (a real game card the turn brought) is painted by that net; a drain that gave up at 1.5 s left it on screen after the
     case ended (case A «cards closed but the buổi did not advance» with a real «Có người tìm đến» card up; the changed jdayq line was not in those traces) */
  const BAL_W=await p.evaluate(()=>(BAL.dayq&&BAL.dayq.wake)||2000);
  const IDLE=await p.evaluate(()=>Math.ceil(((BAL.dayq&&BAL.dayq.wake)||2000)/500)+2);
  const drain=async(n=120)=>{let idle=0;for(let i=0;i<n&&idle<IDLE;i++){if(await tapAny()){idle=0;await sleep(350)}else{idle++;await sleep(500)}}};
  /* a fresh solo life at a quiet Buổi trưa (buổi 1) like the robot: start, accept «Thân phận», tap through, turn to buổi 1.
     LIVE ≥ f009e1a6 (selection-scene) starts a life with the «Luân hồi» roulette, the road picker on the identity card and the Dưỡng Tú viện
     selection scenes inside buổi 0: the old 8 × 900 ms loop returned while those still ran (case B «setup: turn not held» at bk 0.0 with a scene).
     Now it waits for a normal day (buổi 1, nothing queued or on screen, «Sang buổi» enabled), tapping like a player, up to NL_MS. */
  const NL_MS=+process.env.NL_MS||300000;
  /* test-side pick of the life, not a game bypass: re-roll (a new pending life each time, NL_KEY cleared, the quickcheck NEWLIFE idiom) until the
     life has no tú nữ selection days (jselxday selxDaysFit false: a hòa thân / palace start) and is not a servant life (cnv / isSrv, the quickcheck NEWLIFE rule; a game «Chuyển kiếp» into one is rolled again); these cases build their
     own buổi states and need a palace consort at a quiet buổi 1, not her 3 selection days (option-0 taps end in ban hoa about half the time). */
  const roll=async()=>{await p.evaluate(()=>{try{kmReset()}catch(e){}Q.length=0;SLOT=3;document.getElementById('title').hidden=true;
    for(let i=0;i<60;i++){try{store.set(NL_KEY,null)}catch(e){}start();const fit=typeof selxDaysFit==='function'&&selxDaysFit();if(!fit&&!(S.origin&&S.origin.k==='cnv')&&!(window.isSrv&&isSrv()))break}});
   /* SETUP only (not a step under test): take the life with «Nhận thân phận». A cung nữ card keeps the button out of view (page.tap: «not visible»),
      so after one real-tap try the button is clicked in the page; the cases' own taps stay real taps */
   for(let i=0;i<40;i++){const r=await p.evaluate(()=>{const b=document.querySelector('#modal [data-nl=ok]');if(!b)return Q.some(m=>/^Thân phận/.test(m.t||''))?'wait':'gone';return b.getClientRects().length&&!document.getElementById('modal').hidden?'vis':'hid'});
    if(r==='gone')break;if(r==='wait'){if(!(await tapAny()))await sleep(500);continue}
    if(r==='vis'&&i<2){try{await p.tap('#modal [data-nl=ok]',{timeout:3000,force:true})}catch(e){}}else await p.evaluate(()=>{const b=document.querySelector('#modal [data-nl=ok]');b&&b.click()});await sleep(900)}};
  /* a life that ends in its opening (a hòa thân «Lễ ra mắt» lost → «Duyên cung lỡ hẹn» → the game's own «Chuyển kiếp», or a new identity card) is
     rolled again the same way instead of being played through */
  const newLife=async()=>{const t0=Date.now();let quiet=0,same=0,mt0='';await roll();await drain();
   while(Date.now()-t0<NL_MS){const s=await st();if(s.buoi===1&&!s.Q.length&&!s.modal&&!s.scene&&!s.dawn&&s.next&&!s.want){if(++quiet>=2)return;await sleep(700);continue}quiet=0;
    if(await p.evaluate(()=>!!(S&&S.dead)||(S&&S.origin&&S.origin.k==='cnv')||!!(window.isSrv&&isSrv())||!!document.querySelector('#modal:not([hidden]) [data-nl=ok]')||Q.some(m=>/^(Duyên cung lỡ hẹn|Thân phận kiếp này)/.test(m.t||'')))){await roll();continue}
    /* SETUP only: a card that stays up through 25 taps (seen once: a «Tâm trạng · <name>» look-up card over «Người bên cạnh» whose ✕/Lui did
       nothing — the known robot «Tâm trạng ✕/Lui no effect» row, not this branch's family) is closed in the page and logged, so one dead card
       does not cost the whole case; the cases themselves never do this */
    if(s.modal&&s.mt===mt0){if(++same>=25){console.log('newLife setup: card «'+s.mt+'» stayed up through 25 taps — closed in page');await p.evaluate(()=>{try{closeModal()}catch(e){}});same=0}}else{same=0;mt0=s.mt}
    if(await tapAny()){await sleep(350);continue}
    /* nothing to tap: spend the khắc and turn like a player (the night / buổi 0 turn waits for her tap) */
    await p.evaluate(()=>{try{used=BAL.time.khac;render()}catch(e){}});
    if(s.buoi!==1&&await p.evaluate(()=>{const n=document.getElementById('next');return !n.disabled&&!Q.length})){try{await p.tap('#next',{timeout:2000,force:true})}catch(e){}}await sleep(900)}
   console.log('newLife: no quiet buổi 1 after '+NL_MS+' ms '+JSON.stringify(await st()))};
  /* KMUT=1: the PLAYSTOP-DAYQ rule switched off in the page (LIVE behaviour) — the cases must FAIL */
  if(process.env.PSDBG)await p.evaluate(()=>{window.__psDbg=1});
  if(process.env.KMUT==='1')await p.evaluate(()=>{window.dqEncGhost=()=>false;window.dqUnderRing=()=>false;window.dqRingOwn=()=>false});
  await newLife();console.log(`${W}x${H} life ready`,JSON.stringify((await st()).bk));
  const topOf=()=>p.evaluate(()=>{const hid=el=>Object.getOwnPropertyDescriptor(HTMLElement.prototype,'hidden').get.call(el);const on=e=>{if(!e||!e.getClientRects().length)return false;const r=e.getBoundingClientRect();if(r.width<4||r.height<4)return false;const t=document.elementFromPoint(Math.min(innerWidth-2,Math.max(2,r.left+r.width/2)),Math.min(innerHeight-2,Math.max(2,r.top+r.height/2)));return !!t&&(t===e||e.contains(t))};
    const M=document.getElementById('modal');const mod=!hid(M)&&[...M.querySelectorAll('button,.opt,.kopt')].some(on);
    const say=[...document.querySelectorAll('.kring-say,.kfoc .kfoc-say,.kfoc .ksay,.kfoc button,.kpk-n')].some(on);
    const n=document.getElementById('next');/* ours = the marked card, or a copy a wrapper made of it (a visitor card is re-titled «Người bên cạnh» on a new object): its own test line */const mk=m=>!!m&&(m.__ps||/Thử: tin đồn trong cung|sang thăm, nói vài lời/.test(String(m.h||'')));const q0=Q[0],ours=mk(q0),gone=!Q.some(mk)&&!(window.DF&&mk(DF.encM));return {mod,say,seen:mod||say,ours:ours&&(mod||say),gone,Q:Q.map(m=>m.t),ring:!!kitRing.cur,rsel:kitRing.cur?kitRing.cur.sel:null,enc:!!(window.DF&&DF.encM&&DF.encM===Q[0]),kfoc:!!document.querySelector('.kfoc'),
     next:n.textContent+(n.disabled?'(dis)':''),nextOn:on(n),bk:(typeof wk==='function'?wk():S.turn)+'.'+S.buoi}});
  /* SETUP: walk to the place with the most rivals (no retinue card: S.ent set for today), tap through what the arrival brings */
  const walk=async()=>{const r=await p.evaluate(()=>{window.__walkFree=1;const W=S.where||{};let best=null,bn=0;for(const k of places().map(x=>x.k)){const n=liveRivals(true).filter(v=>W[v.id]===k).length;if(n>bn){bn=n;best=k}}
     if(!best)return 'none';BAL.kring.minRing=99/* the case opens the ring itself (RING-ALL: the arrival count is BAL.kring.minRing) */;try{S.ent={d:j95sDay(),ids:[],at:best}}catch(e){}goTo(best);return best+':'+bn});
   let quiet=0;for(let i=0;i<80&&quiet<8;i++){const t=await topOf();if(!t.Q.length){quiet++;await sleep(500)}else{quiet=0;if(!(await tapAny()))await sleep(500)}}
   /* SETUP only: arrival cards the test tapper cannot answer (two-tap hand cards «Kỳ ngộ») are cleared in the page — the case starts from an empty queue */
   if((await topOf()).Q.length){await p.evaluate(()=>{Q.length=0;const M=document.getElementById('modal');M.hidden=true;M.classList.remove('kring-held');try{render()}catch(e){}});await sleep(1500)}return r};
  const openRing=async focus=>{await p.evaluate(()=>kitRing.open({mode:'person'}));await sleep(2600);if(focus){await p.evaluate(()=>kitRing.focus());await sleep(1800)}};
  const push=kind=>p.evaluate(kind=>{const P=curPeople();const R=kitRing.cur;const fr=R&&R.sel>=0&&R.list[R.sel]?R.list[R.sel].p.ref:null;
    const vs=P.map(x=>x.ref).filter(x=>x&&rivals.includes(x));const v=kind==='vB'?(vs.find(x=>x!==fr)||vs[0]):(vs[0]);
    const m=kind==='plain'?{t:'Nghe đồn',h:'<p>Thử: tin đồn trong cung.</p>',opts:[{n:'Đã rõ',fx:{}}]}:{ev:1,t:'Có người đến',who:pv(v),h:`<p>${v.name} sang thăm, nói vài lời.</p>`,opts:[{n:'Nhận lời',fx:{}},{n:'Thôi',fx:{}}]};
    m.__ps=1;/* SETUP: the daily big-event cap (jevc, by design) would defer a test visitor to a later day — lifted for the case */try{BAL.evc.cap=99;for(const k in BAL.evc.q)BAL.evc.q[k]=99}catch(e){}if(window.__psDbg){window.__psRm=[];const real=Q;const mkp=a=>new Proxy(a,{set(t,k,v){if(k==='length'&&v<t.length&&t.some(x=>x&&x.__ps))window.__psRm.push('len '+(new Error().stack||'').split('\n').slice(2,7).map(l=>l.trim().replace(/\(file:[^)]*\.html:(\d+):\d+\)/,'@$1').slice(3,50)).join(' < '));t[k]=v;return true},deleteProperty(t,k){t.splice?delete t[k]:0;return true}});Q=mkp(real);const sp=real.splice,sh=real.shift;real.splice=function(){const r=sp.apply(this,arguments);if(r.some(x=>x&&x.__ps))window.__psRm.push('splice '+(new Error().stack||'').split('\n').slice(2,7).map(l=>l.trim().replace(/\(file:[^)]*\.html:(\d+):\d+\)/,'@$1').slice(3,50)).join(' < '));return r};real.shift=function(){const r=sh.apply(this,arguments);if(r&&r.__ps)window.__psRm.push('shift '+(new Error().stack||'').split('\n').slice(2,7).map(l=>l.trim().replace(/\(file:[^)]*\.html:(\d+):\d+\)/,'@$1').slice(3,50)).join(' < '));return r}}Q.push(m);showModal();return m.t+' '+(v&&v.name)},kind);
  const CASES={R1:[false,'plain'],R2:[false,'vA'],R3:[true,'plain'],R4:[true,'vB']};
  const order=(process.env.CASES||'R1,R2,R3,R4').split(',');
  for(const k of order){const [foc,kind]=CASES[k];let r='';try{
    if((await st()).buoi>=2)await newLife();const w=await walk();console.log(k,'walk',w,JSON.stringify(await topOf()));if(w==='none'){rows.push(`${W}x${H} ${k}: SKIP no rival placed`);continue}
    await openRing(foc);const t0=await topOf();console.log(k,'ring',JSON.stringify(t0));if(!t0.ring){r='setup: ring did not open';throw 0}
    const c=await push(kind);let seen=false,how='',taps=0;
    /* OUR card (marked __ps) must be the card on top: by itself within BAL.dayq.wake + 2 s, or after ONE real tap on #next. Cards queued before it
       (arrival events) are tapped through like a player (they are on top themselves, else that is the bug too) */
    const t9=Date.now()+BAL_W+2000;let hid=0,lastT=null;
    const tEnd=Date.now()+90000;
    while(!seen&&Date.now()<tEnd){const t=await topOf();if(t.ours){seen=true;how=taps?'after '+taps+' tap(s) on #next':'by itself';break}
     if(t.gone){const dx=await p.evaluate(()=>({rm:window.__psRm,qIsArr:Array.isArray(Q),st:DQ.stat,kfoc:[...document.querySelectorAll('.kfoc')].map(e=>e.className+' '+e.getClientRects().length),ring:!!kitRing.cur,log:(S.log||[]).slice(-4).map(x=>typeof x==='string'?x:JSON.stringify(x).slice(0,120))}));r=`card «${c}» left the queue without being on top (last look ${JSON.stringify(lastT)}; ${JSON.stringify(dx).slice(0,700)})`;break}lastT=t;
     if(t.seen&&!t.ours){if(!(await tapAny()))await sleep(300);continue}/* an earlier card is on top: she answers it */
     if(Date.now()<t9){await sleep(250);continue}
     if(taps>=3)break;taps++;try{await p.tap('#next',{timeout:2000,force:true})}catch(e){}await sleep(1500)}
    const t1=await topOf();if(OUT)await p.screenshot({path:`${OUT}/${W}x${H}-${k}.png`});
    if(!r&&!seen)r=`card «${c}» never on top (Q ${JSON.stringify(t1.Q)}, ring ${t1.ring} sel ${t1.rsel}, enc ${t1.enc}, kfoc ${t1.kfoc}, next «${t1.next}» onTop ${t1.nextOn}) after ${taps} taps`;
    else if(!r&&taps>1)r=`card «${c}» on top only ${how} (dead taps before)`;
    else if(!r){/* she taps through everything; the queue must never sit HIDDEN (cards in Q, nothing on top) for longer than wake + 2 s */
     let hidFor=0,end=Date.now()+60000;while(Date.now()<end){const t=await topOf();if(!t.Q.length)break;if(t.seen||t.ring){hidFor=0;if(t.seen){if(!(await tapAny()))await sleep(300)}else{await p.evaluate(()=>{try{kitRing.close()}catch(e){}});await sleep(300)}continue}
      hidFor+=300;await sleep(300);if(hidFor>BAL_W+2000){r=`after «${c}»: queue ${JSON.stringify(t.Q)} hidden (nothing on top) for ${hidFor} ms`;break}}}
    rows.push(`${W}x${H} ${k}: ${r?'FAIL '+r:'PASS'} [${c}; ${how||'-'}]`)}catch(e){if(!r)r='error '+(e&&e.message||e);rows.push(`${W}x${H} ${k}: FAIL ${r}`)}
   if(r)fails++;console.log(rows[rows.length-1]);await p.evaluate(()=>{try{kitRing.close()}catch(e){}});await drain()}
  if(errs.length){fails++;rows.push(`${W}x${H} page errors: ${errs.slice(0,3).join(' | ')}`)}
  await ctx.close()}
 console.log(rows.join('\n'));console.log(fails?`PLAYSTOP-DAYQ: ${fails} FAIL`:'PLAYSTOP-DAYQ: ALL PASS');await b.close();process.exit(fails?1:0)})();
