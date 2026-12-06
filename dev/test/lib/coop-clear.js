/* coop-clear — THE one shared "a player taps it away" step of every co-op test bot's clear() (LAW 11, owner OD:L52/L474;
   rv coop-host-lag-r3, MAIN CHÍNH 103 order 22/11 02:50Z). Before: the same taps were pasted into ~60 bots in 3 versions
   (night-balance-bundle [data-km-close], coop-thin-g-f1 jfocus/jdfv, coop-host-lag-r2-r2) → every merge of two lanes conflicted.
   Now each bot's clear() calls  require('./lib/coop-clear.js').first(o, <its own page step>)  and only its own extra steps stay inline.
   Order (a player always meets them on top of the game first):
     0. a HELD result card «Tiếp ▸» (jverdict) when it is the top of the screen                          (COOP-QCARD, RV-173)
     1. the Luân hồi roulette of a new life: «Bỏ qua» (#kroul .krskip)                                   (night-balance-bundle / coop-thin-g-f1)
     1b. a podium (#kpodov): its «Tiếp» .kpod-next — the room's cards wait behind it (review/day-queue-2, owner 24/11 ~22:02Z)   (DAYQ-4)
     2. a manual kit scene (night-end «Nhận» #kneov, reward box, person reveal): its own close [data-km-close]; the kit ITEM REVEAL (jfx kitGain)
        closes only on its «Nhận» .krevok (no [data-km-close] marker yet, KIT_REQUESTS) — a player taps it (rv night-ledger-coop-r2)
        — skipped while window.__noclose is set (cn-force probe keeps the scene open on purpose)          (rv night-balance-bundle 735606d8)
     2b. a full-screen scene (.kmov): its own end (.kmend / .krevok / its last button), else one tap (skipped under window.__noclose)  (coop-thin-g-f1 #7)
     3. a jfocus dialogue line «Tiếp ▸» (.kfoc-next, e.g. cnvScold on a cung nữ)                          (coop-thin-g-f1 30e12013)
     4. a jdfv encounter: an NPC's card plays in the jfocus scene (Q[0].dfSeen, centre modal hidden): pick a choice «m<k>» (.kfoc-b)
                                                                                                          (coop-thin-g-f1 c40d175b; OPEN A of coop-host-lag-r2)
     2b. a kit SELECTION scene (jkitsel kitScene + kitDialogue, the tú nữ days: rooms / hall / drama / result per girl / her ban hoa): a player TAPS the scene
        layer for the next line (selx-flow.js does the same). Before (SELSCENE-15, coop-e2e a1 138/149): no bot tapped it — kept lives only got past because
        the bot clicked the HIDDEN card under the scene (visibility:hidden keeps offsetParent), which no player can do; her own ban hoa scene has no card
        under it → the guest sat on «Chạm để tiếp» for ever (the ending + rebirth wait for the scene to end)
     5. the steal mini-game window kg82 (jsmg, night bundle): «Thôi, không chơi» #kg82skip (gone from herGame since owner 26/11: its rules screen's kit ✕ «Quay lại» = give up) / the result frame's kit ✕ — was pasted in coop-e2e,
        cn-force, coop-night only; the other bots sat on its intro for ever (x.st "mg": pool-face / room-faces / emo-seat / guest-names r3)
     0. (first) a SIDE-LINE DIALOGUE SCENE (jdlgs.js, KIT §95 kitDialogue) plays before a side-line card and hides it until read: a player taps
        the scene (one tap finishes the typing line, the next moves on; after the last line the card shows). While its figures load
        (DLGS.playing, no DLGS.cur yet) the bot waits. Count: window.__dlgsTapN. The tap is lib/dlgs-off.js TAP (one copy).                       (review/sideline-dlg 24/11: coop-e2e 129/143 before)
     5b. any other kg82 board's kit «Bỏ qua» (.kquick, e.g. the «Phối đồ» board #tsdskip — no clock of its own); 5c. a board's one-road result «Đã hiểu» (#toildone)   (review/coop-night-live)
     6. a mini game in the game frame #ov (dress board, toilette, lessons …): played out like a player (done / kit quick skip / result ✕) — coop-thin-g-f1 #7
     7. the selection days' Dư đồ map opened by «Ra Dư đồ» (her free card hidden under it): its «‹ Dư đồ» back                     (coop-thin-g-relive-r1)
   tap(o)  → 'x' when it tapped something, '' otherwise (page closed / navigating = '').
   first(o, fn [, arg]) → 'x' after a tap, else the bot's own step o.p.evaluate(fn, arg).
   Count: window.__kfocN = taps of 3 + 4 (coop-room-faces prints it); window.__kpkN = taps of 4c (plaques); window.__kringGoN = ✓ of 0b; __kringSayN / __kringPkN / __kringXN = 1r. */
const TAP0=()=>{const vis=x=>!!x&&x.offsetParent!==null&&!x.disabled;
 /* 0. a HELD result card (jverdict ob-verdict-3: «KẾT QUẢ … Tiếp ▸», the next card waits until she taps it away) — tapped only when its «Tiếp ▸» is really
    the top of the screen at its centre (a player cannot tap a card another layer covers; COOP-QCARD RV-173: the card sat under the selection scene) */
 {const t=document.getElementById('rtoast'),b=t&&t.classList.contains('kres-hold')&&t.classList.contains('on')?t.querySelector('.kres-next'):null;
  if(b){const r=b.getBoundingClientRect();const h=r.width?document.elementFromPoint(r.left+r.width/2,r.top+r.height/2):null;if(h&&(t.contains(h)||h.id==='kxcatch')){window.__kresN=(window.__kresN||0)+1;b.click();return'x'}}}
 /* 0b. a CARD shown as the vòng người (jkring modalRing, KIT §104: a card whose choices are ≥ 2 people — «Việc khó xử» kopav, offer / spy / hire … — is
    held hidden under the ring): the player taps the bright front person, then her «Chọn» plaque; a locked «Chọn» → back + turn to the next person.
    Before (B r5; coop-hang-e R1/H1/H2/HK, 108/116): no bot knew the ring → the seat sat on that card for ever (top of the screen = kring-band) */
 {const R=typeof kitRing!=='undefined'&&kitRing.cur;if(R&&R.o&&R.o.modal&&!window.__noRing0b/* B r6 proof switch: COOP_NORING=1 = the bot without this step (LIVE harness) */){window.__kringN=(window.__kringN||0)+1;
  /* E2-COOP-4 (T16 F4 br-4): a LIFTED plaque → its ✓ «Chọn» (.kpk-gob, the kit pick chip, KIT §98.1) as a player does; else the first ENABLED plaque
     (a locked one only shows its «why»). Before: the first visible plaque every round, ✓ never tapped (a pick relied on the 2nd tap of the lifted body) */
  const PB=[...R.L.querySelectorAll('.kpk .kpk-b')].filter(x=>x.offsetParent!==null);const okB=x=>!x.disabled&&!x.classList.contains('kfoc-off');
  const gob=[...R.L.querySelectorAll('.kpk-gob')].find(x=>x.offsetParent!==null&&!x.disabled);
  if(gob&&PB.some(x=>x.getAttribute('aria-pressed')==='true'&&okB(x))){window.__kringGoN=(window.__kringGoN||0)+1;gob.click();return'x'}
  const pb=PB.find(okB);if(pb){pb.click();return'x'}
  if(PB.length){try{kitRing.back();setTimeout(()=>{try{kitRing.turnBy(1)}catch(e){}},700)}catch(e){}return'x'}
  if(!R.busy&&!(R.sel>=0))try{kitRing.focus()}catch(e){}return'x'}}
 /* 0c (B-COOP-THING-7, coop-week-wait C stall h2/r_1: Q «Quà mừng», #modal.kri-hide, the gift RING on top «Quà mừng · Tặng cho …» with ✕ and «Tặng»,
    both seats «Chờ hảo hữu…» for good): a card drawn as the VÒNG BẢO VẬT (jkring-item kriGiftOpen, KIT kitRingItem) is ON SCREEN for a player — she gives
    a piece or taps ✕ (onClose = the card's own ✕: the card ends). No bot knew this ring → the seat sat on it. The bot taps ✕ (focus → back, then ring → close),
    as a player who gives nothing. Count: window.__kriN. */
 {const R=typeof kitRingItem!=='undefined'&&kitRingItem.cur;const x=R&&R.L&&R.L.querySelector('[data-kri="x"]');if(x&&x.getClientRects().length&&getComputedStyle(R.L).visibility!=='hidden'){window.__kriN=(window.__kriN||0)+1;x.click();return'x'}}
 const rs=document.querySelector('#kroul .krskip');if(rs&&rs.offsetParent!==null){rs.click();return'x'}
 /* 1a. the roulette's picture wait (jk2b kitRoulette: ≤ 8 s cover #kroulw «Tranh luân hồi đang trải…», no button on it): a player waits — 'x' keeps
    the bot's clear() polling, so the roulette's «Bỏ qua» is tapped the moment it shows (coop-title-leave guest ☰ race, SANGBUOI r4 25/11) */
 if(document.getElementById('kroulw'))return'x';
 /* 1r. the PLACE RING (jkring person mode, KIT §104 — not the modal ring of 0b) with HER person focused (E2-COOP-4, T16 F4 br-4: host «Việc khó xử» j7c
    card of the focused person played IN the ring: say box, then plaques «Nhờ Cung nữ thân tín …» / ✓ — no step knew the ring: 4/4c look inside .kfoc only,
    the say box reads pointerup, never a click → the seat sat on it for ever). A player: (i) taps the say box (.kring-say) for the next line; (ii) her
    person's card plays in the ring (Q[0].dfSeen, DF.F = the ring's adapter): the ✓ of the lifted plaque, else the first ENABLED plaque (lift);
    (iii) a card WAITING while she is in the ring (DAYQ gate c, «Chờ tin»; Q[0] not seen) → the ring's ✕ «Lui» (back out of the person), as 4b-x for
    her own person view. Every tap only when it is the top of the screen at its centre. Counts: window.__kringSayN / __kringPkN / __kringXN. */
 {const R=typeof kitRing!=='undefined'&&kitRing.cur;if(R&&R.o&&!R.o.modal&&R.L&&R.L.isConnected&&R.sel>=0&&!R.busy){
  const top=x=>{if(!x||x.offsetParent===null&&getComputedStyle(x).position!=='fixed')return false;const r=x.getBoundingClientRect();if(!r.width||!r.height)return false;const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !!h&&(h===x||x.contains(h))};
  const sy=R.L.querySelector('.kring-say');if(R.saying&&sy&&top(sy)){window.__kringSayN=(window.__kringSayN||0)+1;const r=sy.getBoundingClientRect(),o={bubbles:true,cancelable:true,clientX:r.left+r.width/2,clientY:r.top+r.height/2,pointerType:'touch',isPrimary:true};
   sy.dispatchEvent(new PointerEvent('pointerdown',o));sy.dispatchEvent(new PointerEvent('pointerup',o));return'x'}
  const q0=typeof Q!=='undefined'&&Q[0];const enc=!!(q0&&q0.dfSeen&&typeof DF==='object'&&DF&&DF.F&&DF.F===R.F);
  if(enc){const PB=[...R.L.querySelectorAll('.kpk .kpk-b')].filter(top);const okB=x=>!x.disabled&&!x.classList.contains('kfoc-off');
   const gob=[...R.L.querySelectorAll('.kpk-gob')].find(x=>top(x)&&!x.disabled);
   if(gob&&PB.some(x=>x.getAttribute('aria-pressed')==='true'&&okB(x))){window.__kringPkN=(window.__kringPkN||0)+1;gob.click();return'x'}
   const pb=PB.find(okB);if(pb){window.__kringPkN=(window.__kringPkN||0)+1;pb.click();return'x'}}
  else if(q0&&!q0.dfSeen&&!R.saying&&!(typeof dqRingOwn==='function'&&dqRingOwn(q0))/* her person's own card is about to play in the ring: wait */){const x=R.L.querySelector('.kring-x .kit-x');if(x&&top(x)){window.__kringXN=(window.__kringXN||0)+1;x.click();return'x'}}}}
 /* 1b. a podium on screen (j90 kitPodiumShow: her contest's «Hội phối đồ» / mini-game dais): its «Tiếp» (.kpod-next), as a player does —
    since review/day-queue-2 (owner 24/11 ~22:02Z) the cards of the room wait while she is on the dais, so a bot that never taps it holds the room night for ever */
 const kp=document.querySelector('#kpodov .kpod-next');if(kp&&kp.offsetParent!==null&&!kp.disabled){kp.click();return'x'}
 /* 1c (RV-173 coop-clear-rv173 8e1121d3: tap the held «Tiếp ▸») = step 0 above, which taps it only when it is really the top of the screen — a player cannot tap a covered card (COOP-QCARD) */
 /* 2a. a KIT §81 scene's ONE end button (kitSceneEnd j93: `.km-endon > .kmend` «Tiếp theo» / «Đã hiểu» / «Ta biết rồi») — the kmStage scenes (.kmov:
    flip tablet «Hoàng thượng lật thẻ bài», edict, bloom, gloom, ink, soft) AND the new-day picture (jne kitNewDay on #dawn «Bình minh …»). They never close
    by themselves; a player taps that button (lib/kmscene.js __kmNext is the same selector, solo tests). A tap on the dawn picture before its button shows
    skips to the button (jne host.onclick), as a player does. Before (RV r2 coop-rebirth-end on 8f287017, 30/33 twice: once on the dawn, once on the flip
    tablet over the room's cards): only coop-e2e's own clear() tapped .kmend → this bot and the others sat on the scene for ever (both seats pend).
    Tapped only when it is really the top of the screen at its centre. Count: window.__kmEndN. */
 {const L=[...document.querySelectorAll('.km-endon > .kmend')].filter(x=>x.offsetParent!==null&&!x.disabled&&x.getClientRects().length);
  /* RV r3 (coop-rebirth-end n3: two §81 scenes stacked, the flip tablet «Ta biết rồi» UNDER the new-day picture «Tiếp theo», both end buttons at the
     same spot): the button a player taps is the one ON TOP at that spot — before, only the first in DOM order was tried, its centre hit the other
     scene's button → no tap, both seats sat for ever (week end never reached) */
  const top=L.map(x=>{const r=x.getBoundingClientRect();const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return h&&L.find(y=>y===h||y.contains(h))}).find(Boolean);
  if(top){window.__kmEndN=(window.__kmEndN||0)+1;top.click();return'x'}
  /* no end button on top (none yet, or covered): the dawn picture before its button is tapped (jne skip), as a player does */
  {const d=document.getElementById('dawn');if(d&&!d.hidden&&d.classList.contains('on')&&d.querySelector('.kne-beat')){window.__kmEndN=(window.__kmEndN||0)+1;d.click();return'x'}}}
 if(!window.__noclose){const kc=[...document.querySelectorAll('.kmov [data-km-close],.kmov .krevok')].find(x=>vis(x)&&x.getClientRects().length);if(kc){kc.click();return'x'}}
 /* 2a-bis (RV r3, coop-rebirth-end n2/n4/n5 on the branch AND live2 on LIVE 64444069): a KIT §81 stage still before its list / button (jne kitNightEnd
    #kneov «Đêm mặn nồng»: done false, «Nhận» 0×0, kmBusy true, the picture is the top of the screen) — a player taps the picture (its own click
    handler shows the list + button: st.ov click → fin), the bot only knew the button → the seat sat for ever behind it (cards in Q unseen).
    Tapped only when that stage is the top at the screen centre and shows no button. Count: window.__kmTapN. */
 {const h=document.elementFromPoint(innerWidth/2,innerHeight/2);const v=h&&h.closest&&h.closest('.kmov:not(.km-out)');
  if(v&&![...v.querySelectorAll('[data-km-close],.kmend,button')].some(b=>b.offsetParent!==null&&b.getClientRects().length&&b.getBoundingClientRect().width>0)){window.__kmTapN=(window.__kmTapN||0)+1;h.click();return'x'}}
 {const sc=document.querySelector('body.kscn-on .kscn');if(sc&&sc.querySelector('.kdv-box')&&getComputedStyle(sc).visibility!=='hidden'){window.__kscnN=(window.__kscnN||0)+1;sc.click();return'x'}}
 /* E2-COOP-2 (N14h L13 e2e reds ×3, «kpk taps 444» behind «Kẻ hầu» / «Việc chủ sai» / «Hoàng thượng»): a focus scene UNDER THE VEIL (KIT §106
    kitUnderCover: #game>.kcov-u, the open card is the screen on top) cannot be tapped by a player — every focus step below skips it (unC) */
 const unC=x=>{try{return !!(window.kitUnderCover&&kitUnderCover(x))}catch(e){return false}};
 const kf=[...document.querySelectorAll('.kfoc-next')].find(x=>x.offsetParent!==null&&!unC(x));if(kf){window.__kfocN=(window.__kfocN||0)+1;kf.click();return'x'}
 const q=typeof Q!=='undefined'&&Q[0];const kb=q&&q.dfSeen?[...document.querySelectorAll('.kfoc-b:not(.kfoc-off)')].find(x=>x.offsetParent!==null&&!unC(x)&&/^m\d+$/.test(x.dataset.id||'')):null;
 if(kb){window.__kfocN=(window.__kfocN||0)+1;kb.click();return'x'}
 /* 4b-x (E2-COOP-2, N14h L13 e2e reds «qPaint gate dlg:kfoc» ×2: host «Việc chủ sai» / guest «Hoàng thượng» waited while the bot tapped the plaques
    + ✓ of a jdfv PERSON VIEW 444×; tabs «Hầu hạ 2/2 …», body without kring-on = her own view, not the ring). DAYQ-3: a card waits while her own
    person view is open and shows when she leaves it; the view's ✕ is on top (elementFromPoint). A player with a card waiting leaves the view —
    the bot taps that ✕ (once per card; an encounter card playing IN the view, Q[0].dfSeen, is answered by 4b, never closed). Guard: the same view
    tapped 60× with the same Q top → ✕ too (a player stops). Count: window.__kfocXN. */
 {const fv=[...document.querySelectorAll('.kfoc')].find(x=>x.offsetParent!==null&&!x.classList.contains('kfoc-closing'));
  if(fv&&!unC(fv)&&!document.body.classList.contains('kring-on')){const q0=typeof Q!=='undefined'&&Q[0];const G=window.__kfocG=window.__kfocG||{};if(G.el!==fv||G.q!==q0){G.el=fv;G.q=q0;G.n=0}G.n++;
   if((q0&&!q0.dfSeen)||G.n>60){const x=fv.querySelector('.kfoc-x');if(x&&x.offsetParent!==null){const r=x.getBoundingClientRect();const h=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
    if(h&&fv.contains(h)){window.__kfocXN=(window.__kfocXN||0)+1;G.n=0;x.click();return'x'}}}}}
 /* 4c. a card played as kit PLAQUES on the focus scene (jkpick kitPick, KIT §98: .kpk-b plaques; a tap lifts one, its ✓ «Chọn» chip .kpk-gob picks it) —
    B r6 coop-e2e s0-3 on LIVE c2ac3711: a servant guest's cnvScold «… quở mắng» stood as 3 plaques, the bot knew only «Tiếp ▸» / m<k> → seat stuck for good */
 {const vis=x=>!!x&&x.offsetParent!==null&&!x.disabled&&!x.closest('[hidden]')&&!unC(x);const go=[...document.querySelectorAll('.kfoc .kpk-gob,.kpk-go .kpk-gob')].find(vis);
  if(go){window.__kpkN=(window.__kpkN||0)+1;go.click();return'x'}
  /* 4d. a mini-game intro on the focus scene (.kfoc-skip «Bỏ qua — kết quả thường» beside «Sẵn sàng — bắt đầu chơi»): a player who will not play takes the
     plain result (B r6 coop-e2e LIVE run, a servant host stuck on it with Q empty) */
  const sk=[...document.querySelectorAll('.kfoc .kfoc-skip')].find(vis);if(sk){window.__kpkN=(window.__kpkN||0)+1;sk.click();return'x'}
  const pk=[...document.querySelectorAll('.kfoc .kpk-b')].find(x=>vis(x)&&!x.classList.contains('kfoc-off')&&x.getAttribute('aria-pressed')!=='true');if(pk){window.__kpkN=(window.__kpkN||0)+1;if(typeof __koptGo==='function')__koptGo(pk);else pk.click();return'x'}}/* the ONE plaque road when the page has the reader (lib/kopts.js) */
 /* 5. the steal mini-game window (jsmg herGame after «Tranh sủng» / «Chặn ngự giá», kg82): «Thôi, không chơi» on its intro, the result frame's kit ✕
    — never under a full-screen scene (a player touches the scene first) */
 if(![...document.querySelectorAll('.kmov')].some(x=>!x.classList.contains('km-out')&&getComputedStyle(x).display!=='none'&&getComputedStyle(x).visibility!=='hidden')){const kg=[...document.querySelectorAll('#kg82skip')].find(x=>x.offsetParent!==null&&!x.disabled&&!x.closest('[hidden]'))||[...document.querySelectorAll('#kg82 .kg82act button')].find(x=>x.offsetParent!==null&&!x.disabled&&!x.closest('[hidden]')&&/^(Bỏ qua|Đã hiểu$)/.test(x.textContent.trim()))||/* KK76 (K-OPTS-READER coop-pool-face): herGame has NO «Thôi, không chơi» since owner 26/11 ~22:43Z (jsmg.js:65 «the kg82 ✕ gives up», KIT 32.10) → on its rules screen a player who will not play taps the frame's kit ✕ «Quay lại» */(typeof KG82!=='undefined'&&KG82.ready?[...document.querySelectorAll('#ov .kit-x[data-kitx=kgback]')].find(x=>x.offsetParent!==null):null)||(typeof KG82!=='undefined'&&KG82.phase==='result'?[...document.querySelectorAll('#ov .kit-x[data-kitx=kgback],#ov .kit-x[data-kitx=ov]')].find(x=>x.offsetParent!==null):null)||(typeof window.stealMgBusy==='function'&&window.stealMgBusy()&&!document.getElementById('kg82skip')?[...document.querySelectorAll('#ov .kit-x')].find(x=>x.offsetParent!==null):null)/* B r5: any other kg82 steal screen: its ✕ gives up (KIT 32.10) */;if(kg){kg.click();return'x'}
  /* 5b. any other kg82 board on screen with its kit «Bỏ qua» (kitQuick .kquick: the «Phối đồ» board #tsdskip, toilette, mưu kế …) — a player who
     opened a board finishes it; since review/day-queue-2 (DAYQ-3, gate (c) in a room) the room's cards wait while a board is open, so a bot that
     never closes a board with no clock («không giới hạn») held its seat's cards — and the room's week — for ever (review/coop-night-live) */
  const kq=[...document.querySelectorAll('#ov .kquick')].find(x=>x.offsetParent!==null&&!x.disabled&&!x.closest('[hidden]')&&x.getClientRects().length);if(kq){kq.click();return'x'}
  /* 5c. a kg82 board showing ONE road only (its result / notice, e.g. the toilette result «Đã hiểu» #toildone): a player reads it and taps it */
  const ovb=document.getElementById('ov');if(ovb&&!ovb.hidden&&ovb.getClientRects().length&&getComputedStyle(ovb).display!=='none'){/* #ov is position:fixed (offsetParent is always null) */const one=[...ovb.querySelectorAll('button')].filter(x=>x.offsetParent!==null&&!x.disabled&&x.getClientRects().length&&!x.classList.contains('kit-x'));if(one.length===1&&/^(Đã hiểu|Xong|Tiếp|Nhận)/.test(one[0].textContent.trim())){one[0].click();return'x'}}}
 /* 6. a mini game open in the game frame #ov (F6b dress board «Hội phối đồ» → Tự tay phối đồ, toilette, lessons, contests …; every one has the kit
    quick option, owner 18/11 mg-skip-all): a player plays it out — its «…done» / quick «…skip» (her maid picks, Để trời định), a «Bỏ qua / Xong /
    Thôi / Đã hiểu / Tiếp / Đóng» button, or on a result screen the frame's kit ✕ (presses #kg82ok / #kg92ok, the result applies). Never a button
    under a full-screen scene (hit-test). Was pasted in coop-e2e clear() and coop-thin-g mgSkip only; coop-cyc / coop-night / coop-timer sat on
    her board for ever while the host waited for her (CW.frPz → gHold: «som» / night / timer reds, coop-thin-g-f1 #7). */
 {const ov=document.getElementById('ov');if(ov&&!ov.hidden&&getComputedStyle(ov).display!=='none'){const vh=e=>{if(!(e&&e.offsetParent!==null&&!e.disabled))return false;const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;if(x<0||y<0||x>=innerWidth||y>=innerHeight)return true;const h=document.elementFromPoint(x,y);return !h||e.contains(h)||!h.closest('.kmov')};
  const b=[...ov.querySelectorAll('[id$=done]')].filter(vh).pop()||[...ov.querySelectorAll('[id^=toilmoc],[id$=skip]')].filter(vh).filter(e=>e.id!=='mgskip'&&!e.dataset.tsk).pop()||[...ov.querySelectorAll('[id$=skip]')].filter(vh).pop()||[...ov.querySelectorAll('button')].find(b=>/^(Bỏ qua|Xong|Thôi|Đã hiểu|Tiếp|Đóng)/.test(b.textContent.trim())&&vh(b))||((document.getElementById('kg82ok')||document.getElementById('kg92ok'))?[...ov.querySelectorAll('button')].find(x=>x.textContent.trim()==='✕'&&vh(x)):null);
  if(b){b.dataset.tsk=1;b.click();return'x'}}}
 /* 7. the selection days' Dư đồ (jselxsc SELSCENE-9: «Ra Dư đồ» on her free card «Đông sở» opens the map on tab go; the card STAYS in Q, hidden
    under the map by design, Q[0].selxMapUp): a player taps the map's «‹ Dư đồ» (#panel [data-kpmback], jpm kpmBackHook) → her card is back.
    Before (coop-thin-g-relive-r1 week-wait warm-up FAIL, both seats Q «Đông sở» + «Hảo hữu vào cung», #modal hidden, tab go): every bot step that picks
    a random road could take «Ra Dư đồ» and then sat on the map for ever (no bot knew the map) — law 11: one row here for every co-op bot */
 {try{const m=typeof Q!=='undefined'&&Q[0];if(m&&m.selxMapUp){const bk=document.querySelector('#panel [data-kpmback]');if(bk&&bk.offsetParent!==null){bk.click();return'x'}if(typeof window.kpmBackHook==='function'&&window.kpmBackHook())return'x'}}catch(e){}}
 return''};
/* step 0 is THE shared side-line scene tap of lib/dlgs-off.js (one copy), run first in the same in-page call */
const DLG=require('./dlgs-off.js');
const TAP=eval('(()=>('+DLG.TAP+')()||('+TAP0+')())');
async function tap(o){try{if(process.env.COOP_NORING)await o.p.evaluate(()=>{window.__noRing0b=1});return await o.p.evaluate(TAP)}catch(e){return''}}
/* a kit selection scene covers the game (body.kscn-on): a player can only touch the scene — the bot's own step (cards, #next, tabs) waits (2b) */
/* RV-173: body.kscn-on is ALSO set by the kit STAGE dialog (jkstage, Bundle 1: #modal.kstg is the card itself) — only a real scene layer (.kscn) covers the game */
const SCN=()=>{try{return document.body.classList.contains('kscn-on')&&!!document.querySelector('.kscn')}catch(e){return false}};
async function first(o,fn,arg){if(await tap(o)==='x')return'x';try{if(await o.p.evaluate(SCN))return''}catch(e){return''}return arg===undefined?o.p.evaluate(fn):o.p.evaluate(fn,arg)}
/* the helper taps as a yes/no (coop-thin-g mgSkip): true when it tapped */
async function mg(o){return (await tap(o))==='x'}
/* SCR — a stuck seat's screen + night relay, for any bot's failure dump: o.p.evaluate(SCR) (modal title / buttons, visible scenes and
   overlays with their buttons, S.mg, the jnf night word nfDebug + S.nfLast, coop-e2e's day / relay traces when that bot installed them) */
const SCR=()=>{const V=x=>!!x&&x.offsetParent!==null;const bt=r=>[...r.querySelectorAll('button')].filter(V).map(x=>(x.id||x.className||'').toString().slice(0,24)+':'+x.textContent.trim().slice(0,20)+(x.disabled?'(off)':'')).slice(0,12);
 const m=document.getElementById('modal');let nf=null;try{nf=typeof nfDebug==='function'?nfDebug():null;if(nf){nf.last=S.nfLast?{d:S.nfLast.d,fin:S.nfLast.fin,ph:S.nfLast.ph}:null;/* why nfOn() reads false on this seat */nf.why={dead:!!(S&&S.dead),srv:typeof isSrv==='function'?!!isSrv():null,kc:typeof isKc==='function'?!!isKc():null,park:typeof nfParked==='function'?!!nfParked():null,rank:S&&S.rank,place:S&&S.place,home:S&&S.home}}}catch(e){}
 return{day:typeof wk==='function'?wk():null,modal:m&&!m.hidden?{t:((document.getElementById('mt')||{}).textContent||'').slice(0,60),b:bt(m)}:null,
  sx:(()=>{try{const Z=S.selx2;return{sel:S.selx?{done:S.selx.done|0,art:S.selx.art||''}:null,days:Z?Z.days|0:null,at:Z&&Z.at,ban:Z&&Z.ban|0,mw:window.__selxMw||null,qk:typeof selxQK==='function'?selxQK():null,dead:!!S.dead,clk:window.__selxClk||null}}catch(e){return null}})(),
  scn:(()=>{const L=document.querySelector('.kscn');return L?{box:!!L.querySelector('.kdv-box'),t:(L.innerText||'').slice(0,80),taps:window.__kscnN|0}:null})(),
  ov:[...document.querySelectorAll('.kmov,#ov,#kg82,.kcf,#kroul,#kneov,.kfoc')].filter(x=>V(x)||getComputedStyle(x).display!=='none'&&x.getClientRects().length).map(x=>({k:(x.id||x.className).toString().slice(0,40),b:bt(x)})).slice(0,8),
  mg:typeof S!=='undefined'&&S&&S.mg?Object.keys(S.mg).slice(0,6):null,/* SELSCENE-17: the dialog hold gates (jnf night gate ← jflip cfBusy; j52 identity card NLP; the stage day title) */hold:(()=>{try{return{NLP:typeof NLP!=='undefined'?!!NLP:null,nlQ:Q.some(m=>m&&m.nl),cfB:typeof cfBusy==='function'?!!cfBusy():null,cfA:typeof cfAge==='function'?cfAge():null,nfX:S&&S.nfX?JSON.stringify(S.nfX).slice(0,120):null,pend:!!(window.COOPW&&COOPW.pend),dawn:(()=>{const d=document.getElementById('dawn');return d?(!d.hidden)+':'+d.className:null})(),dt:!!document.getElementById('kdaytc'),cfd:(window.__cfdbg||[]).slice(-4)}}catch(e){return String(e)}})(),nf,ntr:window.__nfTr||null,dtr:window.__dayTr||null}};
/* lifeWait(o, clear) — LAW 11 (SELSCENE-17, coop-e2e tt-A1 «#next enabled» + «buổi 3:0 advanced for both»): a seat that is still MAKING her life — her 3 selection
   days (jselxday selxDaysOn), a kit selection scene on screen (body.kscn-on), a life that just ended (S.dead: her «Kiếp này» card → Chuyển kiếp), the
   rebirth choice (COOPW.inLife) — has no «Sẵn sàng» to press; the room clock waits for her too (jcooptimer myLife). A bot's press budget (80 tries) only
   counts tries in her playing life: before, a life that ended at the selection (ban hoa) and was reborn into a second set of days INSIDE one press
   (each try = one scene tap + 250 ms while a scene is up) spent the whole budget → a false «#next enabled» FAIL. Every bot's press calls this first.
   Cap 6 min (≈45 cards + scenes per set of days), as coop-e2e daysThrough.
   B r7: body.kscn-on counts only with a scene layer (.kscn) or a stage dialog (#modal.kstg) really on screen; a leaked class → window.__kscnLeak {n, at}. */
const MAKING=()=>{try{if(typeof S==='undefined'||!S)return true;if(S.dead)return true;if(window.COOPW&&COOPW.inLife)return true;if(document.body.classList.contains('kscn-on')){const M=document.getElementById('modal');if(document.querySelector('.kscn')||(M&&M.classList.contains('kstg')&&M.offsetParent!==null&&!M.hidden))return true;/* B r7: body.kscn-on with NO scene layer and NO stage dialog on screen = a leaked class (nothing to tap) — not «making her life»; counted, never waited on (coop-e2e s1 silent stalls: lifeWait 6 min × 80 tries) */const L=window.__kscnLeak=window.__kscnLeak||{n:0};L.n++;if(!L.at)L.at=(S.day||0)+'.'+(S.buoi||0)+' modal:'+(M?M.className+'|'+(M.hidden?'h':'')+(M.offsetParent?'v':''):'none')+' cur:'+!!(typeof kitScene==='object'&&kitScene&&kitScene.cur)}return typeof selxDaysOn==='function'&&!!selxDaysOn()}catch(e){return false}};
async function lifeWait(o,clear,ms=360000){const t0=Date.now();while(Date.now()-t0<ms){let m=false;try{m=await o.p.evaluate(MAKING)}catch(e){return}if(!m)return;await clear(o);await new Promise(r=>setTimeout(r,200))}}
module.exports={mg,TAP,tap,first,SCR,lifeWait,MAKING};
