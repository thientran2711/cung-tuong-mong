/* ================= jhguest: E2-HOME-GUEST — a visitor to HER palace is announced, received or sent away, then leaves; people present witness with odds =================
   Owner bug OD 30/11 ~18:30Z (verbatim in OD) + MAIN 217 ruling (1)–(4). Numbers: BAL.hg (jbal2). Kit: the Q event card (showModal opts n/fx/x read by kitParse),
   the kitNotice sticky chip, the kit act row «Ẩn lộ» (jcover covLine), the act line words (j17 actLine). No new kit part.
   1. GATE (on j95sync, the one place the day record is turned into the stage): every consort the record puts in her palace ("home") who has not been
      announced this buổi is held at the door (her rows go back to her own palace) and ONE card «Có khách tới thăm» is queued: the rank arrival line
      (jgreet visitArrive), her reason, ONE set Nhẹ «Cáo bệnh, không tiếp» · Vừa «Mời trà, tiếp chuyện» · Nặng «Giữ lại dùng bữa, dò ý».
      Declined = gone for the buổi (law 6b: she keeps her own day at her palace). Received (Vừa) = in the room this khắc, then she takes her leave —
      she stays one more khắc only on her own stated reason (Tâm cơ / oán / she came to pick a quarrel), shown on the chip and in the result.
      Kept to dine (Nặng) = in the room the whole buổi. She is away → the visitor finds the palace empty and goes back (one log line).
      A visitor who already came with her OWN card in the queue (j24 «Có người đến», agent «Có người tìm đến», j95b home events) is announced by that
      card: no second card; she leaves at the next khắc like a received guest.
   2. CHIP: while a guest is in the room, a sticky kitNotice «Đang có khách: <tên>» (top bar: Fold portrait without swiping, iPad both panes).
   3. WITNESS (law 6a + law 1 + law 11, every place): inside a deed (jtruth deedAdd) each person the record puts with the doer (jcharge chHere — which feeds
      the witness store chSawAdd AND the result row «Ẩn lộ») sees it with odds BAL.hg.wit, rolled once per deed (NPC doers too: she can catch them).
      A guest of hers who sees takes a real piece (evA, capped by the real deeds) + gossip (rumA). Dò la (not a deed): a guest who hears it gossips.
      Before the tap the act line says who is there and the odds word («kèm:» = the kit Mất row); after, the result names who saw.
   r2 (RV-E2-28 FAIL 1–5, E2-HOME-GUEST-2):
   4. TEA (owner OD 30/11 ~18:50Z): «Mời trà, tiếp chuyện» spends 1 REAL tea from her chest (best grade first; Trà mốc is never served — it could only
      lose), named before (Tốn «1 gói Trà …») and after (what is left); the result = that tea's own hosting value (BAL.stip.teaHost, the number the
      tea's item card prints); no tea → the same button is a plain «Tiếp chuyện» (BAL.hg.recv). Law 1: when a consort receives HER at her palace, the
      host pours from HER OWN chest the same way (hgTeaHost). hgTeaUse(p) is the one spend (FOREMAN F ITEM-USE may reuse it).
   5. MUST-VISITS (BAL.hg.must): the Hoàng hậu and anyone coming on an edict / order (why matches BAL.hg.must.re) are announced (card + chip + witness)
      but cannot be turned away: the set drops «Cáo bệnh» (law 2: Vừa · Nặng only) and the card says why. Thái hậu at her door: announced by a notice
      (she is never refused), on the chip. Hoàng thượng stays exempt (his own cards: HT-SEEKS).
   6. OTHER PALACES' SERVANTS (law 11): a consort's cung nữ / thái giám at her palace follows her mistress — in while the mistress is received, back
      to their own palace when the mistress is turned away / at the door / gone; a servant on her own errand (visiting a friend among her servants…)
      is announced (jgreet visitArriveK line + notice) and named on the chip. RESIDENTS are not guests (no card, no chip): her own household, the
      consorts living in her palace and their servants, the palace's own elder ma ma (jstaff «giữ chức trong cung») — the elder is still a person in
      the room, so the act line may list her as a possible witness (law 6b, on purpose). Everyone else present (men, court eunuchs) is on the chip.
   7. RESULT NUMBERS (law 3/4): every thiện cảm printed after the tap is the delta really applied (aff after − before, through the nết engine);
      before the tap the card prints the nết preview (pvQuy), the same chain.
   r3 (RV-E2-34 FAIL 1–6, E2-HOME-GUEST-3):
   8. ONE VISIT = ONE CARD (law 2/11/14): a visit-family card (jevc evcKind «visit»: j24 «Có người đến», jgreet AG-MEET, jagent «Có người tìm đến»)
      whose kit portrait is the visitor's (pv(v).w = ["r",id]) IS the announcement — checked at the gate and before every modal draw, in any order:
      no «Có khách tới thăm» beside it. Its answers decide her presence: a refusal (r:"dec", «Không tiếp», «Đuổi về») = gone for the buổi; any
      other answer = received (this khắc, then she leaves; linger only on her stated reason); a card with no options = received when closed.
      A deed row aimed at her (ag_*, target me) is not held at the door: its own card comes. Must-visits (hgMustOf, one helper for both ways):
      the refusal is taken off her own card too; only when no other open answer is left it stays, with a real cost (BAL.hg.must.rude, bất kính).
      Law 1: a host cannot cáo bệnh the Hoàng hậu either (j21 visitPal: a hating host receives her coldly, no tea; jagday agShNpc: NPC↔NPC).
   9. TEA at the TAP (no phantom tea); the chest count reads the whole chest (jstack invCount: live + stacked), a stacked tea is brought out to pour.
   r4 (RV-E2-42 FAIL 1–2, E2-HOME-GUEST-4):
  10. ONE VISIT = ONE CARD for EVERY road (law 11): her own card = any card that brings her into HER palace, read from ONE source list (HG_ROADS,
      table at hgRoads): the visit-family cards (portrait + evcKind «visit») AND every card j95b seats her with (j95bPlaceCard «home»: e68 E95B
      gossipTea / clanFather / autumnMoon / lotusSeason / kindVisit …, P95B, the lexicon on the words) — the same function j95b binds from.
      An own card closed without an answer = received (never a 2nd card for the same visit).
  11. SHOWN = APPLIED (law 3): the hg card's set is rebuilt before every draw (hgDedupe → hgOpts) from her chest at that moment; the Vừa tap pours
      exactly the tea its face named (hgTeaUseK), or — gone since the draw — the honest plain «Tiếp chuyện» line.
   r5 (RV-E2-49 FAIL 1–2, E2-HOME-GUEST-5; FOREMAN E2 c6: stop patching road lists):
  12. ONE CHOKEPOINT (law 11, ruling (1)): one visitor at her palace = at most ONE visit card per buổi. Every visit card passes hgReg — the hg card
      at its birth (the gate is the only place it is born), every other road's card at the draw (hgDedupe runs before EVERY showModal) and at the
      gate (hgOwnWrap). The first card claims the buổi (S.hg.vc + HG.cm); a later card for the same visitor is withdrawn (hgDrop: Q, the tap park,
      SP13 / EVHOLD / EVCW), except her own card replacing an hg announcement not yet seen. No hold may take a claimed card (sp13Movable,
      evcHoldable, evOptional); a claimed card set aside is pulled back (hgPull).
  13. THE VISIT STATE LIVES WITH THE CARD: the hg card carries its buổi (__hgKey) and is withdrawn when its buổi is gone or its visitor is no
      longer «at the door»; the gate never tells a visit twice — her claimed card gone unanswered ends the visit (her own card, seen: received;
      the hg card: she gives up at the door, one log line). Root cause of RV-E2-49 2 (traced): the gate re-announced a visitor whose card had left
      the queue without an answer (st «own» deleted / «door» re-told), and an hg card born in one buổi (endTurn sets S.buoi before `used` resets,
      j95sync runs between) was drawn in the next with S.hg reset → a fresh card beside it.
  14. «Người bên cạnh» (jplrule agScene wrap / plArrFix retitle, plDup) is on the visit road; agScene's card is tagged at its birth (call, not title).
   r6 (RV-E2-57 O1 + O3, E2-HOME-GUEST-6; FOREMAN E2 ruling «a guest's deed never lands on her without a choice»):
  15. A DEED CARD IS NEVER WITHDRAWN WHILE ITS DEED STILL LANDS (law 3 / 6a). The card a deed visit makes (jagent agSeekCard «Có người tìm đến» /
      «Người bên cạnh», its pend p tagged at birth: __hgDeed) is a NEW arrival of that visitor, not a copy of the visit already announced:
      · her visit card of this buổi already ANSWERED and she was received → the deed card is her next card (re-claimed in hgReg: still one OPEN
        card per visitor at a time — it shows only after the answered one), with its own one flat set Tiếp chuyện / Không tiếp (her defence);
      · she was turned away / gave up at the door this buổi (st «out») → gone for the buổi (law 6b): the deed does not happen, one log line;
      · her visit card is still OPEN → the visitor already stands at the door on it: the deed does not happen (one open card per visitor).
      Chosen over folding the deed into the answered card's result: the deed is planned live (jagent agPlan, khắc by khắc) AFTER that card was
      answered, so its Mất line could never have named it before the tap (law 3 «before»). Law 1: an NPC host who turned a comer away this buổi
      turns her later deed away too (agShNpc wrap); an NPC host who received her decides each later deed on its own (agShNpc, as before).
  16. «Sáng nay» (jsangnay) hosting a visit card: the panel reads the hosted card's options live (jsangnay snHost), the card hidden under the
      panel counts as SEEN at the draw (her own later card can no longer swap it), and the panel is redrawn when its hosted card is withdrawn.
   Co-op: off (j95on is off in co-op). Old saves: S.hg is lazy. ============================================================================== */
const HG={busy:0,memo:null,chip:"",cm:null,stat:{drop:0,swap:0,second:0,lost:0,ghost:0,pull:0,deed:0,deedOff:0,npcDec:0}};
function hgB(){return typeof BAL==="object"&&BAL.hg&&BAL.hg.on?BAL.hg:null}
function hgOn(){try{return !!(hgB()&&typeof j95on==="function"&&j95on()&&S&&!S.dead&&!S.out&&!(typeof isSrv==="function"&&isSrv())&&S.roster&&S.roster.key===j95key())}catch(e){return false}}
function hgZ(){const k=j95key();if(!S.hg||S.hg.key!==k)S.hg={key:k,st:{},why:{},ling:{},sv:{}};if(!S.hg.sv)S.hg.sv={};return S.hg}
function hgOw(o){return KIT_ODDS[oddsLv(oddsCl(Math.round(o)))]}
/* the visitor goes back to her own palace from khắc `from` to the end of the buổi */
function hgLeave(v,from,why){const R=S.roster,row=R&&R.P["v"+v.id];if(!row)return;for(let i=Math.max(0,from);i<row.length;i++)row[i]=[palaceOf(v),"back",null,why]}
function hgPut(v,from,to,act,why){const row=S.roster.P["v"+v.id];if(!row)return;for(let i=Math.max(0,from);i<=Math.min(to,row.length-1);i++)row[i]=["home",act,"me",why]}
/* her own reason to stay one more khắc after being received (stated, never silent) */
function hgLingerWhy(v){const B=hgB(),z=hgZ(),w=z.why[v.id]||{};try{if(w.act==="provoke")return"cố ý nán lại gây sự";if((v.tamco||0)>=B.lingerTc)return"nán lại dò xét trong phòng";if(oan(v,S)>=B.lingerOan)return"còn ấm ức, chưa chịu về"}catch(e){}return""}
/* received this khắc: in now, gone after (or one more khắc on her own reason) */
function hgAfter(v,kh){const z=hgZ();z.st[v.id]="in";hgPut(v,kh,kh,"visit","ngồi tiếp chuyện");const L=hgLingerWhy(v);
 if(L&&kh<3){z.ling[v.id]=L;hgPut(v,kh+1,kh+1,"stay",L);hgLeave(v,kh+2,"cáo từ về cung")}else hgLeave(v,kh+1,"tiếp chuyện xong, cáo từ");return L}
function hgIsGuest(v){try{if(!v||!S.hg||S.hg.key!==j95key())return false;const st=S.hg.st[v.id];if(st!=="in")return false;const row=S.roster.P["v"+v.id];return !!(row&&row[j95kh()]&&row[j95kh()][0]==="home")}catch(e){return false}}
function hgGuests(){if(!hgOn())return[];return liveRivals(true).filter(v=>v!==S&&!sameHouse(S,v)&&hgIsGuest(v))}
/* 8 + r4. her OWN card in the queue = ANY card that brings her into HER palace (law 11, RV-E2-42 1). THE SOURCE LIST: every road that writes a
   consort row "home" (target "me") in the day record, and the card that announces it. hgCardOf reads only this list (hgRoads).
   road                          | writer (file:fn)                                   | her announcement
   weekly visit / provoke        | j95 plan (j95it «visit» / «provoke»)                | the gate's «Có khách tới thăm» (no card of her own)
   invited / placed at her palace| j95 placeWhere (S.where = "home": jptime invite)    | the gate's «Có khách tới thăm»
   a turn-report line («X … ở cung ngươi») | j95b j95bPutPast (rivalsTurn / rivalsBuoi / npcMonthly) | the gate's «Có khách tới thăm» (a report line, no card)
   approach «người tìm đến»      | j95 approachOne wrap + j24 AP_MK (__ap95)           | ROAD "visit": j24 «Có người đến» (jevc evcKind «visit», her kit portrait)
   meeting on the stage          | jgreet gmCard (AG-MEET)                             | ROAD "visit": «Có người đến» (evcKind «visit», portrait)
   a deed she comes to do to her | jagent / jagday ag_* rows (pl "home", t "me")       | ROAD "visit": jagent agSeekCard «Có người tìm đến» (evcKind «visit», portrait; agWatch from the gate);
                                 |                                                     |   r5: tagged at its birth in agScene (jhguest wrap) — jplrule may retitle it «Người bên cạnh»
   someone already beside her    | jplrule agScene wrap / plArrFix (plWith → plDup)    | ROAD "visit": «Người bên cạnh» (r5, RV-E2-49 1: was missing; the title / plDup are read too)
   an event that seats her here  | j95b j95bPresent → j95bPut (src = the card's pid)   | ROAD "bind": THAT card — e68 E95B rows with at "home" (gossipTea «Chuyện trong cung», clanFather «Tin triều đình»,
                                 |   e68 table / P95B table / lexicon on the words     |   autumnMoon / lotusSeason «Thời tiết», kindVisit, proudVisit, slyVisit, borrowDress, newGirlAdvice, doubtVisit …),
                                 |                                                     |   P95B «at» cards, and any card whose words place her at her palace (j95b lexicon) — read from j95bPlaceCard, the ONE
                                 |                                                     |   function j95b binds from, so the card that binds her is always the card that announces her
   Hoàng thượng / Thái hậu / servants: not consorts — HT-SEEKS cards / the «Thái hậu giá lâm» notice / hgOthers (6). */
const HG_ROADS=[
 {k:"visit",ids:m=>{const w=m.who;if(!w)return[];const id=Array.isArray(w.w)&&w.w[0]==="r"?w.w[1]:w.ref&&w.ref.id!=null?w.ref.id:w.id!=null&&w.rel!=null?w.id:null;if(id==null)return[];
   const ok=(typeof evcKind==="function"&&evcKind(m)==="visit")||/^(Có người đến|Có người tìm đến|Người bên cạnh)/.test(String(m.t||""))||!!m.plDup;return ok?[id]:[]}},
 {k:"bind",ids:m=>{if(typeof j95bPlaceCard!=="function")return[];const P=j95bPlaceCard(m);return((P&&P.L)||[]).filter(x=>x&&x.k==="home"&&/^v\d+$/.test(x.id)).map(x=>+x.id.slice(1))}}];
/* the consorts a card brings to her palace, tagged on first sight (a draw may retitle «Có người tìm đến» → «Người bên cạnh») */
function hgRoads(m){if(!m||m.__hg!=null)return[];if(Array.isArray(m.__hgVs))return m.__hgVs;const L=[];for(const R of HG_ROADS){try{for(const id of R.ids(m))if(id!=null&&!L.includes(+id))L.push(+id)}catch(e){}}
 m.__hgVs=L;return L}
function hgCardOf(m,v){try{return !!(m&&v&&m.__hg==null&&hgRoads(m).includes(v.id))}catch(e){return false}}
function hgQHas(v){try{return Q.find(m=>hgCardOf(m,v))||null}catch(e){return null}}
/* an answer that sends her away (agShOpts r:"dec" «Không tiếp», j24 «Đuổi về», «Cáo bệnh …») */
function hgDecOpt(o){try{return !!o&&(o.r==="dec"||/^(Không tiếp|Đuổi về|Cáo bệnh)/.test(String(o.n||"").replace(/<[^>]+>/g,"").replace(/^(Nhẹ|Vừa|Nặng) · /,"")))}catch(e){return false}}
function hgOpen(o){try{return !!o&&!o.off&&!(typeof o.lk==="function"&&o.lk())}catch(e){return true}}
/* the card is the announcement: wrap its answers once (a card rebuilt from data is wrapped again at the next check) */
function hgOwnWrap(m,v,kh){if(!m||!v)return false;if(!hgReg(v,m,"own")){hgDrop(m);return false}m.__hgW=m.__hgW||{};if(m.__hgW[v.id])return true;m.__hgW[v.id]=1;const z=hgZ();z.st[v.id]="own";z.own=z.own||{};if(z.own[v.id]==null)z.own[v.id]=kh;const k0=z.own[v.id];
 if(!z.why[v.id]){try{const r=S.roster.P["v"+v.id][kh];z.why[v.id]={act:r&&r[1],why:r&&r[3]}}catch(e){z.why[v.id]={}}}
 const run=(g,self,a)=>{HG.busy=1;try{return g?g.apply(self,a):undefined}finally{HG.busy=0}};const dn=m.__hgDn=m.__hgDn||{};
 if(Array.isArray(m.opts)&&m.opts.length){const must=hgMust(v);
  if(must&&m.opts.some(hgDecOpt)){const keep=m.opts.filter(o=>!hgDecOpt(o));
   if(keep.some(hgOpen)){m.opts=keep;m.h=String(m.h||"")+`<p>Không thể từ chối: ${must}.</p>`;try{if(hgShown(m))setTimeout(()=>{try{if(Q[0]===m||(Q[0]&&Q[0].__snC===m))showModal()}catch(e){}},0)}catch(e){}}
   else{const R=(hgB().must&&hgB().must.rude)||{danh:0};for(const o of m.opts)if(hgDecOpt(o)){o.fx=Object.assign({},o.fx||{},{danh:((o.fx&&o.fx.danh)||0)-R.danh});o.x=`${o.x?o.x+" · ":""}kèm: bất kính (${must}), Danh -${R.danh}`}}}
  for(const o of m.opts){const g=o.go,dec=hgDecOpt(o);o.go=function(){m.__hgAns=1;hgVcDone(v,m);const r=run(g,this,arguments);try{if(!dn[v.id]&&m.__hgKey===hgZ().key/* r5: a card carried into the next buổi does not seat her there */){dn[v.id]=1;hgOwnDone(v,dec?"out":"in",k0)}}catch(e){console.error("jhguest own",e)}return r}}}
 /* r4: closed without an answer (the kit ✕ / a card with no options): she came and was told of — received, never a second card for the same visit */
 const c=m.onClose;m.onClose=function(){m.__hgAns=1;hgVcDone(v,m);const r=run(c,this,arguments);try{if(!dn[v.id]&&m.__hgKey===hgZ().key){dn[v.id]=1;hgOwnDone(v,"in",k0)}}catch(e){console.error("jhguest own",e)}return r};return true}
/* her answer on her own card: gone, or received (the talk took this khắc → she takes her leave now, unless her own reason keeps her) */
function hgOwnDone(v,how,kh){const z=hgZ();if(z.own)delete z.own[v.id];const now=j95kh();
 if(how==="out"){z.st[v.id]="out";hgLeave(v,now,"không được tiếp, quay về");try{log(`${v.name} quay về cung mình.`)}catch(e){}}
 else if(now>kh){z.st[v.id]="in";const L=hgLingerWhy(v);if(L&&now<=3){z.ling[v.id]=L;hgPut(v,now,now,"stay",L);hgLeave(v,now+1,"cáo từ về cung");try{log(`${v.name} nói xong chưa về ngay: ${L} thêm một khắc.`)}catch(e){}}
  else{hgLeave(v,now,"tiếp chuyện xong, cáo từ");try{log(`${v.name} nói xong thì cáo từ về cung.`)}catch(e){}}}
 else{const L=hgAfter(v,now);try{log(L?`${v.name} nói xong chưa về ngay: ${L} thêm một khắc.`:`${v.name} ngồi lại khắc này rồi cáo từ.`)}catch(e){}}
 hgResync()}
/* ---- r5 ONE CHOKEPOINT (RV-E2-49 1–2, FOREMAN E2 c6 direction): one visitor at her palace = at most ONE visit card per buổi ----
   S.hg.vc[id] = {k:"hg"|"own", seen, done, gone} (saved with the buổi state); HG.cm = the card object itself (this page only).
   hgReg(v,m,k) is the ONLY door a visit card passes: at its birth (the gate's hgCard) and at every draw / gate check (any other road: j24, jgreet,
   jagent + jplrule «Người bên cạnh», j95b binds …). The first card claims the buổi; a later card for the same visitor is refused (withdrawn), except
   her OWN card replacing an hg announcement not yet seen (her own card says more). The gate never makes a card once one was claimed: the card
   gone unanswered = the visit is over (her own card: received; the hg card: she gave up at the door) — never told again. */
function hgVc(){const z=hgZ();if(!z.vc)z.vc={};return z.vc}
function hgCm(){const z=hgZ();if(!HG.cm||HG.cm.z!==z)HG.cm={z,m:{}};return HG.cm.m}/* bound to THIS buổi's state object: a new buổi / a loaded save starts empty */
/* a claimed card set aside by jspread (SP13.L) / j68 (EVHOLD) / jevc (EVCW) comes back to the queue: the visitor is at her door NOW (law 6b);
   a card in the jdayq tap park (DQ.park) comes back by itself when the tap is over */
function hgPull(m){if(!m||Q.includes(m))return false;try{if(typeof DQ==="object"&&DQ&&Array.isArray(DQ.park)&&DQ.park.includes(m))return false}catch(e){}
 for(const A of [()=>SP13.L,()=>EVHOLD,()=>EVCW]){try{const L=A();const i=L.findIndex(x=>x&&x.m===m);if(i>=0){L.splice(i,1);Q.push(m);HG.stat.pull=(HG.stat.pull||0)+1;return true}}catch(e){}}return false}
function hgVcDone(v,m){try{const e=hgVc()[v.id];if(e)e.done=1}catch(e){}if(m)hgOut(m)}
/* an answered card leaves every place a copy of the queue may hold (the jdayq tap park copies Q before a tap and puts back what is missing) */
function hgOut(m){try{if(typeof DQ==="object"&&DQ&&Array.isArray(DQ.park)){let i;while((i=DQ.park.indexOf(m))>=0)DQ.park.splice(i,1)}}catch(e){}
 for(const A of [()=>SP13.L,()=>EVHOLD,()=>EVCW]){try{const L=A();let i;while((i=L.findIndex(x=>x&&x.m===m))>=0)L.splice(i,1)}catch(e){}}}
/* where a queued card can wait: Q, the jdayq tap park (DQ.park: Q emptied during a tap), jspread SP13.L, j68 EVHOLD, jevc EVCW, or on screen now */
function hgHolds(){const L=[];try{if(typeof DQ==="object"&&DQ&&Array.isArray(DQ.park))L.push(...DQ.park)}catch(e){}
 try{if(typeof SP13==="object"&&Array.isArray(SP13.L))for(const x of SP13.L)L.push(x&&x.m)}catch(e){}
 try{if(typeof EVHOLD!=="undefined"&&Array.isArray(EVHOLD))for(const x of EVHOLD)L.push(x&&x.m)}catch(e){}
 try{if(typeof EVCW!=="undefined"&&Array.isArray(EVCW))for(const x of EVCW)L.push(x&&x.m)}catch(e){}return L}
/* the card on screen now: drawn itself, or hosted under the «Sáng nay» panel (jsangnay __snC) */
function hgShown(m){try{const M=$("modal");const g=M&&!M.hidden?M.__m:null;return !!(g&&m&&(g===m||g.__snC===m))}catch(e){return false}}
function hgAlive(m){if(!m||m.__hgDrop||m.__hgAns)return false;try{if(Q.includes(m)||hgHolds().includes(m))return true;return hgShown(m)}catch(e){return false}}
function hgDrop(m){if(!m)return;m.__hgDrop=1;try{let i;while((i=Q.indexOf(m))>=0)Q.splice(i,1)}catch(e){}
 try{if(typeof DQ==="object"&&DQ&&Array.isArray(DQ.park)){const i=DQ.park.indexOf(m);if(i>=0)DQ.park.splice(i,1)}}catch(e){}
 try{if(typeof SP13==="object"&&Array.isArray(SP13.L)){const i=SP13.L.findIndex(x=>x&&x.m===m);if(i>=0)SP13.L.splice(i,1)}}catch(e){}
 try{if(typeof EVHOLD!=="undefined"&&Array.isArray(EVHOLD)){const i=EVHOLD.findIndex(x=>x&&x.m===m);if(i>=0)EVHOLD.splice(i,1)}}catch(e){}
 try{if(typeof EVCW!=="undefined"&&Array.isArray(EVCW)){const i=EVCW.findIndex(x=>x&&x.m===m);if(i>=0)EVCW.splice(i,1)}}catch(e){}
 HG.stat.drop++;try{if(hgShown(m))setTimeout(()=>{try{showModal()}catch(e){}},0)}catch(e){}}
function hgReg(v,m,k){const vc=hgVc(),cm=hgCm(),e=vc[v.id],cur=cm[v.id];
 if(!e){vc[v.id]={k,seen:0};cm[v.id]=m;m.__hgKey=hgZ().key/* claimed for THIS buổi */;return true}
 if(cur===m)return true;
 if(!cur&&!e.done&&!e.gone&&e.k===k){cm[v.id]=m;return true}/* the page was reloaded: the card came back from the save */
 if(k==="own"&&e.k==="hg"&&!e.seen&&!e.done&&!(cur&&cur.__hgAns)){if(cur)hgDrop(cur);vc[v.id]={k,seen:0};cm[v.id]=m;HG.stat.swap++;return true}
 /* r6 (15): a deed card is a NEW arrival — shown after her answered visit card, or its deed does not happen; never withdrawn while it still lands */
 const p=k==="own"?hgDeedOf(m,v):null;if(p){const z=hgZ();
  if(z.st[v.id]==="out"||e.gone){hgDeedOff(p,v,true);return false}
  if(e.done||(cur&&cur.__hgAns)){vc[v.id]={k,seen:0,deed:1};cm[v.id]=m;m.__hgKey=z.key;delete z.why[v.id]/* this arrival's own reason (hgOwnWrap reads her row) */;HG.stat.deed++;return true}
  hgDeedOff(p,v,false);return false}
 if(m&&m.__hgDeedLanded&&!m.__hgDeedLog){/* agShOn off: the deed landed when its card was made — withdrawn, its result is still told (law 3 «after») */m.__hgDeedLog=1;try{const t=String(m.h||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();if(t)log(t)}catch(x){}}
 HG.stat.second++;return false}
/* r6 (15): the jagent deed behind a visit card (tagged at its birth; a card rebuilt from a save: the pend still waiting for her) */
function hgDeedOf(m,v){try{if(!m||!v)return null;const ok=p=>p&&p.vid===v.id&&p.t==="me"&&p.pl==="home"&&!p.drop&&!p.gone;
 if(m.__hgDeed)return ok(m.__hgDeed)&&(S.ag&&S.ag.pend||[]).includes(m.__hgDeed)?m.__hgDeed:null;
 if(m.rk!=="agSeek"&&!/^(Có người tìm đến|Người bên cạnh)/.test(String(m.t||"")))return null;const R=S.roster;
 return ((S.ag&&S.ag.pend)||[]).find(p=>ok(p)&&p.seen&&(!R||p.key===R.key))||null}catch(e){return null}}
/* the deed does not happen: she turned the visitor away this buổi (told), or the visitor already stands at her door on another card (nothing to tell) */
function hgDeedOff(p,v,tell){try{const z=S.ag;const i=z&&z.pend?z.pend.indexOf(p):-1;if(i>=0)z.pend.splice(i,1)}catch(e){}p.drop=1;
 try{if(typeof agShClear==="function"&&typeof agKh==="function")agShClear(p,agKh()+1,agK1(p))}catch(e){}/* she spent this khắc coming; the later rows of the deed are cleared (as agShDecl) */
 try{if(typeof AG==="object"&&AG.stat)AG.stat.drop++}catch(e){}HG.stat.deedOff++;
 if(tell)try{log(`${v.name} toan quay lại ${String(p.act||"tìm")} ngươi, nhưng buổi này nàng đã không được tiếp, đành thôi.`)}catch(e){}}
/* THE DRAW CHOKEPOINT (runs before every modal draw: jhguest wraps showModal last = outermost). An hg card's state lives with it: born in another
   buổi (__hgKey), its visitor no longer «at the door» (answered on another card, gone, the buổi turned), or not the claimed card → withdrawn.
   Every other card that brings a consort to her palace passes hgReg (through hgOwnWrap): a second card for one visit is withdrawn. */
function hgDedupe(){if(!Array.isArray(Q))return;let k=null;try{k=j95key()}catch(e){}
 /* the buổi check runs ALWAYS — while the gate is busy or off too (the turn: hgOn is false until the new buổi's record is built, and the record
    rebuild may draw from inside the gate): a card of a gone buổi is never drawn (traced r5: hg#13 born in buổi N drawn at the turn beside the new
    buổi's card) */
 try{for(const m of Q.slice())if(m&&m.__hg!=null&&(k==null||m.__hgKey!==k||m.__hgAns))hgDrop(m)}catch(e){}
 /* nor left on the screen: an answered / withdrawn / gone-buổi hg card still painted while the queue moved on (traced r5: «Nặng · Giữ lại dùng bữa»
    spends the last khắc, the buổi turns inside the tap, the next draw is held by another layer and the answered card stayed painted in the new buổi) */
 try{const M=$("modal"),g=M&&!M.hidden?M.__m:null;if(g&&g.__hg!=null&&g!==Q[0]&&(g.__hgAns||g.__hgDrop||g.__hgKey!==k)){M.hidden=true;HG.stat.ghost++}}catch(e){}
 if(HG.busy||!Q.length||!hgOn())return;for(const m of Q)hgRoads(m)/* tag before any draw retitles it */;
 const z=hgZ(),key=z.key,cm=hgCm();
 for(const m of Q.slice()){if(!m||m.__hg==null)continue;const v=RV(m.__hg);
  if(!v||!v.alive||m.__hgKey!==key||z.st[v.id]!=="door"||cm[v.id]!==m){hgDrop(m);continue}
  /* r4 (RV-E2-42 2, law 3): the hg card's face is built NOW from her chest at this moment (the tap reads the same: shown = applied) */
  try{m.opts=hgOptsM(v,m)}catch(e){console.error("jhguest face",e)}}
 if(S.place==="home"){const kh=j95kh(),R=S.roster,vc=hgVc();
  for(const m of Q.slice()){if(!m||m.__hg!=null||!Q.includes(m))continue;for(const id of hgRoads(m)){const v=RV(id);if(!v||v===S||!v.alive||sameHouse(S,v)||(m.__hgW&&m.__hgW[id]))continue;
   const st=z.st[v.id];if(st==="in"&&!vc[v.id])continue/* an old save's guest */;const row=R.P["v"+v.id];if(st==null&&!vc[v.id]&&!(row&&row[kh]&&row[kh][0]==="home"))continue;
   if(!hgOwnWrap(m,v,kh))break/* a second card for one visit: withdrawn */}}}
 /* the card about to be drawn is SEEN: her own later card can no longer replace it */
 const m0=Q[0];const D=m0?[m0]:[];try{if(m0&&m0.__sn&&m0.__snC)D.push(m0.__snC)/* r6 (16): the card hosted under «Sáng nay» is on screen through the panel */}catch(e){}
 for(const d of D)for(const id in cm)if(cm[id]===d){const e=hgVc()[id];if(e)e.seen=1}}
function hgWhyTxt(v){const w=hgZ().why[v.id]||{},P=k61Cap(grPron(v));if(w.act==="provoke")return`${P} mặt mày không vui, e là tới để gây sự.`;
 const y=String(w.why||"");if(!y||/được mời|sang thăm|đổi chỗ/.test(y))return`${P} sang thăm hỏi.`;return`${P} tới vì ${y}.`}
/* the real thiện cảm change (her → me), through the nết engine (law 3: the result prints what really changed) */
function hgRel(v,n){let a0=0;try{a0=aff(v,S)}catch(e){}relAdd(S,v,n);let d=n;try{d=aff(v,S)-a0}catch(e){}return d}
function hgSg(d){return d?(d>0?"+":"")+d:"không đổi"}/* 0 applied (the day's cap on a fall, joanpace) reads as words, never «+0» */
function hgPv(v,n){try{return pvQuy(v,n,"thiện cảm")}catch(e){return"thiện cảm "+hgSg(n)}}
/* TEA (OD 30/11 ~18:50Z, law 6c): the best tea p can pour for a guest (never Trà mốc), its index in p.inv */
const HG_TEA=["trahop","tragoi"];
function hgTeaK(p){try{for(const k of HG_TEA)if(invCount(p,e=>e.k===k&&!e.h&&(typeof dcFree!=="function"||dcFree(e)))>0)return k}catch(e){}return null}
function hgTeaIx(p){const k=hgTeaK(p);if(!k)return -1;const ok=e=>e&&e.k===k&&!e.h&&(typeof dcFree!=="function"||dcFree(e));let i=(p.inv||[]).findIndex(ok);if(i<0&&typeof invTop==="function"){invTop(p,st=>st.k===k&&!st.h,1);i=(p.inv||[]).findIndex(ok)}return i}
function hgTeaVal(k){try{return (IT[k]&&IT[k].host)|0}catch(e){return 0}}
function hgTeaLeft(p){try{return invCount(p,e=>IT[e.k]&&IT[e.k].kd==="Trà"&&!e.h)}catch(e){return 0}}
/* the one spend: 1 tea out of p's chest (used up — it is gone for good, named in the log by the caller) */
function hgTeaUse(p){const i=hgTeaIx(p);if(i<0)return null;const k=p.inv[i].k;p.inv.splice(i,1);return k}
function hgTeaNm(k){try{return stipNm(k,1)}catch(e){return "1 gói trà"}}
/* law 1: the host (a consort) receives her: 1 tea from the HOST's chest, its hosting value (BAL.stip.teaHost) on both sides (relAdd) */
function hgTeaHost(v){if(!hgB()||!v||v===S||!v.alive||!S||S.dead||popIdx==null)return"";const P=curPeople();const p=P[popIdx];if(!p||p.ref!==v||S.place!==palaceOf(v))return"";try{if(aff(v,S)<=netTh(v,"ghet"))return""}catch(e){}/* a host who hates her receives her coldly (a must-visit): no tea */
 const z=hgZ();z.tea=z.tea||{};if(z.tea[v.id])return"";const k=hgTeaUse(v);z.tea[v.id]=k||"-";if(!k)return"";const r=hgRel(v,hgTeaVal(k));
 const t=`${v.name} sai cung nữ pha ${hgTeaNm(k).replace(/^1 \S+ /,"")} mời ngươi (trà trong rương của nàng, dùng hết ${hgTeaNm(k)}). Thiện cảm ${hgSg(r)}.`;try{log(t)}catch(e){}return t}
/* must-visits (BAL.hg.must): she cannot turn them away */
/* one helper for both ways (law 1): guest g (her or an NPC) cannot be turned away — the Hoàng hậu (j8 queenP: S.rank ≥ 7 / v.queen) or a visit on an order */
function hgIsQueen(g){try{return g===S?(S.rank|0)>=7:!!(g&&g.queen)}catch(e){return false}}
function hgMustOf(g,why){const M=(hgB()&&hgB().must)||{};try{if(M.queen&&hgIsQueen(g))return"Hoàng hậu là chủ lục cung";if(M.re&&why&&new RegExp(M.re).test(String(why)))return"tới theo lệnh trên"}catch(e){}return""}
function hgMust(v){let w={};try{w=hgZ().why[v.id]||{}}catch(e){}return hgMustOf(v,w.why)}
/* r4 (RV-E2-42 2, law 3): the ONE set, built from her chest NOW — at the queue AND again before every draw (hgDedupe): the Vừa face names the tea
   the tap pours (hgTeaUseK spends exactly that tea; gone since the draw → the honest plain «Tiếp chuyện» line) */
function hgTeaUseK(p,k){if(!k||hgTeaK(p)!==k)return null;return hgTeaUse(p)}
function hgOpts(v){const B=hgB(),z=hgZ(),nm=v.name;let d=B.decl;try{d=Math.max(1,Math.round(B.decl*nv(v,"hgDecl")))}catch(e){}
 const fo=B.fact,kh0=()=>j95kh();const must=hgMust(v);const tk=hgTeaK(S),tv=tk?hgTeaVal(tk):B.recv;
 const opts=[];
 if(!must)opts.push({n:"Nhẹ · Cáo bệnh, không tiếp",fx:{},x:`thành: ${nm} quay về cung mình · kèm: ${hgPv(v,-d)}`,go:()=>{z.st[v.id]="out";const r=hgRel(v,-d);hgLeave(v,kh0(),"bị cáo bệnh không tiếp, quay về");hgResync();
    log(`Ngươi sai người ra thưa là đang cáo bệnh. ${nm} không được tiếp, quay về cung mình. Thiện cảm ${hgSg(r)}.`)}});
 opts.push(tk?{n:"Vừa · Mời trà, tiếp chuyện",fx:{},x:`tốn: ${hgTeaNm(tk)} trong rương · thành: ${nm} vào ngồi uống trà, ${hgPv(v,tv)} · kèm: khách ở trong phòng, việc ngươi làm lúc ấy có thể bị trông thấy; hết khắc này thì cáo từ`,
   go:()=>{const k=hgTeaUseK(S,tk)/* the tea the face named (rebuilt at the draw); gone since → nothing spent, the honest line */;if(!k){const r=hgRel(v,B.recv);const L=hgAfter(v,kh0());hgResync();
     log(`Ngươi định pha trà mời ${nm}, nhưng trà trong rương đã dùng hết, đành mời vào tiếp chuyện suông. Thiện cảm ${hgSg(r)}. ${L?`Nàng nói xong chưa về ngay: ${L} thêm một khắc.`:"Hết khắc này nàng sẽ cáo từ."}`);return}
    const n=hgTeaVal(k);const r=hgRel(v,n);const L=hgAfter(v,kh0());hgResync();
    log(`Ngươi pha ${hgTeaNm(k).replace(/^1 \S+ /,"")} mời ${nm} vào tiếp chuyện (dùng hết ${hgTeaNm(k)}, rương còn ${hgTeaLeft(S)} món trà). Thiện cảm ${hgSg(r)}. ${L?`Nàng nói xong chưa về ngay: ${L} thêm một khắc.`:"Hết khắc này nàng sẽ cáo từ."}`)}}
  :{n:"Vừa · Tiếp chuyện",fx:{},x:`thành: ${nm} vào ngồi tiếp chuyện, ${hgPv(v,B.recv)} · kèm: rương không còn trà mời khách; khách ở trong phòng, việc ngươi làm lúc ấy có thể bị trông thấy; hết khắc này thì cáo từ`,
   go:()=>{const r=hgRel(v,B.recv);const L=hgAfter(v,kh0());hgResync();log(`Ngươi mời ${nm} vào tiếp chuyện (trong rương không còn trà để pha). Thiện cảm ${hgSg(r)}. ${L?`Nàng nói xong chưa về ngay: ${L} thêm một khắc.`:"Hết khắc này nàng sẽ cáo từ."}`)}});
 opts.push({n:"Nặng · Giữ lại dùng bữa, dò ý",fx:{bac:-B.feast},x:`${hgOw(fo)} · tốn: Bạc ${B.feast}, ${B.feastKh} khắc · thành: ${hgPv(v,B.feastRel)}, biết thêm một chuyện thật về ${nm} · hỏng: không moi được gì · kèm: khách ở lại suốt buổi, việc ngươi làm có thể bị trông thấy`,
   go:()=>{z.st[v.id]="in";hgPut(v,kh0(),3,"visit","ở lại dùng bữa");const r=hgRel(v,B.feastRel);try{if(can(B.feastKh))spend(B.feastKh)}catch(e){}let got="";
    if(roll(fo)){try{const F=(j78facts(v)||[]).filter(f=>f&&f.txt).sort((a,b)=>(b.pri||0)-(a.pri||0));const f=F[0];if(f){try{if(f.go)f.go()}catch(e){}got=String(f.txt).replace(/<[^>]+>/g,"")}}catch(e){}}
    hgResync();log(`Ngươi giữ ${nm} lại dùng bữa. Thiện cảm ${hgSg(r)}. ${got?`Rượu vào lời ra: ${got}`:"Nàng giữ miệng kín, không moi được gì."} Nàng ở lại suốt buổi.`)}});
 return opts}
function hgCard(v){const nm=v.name;try{visitSeen(v)}catch(e){}const must=hgMust(v);
 let arr="";try{arr=visitArrive(v)}catch(e){}
 const m={ev:1,__hg:v.id,__hgKey:hgZ().key,t:"Có khách tới thăm",who:pv(v),h:`<p>${arr||`${nm} tới cửa cung ngươi.`}</p><p>${hgWhyTxt(v)}</p>${must?`<p>Không thể cáo bệnh từ chối: ${must}.</p>`:""}`};
 m.opts=hgOptsM(v,m);return m}
/* the set with its answers marked on the card (the card and its visit end together) */
function hgOptsM(v,m){return hgOpts(v).map(o=>{const g=o.go;o.go=function(){m.__hgAns=1;hgVcDone(v,m);return g.apply(this,arguments)};return o})}
function hgResync(){if(HG.busy)return;try{j95sync()}catch(e){}try{hgChip()}catch(e){}}
/* r5: her ONE card of this buổi was claimed (vc). Returns true when the record changed. Never makes a second card. */
function hgClaimed(v,z,kh){const e=hgVc()[v.id],c=hgCm()[v.id],st=z.st[v.id];const r=S.roster.P["v"+v.id],here=!!(r&&r[kh]&&r[kh][0]==="home")/* the record changes only when she was in */;
 if(c&&hgAlive(c)){hgPull(c);if(e.k==="own"){hgOwnWrap(c,v,kh);return false}
  /* the hg card waits: she stands at the door */
  if(here)hgLeave(v,kh,"đứng chờ ngoài cửa");return here}
 /* her card is gone */
 if(st==="out"){if(here)hgLeave(v,kh,"đã về cung mình");return here}
 if(e.k==="own"&&e.seen&&!(c&&c.__hgDrop)){/* her own card was seen, then went (answered on a road that skipped its wrap, or closed): she came and was received — never told again */
  HG.stat.lost++;let k0=kh;try{if(z.own&&z.own[v.id]!=null)k0=z.own[v.id]}catch(x){}hgOwnDone(v,"in",k0);return true}
 /* the hg card went unanswered (or the page was reloaded): the visit is over — she gave up at the door */
 HG.stat.lost++;e.gone=1;z.st[v.id]="out";hgLeave(v,kh,"đứng chờ hồi lâu không được truyền vào, quay về");try{log(`${v.name} đứng chờ ngoài cửa hồi lâu không thấy truyền vào, đành quay về cung mình.`)}catch(x){}return true}
/* the gate: returns true when it changed the record */
function hgScan(){if(!hgOn())return false;const z=hgZ(),R=S.roster,kh=j95kh(),vc=hgVc();let ch=false,card=false;
 for(const v of liveRivals(true)){if(v===S||sameHouse(S,v))continue;const row=R.P["v"+v.id];const st=z.st[v.id];
  /* r5: a visitor whose claimed card is still pending (at the door / her own card up) is checked even while her row says «at the door» */
  if(vc[v.id]&&(st==="door"||st==="own")&&row&&row[kh]){if(hgClaimed(v,z,kh))ch=true;continue}
  if(!row||!row[kh]||row[kh][0]!=="home")continue;
  if(st==="in")continue;
  if(vc[v.id]){if(hgClaimed(v,z,kh))ch=true;continue}
  /* an old save (no vc): its state, its card */
  if(st==="out"){const m=hgQHas(v);if(m&&hgOwnWrap(m,v,kh))continue;hgLeave(v,kh,"đã về cung mình");ch=true;continue}
  z.why[v.id]={act:row[kh][1],why:row[kh][3]};
  if(S.place!=="home"){z.st[v.id]="out";hgLeave(v,kh,"sang thăm, gặp lúc chủ cung đi vắng, quay về");ch=true;try{log(`${v.name} sang thăm cung ngươi, gặp lúc ngươi đi vắng, đành quay về.`)}catch(e){}continue}
  {const m=hgQHas(v);if(m&&hgOwnWrap(m,v,kh))continue}
  /* a deed she comes to do TO her (jagent ag_*, target me): her own card «Có người tìm đến» is the announcement — the row stays (the deed reads it).
     r5: the card agScene makes is tagged at its birth (hgAgTag), before jplrule may retitle it «Người bên cạnh» */
  if(/^ag_/.test(String(row[kh][1]||""))&&row[kh][2]==="me"){let w=false;try{w=((S.ag&&S.ag.pend)||[]).some(p=>p&&p.vid===v.id&&!p.seen&&!p.drop&&!p.gone)}catch(e){}
   if(w){try{if(typeof agWatch==="function")agWatch()}catch(e){}const m=hgQHas(v);if(m&&hgOwnWrap(m,v,kh))continue}/* her deed card comes NOW (never a khắc in the room unannounced); none (put off by the day cap / held): the gate tells her */}
  z.st[v.id]="door";hgLeave(v,kh,"đứng chờ ngoài cửa");ch=true;try{const m=hgCard(v);hgReg(v,m,"hg");Q.push(m);card=true}catch(e){console.error("jhguest card",e);z.st[v.id]="out"}}
 try{if(hgOthers(z,R,kh))ch=true}catch(e){console.error("jhguest others",e)}
 if(card)setTimeout(()=>{try{const M=$("modal");if(Q.length&&M&&M.hidden)showModal()}catch(e){}},0);
 return ch}
/* ---- 6. everyone else at her palace (law 11): residents, a visitor's retinue, servants on their own errand, Thái hậu ---- */
function hgOwnOf(id){try{let m=/^mm:(\d+)$/.exec(id);if(m)return RV(+m[1])||null;m=/^s(\d+)$/.exec(id);if(m){const sid=+m[1];return liveRivals(true).find(v=>(v.staff||[]).some(s=>s&&s.sid===sid))||null}}catch(e){}return null}
/* residents are not guests: her household, her children, palace-mates and their servants, the palace's own elder (jstaff) */
function hgResident(id){if(id==="me"||id==="mm:me"||/^k:me:/.test(id))return true;try{if((S.staff||[]).some(s=>s&&s.sid!=null&&"s"+s.sid===id))return true;if(typeof J95==="object"&&J95.eld&&J95.eld[id])return true;
 if(id[0]==="v"){const v=RV(+id.slice(1));return !!(v&&sameHouse(S,v))}const o=hgOwnOf(id);if(o&&sameHouse(S,o))return true}catch(e){}return false}
function hgNm(id){try{const w=S.roster.who&&S.roster.who[id];if(w)return w[1]&&!/^(Hoàng thượng|Thái hậu)$/.test(w[0])&&/ của /.test(w[1])?`${w[0]} (${w[1]})`:w[0];return chWitNm(id)}catch(e){return""}}
function hgLeaveId(id,from,k,why){const row=S.roster.P[id];if(!row)return;for(let i=Math.max(0,from);i<row.length;i++)row[i]=[k,"back",null,why]}
function hgOthers(z,R,kh){let ch=false;z.rb=z.rb||{};
 /* a retinue sent back while her mistress waited at the door comes in with her once she is received (and goes when she goes) */
 for(const id in z.rb){const o=RV(z.rb[id]),row=R.P[id],orow=o&&R.P["v"+o.id];if(!o||!row||!orow||!row[kh])continue;
  if(z.st[o.id]==="in"&&orow[kh]&&orow[kh][0]==="home"&&row[kh][0]!=="home"){row[kh]=["home","go","v"+o.id,"theo hầu "+o.name+" sang thăm"]/* «go» + a reason: the record keeps it (j95sKeep) */;z.sv[id]="ret";ch=true}}
 for(const id in R.P){const row=R.P[id][kh];if(!row||row[0]!=="home"||id==="emp"||id[0]==="v"||hgResident(id))continue;
  if(id==="th"){if(S.place==="home"&&!z.sv.th){z.sv.th="in";const t="Ngoài điện có tiếng xướng: “Thái hậu giá lâm!” Thái hậu là bề trên, ngươi phải ra nghênh đón, không thể cáo bệnh.";
    try{log(t)}catch(e){}try{if(typeof kitNotice==="function")kitNotice({id:"hg:th",kind:"guest",line:"Thái hậu giá lâm",text:t})}catch(e){}}continue}
  const o=hgOwnOf(id);
  if(o){const orow=R.P["v"+o.id]&&R.P["v"+o.id][kh];const ret=row[2]==="v"+o.id||(orow&&orow[0]==="home")||z.st[o.id]!=null;
   if(ret){/* a visitor's retinue goes and comes with her mistress */if(z.st[o.id]==="in"&&orow&&orow[0]==="home"){z.sv[id]="ret";continue}
    if(row[0]==="home"){hgLeaveId(id,kh,palaceOf(o),"theo chủ về cung");delete z.sv[id];z.rb[id]=o.id;ch=true}continue}}
  /* on her own errand: announced once (the arrival line + a notice), then on the chip */
  if(S.place!=="home"||z.sv[id])continue;z.sv[id]="in";
  const nm=hgNm(id),why=String(row[3]||"").replace(/\s*·.*$/,"");const line=`Ngoài cửa có người thưa: ${nm} tới cung ngươi${why?`, ${why}`:""}.`;
  try{log(line)}catch(e){}try{if(typeof kitNotice==="function")kitNotice({id:"hg:sv:"+id,kind:"guest",line:`${nm} tới cung ngươi`,text:line})}catch(e){}}
 return ch}
/* the non-resident people in her room now (for the chip): consort guests (with their retinue count), Thái hậu, servants on errands, men, court */
function hgPresent(){if(!hgOn()||S.place!=="home")return[];const R=S.roster,kh=j95kh(),z=hgZ(),out=[];const ret={};
 for(const id in R.P){const r=R.P[id][kh];if(!r||r[0]!=="home"||id==="emp"||id[0]==="v"||hgResident(id))continue;if(z.sv[id]==="ret"){const o=hgOwnOf(id);if(o)ret[o.id]=(ret[o.id]||0)+1;continue}const n=hgNm(id);if(n)out.push(n)}
 const G=hgGuests().map(v=>v.name+(ret[v.id]?` (cùng ${ret[v.id]} người hầu)`:"")+(z.ling[v.id]&&R.P["v"+v.id][kh][1]==="stay"?` (${z.ling[v.id]})`:""));return G.concat(out)}
/* the chip on the screen she is looking at */
function hgChip(){try{const s=hgPresent().join(", ");
 if(s===HG.chip)return;HG.chip=s;if(typeof kitNoticeDrop==="function")kitNoticeDrop("hg:guest");if(!s||typeof kitNotice!=="function")return;
 kitNotice({id:"hg:guest",kind:"guest",line:`Đang có khách: ${s}`,text:`Đang có khách trong phòng: ${s}. Việc ngươi làm lúc này có thể bị trông thấy.`,sticky:true,hold:true})}catch(e){}}
/* ---- witness odds ---- */
function hgWitO(p,id){const B=hgB();let w=null;try{w=chWitP(id)}catch(e){}const wp=w&&w!=="th"?w:null;
 let o=B.wit.base+B.wit.tc*(((wp&&wp.tamco)||0)-((p&&p.tamco)||0));if(p===S&&wp&&hgIsGuest(wp))o+=B.wit.guest;return oddsCl(Math.round(o))}
function hgHouse(w){try{return !!w&&(w===S||w===S.maid||(S.staff||[]).includes(w))}catch(e){return false}}
const HG_SPY=["spy","spyk"];
function hgSecret(k){try{return HG_SPY.includes(k)||(typeof ACAUGHT!=="undefined"&&ACAUGHT.includes(k))||!!(BAL.charge&&BAL.charge.actW&&BAL.charge.actW[k])}catch(e){return false}}
/* who is with her now that is not her own household, and the best odds one of them sees (the act line before the tap) */
function hgSeeTxt(k){if(!hgB()||!hgB().wit||!S||S.dead||!hgSecret(k))return"";let ids=[];try{ids=chHere(S)}catch(e){}
 const P=ids.map(id=>[id,chWitP(id)]).filter(x=>x[1]&&!hgHouse(x[1]));const L=HG_SPY.includes(k)?P.filter(x=>hgIsGuest(x[1])):P;if(!L.length)return"";
 /* one comma-free segment (kitParse splits a kèm row at commas): the most watchful person named + how many more */
 const W=L.map(x=>[x[0],hgWitO(S,x[0])]).sort((a,b)=>b[1]-a[1]);const nm=chWitNm(W[0][0]);if(!nm)return"";
 const nW=W.length-1;let nv=String(nW);try{nv=kitNumVi(nW)}catch(e){}return`${nm}${nW>0?` cùng ${nv} người khác`:""} đang ở đây có thể trông thấy (${hgOw(W[0][1])})`}
(function(){if(typeof j95sync!=="function")return;
 /* 1. the gate on the record → stage */
 const s0=j95sync;j95sync=function(){const r=s0.apply(this,arguments);if(HG.busy||!hgOn())return r;HG.busy=1;try{/* the record → stage rebuild may redraw rows the gate moved: rescan until stable, the gate's word last */for(let n=0;n<3&&hgScan();n++){s0.call(this);if(n===2)hgScan()}hgChip()}catch(e){console.error("jhguest",e)}finally{HG.busy=0}return r};
 /* 3. witness odds inside a deed: one roll per person per deed, read by jcharge (chSawAdd) and jcover («Ẩn lộ») alike */
 if(typeof chHere==="function"&&typeof deedAdd==="function"){
  const c0=chHere;chHere=function(p){const L=c0.apply(this,arguments);const M=HG.memo;if(!M||!hgB()||!hgB().wit||M.p!==p||!Array.isArray(L))return L;
   return L.filter(id=>{if(!(id in M.m))M.m[id]=roll(hgWitO(p,id));return M.m[id]})};
  const d0=deedAdd;deedAdd=function(p){const pv=HG.memo;HG.memo={p,m:{}};const M=HG.memo;try{const d=d0.apply(this,arguments);
    try{if(d&&p===S&&hgB()&&hgB().wit){const B=hgB();for(const id in M.m){if(!M.m[id])continue;const v=chWitP(id);if(!v||!hgIsGuest(v))continue;const n=evA(v,S,B.ev);rumA(v,S,B.rum);
      log(`${v.name} đang ngồi trong phòng, đã trông thấy việc ngươi làm: nàng thành nhân chứng${n>0?`, nắm thêm ${n} chứng cứ về ngươi`:""}; chuyện này rồi sẽ có lời ra tiếng vào.`)}
     for(const id in M.m){if(M.m[id])continue;const v=chWitP(id);if(v&&hgIsGuest(v))log(`${v.name} ngồi ngay đó mà không hay biết gì.`)}}}catch(e){console.error("jhguest wit",e)}
    return d}finally{HG.memo=pv}}}
 /* dò la with a guest in the room: she may hear it (gossip, not a piece: it is not a deed) */
 if(typeof runAct==="function"){const r0=runAct;runAct=function(a,t,k){const r=r0.apply(this,arguments);try{if(a===S&&HG_SPY.includes(k)&&hgB()&&hgB().wit){const B=hgB();
    for(const v of hgGuests()){if(v===t)continue;if(roll(hgWitO(S,"v"+v.id))){rumA(v,S,B.rum);const d=hgRel(v,-B.spyRel);log(`${v.name} đang ngồi đó, nghe được ngươi sai người đi dò la. Thiện cảm ${hgSg(d)}; chuyện này rồi sẽ lan ra.`)}
     else log(`${v.name} ngồi đó nhưng không nghe ra ngươi sai người đi dò la.`)}}}catch(e){console.error("jhguest spy",e)}return r}}
 /* r4: the visitor stands at her door NOW (law 6b): her announcement (the hg card, or her own card once wrapped) is never moved to a later buổi by the
    jspread cap — moved, the gate told her again and the old card came back later in the same buổi (two cards for one visit, natural robot r4) */
 /* r5 (RV-E2-49 1): the card a deed visit makes (jagent agScene, its target her at her palace) is tagged at its BIRTH as that visitor's card —
    jplrule's agScene wrap may already have retitled it «Người bên cạnh»; the tag reads the call, not the title */
 if(typeof agScene==="function"){const a0=agScene;agScene=function(p,v){const n0=Array.isArray(Q)?Q.length:0;const r=a0.apply(this,arguments);
   try{if(p&&v&&p.pl==="home"&&p.t==="me"&&Array.isArray(Q))for(const m of Q.slice(n0))if(m&&m.__hg==null&&!Array.isArray(m.__hgVs)){m.__hgVs=[v.id];m.__hgDeed=p;if(!(m.opts&&m.opts.length))m.__hgDeedLanded=1}}catch(e){}return r}}
 /* r6 (15, law 1): an NPC host who turned a comer away this buổi turns her later deed away too — the same «gone for the buổi» as at her door */
 if(typeof agShNpc==="function"){const n0=agShNpc;agShNpc=function(p,d){try{const R=typeof agRec==="function"?agRec():null;if(R&&p&&p.t&&p.t[0]==="v"&&p.vid!=null&&p.key===R.key&&typeof AGD==="object"){
    const z=agZ();const M=z.hgDec&&z.hgDec.key===R.key?z.hgDec:(z.hgDec={key:R.key,m:{}});const kk=p.t+":"+p.vid;
    if(M.m[kk]&&!hgMustOf(typeof agDoer==="function"?agDoer(p):d,p.why||"")/* the Hoàng hậu / an order is never turned away (8) */){HG.stat.npcDec++;AGD.stat.shDec=(AGD.stat.shDec||0)+1;return (typeof AGTALK==="object"&&AGTALK.has(p.k))?0:1}
    const s0=AGD.stat.shDec||0;const r=n0.apply(this,arguments);if((AGD.stat.shDec||0)>s0)M.m[kk]=1;return r}}catch(e){console.error("jhguest npc dec",e)}return n0.apply(this,arguments)}}
 if(typeof sp13Movable==="function"){const mv0=sp13Movable;sp13Movable=function(m){try{if(m&&(m.__hg!=null||m.__hgW))return false}catch(e){}return mv0.apply(this,arguments)}}
 /* r5: the tap park never puts back a card that was answered or withdrawn meanwhile (traced: an answered hg card came back from DQ.park and was
    painted again in the next buổi) */
 if(typeof dqUnpark==="function"){const u0=dqUnpark;dqUnpark=function(){try{if(typeof DQ==="object"&&DQ&&Array.isArray(DQ.park))DQ.park=DQ.park.filter(m=>!(m&&(m.__hgAns||m.__hgDrop)))}catch(e){}return u0.apply(this,arguments)}}
 /* r5 (same reason, every hold): the jevc day cap (evcHoldable → EVCW) and the j68 optional gate (evOptional → EVHOLD / dropped) never take her
    claimed card either — held, it left her on the stage with no card up (natural robot r5: «Có người tìm đến» parked in EVCW, pulled back, held again) */
 if(typeof evcHoldable==="function"){const h0=evcHoldable;evcHoldable=function(m){try{if(m&&(m.__hg!=null||m.__hgW))return false}catch(e){}return h0.apply(this,arguments)}}
 if(typeof evOptional==="function"){const o0=evOptional;evOptional=function(m){try{if(m&&(m.__hg!=null||m.__hgW))return false}catch(e){}return o0.apply(this,arguments)}}
 /* 8. one visit = one card: checked before every modal draw (jhguest loads last: this runs before every other showModal wrapper) */
 if(typeof showModal==="function"){const sm0=showModal;showModal=function(){try{hgDedupe()}catch(e){console.error("jhguest dedupe",e)}return sm0.apply(this,arguments)};window.showModal=showModal}
 /* law 1 (OD 30/11 ~18:50Z «same for NPCs»): a consort who RECEIVES her at her own palace pours from her own chest (once a buổi) */
 if(typeof visitPal==="function"){const vp0=visitPal;visitPal=function(id){const r=vp0.apply(this,arguments);try{hgTeaHost(RV(id))}catch(e){console.error("jhguest tea host",e)}return r}}
 /* the card FACE (KIT §6.2: Tốn · Được · Mất/Kèm from kitHint, at most two loss clauses) keeps the warning first among the losses: a merged tier's
    union of kèm pieces is long and the face would cut it (RV-E2-28 1: «before the tap the act card shows it») */
 if(typeof kitHint==="function"){const kh0=kitHint;kitHint=function(o){const r=kh0.apply(this,arguments);try{const x=o&&o.x!=null?String(o.x).replace(/<[^>]+>/g," ").replace(/\s+/g," "):"";
   const m=x&&x.match(/(?:^|[·,:;]\s*)([^·,:;]*?đang ở đây có thể trông thấy \([^)]+\))/);if(m&&r&&typeof r.hint==="string"&&!r.hint.includes("đang ở đây")){const w=m[1].trim();
    r.hint=/(^|; )nhưng /.test(r.hint)?r.hint.replace(/(^|; )nhưng /,(z,a)=>`${a}nhưng ${w}, `):r.hint+"; nhưng "+w}}catch(e){}return r}}
 /* before the tap: the act line names who is there and the odds (kèm → the kit Mất row). Every act card reads actLineRaw (j19:97 → j15 rvGroups,
    j25, jsgame sgLine; j78 / j79 / jaudit wrap it the same way), so the warning goes on THAT line (RV-E2-28 1: the global actLine is a dead path) */
 if(typeof actLineRaw==="function"){const a0=actLineRaw;actLineRaw=function(k){const s=a0.apply(this,arguments);try{const t=typeof s==="string"&&hgSeeTxt(k);if(t){/* FIRST in the kèm row: the card face keeps the first pieces of a row (a merged tier's union is long) */const i=s.indexOf(" · kèm: ");return i>=0?s.slice(0,i)+" · kèm: "+t+s.slice(i):s+" · kèm: "+t}}catch(e){}return s}}
})();
