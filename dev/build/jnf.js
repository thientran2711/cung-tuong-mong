/* ================= jnf: THE NIGHT — FLIP AT THE END OF TỐI, ONE 10-SECOND CHOICE, RESOLVED ONCE (owner OD 16/11 22:45Z FINAL + 22:50Z + 22:10Z) =================
   Owner (22:45Z canon overwrite of every older night-flow line): tối keeps its full 4 khắc for normal evening acts; Tranh sủng / Chặn ngự giá
   are NOT acts any more (no Hành sự card, no person-menu act, no NPC agent act) — they exist ONLY inside the card-flip scene.
   1. THE FLIP when tối's 4th khắc ends ("Sang ngày mới", endTurn's first press of the day): flip() called earlier (the new day in endTurn,
      start(), the cycle answer…) only marks the tablet as waiting (S.nfP). The Emperor already spending the night with someone (j75 ntTaken:
      his own visit "Thắp đèn hầu rượu") = no flip and no choice. Old saves that flipped in the morning keep that pick (S.nightWhy of the day).
   2. THE CHOICE, right after the flip result (jflip scene ends): EVERY player gets a forced choice with a 10-second countdown (BAL.steal.choice.ms,
      kit §69 clock chip; timeout = Thôi): attackers 'Tranh sủng' / 'Chặn ngự giá' / 'Thôi'; the FLIPPED consort 'Giữ chân Hoàng thượng' / 'Thôi'
      (OD 22:50Z). No khắc, no Sức, no cost — only gain and loss. NPCs choose at the SAME moment (jsteal stealWant for attacks; BAL.steal.keep.npcP
      for a flipped NPC, which never costs anything), never earlier, never seen by her (OD 22:10Z: no rule rewards reacting faster; order of choosing never matters).
   3. RESOLVE ONCE when everyone has chosen: the defence rolls first (nfOdds keep): success → every attack that night drops BAL.steal.keep.rung odds rung(s)
      (jbalcore rungDown on the BAL.lad ladder); then each attack rolls once vs its own odds; one success → she takes the night; several → higher Sủng; equal →
      a fair seeded roll (seedPick; host in co-op); none → the flipped consort keeps it. Defended + kept → keepNoSteal (Sủng +keep.gain); defended + robbed →
      keepRobbed (oán toward the winner × keep.oan). A failed attack: jbalcore stealFail (the mode's own loss, BAL.steal.m[mode].lose). Winner: stealWin (oán / ghen vs the holder).
   4. Then the night: HER win → herWin (summons → bath → makeup → Emperor → talk → curtain, jnight ends the day); she kept her own flipped night →
      the Kính sự phòng summons "Tắm gội chờ giá" (ksp) plays; an NPC holder → resolveTonight / rivalNight at endTurn. Exactly ONE night record.
   ONE odds function: window.nfOdds(who, mode, ctx) — mode "feign" (Tranh sủng) / "road" (Chặn ngự giá) = oSteal; "keep" = oKeep (jbalcore: stats,
   her best art vs the Emperor's month art OD 23:05Z, trait fit, mood); ctx.down = keep successes (× BAL.steal.keep.rung rungs, jbalcore
   rungDown); ctx.adj = a hook for later odds terms. Numbers: BAL.steal.* only (balance-core).
   CO-OP (host-authoritative, owner OD:L96 one world): only the HOST's Emperor turns a card (friend included). The host sends {open} (holder +
   nightWhy) → the guest plays the same scene and its own choice → sends {ch} → the host resolves once (both seats' choices + NPCs) → {fin} with
   the friend's own result (gres / gdef) → each seat plays its own night. Each seat commits only ITS OWN night.
   Save: S.nfP / nfF / nfC / nfN / nfFin / nfW (as before) + S.nfX {d, st, t, role, me, fr, npc, nk, ksp, def} (the choice of the day; old saves: absent). */
(function(){
if(typeof flip!=="function"||typeof endTurn!=="function"||typeof nightScene!=="function")return;
const day=()=>typeof wk==="function"?wk():(S.turn*3+(S.tuan||0));
const B4=()=>typeof B4L==="number"?B4L:2;
const B=()=>BAL.steal;
/* (HISTORY, superseded by UNPARKED below: only nfParked (thin part-E, or a room with a seat off the palace: jnf roomOff) is parked now) ⛔ CO-OP PARKED — THE ONE GATE (Foreman D #8, 17/11, fix F1 of review-night-final-r1; owner 17/11 02:05Z: no co-op patching, co-op goes to
   Foreman B's coop-thin rebuild). The new night flow runs SOLO only: while a co-op room is on, nfOn() is false and EVERY jnf entry point falls
   back to the live path — flip (jfe.js start-of-tối flip), nightScene, endTurn (live commit), visRoll, the click guard, step, render rerun,
   resolveTonight / rivalNight wrappers, the relay (send / ask / act listener), stealPass (jsteal's own), the two Tranh sủng / Chặn ngự giá acts
   (deck j2, person menu RVGRP, NPC BANDS, ACT.ok) and jflip's pending seal. A life that joins or leaves a room mid-week switches at once:
   a tablet still waiting (S.nfP) is turned by jfe at tối; a co-op flip already made (S.nfF / nightWhy) is never turned again by jnf.
   coop-thin E: enable the co-op night by making nfParked() return false (this function) and deleting jfe.js from assemble.py. */
/* UNPARKED (MAIN ROOT-82 20/11 22:58Z on the owner's 20/11 ~21:30Z rule «phải chạy được trên cả hai bản»): a co-op room runs the new night on
   BOTH seats through the host-authoritative relay below. Parked (nfParked) in a THIN part-E room (dev flag ctm-thin >= 5, Foreman B's coop-thin: the host
   runs her buổi + night in withSeat there, so the per-seat relay must not run twice; no player room reaches that level) or in a room with a seat
   off the palace (roomOff, coop-night0, below). */
function nfParked(){try{const c=window.COOPW;return !!(c&&c.on&&c.thin&&typeof c.thin.on==="function"&&c.thin.on(5))||roomOff()}catch(e){return false}}
window.nfParked=nfParked;
/* the palace night only (servant route j42 and the home route jkc keep their own week: the flip there is unchanged) */
/* co-op: ONE night path for the room (coop-night0, LAW 11). The jnf relay is host-authoritative: a seat on jnf whose friend is off it (a cung
   nữ, the tiểu thư at home, dead) waits for a word that never comes (host cung nữ + guest phi tần: guest «night 0» for ever) or for a choice that
   never comes. So in a room jnf runs only while BOTH seats live in the palace, read from the room's shared world (COOPW.base.P, the same on
   both phones; a seat that rose this week counts from the merged week on): otherwise the room is PARKED (nfParked, the one gate) and both
   seats play the live co-op night (jfe start-of-tối flip, the live Tranh sủng / Chặn ngự giá cards, jsteal pass, jcoopworld tnRelay). */
function seatOff(P){if(!P)return false;const s=P.S||{};return !!(P.dead||s.dead||(s.srv?!s.srv.risen:P.srv)||(s.kc&&!s.kc.inPal))}
function roomOff(){try{const c=window.COOPW;if(!c||!c.on||!c.base||!c.base.P)return false;return seatOff(c.base.P.a)||seatOff(c.base.P.b)}catch(e){return false}}
window.nfRoomOff=roomOff;
function nfOn(){try{return !!(S&&!S.dead&&!nfParked()&&!(typeof isSrv==="function"&&isSrv())&&!(typeof isKc==="function"&&isKc()))}catch(e){return false}}
window.nfOn=nfOn;
const CO=()=>{try{return window.COOPW&&COOPW.on&&typeof COOP==="object"?COOPW:null}catch(e){return null}};
const host=()=>{if(typeof window.worldOn==="function")return !!window.worldOn();const c=CO();return !c||c.seat==="a"};
const guest=()=>!!CO()&&!host();
const myPid=()=>{const c=CO();return c?(c.seat==="a"?901:902):0};
const friend=()=>(typeof rivals!=="undefined"?rivals:[]).find(v=>v&&v.coop)||null;
function flippedToday(){return S.nfF===day()||!!(S.nightWhy&&S.nightWhy.wk===day())}
function entOf(w){if(w==="me")return S;return (typeof rivals!=="undefined"?rivals:[]).find(v=>v&&v.id===w)||null}
const keyOf=a=>a===S||a==="me"?"me":a&&a.id;
const sungOf=a=>a===S?(S.sung||0):(a&&a.sung)||0;
let REAL=0,IN=0,SW=0,CUR=null,RR=null;

/* ---------- 0. Tranh sủng / Chặn ngự giá leave every act list (owner 22:45Z (2)) ----------
   her Hành sự deck (j2 deal: the two cards are deleted there), the person menu group "Hại nặng" (j15 RVGRP), the NPC harm bands (j24 BANDS:
   NPC agents pick their acts there), the weekly social act (j28 SOC.steal, already off in jsteal). ACT.steal / ACT.road stay defined (old
   callers) but can never be offered: ok() = false. */
/* parked (nfParked (thin part-E, or a room with a seat off the palace: jnf roomOff)): the live lists come back while that room is on — each removed key is put back at its own place (nfActs, on render) */
const ACTS=[];
try{for(const g of (typeof RVGRP!=="undefined"?RVGRP:[]))for(const k of ["steal","road"]){const i=g[1].indexOf(k);if(i>=0)ACTS.push({g,f:1,k,i})}}catch(e){}
try{for(const g of (typeof BANDS!=="undefined"?BANDS:[]))for(const k of ["steal","road"]){const i=(g[2]||[]).indexOf(k);if(i>=0)ACTS.push({g,f:2,k,i})}}catch(e){}
function nfActs(){const live=nfParked();for(const z of ACTS.slice().reverse()){const L=z.g[z.f];if(!L)continue;const i=L.indexOf(z.k);if(!live&&i>=0)L.splice(i,1)}
 if(live)for(const z of ACTS){const L=z.g[z.f];if(L&&!L.includes(z.k))L.splice(Math.min(z.i,L.length),0,z.k)}}
nfActs();
try{for(const k of ["steal","road"])if(typeof ACT==="object"&&ACT[k]){const ok0=ACT[k].ok;ACT[k].ok=function(){return nfParked()&&typeof ok0==="function"?ok0.apply(this,arguments):false}}}catch(e){}
try{if(typeof SOC==="object"&&SOC.steal)SOC.steal.ok=()=>false}catch(e){}

/* ---------- ONE odds function (owner 22:45Z (4) + 22:50Z: Giữ chân also rolls) ---------- */
function nfOdds(a,mode,ctx){ctx=ctx||{};let o;
 o=mode==="keep"?oKeep(a):oSteal(a,mode==="road"?"road":"feign");
 if(ctx.adj)o+=ctx.adj;            /* later odds terms plug in here (the month art is already inside oSteal / oKeep) */
 o=Math.max(1,Math.min(99,Math.round(o)));if(ctx.down)o=rungDown(o,ctx.down*(B().keep.rung||1));return o}
window.nfOdds=nfOdds;window.nfRungDown=rungDown;

/* ---------- 1. the flip waits for the end of tối ---------- */
const f0=flip;
function realFlip(){S.nfP=null;S.nfF=day();
 const n=typeof ntTaken==="function"?ntTaken():null;
 if(n){S.tonight=n.who==="me"?"me":((typeof rivals!=="undefined"?rivals:[]).find(v=>v&&v.id===n.who)||null);return}
 REAL=1;let r;try{r=f0.apply(this,arguments)}finally{REAL=0}
 try{if(CO()&&!guest())S.nfH={d:day(),hold:enc(S.tonight)}}catch(e){}   /* the host's draw of this day, for a late fin (again) */
 /* her own summons (ksp / prep) waits for the choice from the moment the flip writes it: while another dialog holds the choice back
    (step's gate), the summons sitting in Q could be answered first and play her night before the choice (no defence, no tries) */
 try{const x=X();if(x&&x.st==="wait")for(let i=Q.length-1;i>=0;i--)if(Q[i]&&(Q[i].pid==="ksp"||Q[i].pid==="prep")){Q.splice(i,1);if(S.tonight==="me")x.ksp=1}}catch(e){console.error(e)}
 return r}
flip=function(){if(!S||REAL||!nfOn())return f0.apply(this,arguments);
 if(guest()){S.tonight=null;S.nfP=day();                       /* co-op guest: the host's Emperor turns the card (relayed) */
  /* her maid's Kỳ nguyệt sự card (jcycle cyAsk) is asked at HER flip as on the live night (the jcycle flip wrapper sits inside this one):
     her answer travels to the host (jcoopworld cySend → ctm-p2 "cyb") and the host's draw waits for it (cyWait / cyFree) */
  try{if(typeof window.cyAsk==="function")window.cyAsk()}catch(e){console.error(e)}return}
 if(S.nfC===day()&&S.nfX&&S.nfX.d===day()&&S.nfX.st==="wait")return realFlip.apply(this,arguments);   /* inside the commit, before the choice (the cycle answer re-flips) */
 if(S.nfC===day())return;                                      /* the choice is running / done: tonight stays */
 S.tonight=null;S.nfP=day()};                                  /* the tablet waits for the end of tối */

/* his own visit (jvisit visRoll, "after the tablet flip") rolls AFTER the choice is resolved, never between the flip and the choice: no dialog
   may cover the flip choice (night-final #4, coop-steal family); the roll inside realFlip is only marked (S.nfVd) and run by finish() */
if(typeof window.visRoll==="function"){const vr0=window.visRoll;window.visRoll=function(){if(REAL&&nfOn()){S.nfVd=day();return""}return vr0.apply(this,arguments)}}
function visLate(){if(!S||S.nfVd!==day())return;S.nfVd=null;if(!host())return;try{window.visRoll()}catch(e){console.error("visit",e)}}
/* ---------- 2. the night itself plays only after the choice ---------- */
const sw0=stealWin;stealWin=function(){SW++;try{return sw0.apply(this,arguments)}finally{SW--}};
const ns0=nightScene;nightScene=function(){if(IN||!S||!nfOn())return ns0.apply(this,arguments);
 const n=typeof ntTaken==="function"?ntTaken():null;
 if(n&&n.who!=="me"){try{log(`${ntReason(S)}.`)}catch(e){}if(S.tonight==="me")S.tonight=null;return}
 if(SW>0){S.tonight="me";S.ntk={w:day(),who:"me",nm:"ngươi"};return}   /* a won try: nfResolve plays herWin after the batch */
 /* the summons "Tắm gội chờ giá" after the choice, his own visit "Thắp đèn hầu rượu": the night is hers NOW; the day ends after it (jnight) */
 S.nfN=day();S.tonight="me";try{if(used>=4)used=3}catch(e){}send();IN=1;try{return ns0.apply(this,arguments)}finally{IN=0}};
/* co-op: any answer that changes who holds tonight (her summons declined "Cáo bệnh", given to the maid…) is relayed */
if(typeof chooseM==="function"){const cm0=chooseM;chooseM=function(){const b=S&&S.tonight,c0=CUR;CUR=(Q[0]&&Q[0].pid)||"";let r;try{r=cm0.apply(this,arguments)}finally{CUR=c0}try{if(CO()&&S&&S.tonight!==b)send()}catch(e){}return r}}

/* one try a night each: the same mark j75 ntTry writes (S.ntTry {w: wk(), ids}) */
function tryMark(a){if(!S)return;const w=wk();if(!S.ntTry||S.ntTry.w!==w)S.ntTry={w,ids:[]};const k=keyOf(a);if(k!=null&&!S.ntTry.ids.includes(k))S.ntTry.ids.push(k)}
/* the failure line of a try whose loss is applied on another seat (co-op friend): same words and numbers as jbalcore stealFail, no ap */
function failTxt(a,t,mode){return `${NMc(a)} định giành đêm${t?" của "+NM(t):""} nhưng Hoàng thượng không động lòng. ${fmt(stealLose(mode))}. `}
/* a fair seeded roll among equals (same seed on any seat: the day, the batch, the ids) */
function seedPick(L,k){const id=x=>String(x.a===S?"me":x.a.id);const M=L.slice().sort((a,b)=>id(a)<id(b)?-1:id(a)>id(b)?1:0);
 const s=`${day()}|${k}|`+M.map(id).join(",");let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return M[h%M.length]}
/* resolve ONE batch (the flip's attacks, or a ledger night): L = [{a, mode, o, remote}] — each rolls once vs its own odds; one success wins;
   several → higher Sủng → seeded roll. Never 'earlier' or 'largest margin' (OD 22:10Z). */
function nfResolve(t,L,live,k){const out={holder:t,lines:[],tries:L.length,res:[]};if(!L.length)return out;
 const taken=typeof ntTaken==="function"?ntTaken():null;
 for(const x of L){x.ok=!!t&&!taken&&x.a!==t&&Math.random()*100<x.o}
 const OK=L.filter(x=>x.ok);let best=null;
 if(OK.length){const top=Math.max(...OK.map(x=>sungOf(x.a)));const T=OK.filter(x=>sungOf(x.a)===top);best=T.length>1?seedPick(T,k):T[0]}
 const ST=window.__stealSt||[];
 for(const x of L){const a=x.a;let txt;
  if(x===best){try{txt=String(stealWin(a,t,x.mode)||"").trim()}catch(e){console.error(e);txt=""}out.holder=a;
   try{const d=S.nightWhy;if(d&&d.wk===day()){d.pick=a===S?"me":a.id;d.cause="stolen"}}catch(e){}}
  else if(taken||!t)txt=`${NMc(a)} định giành đêm nhưng ${typeof ntReason==="function"?ntReason(a).replace(/^Đ/,"đ"):"đêm nay đã có người"}.`;
  else if(x.ok)txt=`${NMc(a)} cũng mời được Hoàng thượng, nhưng ngài chọn sang cung ${NM(best.a)}.`;
  else txt=(x.remote?failTxt(a,t,x.mode):stealFail(a,t,x.mode)).trim()
  out.res.push({w:a===S?"me":a.id,won:x===best,mode:x.mode,txt,lost:!x.ok&&!taken&&!!t,tie:x.ok&&best&&x!==best&&!taken&&t?enc(best.a):null/* co-op: the friend's seat names the winner from HER view */});
  try{ST.push({w:day(),me:t===S,mode:x.mode,ok:x===best,live,n:L.length});if(ST.length>5000)ST.splice(0,1000)}catch(e){}
  try{if(typeof newsAdd==="function"&&a!==S&&t)newsAdd(a,"steal",txt.replace(/\.\s*$/,""),t===S)}catch(e){}
  if(!live){out.lines.push(txt);continue}
  if(a===S||t===S)log(txt);else if(x===best&&(S.mat||0)>=2)log(txt)}
 if(live&&best&&t===S&&best.a!==S){for(let i=Q.length-1;i>=0;i--)if(Q[i].pid==="ksp"||Q[i].pid==="prep")Q.splice(i,1);
  const w=out.res.find(r=>r.won);Q.push({t:"Kính sự phòng",h:`<p>Thẻ bài của ngươi đã được lật, nhưng ${w?w.txt:""}</p>`})}
 if(live&&best&&best.a===S)herWin();
 return out}
/* the NPCs' own choice at the flip (agent law: stealWant; stealEligible; at most BAL.steal.maxTry attackers a night) — no cost (owner 22:45Z (3)) */
function npcAttackers(t){const R=[];if(!t)return R;
 const E=liveRivals(true).filter(v=>v&&!v.coop&&typeof stealEligible==="function"&&stealEligible(v,t)&&!(typeof cyTray==="function"&&cyTray(v)));
 for(let i=E.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[E[i],E[j]]=[E[j],E[i]]}
 for(const v of E){if(R.length>=B().maxTry)break;const w=stealWant(v,t);if(!w.mode||!(Math.random()<w.p))continue;R.push({w:v.id,mode:w.mode})}
 return R}
/* one whole-night pass of the NPCs' own choice, one batch, same tie rule: a NOT played night (10-night ledger, live:false: lines only), the
   servant / home routes (jsteal flip, !nfOn) */
function stealPassNF(t,opt){opt=opt||{};const live=opt.live!==false;const out0={holder:t,lines:[],tries:0,res:[]};if(!S||S.dead||!t)return out0;
 if(guest()&&t!==S)return out0;
 const L=npcAttackers(t).map(x=>{const v=entOf(x.w);tryMark(v);return{a:v,mode:x.mode,o:nfOdds(v,x.mode)}}).filter(x=>x.a);
 /* NIGHT-TWOWAY (law 1): her own try on a not-played NPC night (jledger ldContestMe, chosen in the 10-second card ldAsk below) joins that
    night's NPC batch: the same odds function, one roll, the same tie rule — never a side roll of her own */
 const me=VALID(opt.me);if(me&&me!=="keep"&&t!==S&&!S.dead){tryMark(S);L.push({a:S,mode:me,o:nfOdds(S,me)})}
 return nfResolve(t,L,live,"pass")}
if(typeof window.stealPass==="function"){const sp0=window.stealPass;window.stealPass=function(){return nfParked()?sp0.apply(this,arguments):stealPassNF.apply(this,arguments)}}   /* co-op parked: jsteal's own pass (live) */
window.nfResolve=nfResolve;window.nfSeedPick=seedPick;

/* HER win: the summons, then the night at once (the day ends after it, jnight) */
/* the painted "THỊ TẨM" seal on her card only once the choice is resolved and the night is hers (main s26 23:39Z; jflip cfSeal, once a day) */
const sealMe=()=>{try{if(typeof window.cfSeal==="function")window.cfSeal()}catch(e){console.error(e)}};
function herWin(){if(!S||S.dead)return;const d=day();if(S.nfN===d)return;S.nfN=d;sealMe();S.tonight="me";S.ntk={w:d,who:"me",nm:"ngươi"};if(CO())RR=d;
 try{if(used>=4)used=3}catch(e){}
 for(let i=Q.length-1;i>=0;i--)if(Q[i].pid==="ksp")Q.splice(i,1);
 const P=PEND.nfsum();Q.unshift({t:"Kính sự phòng báo tin",h:P.t,opts:P.o,who:P.who,pid:"nfsum",pp:{nd:d},art:"img/ev-ksp.webp"});
 send();try{render()}catch(e){}showSoon()}
PEND.nfsum=()=>({who:typeof pEunCourt==="function"?pEunCourt("ksp"):undefined,t:`<p>“Hoàng thượng đổi ý, ngự giá đang sang! Xin ${typeof kspGoi==="function"?kspGoi():"tiểu chủ"} mau tắm gội nghênh giá.”</p>`,
 o:[{n:"Tắm gội chờ giá",fx:{},x:typeof kspGoX==="function"?kspGoX():"chuẩn bị thị tẩm",go:()=>{try{if(S.ntk&&S.ntk.w===day()&&S.ntk.who==="me")S.ntk=null}catch(e){}/* j75 takes the visit again when the night starts */IN=1;try{nightScene()}finally{IN=0}}},kspDecl()/* EV-DECLINE: the NO road */]});

/* ---------- 2b. THE FLIP CHOICE ---------- */
/* who may try against holder t: alive, in the palace, able to serve tonight (nightCh: not pregnant / ill / confined / cold palace), not in her
   cycle tray (jcycle), not tried yet tonight (j75) */
function canAtt(a,t){try{if(!a||!t||a===t)return false;if(a===S){if(S.dead)return false}else if(!a.alive||a.out)return false;
 if(typeof nightCh==="function"&&!(nightCh(a)>0))return false;if(typeof ntCan==="function"&&!ntCan(a))return false;
 if(typeof cyTray==="function"&&cyTray(a))return false;return true}catch(e){return false}}
function roleOf(a,t){if(!t)return null;if(a===t)return "def";return canAtt(a,t)?"att":null}
const VALID=v=>v==="feign"||v==="road"||v==="keep"?v:null;
/* S.nfX: st "wait" (flip done, the dialogs it pushed first) → "open" (choices running) → "done" */
function X(){const x=S&&S.nfX;return x&&x.d===day()?x:null}
/* a card-flip scene (the flip, the seal) holds the choice / the night step only while it is LIVE and younger than BAL.steal.choice.waitMs −
   choice.ms (NLC #9, coop-night case 4): a scene queued behind something an AFK seat never clears (the #dawn morning panel the room clock
   walked past, the co-op merged week) or left on screen is dropped at that bound (jflip cfDrop: closed / voided, never played after the
   choice) → her choice shows and its 10-second clock ends it, so every seat's choice is in by waitMs from the flip and the host resolves then */
const CAP=()=>Math.max(0,B().choice.waitMs-B().choice.ms);
const scene=()=>{try{const on=()=>!!document.querySelector(".kmov.kcf:not(.km-out)")/* a closing scene (km-out fade, removed 240 ms later) no longer holds the choice back */;
 const q=typeof window.cfBusy==="function"&&window.cfBusy();
 if(q&&typeof window.cfAge==="function"&&window.cfAge()>=CAP()){if(typeof window.cfDrop==="function")window.cfDrop();return on()&&window.cfBusy()}
 return q||on()}catch(e){return false}};
/* no dialog may cover the flip choice (night-final #4, coop-steal family): while the card-flip scene or the choice is on screen, a tap on a
   look-up opener (mood seal → "Tâm trạng · X" jevb/jpcf, servant look j29) does nothing — the scene / the choice owns the screen; the seal's
   own popover (jemo emoTip) is a tooltip, not a dialog, and is not what is stopped here: the whole tap is. Window capture = before every other listener. */
const LOOKUP="img.kemo[data-emo],[data-emo-open],[data-svlook]";
window.addEventListener("click",e=>{try{const t=e.target;if(!t||!t.closest||!t.closest(LOOKUP)||!S||!nfOn())return;const x=X();
 if(!(scene()||(x&&x.st==="open"&&Q[0]&&Q[0].pid==="nfch")||(Q[0]&&Q[0].pid==="nfld")))return;e.stopPropagation();e.preventDefault()}catch(z){}},true);
let WT=null;
/* the forced choice comes right after the flip scene (owner OD 16/11 22:45Z): only the flip's OWN dialogs (what realFlip itself pushed, e.g. the
   Kính sự phòng mama check that can take the night away) and a won-night notice (nfsum) go before it. Every other dialog — waiting before the flip
   (a person met, the entering-the-palace card, a rumour) or arriving with the end of the day (the agent loop's «Ngươi bắt gặp», a reward) — follows
   it (Q.unshift in showChoice), whoever's card was turned (night-final #2/#4/#7). Not saved: after a reload every waiting dialog goes first. */
let FLIPQ=new WeakSet();
function wake(){step();if(!WT&&!window.__bot)WT=setInterval(step,250)}
function sleep(){if(WT){clearInterval(WT);WT=null}}
function step(){try{if(!S||S.dead||!nfOn()){sleep();return}heal();const x=X();if(guest()&&S.nfW===day()&&S.nfFin!==day())finLate();if(!x||x.st==="done"){if(!(guest()&&S.nfW===day()&&S.nfFin!==day()))sleep();return}
 if(x.st==="wait"){if(Q.some(m=>m&&m.pid!=="ksp"&&m.pid!=="prep"&&m.pid!=="nfch"&&(m.pid==="nfsum"||FLIPQ.has(m))))return;
  /* co-op host: the draw is held for the friend's Kỳ nguyệt answer (jcoopworld CW.cyHold; cyFree turns the card when it comes): the choice
     waits for that card, at most BAL.coop.cyWaitMs (she never answers: the night goes on without a card, as the live night did) */
  if(CO()&&COOPW.cyHold!=null&&Date.now()-(x.at||0)<BAL.coop.cyWaitMs)return;/* one key with jcoopworld cyHold bound (coop-cyhold) */
  openChoice()}
 if(x.st!=="open")return;
 if(x.me===undefined&&!x.dlg){if(scene())return;showChoice()}   /* scene() is bounded (CAP): never a choice held past it */
 if(guest())return;
 if(x.me!==undefined&&x.fr===undefined&&frEnded())x.fr=null;   /* r3 LAW 1: her week end is out: her choice is over (Thôi) */
 if(x.me!==undefined&&x.fr===undefined&&Date.now()-(Math.max(x.at||0,x.mgAt||0)||x.myAt||0)>B().choice.waitMs)x.fr=null;   /* the friend never answered: Thôi — counted from the moment the choice opened (x.at) or a steal game ended / ran (jsmg x.mgAt: active play), never from the host's own answer: an AFK friend holds the night at most waitMs (NLC #9) */
 if(x.me!==undefined&&x.fr!==undefined)resolveAll()}catch(e){console.error(e)}}
/* the tablet's result is out and no other dialog waits: the choices open (host / single player) */
function openChoice(){const x=X();if(!x)return;x.st="open";x.at=Date.now();
 for(let i=Q.length-1;i>=0;i--)if(Q[i].pid==="ksp"||Q[i].pid==="prep"){Q.splice(i,1);if(S.tonight==="me")x.ksp=1}
 if(x.ksp&&!window.__bot)try{showModal()}catch(e){}   /* the summons shown by the flip waits until after the choice */
 const t=tonightOf();x.t=t?keyOf(t):null;
 x.fr=friend()&&CO()?undefined:null;
 if(!t||(typeof ntTaken==="function"&&ntTaken())){x.me=null;x.fr=null;x.st="done";send("open");finish();return}
 x.role=roleOf(S,t);
 /* the NPCs choose NOW, the same moment as the players (hidden from her) */
 x.npc=npcAttackers(t);x.nk=t!==S&&!t.coop?Math.random()<B().keep.npcP:false;
 send("open")}
/* the GỢI Ý line of each flip option (owner 22:50Z: the trade-off must be visible): only what DIFFERS between the two attacks, read from
   BAL.steal.m (what it leans on, art weight, win / loss size vs the other attack, Hoàng hậu) — short, so the card fits the kit frame */
function nfHint(mode){try{const M=BAL.steal.m,K=B().keep;
 const lean=w=>Object.keys(w||{}).sort((a,b)=>w[b]-w[a]).map(k=>({sung:"ân sủng",sac:"nhan sắc",tai:"tài học",danh:"danh tiếng"})[k]).filter(Boolean);
 if(mode==="keep")return `dựa vào ân sủng${K.sac?", nhan sắc":""}, tài nghệ · thành: kẻ tranh khó thêm ${typeof kitNumVi==="function"?kitNumVi(K.rung):K.rung} bậc · hỏng: chẳng mất gì`;
 const me=M[mode],ot=M[mode==="road"?"feign":"road"];const big=(a,b)=>Math.abs(a||0)>Math.abs(b||0);
 const art=me.art>ot.art?"tài nghệ nặng ký (môn ngài chuộng thì lợi, môn ngài chán thì hại)":"tài nghệ góp ít";
 const win=big(me.win.sung,ot.win.sung)?`sủng nhiều${me.win.danh?", nổi danh":""}`:"sủng chút ít";
 const lose=big(me.lose.sung,ot.lose.sung)?`mất sủng nhiều${me.lose.danh?", mất danh":""}${me.hh?", Hoàng hậu phật ý":""}`:`mất chút sủng${me.lose.duc?", chút đức":""}`;
 return `dựa vào ${lean(me.w).join(", ")}; ${art} · thành: ${win} · hỏng: ${lose}`}catch(e){return ""}}
/* the attacker's three cards (law 2: one flat set — Tranh sủng · Chặn ngự giá · Thôi), the SAME for the played tối and a ledger night (NIGHT-TWOWAY):
   odds word she may know (the month's art unread = neutral, jbalcore stealShown), thành = stealX (the night's gains), hỏng = the mode's own loss */
function attOpts(t,pick,thanh){const sh=m=>typeof stealShown==="function"?stealShown(S,m):nfOdds(S,m),o1=sh("feign"),o2=sh("road");const gx=r=>{try{return thanh?thanh(t,r?"road":"feign"):stealX(t,r)}catch(e){return ""}};
 return [{n:"Tranh sủng",fx:{},showOdds:true,x:`${word(o1)} · thành: ${gx(0)||"Hoàng thượng sang cung ngươi"} · hỏng: ${fmt(stealLose("feign"))}`,go:()=>pick("feign")},
  {n:"Chặn ngự giá",fx:{},showOdds:true,x:`${word(o2)} · thành: ${gx(1)||"Hoàng thượng sang cung ngươi"} · hỏng: ${fmt(stealLose("road"))}`,go:()=>pick("road")},
  {n:"Thôi",fx:{},go:()=>pick(null)}]}
/* her own choice: one kit dialog (option cards, ✕ = Thôi) with the §69 clock chip; the countdown starts when it is on screen */
/* E2-N2-NIGHT-2 (law 3 «Tốn / Được / Mất before the tap», MAIN 213 ruling B 30/11): the three options carry NO own hint any more — nfHint wrote
   «dựa vào … · thành: … · hỏng: …», which is not the kit hint grammar, so the whole line fell into one Thành row and the failure loss never showed.
   The kit card now reads each option's own line (o.x: odds word · thành · kèm · hỏng — the true BAL numbers; see act:1 below). nfHint stays
   for its old callers (tests / tools). */
function showChoice(){const x=X();if(!x||x.dlg)return;x.dlg=1;const t=entOf(x.t);
 if(!x.role||!t){mine(null);return}
 const E=B().choice.ms,clk=()=>`<p class="nfcd" id="nfcd">${typeof kitCoopClock==="function"?kitCoopClock({left:E,len:E}):""}</p>`;
 let h,o;
 /* review/night-tray-rv207 (law 11): the flip choice names the ledger's played night like the scene before it */const nfNight=()=>{try{return typeof window.ldNightName==="function"?window.ldNightName():""}catch(e){return""}};
 if(x.role==="def"){const ok=typeof stealShown==="function"?stealShown(S,"keep"):nfOdds(S,"keep");
  h=`<p>Thẻ bài của ngươi được lật. Kẻ khác có thể tranh mất ${nfNight()?`đêm ${nfNight()}`:"đêm nay"}; ngươi có giữ chân Hoàng thượng không?</p>${clk()}`;
  o=[{n:"Giữ chân Hoàng thượng",fx:{},showOdds:true,x:`${word(ok)} · thành: ai tranh đêm của ngươi cũng khó thêm ${B().keep.rung} bậc, ${sgStat(B().keep.gain)} khi giữ được đêm · hỏng: không mất gì`/* RV-E2-10: «; không ai giành được thì …» fell into the kit GHI CHÚ behind «!» and «… thì Sủng ++» was cut on iPad — the Sủng gain now leads its own Thành line (law 3) */,go:()=>mine("keep")},
     {n:"Thôi",fx:{},go:()=>mine(null)}]}
 else{h=`<p>${nfNight()?`Đêm ${nfNight()},`:"Tối nay"} thẻ bài của ${NM(t)} được lật. Ngươi có ra tay giành ${nfNight()?"đêm ấy":"đêm nay"} không?</p>${clk()}`;
  o=attOpts(t,mine)}
 /* the forced 10-second choice comes RIGHT after the flip scene (owner OD 16/11 22:45Z): it goes to the FRONT of the dialog queue, over any
    dialog that was waiting (a person met on the way, the entering-the-palace card …); those show after it, untouched */
 /* act:1 (E2-N2-NIGHT-2, law 3; MAIN 213 ruling B 30/11): the flip choice is HER act, not a hidden-outcome event (KIT §28.6 kitIsEventChoice) —
    as an event the attacker's two options fell into the kitStage card form, whose face showed only the odds + «Tốn: không»; as an act the kit option
    card shows the true rows from o.x (kaRows): odds word · Tốn · Được (the night + its own prize, real numbers) · Kèm / Bại behind the kit «!» */
 Q.unshift({t:"Kính sự phòng",h,opts:o,act:1,who:typeof pEunCourt==="function"?pEunCourt("ksp"):undefined,pid:"nfch",pp:{d:day()}});
 try{render()}catch(e){}if(!window.__bot&&Q[0]&&Q[0].pid==="nfch")try{showModal()}catch(e){}else showSoon()}
function mine(v){const x=X();if(!x||x.me!==undefined)return;x.me=VALID(v);x.myAt=Date.now();TM.stop();
 if(guest())send("ch");step()}
/* the countdown (kit §69 kitCoopClock chip, words "Còn N giây"): starts when the dialog is first shown; at 0 → Thôi */
/* NIGHT-TWOWAY: one clock maker for both 10-second cards (the played tối «nfch», a ledger night «nfld»): done() = the answer is in, pick() = Thôi */
function mkTM(pid,done,pick){return {t0:0,id:null,stop(){if(this.id){clearInterval(this.id);this.id=null}this.t0=0},
 start(){if(this.id||window.__bot)return;this.t0=Date.now();const E=B().choice.ms;
  this.id=setInterval(()=>{try{if(done()){this.stop();return}if(scene()){this.t0=Date.now();return}   /* a card-flip scene (the THỊ TẨM seal) covers the card: the 10 s start when she can see it */
   const left=E-(Date.now()-this.t0);
   const el=document.querySelector("#mb .kchips.kctm");if(el&&typeof kitCoopClock==="function")el.outerHTML=kitCoopClock({left:Math.max(0,left),len:E});   /* the kit text pass drops the wrapper id: find the chip row itself */
   if(left<=0){this.stop();const i=Q.findIndex(m=>m&&m.pid===pid);
    const j=i===0&&!$("modal").hidden?Q[0].opts.findIndex(c=>c&&c.n==="Thôi"):-1;/* flight-choose-guard: never chooseM(−1) */if(j>=0)chooseM(j);else{if(i>=0)Q.splice(i,1);pick(null);try{showModal();render()}catch(e){}}}}catch(e){console.error(e)}},250)}}}
const TM=mkTM("nfch",()=>{const x=X();return !x||x.me!==undefined},v=>mine(v));
const TL=mkTM("nfld",()=>{const x=X();return !x||!x.ld||x.ld.me!==undefined},v=>ldMine(v));
/* DAYQ-NOTURN (law 11, the card ⇄ queued-scene family of Q-SOFTLOCK / dqNewsPass): a flip that is only QUEUED (nothing of it on screen, no scene
   job running) and that the kit queue cannot start now (j93 kmFree false: a host / end card up; kmRankWait: a rank card waits in Q first) never
   holds a card — the card is painted (no choice put up early: showChoice stays with step()), and the flip plays once the queue frees. Without
   this the card waited for the flip and the flip for the card (F s21g «Sang ngày mới» dead ×3, up to the CAP bound). Paint only: no S key, no draw. */
function cfStuck(){try{/* solo only (RV-163M: coop-e2e week-2 night stall on the branch): a co-op room paces its night with its own gates and the CAP bound; jdayq kmFree answers «not free» for every ghost host there (its on-screen rule is solo, dqUi) */if(typeof dqUi!=="function"||!dqUi())return false;if(document.querySelector(".kmov.kcf:not(.km-out)"))return false;if(typeof kmBusy!=="undefined"&&kmBusy)return false;
 if(typeof KMQ==="undefined"||!KMQ.length)return false;/* a flip queued a moment ago (inside her tap, the pump's next 250 ms try) is not stuck yet: BAL.dayq.wake ms, the safety-net bound */
 if(typeof window.cfAge==="function"&&window.cfAge()<((BAL.dayq&&BAL.dayq.wake)||2000))return false;const free=typeof kmFree!=="function"||kmFree(KMQ[0]);const rw=typeof kmRankWait==="function"&&kmRankWait();
 if(free&&!rw)return false;window.NFSTAT=window.NFSTAT||{};NFSTAT.cfStuck=(NFSTAT.cfStuck||0)+1;return true}catch(e){return false}}
if(typeof showModal==="function"){const sm0=showModal;showModal=function(){
 /* (review/sangbuoi-held-fix) except the «Tin trong cung» card jdayq holds the queued, unstarted flip for (window.dqNewsPass): it paints first,
    then the flip plays — else the two waited on each other ~80 s (Robot M4) */
 /* the scene just closed and the choice is due: it goes up first (showChoice puts it at the front), never a card queued meanwhile
    (a reward, a person met) in the ≤250 ms before step's next tick (owner OD 16/11 22:45Z: the choice right after the scene) */
 try{const x=S&&nfOn()?X():null;if(x&&x.st==="open"&&x.me===undefined&&!x.dlg&&!(typeof window.dqNewsPass==="function"&&window.dqNewsPass())){if(scene()){if(!window.__bot&&!cfStuck())return}else showChoice()}}catch(e){console.error(e)}
 /* the choice is due but the flip scene still plays: no other dialog opens under / over it (a card queued before the flip, a reward, a rumour);
    step() puts the choice up the moment the scene closes and the rest follow it (night-final #7) */
 const r=sm0.apply(this,arguments);try{if(Q[0]&&Q[0].pid==="nfch"&&!$("modal").hidden)TM.start();if(Q[0]&&Q[0].pid==="nfld"&&!$("modal").hidden)TL.start()}catch(e){}return r}}
/* everyone has chosen: ONE resolve (host / single player) */
function resolveAll(){const x=X();if(!x||x.st!=="open")return;x.st="done";sleep();
 const t=tonightOf();if(!t||(typeof ntTaken==="function"&&ntTaken())){finish();return}
 const f=friend();
 const keep=t===S?x.me==="keep":t.coop?x.fr==="keep":!!x.nk;
 const defOk=keep?Math.random()*100<nfOdds(t,"keep"):false;
 const L=[];
 if(x.me&&x.me!=="keep"&&t!==S&&canAtt(S,t))L.push({a:S,mode:x.me});
 if(f&&x.fr&&x.fr!=="keep"&&t!==f)L.push({a:f,mode:x.fr,remote:true});
 for(const n of x.npc||[]){const v=entOf(n.w);if(v&&v!==t&&canAtt(v,t))L.push({a:v,mode:n.mode})}
 for(const y of L){y.o=nfOdds(y.a,y.mode,{down:defOk?1:0});tryMark(y.a)}
 x.def={keep:keep?1:0,ok:defOk?1:0,n:L.length};
 if(keep&&t===S)log(defOk?"Ngươi khéo giữ chân Hoàng thượng: ai tranh đêm của ngươi cũng khó thêm "+B().keep.rung+" bậc.":"Ngươi cố giữ chân Hoàng thượng, nhưng ngài chẳng để tâm.");
 const out=nfResolve(t,L,true,"flip");const won=out.res.find(r=>r.won);
 if(keep&&L.length){
  if(!won){const n=t!==f?keepNoSteal(t):B().keep.gain;if(t===S&&n)log(`Đêm nay không ai giành được Hoàng thượng khỏi ngươi. ${sgStat(n)}.`);x.def.gain=n}
  else{const w=entOf(won.w);if(w)keepRobbed(t,w,won.mode);x.def.oan=B().keep.oan}}
 gres(out,t===f?x.def:null);
 if(t===S&&!won)sealMe();   /* she kept her own flipped night */
 if(S.tonight==="me"&&!won&&x.ksp&&S.nfN!==day()&&!Q.some(m=>m.pid==="ksp")){try{pushDil(mkP("ksp"),"Kính sự phòng báo tin")}catch(e){console.error(e)}}
 if(!won||won.w!=="me")ldAsk(x);   /* NIGHT-TWOWAY: her try on an NPC night of the tuần (not when she has just won the played tối) */
 finish()}
/* ---------- 2c. NIGHT-TWOWAY (law 1, owner 30/11 ~06:20Z): HER choice on an NPC night of the tuần ----------
   The NPCs contest every not-played night of the 10-night ledger (jledger ldSettle → stealPassNF), her own extra nights included, but she was
   offered a try only when an NPC held the PLAYED tối — and the played tối is HER night whenever she has one (OD:L1392), so she never saw it.
   Now, when she did not attack on the played tối (she held it, kept it, or sat out), right after that choice she gets the SAME 10-second card
   (attOpts: Tranh sủng · Chặn ngự giá · Thôi, same odds / gains / losses, no khắc, no Sức) for the tuần's first NPC night she could serve
   (jledger ldMineDay). Her try joins that night's ONE NPC batch (ldContestMe → stealPassNF me), resolved at once: the true line goes to the
   Sổ ghi; a won night is written to the book as hers (ldSettle: «ngươi được lật thẻ thêm một đêm», its gains, its conception roll).
   Solo / host only: a co-op room's ledger nights are settled per seat (jledger room() → ldMineDay −1); the played tối stays two-way there. */
function ldAsk(x){try{if(x.role==="att"||x.ld||CO()||typeof window.ldMineDay!=="function")return;const i=window.ldMineDay();if(i<0)return;
 const L=window.ldNow&&window.ldNow();const e=L&&L.days[i];const t=e&&entOf(e.w);if(!t)return;
 x.ld={i,w:e.w,d:e.d};const E=B().choice.ms,nm=`${e.d<=10?"mồng ":"ngày "}${e.d}`;
 const h=`<p>Đêm ${nm}, thẻ bài của ${NM(t)} được lật. Ngươi có ra tay giành đêm ấy không?</p><p class="nfcd">${typeof kitCoopClock==="function"?kitCoopClock({left:E,len:E}):""}</p>`;
 Q.unshift({t:"Kính sự phòng",h,opts:attOpts(t,ldMine,ldX),who:typeof pEunCourt==="function"?pEunCourt("ksp"):undefined,act:1,pid:"nfld",pp:{d:day(),i}})}catch(e){console.error(e)}}
/* law 3: what a WON ledger night really gives (not the played tối's night): the not-played night's gains BAL.nt.extraFx (jledger gain, the same
   for every woman), the mode's own win BAL.steal.m[mode].win, the conception roll of that night (conceiveCh × BAL.nt.concF while the ledger runs), and
   the steal's toll on the holder (stealKem) */
function ldX(t,mode){const M=(BAL.steal.m||{})[mode]||{},F=(BAL.nt&&BAL.nt.extraFx)||{};let c=0;try{c=conceiveCh(S)}catch(e){}
 const pw=n=>n==null||n>=100?"":` (${word(n)})`;const g=[];if(F.sung&&(typeof sgReal!=="function"||sgReal(F.sung)))g.push(`${typeof sgStat==="function"?sgStat(F.sung):`Sủng +${F.sung}`}${pw(F.sungP)}`);/* E2-LDX-W0: Sủng after the pace is 0 → no «Sủng 0» */if(F.an)g.push(`Ân tình +${F.an}${pw(F.anP)}`);
 const W0={};for(const k in (M.win||{}))if(Math.round(M.win[k]||0))W0[k]=Math.round(M.win[k]);/* E2-LDX-W0 law 3: a 0 prize is no prize («thêm Sủng 0» never prints; same filter as j79 stealX) */const wf=Object.keys(W0).length?fmt(W0):"";const w=wf?` · thêm ${wf}`:"";
 return `Hoàng thượng sang cung ngươi đêm ấy: ${g.join(", ")||"không thêm gì"}${w}${S.preg?"":` · có thai: ${typeof chanceW==="function"?chanceW(c):word(c)}`} · kèm: ${stealKem(t,mode)}`}
function ldMine(v){const x=X();const z=x&&x.ld;if(!z||z.me!==undefined)return;z.me=VALID(v);TL.stop();if(!z.me||z.me==="keep"){z.me=null;return}
 z.mg=1;if(typeof window.nfLdGame==="function")window.nfLdGame(z.me,()=>ldGo(z));else ldGo(z)}
function ldGo(z){z.mg=0;
 try{const r=window.ldContestMe(z.i,z.me);if(!r)return;const my=(r.res||[]).find(q=>q.w==="me");const best=(r.res||[]).find(q=>q.won);
  z.won=r.holder===S?1:0;
  if(my)log(`Ngày ${r.d}: ${String(my.txt||"").trim()}`);
  if(best&&best.w!=="me"&&(S.mat||0)>=2)log(`Ngày ${r.d}: ${String(best.txt||"").trim()}`);
  if(z.won&&typeof kitLine==="function"&&!window.__bot)kitLine(`Đêm ${r.d<=10?"mồng ":"ngày "}${r.d}: Hoàng thượng sang cung ngươi`,4000);
  try{render()}catch(e){}}catch(e){console.error(e)}}
window.nfLdMine=ldMine;
/* co-op: the friend's own result goes back to her seat (she applies her own Sủng and plays her own night) */
function gres(o,def){try{const f=friend();if(!f)return;const r=o&&o.res&&o.res.find(z=>z.w===f.id);
 S.nfG={d:day(),L:r?[{k:"flip",won:r.won,mode:r.mode,lost:r.lost,txt:(()=>{const s=String(r.txt||""),p=NMc(f);return p&&s.startsWith(p)?"Ngươi"+s.slice(p.length):s})()/* her name → "Ngươi" (exact prefix: a name has 2-4 words) */,tie:r.tie||null}]:[],def:def||null}}catch(e){}}
/* the choice is over: tell the guest, then the day goes on (the night, or the next morning) */
function finish(){S.nfFin=day();visLate();send("fin");RR=day();try{render()}catch(e){}showSoon()}

/* ---------- 3. the commit at "Sang ngày mới" (the end of tối's 4th khắc) ---------- */
const showSoon=()=>{if(window.__bot)return;setTimeout(()=>{try{if(S&&Q.length&&$("modal").hidden)showModal()}catch(e){}},0)};
/* after the choice and its dialogs, the seat runs its night step again (co-op: through the room's allowN gate; the room's night `go` ran
   nextBuoi once). Single player: only when her own night is not playing (jnight ends that day itself). */
function rerun(){if(RR!==day()||!S||S.dead||Q.length||S.mg||(S.buoi||0)<B4()||(guest()&&S.nfFin!==day())||scene())return;
 {const x=X();if(x&&x.ld&&x.ld.mg&&typeof window.stealMgBusy==="function"&&window.stealMgBusy())return}   /* NIGHT-TWOWAY: her ledger-night game is on */
 const x=X();if(!guest()&&x&&x.st!=="done")return;if(!CO()&&S.nfN===day())return;
 RR=null;
 setTimeout(()=>{try{if(!S||S.dead||Q.length||S.mg||(S.buoi||0)<B4())return;
  if(CO()){if(COOPW.pend)return;COOPW.allowN=true;try{nextBuoi()}finally{COOPW.allowN=false}}else nextBuoi()}catch(e){console.error(e)}},300)}
/* bundle (coop-night case 1): the host's day can move on before its choice of day d ends (jcoopworld cyFree → flip → soonEnd after the
   cycle hold): no fin for d is ever sent, and a guest who waits on d (S.nfFin!==d → ask) is never answered. The host sends that day's fin
   itself, once, from the draw (again); the guest asks again every BAL.steal.choice.ms while she waits (a lost ask / an early reply). */
function finLate(){try{if(!CO()||!S||S.dead)return;
 if(!guest()){const x=S.nfX;if(x&&x.d!=null&&x.d<day()&&S.nfFin!==x.d&&!x.late){x.late=1;x.st="done";again(x.d)}return}
 if(S.nfW===day()&&S.nfFin!==day()&&Date.now()-(ASKT||0)>B().choice.ms){ASKT=Date.now();ask()}}catch(e){console.error(e)}}
let ASKT=0;
const rd0=render;render=function(){try{nfActs()}catch(e){}const r=rd0.apply(this,arguments);try{if(nfOn()){rerun();finLate()}}catch(e){}return r};
function hold(){S.buoi=B4();RR=day();try{if(used>=4)used=3}catch(e){}/* no j6 auto "Sang ngày mới" while the choice / a dialog is open */try{render()}catch(e){}showSoon()}
function herNight(){S.buoi=B4();if(CO())RR=day();try{if(used>=4)used=3}catch(e){}/* no auto "Sang ngày mới" (j6 used>=4) between her night dialogs; jnight spends the day after nightFx */try{if(S.ntk&&S.ntk.w===day()&&S.ntk.who==="me")S.ntk=null}catch(e){}
 IN=1;try{nightScene()}finally{IN=0}try{render()}catch(e){}showSoon()}
/* SOFT-LOCK GUARD (review/fix-evening-softlock, ROBOT-10 bug A): S.nfX is SAVED but what releases it is not — the choice card (Q pid "nfch",
   no PEND builder: deserQ drops it on reload) and her steal game (jsmg BUSY, the j82 #kg82 layer). After a reload (or a game layer closed without
   its onDone) S.nfX stayed {st:"open",dlg:1} or {st:"mg"} for ever: every «Sang ngày mới» went to hold() and the day never turned (Q 0, no modal).
   heal(): a choice whose card is gone is shown again (dlg cleared → step → showChoice, her 10 s clock anew); a steal game that is no longer on
   screen counts as over without a rung (st back to "open"; her pick x.me is kept, the one resolve runs). Runs at each press and each step tick. */
function heal(){try{const x=X();if(!x)return;
 if(x.st==="mg"&&!(typeof window.stealMgBusy==="function"&&window.stealMgBusy()))x.st="open";
 if(x.st==="open"&&x.me===undefined&&x.dlg&&!Q.some(m=>m&&m.pid==="nfch"))x.dlg=0}catch(e){console.error(e)}}
window.nfHeal=heal;
/* COOP-REBIRTH-RESYNC r3 (MAIN 189 ★ PLAY-STOPPER, flight2-coop1j room e E8EH on LIVE 18003079): host ended week 306, guest (Phế phi ·
   lãnh cung) at tối «Hết buổi», «còn 1», #next «Chờ hảo hữu…» for ever, server ended {a:true,b:false}. Her save: nfW 317 (waiting for the
   host's word of day 317), the host's day 314 → 315 (his new life after the in-room «Chuyển kiếp»): two seat calendars in one room week, so
   the host never had a word for day 317 (reply: not today, not a past day) and her night never ran. LAW 11, every way the host's word can
   be missing once he has ended (a calendar drift, his new life that never flipped today, his own night played early = «done» with no fin,
   a lost message, a reload): the friend's WEEK END is his last word — her night runs without it (who holds tonight comes with the merged
   week, B2 S.tn). LAW 1: the host never waits for the guest's choice once her week end is out (step: Thôi at once). */
function frEnded(){try{const c=CO();if(!c)return false;const e=COOP.state.ended||{};return !!e[c.seat==="a"?"b":"a"]}catch(e){return false}}
function finOut(d){const x=X()||(S.nfX={d,st:"done"});x.st="done";if(x.me===undefined){x.me=null;for(let i=Q.length-1;i>=0;i--)if(Q[i]&&Q[i].pid==="nfch")Q.splice(i,1);try{TM.stop()}catch(e){}}
 sleep();S.nfF=d;S.nfP=null;S.nfFin=d;RR=null;try{COOPW.tr.push("nf fin by end "+d)}catch(e){}}
/* (4) the free last khắc (room e: «Nghỉ ngơi» / «Che chở» ran again and again at «còn 1»): hold() puts used 4 back to 3 so j6 does not turn the
   day again while the night waits, which left every act open for free while she waited for the host's word (or a held choice). Her day is
   spent once tối's end is pressed (S.nfC = today): no act may run while the night holds it. */
function nfDayHeld(){try{if(!S||S.dead||!nfOn()||(S.buoi||0)<B4())return false;const d=day();if(S.nfC!==d||Q.length)return false;
 if(guest())return S.nfFin!==d;const x=X();return !!(x&&x.st!=="done")}catch(e){return false}}
window.nfDayHeld=nfDayHeld;
if(typeof can==="function"){const cn0=can;can=function(){if(nfDayHeld())return false;return cn0.apply(this,arguments)}}
if(typeof whyTime==="function"){const wt0=whyTime;whyTime=function(){if(nfDayHeld())return "hết khắc buổi này";return wt0.apply(this,arguments)}}
const et0=endTurn;endTurn=function(){if(!S||S.dead||Q.length||S.mg||!nfOn())return et0.apply(this,arguments);
 const d=day();heal();
 if(S.nfC!==d){S.nfC=d;
  if(!guest()){S.nfX={d,st:S.nfN===d?"done":"wait",at:Date.now()};FLIPQ=new WeakSet();if(S.nfN!==d&&!flippedToday()){const q0=new Set(Q);realFlip();FLIPQ=new WeakSet(Q.filter(m=>m&&typeof m==="object"&&!q0.has(m)))}}   /* her night already played today (his visit, a summons): no flip, no choice */
  else ask()}
 if(!guest()){const x=X();if(x&&x.st!=="done"){hold();wake();return}}
 else if(S.nfFin!==d&&!frEnded()){S.nfW=d;ask();hold();wake();return}       /* the host's flip, then the host's last word on who holds tonight */
 else if(S.nfFin!==d)finOut(d);
 if(Q.length)return hold();
 if(S.tonight==="me"&&S.nfN!==d){S.nfN=d;return herNight()}
 return et0.apply(this,arguments)};
/* each seat commits only its own night; an NPC's night is the host's (co-op) */
const rt0=resolveTonight;resolveTonight=function(){const t=S&&S.tonight;
 if(nfOn()&&CO()&&t&&t!=="me"&&(t.coop||guest())){S.tonight=null;return ""}return rt0.apply(this,arguments)};
/* the record line names how he got there: a thief's card was never turned */
if(typeof rivalNight==="function"){const rn0=rivalNight;rivalNight=function(v){let r=rn0.apply(this,arguments);
 try{const w=S.nightWhy;if(nfOn()&&typeof r==="string"&&v&&w&&w.wk===day()&&w.flip0!=null&&w.flip0!==v.id)r=r.replace(`thẻ bài của ${v.name} được lật`,`Hoàng thượng được mời sang cung ${v.name}`)}catch(e){}return r}}

/* ---------- 4. co-op relay (host-authoritative) ---------- */
const NK="ctm-nf";let LAST=null;
const enc=t=>{if(t==="me"||t===S)return{k:"p",v:myPid()};if(!t)return null;return t.coop?{k:"p",v:t.id}:{k:"n",v:t.id}};
const dec=h=>{if(!h)return null;if(h.k==="p")return h.v===myPid()?"me":(friend()&&friend().id===h.v?friend():null);return (rivals||[]).find(v=>v&&!v.coop&&v.id===h.v)||null};
const mapId=id=>id==="me"?{k:"p",v:myPid()}:(friend()&&id===friend().id)?{k:"p",v:id}:{k:"n",v:id};
const unId=x=>!x?null:x.k==="p"?(x.v===myPid()?"me":x.v):x.v;
function nwOut(){const w=S.nightWhy;if(!w||w.wk!==day())return null;return{pick:w.pick!=null?mapId(w.pick):null,flip0:w.flip0!=null?mapId(w.flip0):null,cause:w.cause,day:w.day,mood:w.mood,
 rows:(w.rows||[]).map(z=>Object.assign({},z,{id:mapId(z.id),name:z.id==="me"?S.name:z.name}))}}
function send(ph){const c=CO();if(!c||!S||!nfOn())return;try{const x=X();const m={t:"act",k:NK,mode:host()?"h":"g",ph:ph||null,d:day(),week:COOP.state.week,hold:enc(S.tonight),
  ntk:S.ntk&&S.ntk.w===day()?mapId(S.ntk.who):null,fin:host()&&S.nfFin===day()?1:0,open:host()&&x&&x.st!=="wait"?1:0,nw:host()?nwOut():null,
  ch:ph==="ch"&&x?{v:x.me}:null,ld:host()&&typeof window.ldOut==="function"?window.ldOut():null/* the 10-night ledger's days (jledger) */,gres:host()&&S.nfG&&S.nfG.d===day()?S.nfG.L:null,gdef:host()&&S.nfG&&S.nfG.d===day()?S.nfG.def:null,
  id:NK+Date.now().toString(36)+Math.random().toString(36).slice(2,6)};if(host()){LAST=m;if(m.fin)S.nfLast=m}COOP.send(m)}catch(e){console.error(e)}}
/* the host's final word of a day (fin: holder, record, results) is kept in her save (S.nfLast) and sent again, AS IT WAS, when the guest asks
   for a day the host has already left: the host ends its day right after fin and runs ahead to the next one while the merged week is pending,
   so a guest who missed fin (dropped socket, reload, AFK phone) would wait for it forever — and the room with her (coop-night case 4/12, NLC #10) */
function again(d){try{let f=LAST&&LAST.d===d&&LAST.fin?LAST:(S&&S.nfLast&&S.nfLast.d===d?S.nfLast:null);
 if(!f&&S&&d<day()){const h=S.nfH&&S.nfH.d===d?S.nfH:null;f={t:"act",k:NK,mode:"h",ph:"fin",d,week:COOP.state.week,hold:h?h.hold:(S.nfN===d?enc("me"):null)/* her night already played that day (no flip): the host held it */,ntk:null,fin:1,open:1,nw:null,ch:null,gres:null,gdef:null}}
 if(!f)return false;
 COOP.send(Object.assign({},f,{id:NK+"r"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}));return true}catch(e){console.error(e);return false}}
/* the host answers "which word for day d?": a past day → its fin as it was; today → the last word again, or — after a reload, when LAST is gone —
   today's word rebuilt from the saved state (the flip / the choice / fin), so a guest is never left without the host's word (NLC #10) */
function reply(d){if(!host()||!S)return false;if(d!==day())return again(d);if(LAST&&LAST.d===d){send(LAST.ph);return true}
 const x=X();if(S.nfFin===d||(x&&x.st!=="wait")){send(S.nfFin===d?"fin":null);return true}return false}
function ask(){const c=CO();if(!c||!nfOn())return;try{COOP.send({t:"act",k:NK,mode:"ask",d:day(),week:COOP.state.week,id:NK+"a"+Date.now().toString(36)})}catch(e){}}
/* the guest applies the host's word: the holder, the flip (scene + her own choice), the result */
function apply(m){if(!S||S.dead)return;if(m.ld&&guest()&&typeof window.ldIn==="function")window.ldIn(m.ld);if(m.d!==day())return;
 const t=dec(m.hold);S.tonight=t;
 if(m.ntk){const who=unId(m.ntk);const v=who==="me"?null:(rivals||[]).find(z=>z&&z.id===who);S.ntk={w:day(),who,nm:who==="me"?"ngươi":(v&&v.name)||""}}
 if(!guest())return;
 if(m.nw){const w=m.nw;S.nightWhy={wk:day(),pick:unId(w.pick),flip0:unId(w.flip0),cause:w.cause,day:w.day,mood:w.mood,rows:(w.rows||[]).map(z=>Object.assign({},z,{id:unId(z.id)}))}}
 if(m.open||m.fin){S.nfF=day();S.nfP=null}
 /* the flip: the same scene on her seat, then her own choice */
 if(m.open&&!m.fin&&!X()){const x=S.nfX={d:day(),st:"open",at:Date.now()};
  const tt=tonightOf();x.t=tt?keyOf(tt):null;x.role=tt&&!(typeof ntTaken==="function"&&ntTaken())?roleOf(S,tt):null;x.fr=null;
  try{if(typeof window.cfShow==="function")window.cfShow()}catch(e){}wake()}
 if(m.fin&&S.nfFin!==day()){const x=X()||(S.nfX={d:day(),st:"done"});x.st="done";sleep();
  if(x.me===undefined){x.me=null;for(let i=Q.length-1;i>=0;i--)if(Q[i].pid==="nfch")Q.splice(i,1);TM.stop()}
  const hadMe=x.t==="me";
  /* her own results, resolved on the host (once) */
  let won=false;
  if(!S.nfR||S.nfR.d!==day())S.nfR={d:day(),k:[]};
  if(Array.isArray(m.gres))for(const g of m.gres){if(S.nfR.k.includes(g.k))continue;S.nfR.k.push(g.k);
   if(g.won){won=true;log(`Ngươi ${g.mode==="road"?"chặn ngự giá giữa đường":"sai người báo đau tim"}: Hoàng thượng sang cung ngươi.`);herWin()}
   else if(g.lost)log(stealFail(S,null,g.mode).trim())
   else if(g.tie){const w=dec(g.tie);log(`Ngươi cũng mời được Hoàng thượng, nhưng ngài chọn sang cung ${w==null?"khác":w==="me"?"ngươi":NM(w)}.`)}/* the host's sentence is in HIS view ("cung ngươi" = his): rebuilt here */
   else if(g.txt)log(String(g.txt))}
  const gd=m.gdef;if(gd&&gd.keep&&!S.nfR.k.includes("def")){S.nfR.k.push("def");
   log(gd.ok?"Ngươi khéo giữ chân Hoàng thượng: ai tranh đêm của ngươi cũng khó thêm "+B().keep.rung+" bậc.":"Ngươi cố giữ chân Hoàng thượng, nhưng ngài chẳng để tâm.");
   if(gd.gain){keepNoSteal(S);log(`Đêm nay không ai giành được Hoàng thượng khỏi ngươi. ${sgStat(gd.gain)}.`)}}
  if(hadMe&&t!=="me"&&!won){for(let i=Q.length-1;i>=0;i--)if(Q[i].pid==="ksp"||Q[i].pid==="prep")Q.splice(i,1);
   Q.push({t:"Kính sự phòng",h:`<p>Thẻ bài của ngươi đã được lật, nhưng giữa đường, Hoàng thượng bị mời sang cung khác.</p>`})}
  if(t==="me"&&!won)sealMe();
  if(t==="me"&&!won&&!m.ntk&&S.nfN!==day()&&!Q.some(z=>z.pid==="ksp")&&typeof pushDil==="function"&&typeof mkP==="function")pushDil(mkP("ksp"),"Kính sự phòng báo tin");
  const w0=S.nfW===day();S.nfFin=day();RR=day();
  if(w0&&!Q.length&&(S.buoi||0)>=B4()){try{COOPW.allowN=true;nextBuoi()}catch(e){console.error(e)}finally{COOPW.allowN=false}}}
 try{if(!window.__bot&&Q.length)showModal();render()}catch(e){}}
try{if(typeof COOP==="object"&&COOP.on){
 COOP.on("act",m=>{try{const c=CO();if(!m||m.k!==NK||!c||m.from===c.seat)return;
  /* the 10-night ledger (jledger §5): the host's settled tuần → the guest settles her own nights; her ask → the host sends it again.
     Before the park gate: a tuần rolled and settled while unparked still reaches her seat after the room parks (jledger ldIn takes only a settled one then) */
  if(m.mode==="ld"){if(guest()&&typeof window.ldIn==="function")window.ldIn(m.ld);return}
  if(m.mode==="ldask"){if(host()&&typeof window.ldAgain==="function")window.ldAgain(m.wk);return}
  if(!nfOn())return;
  if(m.mode==="ask"){if(host())reply(m.d!=null?m.d:day());return}
  if(m.mode==="h"&&guest())apply(m);
  else if(m.mode==="g"&&host()&&S&&m.d===day()){
   if(m.ph==="ch"){const x=X();if(x&&x.st==="open"&&x.fr===undefined){x.fr=m.ch?VALID(m.ch.v):null;step()}return}
   if(S.nfFin===day())return;
   apply(m);send()}}catch(e){console.error(e)}});
 const re=()=>setTimeout(()=>{try{if(!CO())return;const on=nfOn();
  if(host()){if(on&&!reply(day())&&S&&S.nfLast&&S.nfLast.d<day())again(S.nfLast.d);if(typeof window.ldAgain==="function")window.ldAgain()}   /* the last settled tuần again, parked or not (jledger ldIn) */
  else if(guest()&&S){if(on&&(S.buoi||0)>=B4()&&S.nfFin!==day())ask();const w=typeof window.ldWant==="function"?window.ldWant():null;if(w!=null)window.nfLdAsk(w)}}catch(e){}},400);
 COOP.on("room",re);COOP.on("peer",on=>{if(on)re()})}}catch(e){}
window.nfSend=()=>send();/* test hook: relay the holder now */
/* the 10-night ledger's relay on this key (jledger §5): seat-neutral ids, the settled tuần (host → guest), the guest's ask */
window.nfEnc=enc;window.nfDec=dec;
window.nfLdSend=o=>{const c=CO();if(!c||!o||!host())return;try{COOP.send({t:"act",k:NK,mode:"ld",d:day(),week:COOP.state.week,ld:o,id:NK+"l"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)})}catch(e){console.error(e)}};
window.nfLdAsk=w=>{const c=CO();if(!c||!guest()||w==null)return;try{COOP.send({t:"act",k:NK,mode:"ldask",wk:w,id:NK+"q"+Date.now().toString(36)})}catch(e){}};
window.nfStep=step;
window.nfDebug=()=>({on:nfOn(),host:host(),guest:guest(),nfP:S&&S.nfP,nfF:S&&S.nfF,nfC:S&&S.nfC,nfN:S&&S.nfN,nfFin:S&&S.nfFin,tonight:S&&(S.tonight==="me"?"me":S.tonight&&S.tonight.id),ntk:S&&S.ntk,x:S&&S.nfX,Q:(typeof Q!=="undefined"?Q:[]).map(m=>m&&(m.pid||m.t))});
})();
