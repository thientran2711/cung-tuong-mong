/* ================= jdayq: ONE NEW-DAY ORDER (owner 24/11 ~18:05Z flight bug (5); her standing rule OD 15/11 ~23:20Z "spread events across buổi") =================
   Owner (f4–f6): after the Múa mini-game the «Tác phẩm tự tay · Nhận» reveal was on screen and the game jumped to the new day BEFORE she tapped «Nhận»;
   the new day then piled everything at once: the old reward, «Tin trong cung», the Tuần lục book (already open UNDER the other popups), a «Phụ tuyến»
   event at the first morning.
   (a) OLD DAY FIRST: the buổi / day never turns while a big moment of the old buổi is pending — a kit motion scene (kmPush queue: kitGain «Nhận»,
       kitReward chest/tray, edict, bloom, night card …) open or waiting. The turn is HELD (not lost): it runs by itself once the last scene is closed.
       SOLO ONLY: a co-op room is left exactly as before (its own book / night / week gates; same random draws on both seats). Bots: off (no UI).
   (b) ONE ORDER for the new day: day title card (jne kitNewDay) → Tuần lục book (j87) → only after she CLOSES the book: «Tin trong cung» first →
       then the day's events, spread across the buổi by D13 (jspread, BAL.spread.cap per buổi) with the FIRST buổi of a new day capped at
       the morning cards only: an unslotted world card goes to BAL.spread.dawnSlot, an optional j68 event is held by BAL.spread.dawnOpt
       (owner: "Mới sáng sớm là có sự kiện tới tìm liền ngay lập tức") — never on top of the book.
       While the #dawn host (title card / book) is up, no queued card (#modal) is painted and no kit motion scene starts (j93 kmFree already waits on
       #dawn); when it closes, the news card is moved to the front and shown; motion scenes of the new day wait until the news card is closed.
   (c) NOTHING STARTS INSIDE AN ACTIVITY (owner 24/11 ~22:02Z real, item (1), shot v9: she tapped «Điểm trang», the khắc turned and a visitor
       («Quý phi … lặng lẽ tiến lại») played BEHIND the mini-game intro before she pressed «Sẵn sàng»): while she is inside an activity —
       a mini-game screen (#ov: intro «Sẵn sàng», play, result), a kit motion scene on screen (reward, reveal, edict …), the podium, the
       roulette, an on-figure game or a person view she opened herself (jdfv kitFocus) — no queued card (centre card or the jdfv stage
       «say» scene of a visitor) is painted and no new kit motion scene starts; a card that was painted in the same tap that opened the
       activity is taken back (hidden, the stage scene closed, nothing chosen) and shown again, unchanged, once she has finished.
       A card she opens from inside the activity (a tap there) still shows. Every khắc / buổi event reaches her through these two queues.
       (c) runs in a CO-OP ROOM too (DAYQ-3): it is paint-only (no S key, no random draw, no message; the card stays in Q, which the room's
       own gates already wait on), so both seats keep one world. Tests: dev/test/dayq-hold-coop.js.
   ONE queue for the whole family: every card that arrives at a buổi / day turn goes through Q + showModal (held here), every big moment through
   kmPush (held by kmFree); both gates are here, in one place. Installed LAST (outermost wrappers, after every module's own). No save data, no UI,
   no player-visible text. Numbers: BAL.dayq + BAL.spread.dawnSlot / dawnOpt (jbal2.js). Tests: dev/test/dayq-order.js (day turn), dev/test/dayq-hold.js (every khắc event source × activity), dev/test/dayq-hold-coop.js (gate (c) in a co-op room). Report: dev/handover/reports/day-queue.md
   ===================================================================================================================================== */
const DQ={want:null,t:0,mt:0,newsHold:0,fo:null,stat:{held:0,ran:0,dropped:0,modalHeld:0,newsFirst:0,kmHeld:0,actHeld:0,pulled:0,actKm:0,painted:0,tapPaint:0,netArm:0,rearm:0,newsLet:0,newsPass:0,tapRe:0,afterPaint:0,staleNext:0}};
/* solo only: a co-op room keeps its own gates (jcoopworld reshowQ already waits on the book; night / week gates pace the turn) and its seats must
   draw the same random numbers in the same order — holding cards there would shift j68's draws on one seat (worlds drift) */
function dqUi(){try{return !window.__bot&&!(window.COOPW&&COOPW.on)&&typeof S!=="undefined"&&!!S&&!S.dead}catch(e){return false}}
/* gate (c) «nothing painted inside an activity» is PAINT ONLY (j3 showModal / the jdfv stage encounter / kmFree start of a kit scene): no S key, no
   random draw, no room message — the card stays in Q, so the room's own gates (Q.length / S.mg) already wait for it. It runs in a co-op room too
   (DAYQ-3: the room showed her v9 bug on both seats); gates (a) day turn and (b) book / news order stay solo (dqUi). Bots: off. */
function dqUiC(){try{return !window.__bot&&typeof S!=="undefined"&&!!S&&!S.dead}catch(e){return false}}
/* review/coop-night-live (LIVE coop-night FAIL, Foreman B 25/11): in a co-op room gate (c) holds a card ONLY while her own buổi is still open.
   Once the ROOM waits on her seat — her week end is pending (CW.pend, after her night), a held buổi step (pendBuoi), she pressed Sẵn sàng
   (bend / night-ready), or the room clock ran out on her buổi (jcooptimer overdue) — a card held behind an activity is painted as before
   DAYQ-3: the room's own bounds (her reading, autoRead of a one-road card, nightAfk's carry) need it on her screen, and the room's gates
   (sendEnd / nextBuoi / forceNight: !Q.length) wait on it. Without this an activity with no clock of its own (the «Phối đồ» board, kg82,
   «không giới hạn») left open on one seat held that seat's cards hidden for ever: her week end never went, the partner sat on «Chờ hảo hữu…».
   Solo: unchanged (dqRoomOwes is false outside a room). */
function dqRoomOwes(){try{const c=window.COOPW;if(!c||!c.on)return false;return !!(c.pend||c.pendBuoi||c.bend||(c.nReady&&c.nReady())||(c.tm&&c.tm.od&&c.tm.od()))}catch(e){return false}}
function dqHoldC(){return dqUiC()&&!dqRoomOwes()}
function dqForced(){const c=window.COOPW;return !!(c&&(c.on||c.allow||c.allowN))}
/* the REAL hidden state of an element (jspread lets game code read #modal as open during a buổi change) */
const DQ_HID=Object.getOwnPropertyDescriptor(HTMLElement.prototype,"hidden");
function dqHidden(el){try{return DQ_HID&&DQ_HID.get?DQ_HID.get.call(el):el.hidden}catch(e){return true}}
/* (a) a big moment of the old buổi still pending: a kit motion scene open (kmBusy) or queued (KMQ), a mini-game screen, the podium, the roulette */
function dqOldPending(){try{
  /* a scene being prepared (kitNightEnd preloads its picture before kmStage) counts too; a busy flag with no scene in the page for longer than
     BAL.dayq.stale ms is stale (never blocks the day) */
  if(typeof kmBusy!=="undefined"&&kmBusy){if(dqOn(".kmov:not(.km-out),#kmrew")){DQ.bz=0;return true}const n=Date.now();if(!DQ.bz)DQ.bz=n;if(n-DQ.bz<((BAL.dayq&&BAL.dayq.stale)||10000))return true}else DQ.bz=0;
  if(typeof KMQ!=="undefined"&&KMQ.length)return true;
  /* the other old-buổi screens of the family: a mini-game screen / its result (#ov), the podium (j90), the roulette */
  const ov=document.getElementById("ov");if(ov&&!dqHidden(ov)&&dqShown(ov))return true;
  if(dqOn('#kpodov,[id^="kroul"],.kroul-ov'))return true}catch(e){}return false}/* only what is on screen (dqOn): a ghost host never holds the turn */
/* (b) the new-day host (#dawn: kitNewDay title card, then the Tuần lục book) is on screen */
function dqDawn(){try{const vis=el=>!!(el&&!dqHidden(el)&&el.getBoundingClientRect().width>0&&getComputedStyle(el).display!=="none");
  /* only a host that is REALLY on screen with its content (a leftover class / empty host after a new life never holds a card) */
  const d=document.getElementById("dawn");if(vis(d)&&(d.classList.contains("on")||d.classList.contains("kne-day"))&&d.querySelector(".kbk,.kne"))return true;
  /* the kit day title card (#kdaytc, review/kit-daytitle, not on main yet) counts as part of the new-day host */
  const k=document.getElementById("kdaytc");if(vis(k))return true;return false}catch(e){return false}}
function dqIsNews(m){return !!(m&&typeof m==="object"&&(m.kind==="news"||/^Tin trong cung/.test(String(m.t||""))))}
function dqIsEnd(m){return !!(m&&typeof m==="object"&&(m.kind==="end"||/end|death|pcm|nlcard/.test(m.cls||"")))}
/* «Tin trong cung» first after the book (an ending / death card keeps its place) */
function dqNewsFirst(){try{const M=$("modal");if(!Q.length||(M&&!dqHidden(M)))return;const N=Q.filter(dqIsNews);if(!N.length||Q[0]===N[0]&&Q.slice(0,N.length).every(dqIsNews))return;
  const i=Q.findIndex(dqIsNews);if(Q.slice(0,i).some(dqIsEnd))return;Q=N.concat(Q.filter(m=>!N.includes(m)));DQ.stat.newsFirst++}catch(e){console.error("dayq news",e)}}
function dqPoll(){return BAL.dayq.poll}
/* (c) she is inside an activity: the root element of it (null = free). Mini-game screen, kit motion scene ON SCREEN (a queued one is not an
   activity yet), podium, roulette, the jdfv person view she opened herself or its on-figure game (an encounter scene opened by a card is the card) */
/* coop-rebirth-stuck / FAST LANE F1 (25/11): only an element that is REALLY ON SCREEN is an activity. A scene / podium / roulette / reward host left in
   the page but not rendered (display:none, [hidden], zero size: a reset, a rebirth, a closed screen) held a queued card for ever — Q kept it, #modal
   stayed hidden, «Sang ngày mới» / «Sẵn sàng» was dead with nothing on screen, and the safety net (dqFreeScreen) never fired either. */
function dqOn(sel){try{for(const e of document.querySelectorAll(sel))if(dqShown(e))return e}catch(e){}return null}
function dqActEl(){try{const ov=document.getElementById("ov");if(ov&&!dqHidden(ov)&&dqShown(ov))return ov;
  /* the podium a card opens for ITSELF (j90 wiring 2, «podium first, then the panel»: Q[0].__podDone) is part of that card, not an activity over it */
  const own=Q[0]&&Q[0].__podDone;const k=dqOn(own?".kmov:not(.km-out),#kmrew,[id^=\"kroul\"],.kroul-ov":".kmov:not(.km-out),#kmrew,#kpodov,[id^=\"kroul\"],.kroul-ov");if(k)return k;
  /* button-crawl-fix-5 (F #10 25/11 11:01Z, robot s6d: «Sang ngày mới» greyed, Q = 12 cards, NOTHING on screen): the person view is an activity
     only while it is ON SCREEN. A tap on another tab parks it (jdfv dfTabLayers: .kfoc hidden, DF.F kept) — she is no longer inside it, so the
     waiting card shows on the tab she is on; a view whose layer is gone (no .kfoc) holds nothing either (it used to return document.body = held for ever) */
  const D=window.DF;if(D&&D.F&&(D.play||(DQ.fo&&D.tk===DQ.fo))){const f=dqOn(".kfoc");if(f)return f;
   if(D.play&&!f&&(typeof tab==="undefined"||tab==="act"))return document.body/* an on-figure game drawn on the stage itself */;if(!dqRingEl())return null}
  /* DAYQ-RING (MAIN 189 RULING 28/11 15:21Z on owner 24/11 ~22:02Z «card held while a person view is open»): the people ring is the ONE figure view of a
     place (KIT §104; jkring wraps dfOpen: a tap on a ringable figure opens the ring, not .kfoc). A FOCUSED ring (kitRing.cur.sel >= 0: big figure + plaques,
     DF.F = the ring's adapter) IS an open person view: a card the game posts waits until she leaves the focus (back / ✕), then shows unchanged. A ring
     that only turns (nobody focused) is the place stage; a ring that is the face of a card (o.modal) is that card. Paint only, as the rest of (c). */
  return dqRingEl()}catch(e){}return null}
function dqRingEl(){try{const R=window.kitRing&&kitRing.cur;if(!R||!(R.sel>=0)||(R.o&&R.o.modal)||!R.L)return null;return dqShown(R.L)?R.L:null}catch(e){return null}}
/* ===== PLAYSTOP-DAYQ (MAIN 190 flight order 28/11; robot digest E «hidden-queue softlock»: «Sang ngày mới» / «Chờ tin» greyed, Q = 1–3
   «Có người đến» / «Nghe đồn» / «Lịch tháng» / «Kẻ hầu xin» / «Xét phẩm cuối tháng», nothing to tap).
   ONE RULE: when the day cannot advance, the card that blocks it is ON TOP where she sees and taps it — never under another layer, never
   «painted» only in the queue's books. The people RING (jkring, a kit scene .kscn z 57) is the layer the old gates did not know:
   (1) gate (c) (DAYQ-RING dqRingEl, above): the FOCUSED ring = an open person view — a game card waits while she talks there (cue «Chờ tin»);
       ONE tap on «Sang ngày mới» / «Chờ tin» steps the ring back and shows the card (dqBring);
       a visitor about the person she holds plays IN the ring (jdfv → the ring's own say / plaques), never held;
   (2) a visitor «Có người đến» for anybody else opened its jdfv encounter view (.kfoc z 46) UNDER the ring: DF.encM === Q[0] told every net «it is
       playing» — Q kept it, the day was dead with the encounter invisible. A card that would play under the ring steps the ring back first;
   (3) the on-screen rule for the encounter itself (law 11, same family as dqShown r3/r4): an encounter whose view is not on screen (its layer gone,
       hidden, or under the ring) is NOT playing — the card is taken back unchosen (as dqPull) and painted again by the nets.
   Paint / navigation only: no S key, no random draw, no number; solo (dqUi) for (2)/(3) like the other nets; bots: the ring is off. */
function dqRing(){try{const R=window.kitRing&&kitRing.cur;return R&&R.L&&!(R.o&&R.o.modal)?R:null}catch(e){return null}}
function dqRingWho(R){try{return R&&R.sel>=0&&R.list[R.sel]?R.list[R.sel].i:null}catch(e){return null}}
/* the card is a visitor about the person the ring holds: jdfv plays it in the ring (dfHasFig wrap, jkring) */
function dqRingOwn(m){try{const R=dqRing();const i=dqRingWho(R);return i!=null&&!!m&&!!m.opts&&typeof dfWhoIdx==="function"&&dfWhoIdx(m)===i}catch(e){return false}}
/* the card would open a jdfv encounter (.kfoc on the stage) while the ring covers the stage */
function dqUnderRing(m){try{if(!dqRing()||!m||!m.opts||!m.opts.length||m.dfSeen||dqRingOwn(m))return false;if(typeof dfWhoIdx!=="function"||typeof dfEncOn!=="function")return false;return dfEncOn()&&dfWhoIdx(m)>=0}catch(e){return false}}
/* T14: any person ring whose layer is on screen (focused or not), not the ring's own dialog */
function dqRingUp(){try{const R=window.kitRing&&kitRing.cur;return !!(R&&R.L&&!(R.o&&R.o.modal)&&dqShown(R.L))}catch(e){return false}}
function dqRingBack(){try{if(window.kitRing&&kitRing.cur){kitRing.close(true);DQ.stat.ringBack=(DQ.stat.ringBack||0)+1;return true}}catch(e){console.error("dayq ring",e)}return false}
/* (3) the encounter of Q[0] is «playing» only while its view is on screen and on top of the stage (the ring's own adapter is its scene) */
function dqEncGhost(){try{const D=window.DF,m=Q[0];if(!D||!D.F||!m||D.encM!==m)return false;if(typeof tab!=="undefined"&&tab!=="act")return false/* parked by a tab: her room waits for her (dqRoomWait cue, fix-6 A) */;let el=null;try{el=D.F.el}catch(e){}
  if(!el||!dqShown(el))return true;const R=window.kitRing&&kitRing.cur;if(R&&R.L&&R.L!==el&&dqShown(R.L)&&!R.L.contains(el))return true;return false}catch(e){return false}}
function dqUnseat(){try{const D=window.DF,m=Q[0];if(!D||!m||D.encM!==m)return false;const F=D.F,tk=D.tk;m.dfSeen=0;D.encM=null;
  if(!(window.kitRing&&kitRing.cur&&kitRing.cur.F===F)){try{F&&F.destroy()}catch(e){try{F&&F.close()}catch(x){}}try{if(typeof dfClosed==="function")dfClosed(tk)}catch(e){}}
  DQ.stat.unseat=(DQ.stat.unseat||0)+1;return true}catch(e){console.error("dayq unseat",e);return false}}
function dqShown(el){try{if(!el||!el.isConnected||dqHidden(el))return false;for(let e=el;e&&e!==document.body;e=e.parentElement)if(e.hidden)return false;
  const cs=getComputedStyle(el);if(cs.display==="none"||cs.visibility==="hidden")return false;const r=el.getBoundingClientRect();return r.width>0&&r.height>0}catch(e){return false}}
/* the call comes from her own tap INSIDE the activity (a card / panel she opens there) */
/* DIALOG-ORDER (owner OD 26/11 ~03:40Z, E96): «Sai đi dò la» in her maid's person view opened NOTHING until ✕ closed the view, then the
   pick-who dialog appeared («out of order»). Cause: the person view's own act cards (Giao thiệp / Mưu kế tabs) live in its docked person card
   #popw (j59dock), OUTSIDE .kfoc, so her tap there read as «not inside the activity» and gate (c) held the dialog she had just asked for behind
   the view. Fix (whole family: every act → dialog of every person card): the activity OWNS its controls — the person view = .kfoc + its docked
   person card #popw; and «inside» is judged where her tap LANDED (capture phase, before any handler re-renders the card and detaches the
   target), so a dialog she opens herself is painted ON TOP at once. A card the game posts by itself (no tap, or a tap outside) still waits. */
const DQ_OWN=".kfoc,#popw,.kfoc-ov,.kfintro";
/* DAYQ-RING: a FOCUSED ring owns its controls too (its plaques / say box live in the ring layer); the ring's tap band is not one (it forwards the tap
   to what lies under it: «Sang buổi», a tab …), and a ring that only turns owns nothing (it is the place stage) */
/* her act in the focused ring runs through the ring's own steps (plaque lift → «Chọn» → in-ring speech → the game's reaction pop: jtoil toilFlush ~1 s
   later): a card queued within BAL.dayq.ringMine ms of her last tap inside the focused ring is HERS (painted over the ring, marked DQ.mine so a re-show
   keeps it) — the ring's mineLook (DIALOG-ORDER); a card that was already waiting before her tap stays held (dqPull/showModal «old») */
function dqRingMine(){return !!(DQ.ringT&&Date.now()-DQ.ringT<BAL.dayq.ringMine)}
function dqRingTap(t){try{const L=dqRingEl();return !!(L&&t&&t.nodeType===1&&L.contains(t)&&!(t.closest&&t.closest(".kring-band")))}catch(e){return false}}
function dqTapIn(t){try{return !!(t&&t.nodeType===1&&t.closest&&t.closest(DQ_OWN))||dqRingTap(t)}catch(e){return false}}
/* DIALOG-ORDER r2 (E96r FAIL 1 + OO-SWEEP root, owner rule via MAIN 156: «a dialog she opens from a tap goes to the FRONT; cards the game
   posted wait after it; none lost»). Two faults of one family:
   (1) a card the GAME posted waits HIDDEN (gate (c) holds it behind her person view, or nobody painted it yet) — every tap handler that reads
       «a card is up» as Q.length (jdfv.js:66, j25.js:20 talk-open acts, ~60 more `Q.length)return` guards) then killed EVERY act she tapped:
       nothing on screen, nothing queued, and after ✕ the game card came and her picker was gone.
   (2) j3 pushModal / Q.push put HER dialog at the BACK: behind a waiting game card, or behind the open box whose button she tapped.
   ONE rule, at the queue, for every guard and every push site (no per-act patch): while her tap is being handled, a card NOBODY CAN SEE is set
   aside (DQ.park) — so every guard sees the truth «no card is up» and her act runs; when the tap is over the set-aside cards go back BEHIND what
   her tap queued (none lost, none doubled). And every card her tap queues (a push during the tap, or BAL.dayq.mineLook ms after it) is moved IN
   FRONT of the cards that were already waiting, then painted: over the person view (gate (c) never holds it) and over the box she tapped in
   (the opener comes back after it). Cards the game posts without her tap keep the back of the queue. Solo (dqUi), like gates (a)/(b): a co-op
   room keeps its own Q pacing. The tap hook is registered EARLY by j3 (window capture, before every module's listener; window.dqTap). */
DQ.park=null;DQ.tw=0;DQ.pdT=0;
function dqParked(){return !!(DQ.park&&DQ.park.length)}
/* the set-aside cards go back behind what her tap queued; a card re-queued meanwhile is not doubled */
function dqUnpark(){try{const k=DQ.park;DQ.park=null;if(!k||!k.length)return;for(const m of k)if(!Q.includes(m))Q.push(m);DQ.stat.unpark=(DQ.stat.unpark||0)+1;
  /* a gate's painter that ran while they were set aside saw an empty queue and stopped: arm it again (it still waits on the view / book) */
  if(dqQHidden()){if(Q[0]&&DQ.preQ&&!DQ.preQ.has(Q[0]))showModal();if(dqQHidden())dqArmModal()}}catch(e){console.error("dayq unpark",e)}}
/* her cards first: the cards queued since her finger came down go in front of the cards that were waiting before it (order kept in both) */
function dqMineFront(){try{const pre=DQ.preQ;if(!pre||!dqUi()||Q.length<2)return false;
  /* a card PLAYING in the person view / stage encounter (jdfv in-scene dialog, centre modal hidden on purpose — OB-OAN) keeps its place: what she opens there shows in that scene after it, never as a second centre card over it */
  if(dqPlaying()||(window.DF&&DF.F&&Q[0]&&DF.encM===Q[0]))return false;const mine=Q.filter(m=>!pre.has(m)),old=Q.filter(m=>pre.has(m));if(!mine.length||!old.length||Q.every((m,i)=>m===(i<mine.length?mine[i]:old[i-mine.length])))return false;
  /* an ending / death card already waiting keeps its place (nothing is played over the end of her life) */
  if(dqIsEnd(Q[0])&&pre.has(Q[0]))return false;Q.length=0;Q.push(...mine,...old);DQ.stat.mineFront=(DQ.stat.mineFront||0)+1;return true}catch(e){console.error("dayq front",e);return false}}
/* r3 (E96r REVIEW r2: «Sang buổi» passed the buổi over an unseen card): the rule is for HER ACT taps only — inside the person view she opened
   (DQ_OWN) or inside the box / panel she has open. A time-passing control (#next «Sang buổi», a Dư đồ move, the top bar «Về phòng», a tab) is
   never one: there an unseen card still holds the turn and is painted first (M4 rule, dqPaintQ / dqBring), exactly as before. */
const DQ_ACT=DQ_OWN+",#modal,#panel";
function dqActTap(t){try{if(!t||t.nodeType!==1||!t.closest)return false;if(t.closest("#next,#tabs,.tabs,#top,.ktop,#map,.mspot"))return false;return !!t.closest(DQ_ACT)||dqRingTap(t)}catch(e){return false}}
function dqTapOpen(){return !!(DQ.preQ&&DQ.actTap&&Date.now()<=DQ.tw)}
function dqTap(k,e){try{DQ.tapEv=e;DQ.tapIn=dqTapIn(e.target);if(dqRingTap(e.target))DQ.ringT=Date.now();DQ.tapT=e.target;const now=Date.now();const act=dqActTap(e.target);
  /* the queue as it was when her finger came DOWN (the view's cards act on pointerup, before the click event); a click with no finger before it
     (keyboard / an engine .click()) starts its own tap, a click nested inside her tap (jdfv dfRun clicks the docked card's button) does not */
  if(k==="pointerdown"||k==="touchstart"||k==="keydown"||(k==="click"&&now-DQ.pdT>1500&&!dqParked())){DQ.preQ=new Set(Q);DQ.actTap=act;if(k!=="click")DQ.pdT=now}
  if(!DQ.actTap)return/* not her act tap: nothing set aside, nothing moved (the old gates run as before) */;
  DQ.tw=now+BAL.dayq.mineLook+(k==="pointerdown"||k==="touchstart"?1500:0);
  /* (1) a card nobody can see is set aside while this event's handlers run (not over the new-day host / a mini-game: their own gates) */
  /* set aside ONLY for a tap inside the person view she opened (its own act cards / docked card): a panel or box may hold a time-passing control */
  if(DQ.tapIn&&!DQ.park&&dqUi()&&Q.length&&dqQHidden()&&!dqDawn()){DQ.park=Q.slice();Q.length=0;DQ.stat.park=(DQ.stat.park||0)+1;setTimeout(dqUnpark,0)}
  if((k==="click"||k==="pointerup"||k==="keydown")&&dqUiC()){const before=DQ.preQ||new Set(Q);let n=0;const look=()=>{try{if(dqParked())dqUnpark();
    /* (2) what her tap queued comes first; painted at once when nothing shows it (over the view / in place of the box she tapped in) */
    const M=$("modal"),shown=M&&!dqHidden(M)?Q[0]:null;const moved=dqMineFront();
    if(Q.length&&!before.has(Q[0])&&(dqQHidden()||(moved&&shown&&Q[0]!==shown))){if(DQ.tapIn||moved)DQ.mine=Q[0];DQ.stat.mineTap=(DQ.stat.mineTap||0)+1;showModal();return}
    /* the act may queue its card a moment later (the view's own act path / a reaction line first): look a few more times (BAL.dayq.mineLook ms) */
    if(++n<4)setTimeout(look,BAL.dayq.mineLook/3)}catch(x){console.error("dayq mine",x)}};setTimeout(look,0)}}catch(x){}}
window.dqTap=dqTap;
function dqInside(a){try{if(a&&a.classList&&a.classList.contains("kring")&&dqRingMine())return true;const ev=window.event;if(!ev||!/click|pointer|touch|key|mouse/.test(ev.type))return false;const t=ev.target;
  const rg=!!(a&&a.classList&&a.classList.contains("kring"));if(rg&&t&&t.nodeType===1&&t.closest&&t.closest(".kring-band"))return false/* DAYQ-RING: the band forwards her tap elsewhere */;
  if(t&&t.nodeType===1&&(a===document.body||a.contains(t)))return true;
  /* the person view owns its docked card: her tap there (recorded when it landed, still the same event) is inside */
  if(a&&a.classList&&(a.classList.contains("kfoc")||rg)){if(ev===DQ.tapEv&&DQ.tapIn)return true;if(dqTapIn(t))return true}
  return false}catch(e){return false}}
/* the top card is the one already playing in the jdfv stage scene (its own repeated showModal) */
function dqPlaying(){try{const D=window.DF;return !!(D&&Q[0]&&Q[0].dfSeen&&D.encM===Q[0]&&D.F)&&!dqEncGhost()}catch(e){return false}}
function dqActBlocks(){if(dqPlaying())return false;const a=dqActEl();if(a&&dqRingEl()===a&&dqRingOwn(Q[0]))return false/* PLAYSTOP-DAYQ (1): her person's own visitor plays in the ring */;return !!a&&!dqInside(a)}
/* (c) an activity opened in the same tap as a card that was already painted (spend → card → mini-game): take the card back, unchosen */
function dqPull(){try{if(!dqHoldC()||!Q.length||DQ.user||!dqActEl()||(DQ.mine&&Q[0]===DQ.mine))return;const D=window.DF,m=Q[0];let n=0;{const a=dqActEl();if(a&&dqRingEl()===a&&dqRingOwn(m))return}/* K-RING-ENC (F3): PLAYSTOP-DAYQ (1), the rule dqActBlocks already has — her person's own visitor plays IN the focused ring: an unrelated page change never pulls it */
  if(D&&D.F&&D.encM===m&&m&&m.dfSeen&&!D.play){const F=D.F;m.dfSeen=0;D.encM=null;try{F.destroy()}catch(e){try{F.close()}catch(x){}}try{dfClosed(D.tk)}catch(e){}n=1}
  const M=$("modal");if(M&&!dqHidden(M)){DQ_HID.set.call(M,true);n=1}
  if(n){DQ.stat.pulled++;dqArmModal()}}catch(e){console.error("dayq pull",e)}}
/* SANGBUOI-HELD (Robot M4 25/11, review/sangbuoi-held-fix): a queue NOBODY paints — cards in Q, #modal REALLY hidden, no mini-game, and Q[0] not
   already playing in the jdfv stage scene. Every silent exit of the hold family (a dropped held turn, the «Sang buổi» tap, the newsHold scene gate,
   a render that leaves such a queue) paints it through the full showModal chain (so every gate — #dawn, activity, night flip — still holds it on
   screen-visible terms and re-arms), never only render(): a hidden card never blocks «Sang buổi» unseen. */
/* SANGBUOI-HELD r3, the mirror family «the queue EMPTIED with no render after it»: only render() (j6) writes «Sang buổi».disabled
   (= dead || Q.length>0 || S.mg). A showModal that runs out of cards (j68 evGate holds the optional ones, j95c clash purge, j74 park …) reaches
   j3's empty branch, which only hides #modal: the button keeps the disabled state of the last render while Q had cards = a dead «Sang buổi»
   with nothing on screen (real nights, LIVE 4/13 · branch 3/9 before). Stale = disabled although render() would enable it. */
function dqNextStale(){try{const n=$("next");if(!n||!n.disabled||Q.length||S.mg||S.dead)return false;const M=$("modal");return !M||dqHidden(M)}catch(e){return false}}
function dqNextSync(){if(dqUi()&&dqNextStale()){DQ.stat.staleNext++;render()}}
function dqQHidden(){try{if(!Q.length||(S&&S.mg))return false;const M=$("modal");if(!M||!dqHidden(M))return false;if(dqPlaying())return false;
  const D=window.DF;if(D&&D.F&&Q[0]&&D.encM===Q[0]&&!dqEncGhost())return false;/* PLAYSTOP-DAYQ (3): an encounter nobody can see is hidden */
  /* a visitor card waiting (≤ 4 s, its own poll repaints) for her face to load before the jdfv encounter scene (rv-visitor-fix 1) is being painted */
  if(Q[0]&&qWait(Q[0],"df")===1)return false;return true}catch(e){return false}}
function dqPaintQ(){try{if(!dqUiC()||!dqQHidden())return false;DQ.stat.painted++;DQ.ra=0;if(dqUi()&&dqEncGhost())dqUnseat();showModal();if(dqQHidden()&&!DQ.mt)dqArmModal();return true}catch(e){console.error("dayq paint",e);return false}}
/* the night gate's exception (jnf showModal): the «Tin trong cung» card on top that jdayq newsHold holds the queued (NOT yet on screen) flip scene
   for. It paints first (≤ one poll), then the flip plays and the choice follows it at once (owner OD 16/11 22:45Z «no dialog under / over the flip
   scene» = while the scene is ON SCREEN). */
function dqNewsPass(){try{if(!DQ.newsHold||!dqUi()||!Q[0]||!dqIsNews(Q[0])||dqDawn())return false;if(dqOn(".kmov:not(.km-out)"))return false;/* r4: only a scene ON SCREEN (dqOn, as dqActEl) */
  if(typeof kmBusy!=="undefined"&&kmBusy)return false;if(!(typeof window.cfBusy==="function"&&window.cfBusy()))return false;DQ.stat.newsPass++;return true}catch(e){return false}}
window.dqNewsPass=dqNewsPass;
/* (a) the held turn runs by itself once the old buổi is finished (same buổi, nothing else open) */
function dqWait(){if(DQ.t)return;const tick=()=>{DQ.t=0;try{const w=DQ.want;if(!w)return;if(!dqUi()||bkey()!==w){DQ.want=null;DQ.stat.dropped++;/* SANGBUOI-HELD r2 (rv): the buổi turned another way while held — cards queued meanwhile are painted, never left hidden */if(dqUi())dqPaintQ();return}
  if(dqOldPending()){dqPaintQ();DQ.t=setTimeout(tick,dqPoll());return}DQ.want=null;if(Q.length||S.mg){DQ.stat.dropped++;try{render()}catch(e){}dqPaintQ();return}DQ.stat.ran++;nextBuoi()}catch(e){console.error("dayq wait",e)}};
 DQ.t=setTimeout(tick,dqPoll())}
/* (b) a card held while the new-day host is up is painted once it closes */
function dqArmModal(){if(DQ.mt)return;const tick=DQ.mtf=()=>{clearTimeout(DQ.mt);DQ.mt=0;try{if(!dqUiC())return;if((dqUi()&&dqDawn())||(dqHoldC()&&dqActBlocks())){DQ.mt=setTimeout(tick,dqPoll());return}
  if(dqUi())dqNewsFirst();const M=$("modal");if(Q.length&&M&&dqHidden(M))showModal();
  /* SANGBUOI-HELD (Robot M4: DQ.mt 0, dropped 0, cards hidden until a tab tap): the tick was ONE-SHOT — when an inner showModal gate swallowed
     this paint nothing re-armed. While the queue is still unpainted, look again (bounded: BAL.dayq.rearm looks; any paint / empty Q resets) */
  if(dqQHidden()){if((DQ.ra=(DQ.ra||0)+1)<=BAL.dayq.rearm){DQ.stat.rearm++;DQ.mt=setTimeout(tick,dqPoll())}}else DQ.ra=0}catch(e){console.error("dayq modal",e)}};DQ.mt=setTimeout(tick,dqPoll())}
function dqInstall(){
 /* (a) outermost nextBuoi: hold the turn while the old buổi's big moment is pending */
 const nb=nextBuoi;nextBuoi=function(){/* r3: a turn that starts while her tap has cards set aside (her act spent the last khắc) gets them back FIRST: an unseen card still holds the turn and is painted */
  try{if(dqParked()){DQ.stat.parkTurn=(DQ.stat.parkTurn||0)+1;dqUnpark()}}catch(e){}
  if(dqUi()&&!dqForced()&&dqQHidden()){DQ.stat.tapPaint++;if(dqPaintQ())return}if(dqUi()&&!dqForced()&&dqOldPending()){if(!DQ.want)DQ.stat.held++;DQ.want=bkey();dqWait();return}
  /* r2: a card an inner wrapper queued WITHOUT painting during the turn (jagent agDrain «Có người tìm đến» runs before j9, which then returns on
     Q.length) is painted after the turn — whichever path ran it (tap, auto-advance, dqWait) */
  const r=nb.apply(this,arguments);try{if(dqUi()&&!dqForced()&&dqQHidden()){DQ.stat.afterPaint++;dqPaintQ()}}catch(e){}return r};window.nextBuoi=nextBuoi;
 /* SANGBUOI-HELD r2: the «Sang buổi» button (j6 → jcoopworld co-op route) reaches the GLOBAL nextBuoi = this outermost wrapper, which paints a
    queue nobody painted first (the M4 dead tap) and otherwise runs every module's nextBuoi wrapper like the auto-advance. Here only a re-entry
    guard: a click dispatched while her tap is still running (a nested .click()) is dropped — one tap = one turn */
 try{const n=$("next");if(n){const o=n.onclick;let tapIn=0;n.onclick=function(e){if(tapIn){DQ.stat.tapRe++;return}tapIn=1;try{return o?o.call(this,e):nextBuoi()}finally{tapIn=0}}}}catch(e){console.error("dayq next",e)}
 /* r2: a save made while her tap has cards set aside writes them too (the saveable queue, jqsave) */
 if(typeof save==="function"){const sv=save;save=function(){if(!dqParked())return sv.apply(this,arguments);const keep=Q;Q=Q.concat(DQ.park.filter(m=>!Q.includes(m)));try{return sv.apply(this,arguments)}finally{Q=keep}};window.save=save}
 /* (b) outermost showModal: nothing painted over the title card / book */
 const sm=showModal;showModal=function(){/* DIALOG-ORDER: the card she opened herself from inside the activity is hers — dqPull never takes it back */
  try{if(dqTapOpen()&&dqMineFront())DQ.mine=Q[0]}catch(e){}/* r2: inside her tap, what she queued shows before the cards that were waiting */
  /* r4 (LC22 HOLD, dress-tap FAIL: the «Xong việc» card her 1st Y phục tap queued was painted over Điểm trang at her NEXT tap): only a card THIS tap
     queued (not in DQ.preQ, the queue when her finger came down) is hers. A card that was already waiting when she tapped inside her own screen
     (Điểm trang / Tư trang / a shop / a picker / a mini-game / the person view) keeps waiting until she leaves it — never painted mid-flow. */
  /* T14 (E2-COOP-1; laws 3 + 11, co-op servant-seat week stall): in a CO-OP ROOM the solo ring rules (1)/(2) and the «bring» tap (dqBring) do
     not run (dqUi), so a centre card («Chương 2 khép lại», «Việc chủ sai» …) that holds her week end was either HELD behind the standing person
     ring (gate (c) counts the focused ring as her activity; nothing in co-op brings it) or painted UNDER it (.kfoc z 46 over #modal z 42) when
     the ring was not focused: she saw only the ring, both seats waited. Co-op: a card that is not the ring's own and not one her tap made steps
     the ring back first, as solo (2). Paint / navigation only (no S key, no draw, no message) → one world kept; bots: off (dqUiC). */
  try{if(window.COOPW&&COOPW.on&&dqUiC()&&Q.length&&!DQ.user&&Q[0]&&!Q[0].dfSeen&&!(DQ.mine&&Q[0]===DQ.mine)&&dqRingUp()&&!dqRingOwn(Q[0])){DQ.stat.ringCoop=(DQ.stat.ringCoop||0)+1;dqRingBack()}}catch(e){console.error("dayq ring coop",e)}
  let old=false;try{if(dqUiC()&&Q.length&&Q[0]!==DQ.mine){const a=dqActEl();if(a&&dqInside(a)){if(DQ.preQ&&DQ.preQ.has(Q[0])&&!DQ.user&&!dqPlaying()&&dqHidden($("modal")))old=true;else DQ.mine=Q[0]}}}catch(e){}
  if(dqHoldC()&&Q.length&&!DQ.user&&!(DQ.mine&&Q[0]===DQ.mine)&&!(dqUi()&&dqDawn())&&(old||dqActBlocks())){DQ.stat.actHeld++;try{const M=$("modal");if(M&&!dqHidden(M))DQ_HID.set.call(M,true)}catch(e){}dqArmModal();return}
  if(dqUi()&&Q.length&&dqDawn()&&!DQ.user){DQ.stat.modalHeld++;try{const M=$("modal");if(M&&!dqHidden(M))DQ_HID.set.call(M,true)}catch(e){}dqArmModal();return}
  /* PLAYSTOP-DAYQ (2)/(3): nothing is painted under the ring or into a view nobody can see — an unseen encounter is taken back, a visitor that would
     open its view under the ring steps the ring back first (the ring is a view of the place; the card that holds the day comes first) */
  try{if(dqUi()&&Q.length&&!DQ.user){if(dqEncGhost())dqUnseat();if(dqUnderRing(Q[0]))dqRingBack()}}catch(e){console.error("dayq ring paint",e)}
  const r=sm.apply(this,arguments);try{if(dqUi()&&!Q.length)setTimeout(dqNextSync,0)}catch(e){}return r};window.showModal=showModal;
 /* an info panel she opens herself (kitModal inside a tap / key event: a person / item / term, e.g. inside the book) is shown at once, over the book;
    a kitModal posted by the game (no user event) waits like any card */
 if(typeof kitModal==="function"){const km=kitModal;kitModal=function(){let u=0;try{const ev=window.event;u=ev&&/click|pointer|touch|key|mouse/.test(ev.type)?1:0}catch(e){}if(!u)return km.apply(this,arguments);DQ.user=(DQ.user||0)+1;try{return km.apply(this,arguments)}finally{DQ.user--}};window.kitModal=kitModal}
 /* SANGBUOI-HELD net: any render that leaves a queue nobody paints (cards pushed without showModal, a gate that dropped its arm) arms the
    painter; it waits on #dawn / an activity like every held card (solo; a co-op room keeps reshowQ / wantB) */
 if(typeof render==="function"){const rd=render;render=function(){const r=rd.apply(this,arguments);try{if(dqUi()&&!DQ.mt&&dqQHidden()){DQ.stat.netArm++;dqArmModal()}}catch(e){}return r};window.render=render}
 /* r2's own net («a card pushed into Q with no showModal and no render after it», BAL.dayq.net) is folded into LIVE's one safety net dqWake
    (button-crawl-fix-5, BAL.dayq.wake) by r3 (law 13: one net); dqWake's tick also runs the r3 emptied-queue mirror (dqNextSync) */
 /* (c) the person view she opens herself (jdfv dfOpen, a tap on a person) is an activity; one opened by a card (encounter) is that card */
 if(typeof dfOpen==="function"){const fo=dfOpen;dfOpen=function(){const r=fo.apply(this,arguments);try{DQ.fo=window.DF&&DF.tk||null}catch(e){}return r};window.dfOpen=dfOpen}
 /* (c) an activity appears (mini-game screen shown, a scene / podium / roulette / person view added): a card painted in the same tap is taken back */
 try{/* the activity is gone (scene / podium / mini-game screen closed): the held card is painted AT ONCE, not at the next poll (DAYQ-3) */
  const mo=new MutationObserver(()=>{if(!Q.length)return;dqPull();try{if(DQ.mt&&DQ.mtf&&dqUiC()&&(!dqHoldC()||!dqActEl())&&!(dqUi()&&dqDawn()))DQ.mtf()}catch(e){}});mo.observe(document.body,{childList:true});const ov=document.getElementById("ov");if(ov)mo.observe(ov,{attributes:true,attributeFilter:["hidden"]})}catch(e){console.error("dayq observe",e)}}
/* (b) the new day's motion scenes (stipend chest, rewards …) wait until «Tin trong cung» is closed */
/* Q-SOFTLOCK (MAIN 150 order, F s3f LIVE 5e013076: (a) «Sang ngày mới» ×3 no turn, Q=1 «Tin trong cung buổi này» ×19; (b) «Có tin đang chờ» greyed,
   Q=8 Tin báo / Xét phẩm, 150 taps): the MOTION-SCENE QUEUE (KMQ) blocked with nothing on screen. A blocked queue holds the turn (dqOldPending:
   KMQ.length) and a queued, unstarted night flip makes the jnf night gate hold every card (up to BAL.steal.choice cap, 80 s) — a held card neither
   shows nor lets the turn pass. Two blockers, both «a host that is not on screen» (the dqShown family of r3 / r4 / coop-rebirth):
   (1) j93 kmFree says «not free» while #kmrew / #kpodov / a roulette / #dawn.on merely EXISTS in the page (a left-over host);
   (2) a scene job keeps kmBusy (its finish guard is 600 s) while nothing of it is on screen (a picture preload that never lands, a host removed).
   Rule (one rule, the on-screen rule): a host / busy flag that holds the queue with NOTHING on screen for BAL.dayq.stale ms no longer holds it —
   (1) kmFree counts only hosts ON SCREEN (dqDawn / dqOn) once the ghost has lasted BAL.dayq.wake ms; (2) the stale job's finish is voided (kmGen,
   exactly what kmReset does for a whole life) and the queue moves on. Solo only (dqUi; a co-op room keeps its own caps). Paint only: no S key, no draw. */
function dqKmReal(){return dqDawn()||!!dqOn('#kpodov,[id^="kroul"],.kroul-ov,#kmrew')}
function dqScreenEmpty(){try{const M=document.getElementById("modal");if(M&&!dqHidden(M))return false;if(dqDawn()||(typeof S!=="undefined"&&S&&S.mg))return false;
  return !dqOn('.kmov:not(.km-out),#kmrew,#kpodov,.kroul-ov,[id^="kroul"],.kfoc,#ov,#title,#kload,#ktut .ktut-card')}catch(e){return false}}
function dqKmStale(){try{if(!dqUi()||typeof kmBusy==="undefined"||!kmBusy||typeof KMQ==="undefined"||!KMQ.length||!dqScreenEmpty()){DQ.kz=0;return false}
  const n=Date.now();if(!DQ.kz){DQ.kz=n;return false}if(n-DQ.kz<((BAL.dayq&&BAL.dayq.stale)||10000))return false;
  DQ.kz=0;DQ.stat.kmStale=(DQ.stat.kmStale||0)+1;console.warn("dayq: stale scene job released (nothing on screen), queue",KMQ.length);
  if(typeof kmGen!=="undefined")kmGen++;kmBusy=false;if(typeof kmPump==="function")kmPump();return true}catch(e){console.error("dayq kmStale",e);return false}}
setTimeout(()=>setTimeout(()=>{try{setInterval(dqKmStale,700)}catch(e){}},0),0);
window.dqKmStale=dqKmStale;
(function(){if(typeof kmFree!=="function")return;const kf=kmFree;kmFree=function(){if(!kf.apply(this,arguments)){
  /* (1) the base said «not free»: only a host ON SCREEN keeps that answer; a ghost host for BAL.dayq.wake ms does not */
  try{if(!dqUi()||dqKmReal()){DQ.kg=0;return false}const n=Date.now();if(!DQ.kg)DQ.kg=n;if(n-DQ.kg<((BAL.dayq&&BAL.dayq.wake)||2000))return false;DQ.stat.kmGhost=(DQ.stat.kmGhost||0)+1}catch(e){return false}}else DQ.kg=0;
 /* (c) a new motion scene waits while a mini-game screen or an on-figure game is open (a scene on screen is already one at a time: kmBusy;
    a scene from her own act in the person view shows there as before) */
 /* (kit scenes never gate the room's week: sendEnd / nextBuoi wait on Q and S.mg only, so this hold stays as DAYQ-3 in a room too — review/coop-night-live) */
 try{if(dqUiC()){const ov=document.getElementById("ov"),ovS=!!(ov&&!dqHidden(ov)),dfS=!!(window.DF&&DF.play);
  /* Q-SOFTLOCK (c) (F s9e 03:47Z: Q=0, DQ.want held, screen free, actKm +4/s): the same on-screen rule as (1) — only a mini-game screen or a person
     view REALLY on screen holds the scene; an un-hidden #ov that is not on screen, or a left-over DF.play handle with no .kfoc on screen, stops
     holding it once it has lasted BAL.dayq.wake ms (solo only, dqUi, as (1); a co-op seat keeps the old answer; paint/queue only, no S key, no draw) */
  if(ovS||dfS){if(!dqUi()||(ovS&&dqShown(ov))||(dfS&&dqOn(".kfoc"))){DQ.ka=0;DQ.stat.actKm++;return false}
   const n=Date.now();if(!DQ.ka)DQ.ka=n;if(n-DQ.ka<((BAL.dayq&&BAL.dayq.wake)||2000)){DQ.stat.actKm++;return false}DQ.stat.kmGhost=(DQ.stat.kmGhost||0)+1}else DQ.ka=0;
  /* a scene posted inside a tap waits one pump (kmPump retries in 250 ms): the tap may be opening an activity (her «Điểm trang» tap spends the
     khắc first, then opens the mirror) — a scene of the khắc never starts before / under that screen */
  const ev=window.event;if(ev&&/click|pointer|touch|key|mouse/.test(ev.type)&&!DQ.kmTap){DQ.kmTap=1;setTimeout(()=>{DQ.kmTap=0},0);DQ.stat.actKm++;return false}}}catch(e){}
 try{if(DQ.newsHold){if(dqUi()&&Q.some(dqIsNews)){
  /* SANGBUOI-HELD (Robot M4 night dump, rv 2yv2CZAt): the news card is held UNPAINTED and the scene waits on it → paint it now; if an inner gate
     still swallows it (any gate that waits on THIS queued scene: jnf night gate ⇄ the unstarted flip = an ~80 s mutual wait), let the scene
     through — a scene never waits on a card that cannot be painted */
  if(dqQHidden()&&!dqDawn()){dqPaintQ();if(dqQHidden()){DQ.stat.newsLet++;return true}}DQ.stat.kmHeld++;return false}DQ.newsHold=0}}catch(e){}return true}})();
(function(){if(typeof dawn!=="function")return;const d0=dawn;dawn=function(){try{if(dqUi())DQ.newsHold=1}catch(e){}return d0.apply(this,arguments)}})();
/* a new life / a loaded slot drops what the old one held — but a card already HELD for an activity (dqArmModal armed) is not dropped with it: the
   reset removes the scene / podium, so the held card is painted at the next tick (else it stayed hidden in Q for ever and the turn never came) */
(function(){if(typeof kmOnReset==="function")kmOnReset(()=>{const arm=!!DQ.mt;DQ.want=null;DQ.newsHold=0;clearTimeout(DQ.t);clearTimeout(DQ.mt);DQ.t=DQ.mt=0;if(arm)try{dqArmModal()}catch(e){}})})();
/* installed after every load-time wrapper and after the setTimeout(0) ones (jagent, jk4, jksize …): the outermost layer */
setTimeout(()=>setTimeout(()=>{try{dqInstall()}catch(e){console.error("dayq install",e)}},0),0);
/* KK47 (owner OD 26/11 ~21:41Z (c); law 10 ONE fixed button size): «Sang buổi» / «Sang ngày mới» / every wait cue share ONE width = the widest normal label on this device
   (iPad: the button grew 108 → 144 px with the label); measured once per layout (load, resize, design-canvas change), never while a cue shows. */
function kitNextSize(){try{const n=document.getElementById("next");if(!n||n.classList.contains("kcwait")||!n.offsetWidth)return;const t0=n.textContent;n.style.width="";let w=0;
 for(const t of ["Sang buổi","Sang ngày mới"]){n.textContent=t;w=Math.max(w,n.offsetWidth)}n.textContent=t0;n.style.width=w+"px"}catch(e){}}
window.kitNextSize=kitNextSize;setTimeout(kitNextSize,600);addEventListener("resize",()=>setTimeout(kitNextSize,120));
/* m-fix-1 item 2 (robot M4 25/11 05:52Z + 05:58Z: «Sang ngày mới» greyed with NO cue while a card waited held behind a person view (kfoc) / away
   from her room; a newcomer saw a dead button). j6 render() disables #next while Q holds a card; when that card is HELD here (gate (c) / the book:
   nothing on screen shows it), the button SAYS WHY with the one waiting-words table (CTM_WAIT.dqHeld) in the same wrapping look as the co-op wait
   (#next.kcwait, jcoopworld lockNext); the normal label comes back at the next render once the card is shown. Solo only (dqUi), like the hold. */
function dqNextCue(){try{const n=document.getElementById("next");if(!n)return;const M=document.getElementById("modal");
 const held=dqUi()&&n.disabled&&!S.mg&&Q.length>0&&(!M||dqHidden(M));const W=window.CTM_WAIT||{};const rm=held&&W.dqRoom&&typeof dqRoomWait==='function'&&dqRoomWait(),why=rm?W.dqRoom:W.dqHeld,t=rm?(W.dqRoomBtn||W.dqRoom):(W.dqHeldBtn||W.dqHeld);/* button-crawl-fix-6 (A); KK47 law 10: the button = the SHORT label, the reason = the kit notice line */
 if(held&&t){if(!n.dataset.dqCue){n.dataset.dqCue="1";if(!n.style.maxWidth&&n.offsetWidth)n.style.maxWidth=n.offsetWidth+"px";n.classList.add("kcwait")}if(n.textContent!==t)n.textContent=t;n.title=why;if(!n.dataset.dqT0)n.dataset.dqT0=String(Date.now());
  /* E2-EXCESS: the notice only for a real hold (BAL.dqCue.cueMs, no act result toast on screen) — not the moment a result toast holds the next card */
  const rt=document.querySelector("#rtoast.on"),ms=(BAL.dqCue&&BAL.dqCue.cueMs)||0;if(n.dataset.dqWhy!==why&&!rt&&Date.now()-(+n.dataset.dqT0)>=ms){n.dataset.dqWhy=why;try{if(typeof kitNotice==="function")kitNotice({id:"dqcue",line:why})}catch(e){}}}
 else if(n.dataset.dqCue){delete n.dataset.dqCue;delete n.dataset.dqWhy;delete n.dataset.dqT0;try{if(typeof kitNoticeDrop==="function")kitNoticeDrop("dqcue")}catch(e){}n.style.maxWidth="";n.classList.remove("kcwait");n.removeAttribute("title");if([W.dqHeld,W.dqRoom,W.dqHeldBtn,W.dqRoomBtn].includes(n.textContent))n.textContent=(S&&(S.buoi||0)>=(typeof B4L==="number"?B4L:2))?"Sang ngày mới":"Sang buổi"}}catch(e){}}
setTimeout(()=>setTimeout(()=>{try{if(typeof render==="function"){const r0=render;render=function(){const r=r0.apply(this,arguments);dqNextCue();return r}}
 setInterval(dqNextCue,700)/* the hold releases on a close that may not render */;
 try{const n=document.getElementById("next");if(n)new MutationObserver(()=>dqNextCue()).observe(n,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:["disabled"]})}catch(e){}/* an inner render (a wrapper's saved r0) rewrites the label: put the cue back at once, no flicker; idempotent (no write when equal) */}catch(e){console.error("dayq cue",e)}},0),0);
window.dqNextCue=dqNextCue;
/* button-crawl-fix-5 SAFETY NET (F #10: «never a disabled #next with nothing on screen»): a card waiting in Q while #modal is hidden, no mini-game /
   motion scene / person view / new-day host / title on screen, for BAL.dayq.wake ms → the waiting card is shown (showModal: every module's own gate
   still runs, so a card a gate holds on purpose stays held). Solo only (dqUi; a co-op room paces Q with its own gates). Paint only: no S key, no draw. */
function dqFreeScreen(){try{if(dqActEl()||dqDawn()||(typeof S!=="undefined"&&S&&S.mg))return false;
  for(const sel of [".kfoc","#ov","#title","#kload","#kpodov","#kmrew",".kmov:not(.km-out)",".kroul-ov","[id^=\"kroul\"]","#ktut .ktut-card"]){if(dqOn(sel))return false}/* r4: EVERY match (a zero-size / hidden one first in the page no longer hides a real one behind it — same rule as dqActEl r3) */return true}catch(e){return false}}
function dqWake(){try{dqNextSync()}catch(e){}/* r3: the emptied-queue mirror (Q 0, «Sang buổi» stale-disabled) */try{const M=document.getElementById("modal");const m=Q[0];
  /* PLAYSTOP-DAYQ (3): Q[0] «playing» in an encounter view nobody can see (gone / hidden / under the ring) for BAL.dayq.wake ms → taken back and painted */
  if(dqUi()&&m&&dqEncGhost()&&dqHidden(M)){const now=Date.now(),W=(BAL.dayq&&BAL.dayq.wake)||2000;if(!DQ.gh||DQ.gh.m!==m){DQ.gh={m,at:now};return}if(now-DQ.gh.at<W)return;DQ.gh=null;DQ.stat.ghostWoke=(DQ.stat.ghostWoke||0)+1;dqUnseat();showModal();return}DQ.gh=null;
  if(!dqUi()||!Q.length||!M||!dqHidden(M)||!dqFreeScreen()){DQ.wk=null;return}
  const now=Date.now(),W=(BAL.dayq&&BAL.dayq.wake)||2000;if(!DQ.wk||DQ.wk.m!==m){DQ.wk={m,at:now,n:0};return}
  if(now-DQ.wk.at<W*(1+DQ.wk.n))return;DQ.wk.n++;DQ.stat.woke=(DQ.stat.woke||0)+1;showModal()}catch(e){console.error("dayq wake",e)}}
setTimeout(()=>setTimeout(()=>{try{setInterval(dqWake,700)}catch(e){}},0),0);
window.dqWake=dqWake;
/* coop-rebirth-stuck (25/11, co-op e2e host «Sẵn sàng» dead at buổi 2:1 / 3:2 with Q 0, every co-op gate open, bend false; solo F1 same family):
   only j6 render() and jcoopworld lockNext() write #next.disabled, and both run on events. A disabled #next whose reason is gone (the card closed,
   the mini-game ended, a co-op lock cleared) with no render / lockNext after it stayed dead for ever. HEAL: every BAL.dayq.wake ms, a disabled
   #next while nothing holds it (alive, Q empty, no mini-game) is looked at again by its OWN rule — co-op: lockNext() (keeps every room lock and its
   words); solo: dqNextSync() (r4 net: calls render() itself; no co-op wait on it). Never enables a button a real reason holds. Paint only: no S key, no draw, no message. */
function dqNextHeal(){try{const n=document.getElementById("next");if(!n||!n.disabled||typeof S==="undefined"||!S||S.dead||Q.length||S.mg)return;
 const c=window.COOPW;if(c&&c.on){if(typeof c.lockNext==="function"){c.lockNext();if(!n.disabled)DQ.stat.healed=(DQ.stat.healed||0)+1}return}
 if(n.dataset.coopWait)return;/* ONE RULE (law 13, one net): solo goes through r4's render-based net dqNextSync = render()'s own rule; no second writer */dqNextSync();if(!n.disabled)DQ.stat.healed=(DQ.stat.healed||0)+1;return}catch(e){console.error("dayq heal",e)}}
setTimeout(()=>setTimeout(()=>{try{setInterval(dqNextHeal,(BAL.dayq&&BAL.dayq.wake)||2000)}catch(e){}},0),0);
window.dqNextHeal=dqNextHeal;
window.DQ=DQ;
/* button-crawl-fix-6 (F #12 25/11 12:53Z; BIG REVIEWER #4 bc-stack-review.md @3b8ed32e; robot s4d no-clock loops y8/y11, handover 37cfc029):
   «Sang buổi / Sang ngày mới» greyed while NOTHING on screen shows what it waits for — two more members of the fix-5 family:
   (A) a visitor / person scene («Có người đến», jdfv encounter: Q[0].dfSeen, DF.encM === Q[0]) plays only in HER ROOM; a tap on another tab parks it
       (dfTabLayers hides .kfoc) and the turn waits on it for ever while she is on Dư đồ / a place page (s4d: «Tích Cần viện», 150 taps, Q = 1).
       → the button says so (CTM_WAIT.dqRoom) and ONE tap on it takes her back to her room, where the scene goes on (same as tapping «Hành sự»).
   (B) a STALE S.mg (a lesson / mini-game record with no mini-game screen: #ov hidden, no on-figure game) → the button stays greyed with no cue.
       → the safety net reopens it the way loading a save does (resumeMG; jk4 clears S.mg when no game opens), after BAL.dayq.wake ms, solo only;
       a tap on the greyed button does the same at once.
   Paint / navigation only: no random draw, no new S key; co-op rooms untouched (dqUi). */
function dqRoomWait(){try{const m=Q[0],D=window.DF;return dqUi()&&!!m&&typeof tab!=="undefined"&&tab!=="act"&&!!(m.dfSeen&&D&&D.encM===m&&D.F)}catch(e){return false}}
function dqMgStale(){try{if(!dqUi()||!S.mg)return false;const ov=document.getElementById("ov");if(ov&&!dqHidden(ov))return false;if(window.DF&&DF.play)return false;
  const M=document.getElementById("modal");if(M&&!dqHidden(M))return false;if(dqDawn())return false;
  for(const sel of [".kmov:not(.km-out)","#kmrew","#kpodov",".kroul-ov","[id^=\"kroul\"]","#title","#kload"]){if(dqOn(sel))return false}/* r4: EVERY match (a zero-size / hidden one first in the page no longer hides a real one behind it — same rule as dqActEl r3) */return true}catch(e){return false}}
function dqBring(){try{if(dqRoomWait()){DQ.stat.room=(DQ.stat.room||0)+1;tab="act";render();return true}
  /* PLAYSTOP-DAYQ (1)/(3): the card is held for the focused ring (gate c) or plays in a view nobody can see → ONE tap brings it on top */
  {const M=document.getElementById("modal");if(dqUi()&&Q.length&&M&&dqHidden(M)&&!S.mg){let k=0;if(dqEncGhost()){dqUnseat();k=1}if(!dqPlaying()&&dqRingEl()&&!dqRingOwn(Q[0])){dqRingBack();k=1}if(k){DQ.stat.ringBring=(DQ.stat.ringBring||0)+1;showModal();return true}}}
  if(dqMgStale()){DQ.stat.mgStale=(DQ.stat.mgStale||0)+1;const k=S.mg&&S.mg.k;try{resumeMG()}catch(e){console.error("dayq mg",e)}try{const ov=document.getElementById("ov");if(S.mg&&ov&&dqHidden(ov)){console.warn("dayq: stale mini-game record cleared",k);S.mg=null}}catch(e){}render();return true}
  const M=document.getElementById("modal");if(dqUi()&&Q.length&&M&&dqHidden(M)&&dqFreeScreen()){showModal();return true}}catch(e){console.error("dayq bring",e)}return false}
/* a disabled button gets no click: the tap is read on pointerup (like jact's grey cards); only when the turn cannot run (greyed, or a card / S.mg left
   while the button was not re-rendered — robot s4d LIVE: enabled «Sang buổi», Q = 1, 150 taps with no effect) */
document.addEventListener("pointerup",e=>{try{const n=e.target&&e.target.closest&&e.target.closest("#next");if(!n||!dqUi()||!(n.disabled||Q.length||S.mg))return;dqBring()}catch(x){}},true);
(function(){const t0=setInterval(()=>{try{if(!DQ.mgw){if(dqMgStale())DQ.mgw={at:Date.now(),k:S.mg};return}if(!dqMgStale()||S.mg!==DQ.mgw.k){DQ.mgw=null;return}
  if(Date.now()-DQ.mgw.at>=((BAL.dayq&&BAL.dayq.wake)||2000)){DQ.mgw=null;dqBring()}}catch(e){}},700)})();
/* the cue: (A) says where the waiting person is (CTM_WAIT.dqRoom, in dqNextCue above); the m-fix-1 cue (dqHeld) stays for every other held card */
window.dqBring=dqBring;
