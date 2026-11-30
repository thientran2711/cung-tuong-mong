/* ================= jdc: THE ONE LOAN RULE (real objects, law 6c) — the colour / season DRESS CODE that used to live here is REMOVED =================
   Owner 30/11 ~02:55Z (OD row verbatim; MAIN 210 → EVENT-CULL): «bỏ cái phần thi mà liên quan tới mấy cái màu quần áo đó» → no colour / season check,
   no festival gate «Y phục dự <lễ>», no «Cài trâm <màu>» / mua / mượn errand, no contest «y phục −N», no «Áo trái mùa» card, no item «Màu / Hợp mùa»
   rows, no BAL.dc (review/event-cull). The items themselves stay (law 6c). What stays here is the loan rule other features use:
   dcBorrow (a piece really moves, jevb «Cho mượn» visit, the loan book), dcGiveBack / dcReturn (back at its tuần, never lost: the lender's book),
   dcMigTs (old Hội phối đồ e.tsB loans), the «a borrowed piece is not hers» guards (no sell / give / pawn / plant / lose), the co-op «dcout» / «dcin»
   requests, the item detail row «Mượn của …». Numbers: BAL.loan (jbal2). Old saves: S.dcF / S.dcNk / S.dcNp / S.dcAk / S.dcSw are ignored; a queued
   «dcGate» / «dcAsk» card has no generator any more and is dropped on load (j3 rcpMk «no generator»). */
function dcName(v){if(!v)return"";if(v===S)return"ngươi";const t=v.queen?"Hoàng hậu":(typeof RANKS!=="undefined"&&RANKS[v.rank]?RANKS[v.rank].n:"");return (t?t+" ":"")+v.name}
function dcRankN(p){try{return p===S?(S.rank>=7?"Hoàng hậu":meRankN()):(p.queen?"Hoàng hậu":RANKS[p.rank].n)}catch(e){return""}}
/* ---------- borrow: the piece really moves (law 6c) ---------- */
/* co-op: a player's world id (PROTOCOL §3: host 901, guest 902), the same table as jcoopworld me() */
function dcCoop(){const c=window.COOPW;return !!(c&&c.on&&c.seat)}
function dcMyId(){const c=window.COOPW;return (c.ctx||c.seat)==="a"?901:902}
/* a key of the OTHER seat's player (co-op world ids 901 / 902; NPC ids are < 900) */
function dcOther(k){return dcCoop()&&/^id:90[12]$/.test(k||"")&&k!==dcOwnKey(S)}
/* her key never changes with her portrait / rank (before r4 it was "me:"+pid: a new pid left her lent piece with the NPC for good) */
function dcOwnKey(p){return p===S?(dcCoop()?"id:"+dcMyId():"me"):"id:"+p.id}
function dcByKey(k){if(!k)return null;if(k===dcOwnKey(S)||k==="me"||/^me:/.test(k))return S;/* old saves: "me:<pid>" */if(/^id:/.test(k)){const id=k.slice(3);return (typeof rivals!=="undefined"?rivals:[]).find(v=>String(v.id)===id)||null}return null}
function dcInv(p){p.inv=Array.isArray(p.inv)?p.inv:[];return p.inv}
/* r4b (F1): a piece its holder may lend / wear as «của mình»: not hidden, not on loan (e.bor: every loan, the Hội phối đồ one too), not a trâm put aside for a loan, not a lost case's */
function dcFree(e){return !!e&&typeof e==="object"&&!e.h&&!e.bor&&!e.dcPrev&&!e.dcPrevY&&!e.lo}/* RV-209 (LIVE): a robe set aside for an old season loan (dcPrevY) waits like a set-aside trâm (dcPrev) */
/* co-op: NPC loops roll once, on the host (review r1 fix 9) */
function dcWorld(){return typeof worldOn!=="function"||worldOn()}
/* the guest seat in an ordinary room: her NPC borrow / lend goes to the host as requests (jcoopask H kinds dcout / dcin) */
function dcGuest(){const c=window.COOPW;return dcCoop()&&c.seat!=="a"&&!!c.askH&&!(typeof thinW==="function"&&thinW())}
/* may HER borrow / lend touch an NPC chest here: solo, host, or the guest through requests */
function dcLend(){return dcWorld()||dcGuest()}
function dcAsk(k,o){try{S.coopAsk=Array.isArray(S.coopAsk)?S.coopAsk:[];const a=Object.assign({id:k+":"+o.bid,k},JSON.parse(JSON.stringify(o)));if(S.coopAsk.some(x=>x&&x.id===a.id))return;
 a.w=(COOP.state&&COOP.state.week)||0;S.coopAsk.push(a);/* sent at once too, so a host that has not ended this week applies it this week (jcoopask live relay) */
 setTimeout(()=>{try{if(COOP.state.status==="open")COOP.send({t:"act",k:"ctm-ask",mode:"ask",id:"ask:"+a.id,L:[JSON.parse(JSON.stringify(a))]})}catch(e){}},0)}catch(e){console.error("dcAsk",e)}}
/* a thiện cảm change as the kit words it (jaudit pvQuy, KIT_REL) */
function dcRelW(v,n){try{if(typeof pvQuy==="function")return pvQuy(v,n)}catch(e){}return `thiện cảm ${n>0?"+":""}${n}`}
/* the tuần clock of a loan («qua tuần sau trả»): S.turn counts MONTHS (j3 monthTick), S.tuan the tuần in it (0..2); before r4 the due
   date was S.turn, so a loan stayed out a whole month. r3 review: LINEAR (= j8 wk(), 3 tuần a month) so a count of tuần can be added.
   S.turn is each seat's OWN life clock (co-op never syncs it): a loan handed to the other seat carries the room week (cw) and the receiver
   moves its due onto its own clock (dcDueIn) — before, a seat whose clock ran behind kept a returned piece for good (coop-dresscode-scan). */
function dcWk(){return (S.turn|0)*3+(S.tuan|0)}
function dcCW(){try{return (window.COOP&&COOP.state&&COOP.state.week)|0}catch(e){return 0}}
function dcDueIn(a){return dcWk()-(a&&a.cw!=null?Math.max(0,dcCW()-(a.cw|0)):0)}
function dcBid(e){return e&&e.bor&&e.bor.id}
/* THE ONE LOAN RULE (r4b, F1: the Hội phối đồ «Mượn» and the «Cho mượn» visit go through here too). o (optional): due = the last tuần of the loan
   (default this tuần → back the next one; the Hội phối đồ: the contest tuần), why = what it is for ("ts" Hội phối đồ, "ev" a visit), chest = never
   worn on the hair (the contest dresses from the chest), aff:false = the caller's own goodwill numbers (shown on its option) instead of BAL.loan */
function dcBorrow(to,from,e,o){o=o||{};const D=BAL.loan;const inv=dcInv(from);const i=inv.indexOf(e);if(i<0)return false;inv.splice(i,1);
 try{if(typeof ilUid==='function')ilUid(e,from)}catch(x){}/* every lent piece carries its ledger id: the book finds it by id when another rule strips the loan mark */
 const b=Object.assign({},e);delete b.w;b.bor={from:dcOwnKey(from),to:dcOwnKey(to),due:o.due!=null?Math.max(dcWk(),o.due|0):dcWk(),id:`${dcWk()}:${b.k}:${dcOwnKey(from)}>${dcOwnKey(to)}`};if(o.why)b.bor.why=o.why;const w=wdOf(to);const sl=o.chest?null:(WD_ITEMS[b.k]||{}).sl;const dur=b.bor.due-dcWk();
 /* the guest lending to an NPC: the NPC side is the HOST's («dcin» below). Her copy of the NPC is left alone: a piece put on it was her
    dialog act, the week merge kept it over the host's return and the NPC wore it one tuần more on both seats (r4) */
 const gLend=dcGuest()&&from===S&&to!==S&&!to.coop;
 if(!gLend){if(sl==="tram"){const prev=w.tram;if(prev)dcInv(to).push(Object.assign(prev,{dcPrev:1}));w.tram=b}else dcInv(to).push(b)}
 dcRec(from,b);
 if(dcGuest()){if(to===S&&from!==S&&!from.coop)dcAsk("dcout",{bid:b.bor.id,from:from.id,pk:e.k,due:b.bor.due,dur,cw:dcCW(),b:dcSnap(b)});else if(from===S&&to!==S&&!to.coop)dcAsk("dcin",{bid:b.bor.id,to:to.id,e:b,dur,cw:dcCW(),wear:sl==="tram"?1:0})}
 if(o.aff!==false)try{affAdd(from,to,-D.use);affAdd(to,from,D.thanks)}catch(x){}/* the same for everyone: the lender spends goodwill, the borrower owes thanks */
 return true}
/* give back every piece whose festival tuần has passed (her seat handles the pieces she holds and the pieces she lent) */
function dcGiveBack(holder,e,where){const e0from=e.bor&&e.bor.from;const own=dcByKey(e0from);const w=wdOf(holder);const bid=dcBid(e);
 if(where==="slot"){const pi=dcInv(holder).findIndex(x=>x&&x.dcPrev);if(pi>=0){const prev=dcInv(holder).splice(pi,1)[0];delete prev.dcPrev;w.tram=prev}else w.tram=null}
 else if(where==="yslot"){const pi=dcInv(holder).findIndex(x=>x&&x.dcPrevY);if(pi>=0){const prev=dcInv(holder).splice(pi,1)[0];delete prev.dcPrevY;w.y=prev}else w.y=null}
 else{const i=dcInv(holder).indexOf(e);if(i>=0)dcInv(holder).splice(i,1)}
 delete e.bor;delete e.dcPrev;dcUnrec(own,bid);
 if((own&&own.coop)||dcOther(e0from))return own;/* lent by the other seat's player (found or not in the list this moment): she takes it back on her own seat */
 if(own===S&&bid&&dcCoop()){S.dcGot=Array.isArray(S.dcGot)?S.dcGot:[];if(S.dcGot.includes(bid))return own;S.dcGot=S.dcGot.slice(-19).concat([bid])}/* once, whatever the merge timing */
 if(dcGuest()&&own&&own!==S&&holder===S)dcAsk("dcin",{bid:"b"+bid,rb:bid,to:own.id,e,wear:0});
 if(!own&&typeof ilGone==="function"){/* r4b: the lender is no longer in the world (as the old Hội phối đồ return did): the piece goes to the ledger as her effects, never kept by the borrower */const ok=/^id:/.test(e0from||"")?e0from.slice(3):"";ilGone(holder,e,"dead",{own:ok});return null}
 dcInv(own||holder).push(e);return own}
/* r4b (F1) OLD SAVES: before r4b the Hội phối đồ lent with its own mark e.tsB (lender id) and its own return. Migrated once to the one
   loan mark: e.bor {from, to: her, due: the contest tuần (or past: back at the next tuần), why "ts"} + the lender's book (where the world is kept).
   The co-op guest's old e.tsB piece was spliced from HER copy of the NPC only — the host's NPC still holds it: her copy is the second one and goes. */
function dcMigTs(){if(!S||!Array.isArray(S.inv)||!S.inv.some(e=>e&&e.tsB!=null))return 0;let n=0;let D=null;try{D=typeof tsS==="function"?tsS().dress:null}catch(x){}
 const due=D&&D.m?dcWk()+Math.max(0,3*((D.y*12+D.m)-(S.year*12+S.month)))+(1-(S.tuan|0)):dcWk()-1;const drop=dcCoop()&&!dcWorld();
 for(const e of S.inv.slice()){if(!e||e.tsB==null)continue;const from="id:"+e.tsB;delete e.tsB;n++;
  if(drop){S.inv.splice(S.inv.indexOf(e),1);continue}if(e.bor)continue;
  try{if(typeof ilUid==="function")ilUid(e,S)}catch(x){}e.bor={from,to:dcOwnKey(S),due,id:`ts${dcWk()}:${e.k}:${from}>${dcOwnKey(S)}`,why:"ts"};
  const v=dcByKey(from);if(v&&v!==S)dcRec(v,e)}return n}
(function(){if(typeof deser!=="function")return;const d0=deser;deser=function(){const r=d0.apply(this,arguments);try{dcMigTs()}catch(e){console.error("dcMigTs",e)}return r}})();
/* ---------- the loan book (law 6c: a lent piece is never lost) ----------
   Every loan is written on the LENDER (her S, or the NPC: world state on the host): {bid, k, iu, to, due, e: a copy of the piece}.
   The holder scan above gives back what each seat sees; then the book is settled: a loan past its tuần whose piece the scan did not
   bring home is FOUND wherever it went (any chest / hair / pawn of anyone, or the ledger's box: confiscated, "net") and taken back to
   the lender; when it is nowhere (another rule took it out of the world on this seat: on the co-op guest her copy of the NPC is the
   host's world of an earlier moment) the lender gets her piece back from the book. A loan to the OTHER seat's player waits for that
   seat's «dcin». One rule for her and every NPC; the dcGot loan ids stop a second copy whatever the merge timing. */
function dcSnap(e){try{const c=JSON.parse(JSON.stringify(e));delete c.bor;delete c.dcPrev;delete c.w;return c}catch(x){return{k:e.k}}}
function dcRec(lender,b){if(!lender||lender.coop||!b||!b.bor)return;const L=lender.dcLent=Array.isArray(lender.dcLent)?lender.dcLent:[];const bid=b.bor.id;if(L.some(r=>r&&r.bid===bid))return;
 L.push({bid,k:b.k,iu:b.iu||0,to:b.bor.to||"",due:b.bor.due,e:dcSnap(b)})}
function dcUnrec(p,bid){if(!p||!bid||!Array.isArray(p.dcLent))return;p.dcLent=p.dcLent.filter(r=>r&&r.bid!==bid)}
function dcIsIt(e,r){return !!e&&typeof e==="object"&&(dcBid(e)===r.bid||(!!r.iu&&e.iu===r.iu&&e.k===r.k))}
function dcFind(r){const P=[S].concat((typeof rivals!=="undefined"?rivals:[]).filter(v=>v&&!v.coop));
 for(const p of P){const w=wdOf(p);if(w)for(const sl of ["tram","y"])if(dcIsIt(w[sl],r))return{p,e:w[sl],sl};
  const i=dcInv(p).findIndex(e=>dcIsIt(e,r));if(i>=0)return{p,e:p.inv[i],i};
  const j=(p.wdPawn||[]).findIndex(x=>x&&dcIsIt(x.e,r));if(j>=0)return{p,e:p.wdPawn[j].e,pawn:j}}
 try{const B=(S.il&&S.il.box)||[];const j=B.findIndex(x=>x&&dcIsIt(x.e,r));if(j>=0)return{box:j,e:B[j].e}}catch(x){}return null}
function dcTake(F){if(F.box!=null){S.il.box.splice(F.box,1);return}const p=F.p;
 if(F.sl){const w=wdOf(p);if(F.sl==="tram"){const pi=dcInv(p).findIndex(x=>x&&x.dcPrev);if(pi>=0){const prev=p.inv.splice(pi,1)[0];delete prev.dcPrev;w.tram=prev}else w.tram=null}else w[F.sl]=null;return}
 if(F.pawn!=null){p.wdPawn.splice(F.pawn,1);return}p.inv.splice(F.i,1)}
function dcLedger(back){const L=[S].concat(dcWorld()?(typeof rivals!=="undefined"?rivals:[]).filter(v=>v&&!v.coop):[]);
 for(const own of L){if(!Array.isArray(own.dcLent)||!own.dcLent.length)continue;
  for(const r of own.dcLent.slice()){if(!r||!(r.due<dcWk()))continue;
   if(dcOther(r.to)){/* on the other seat: her «dcin» clears it; a book line nobody answers is dropped after BAL.loan.wait tuần */if(dcWk()-r.due>(BAL.loan.wait|0))dcUnrec(own,r.bid);continue}
   const F=dcFind(r);let e=null;
   if(F&&F.p===own&&!F.e.bor){dcUnrec(own,r.bid);continue}/* already home */
   if(F){/* found away from home (on the guest: her copy of an NPC; the host takes it out of the world itself); a ledger «net» stub {k, iu} gets the book's copy of the piece */e=F.box!=null?Object.assign({},r.e||{},F.e):F.e;dcTake(F)}
   else e=Object.assign({},r.e||{k:r.k});
   dcUnrec(own,r.bid);delete e.bor;delete e.dcPrev;
   if(own===S&&dcCoop()){S.dcGot=Array.isArray(S.dcGot)?S.dcGot:[];if(S.dcGot.includes(r.bid))continue;S.dcGot=S.dcGot.slice(-19).concat([r.bid])}
   dcInv(own).push(e);back.push([e,F&&F.p||own,own])}}}
function dcReturn(){if(!S)return;const me=dcOwnKey(S);const back=[];
 const scan=(p,mine)=>{if(!p)return;const w=wdOf(p);const W=dcWorld(),G=dcGuest();const isMe=f=>f===me||f==='me'||/^me:/.test(f||'');const due=e=>e&&e.bor&&e.bor.due<dcWk()&&(mine||(W&&(isMe(e.bor.from)||/^id:/.test(e.bor.from))));/* r3: the guest's lent pieces on her copies of NPCs: her book (dcLedger, her clock) settles them, not the host's due on the copy */
  if(w&&due(w.tram)){const e=w.tram;const o=dcGiveBack(p,e,"slot");back.push([e,p,o])}
  if(w&&due(w.y)){const e=w.y;const o=dcGiveBack(p,e,"yslot");back.push([e,p,o])}/* OLD SAVES only (law 6c): a robe borrowed under the removed season-loan road comes home; her own set-aside robe (dcPrevY) goes back on */
  for(const e of dcInv(p).slice())if(due(e)){const o=dcGiveBack(p,e,"inv");back.push([e,p,o])}};
 const sc=(p,m)=>{try{scan(p,m)}catch(x){console.error("dcReturn",x)}};/* one odd chest never stops the others' returns */
 sc(S,true);for(const v of (typeof rivals!=="undefined"?rivals:[]))if(v&&!v.coop)sc(v,false);
 try{dcLedger(back)}catch(x){console.error("dcLedger",x)}
 /* r3 review: a trâm put aside for a loan (dcPrev) whose loan is no longer on the hair (the borrowed piece was taken off / swapped for her own
    before it went back) keeps no mark: the mark hid it from every road (dcOwnFit: «Cài … của mình», lending) for good. Her seat for her; NPCs only where the
    world is kept (the guest never writes her copy of an NPC: r4 lesson). Only the mark goes: what she wears is her own choice. */
 const heal=p=>{try{const w=wdOf(p);if(!w)return;const inv=dcInv(p);if(!(w.tram&&w.tram.bor))for(const e of inv)if(e&&e.dcPrev&&!e.bor)delete e.dcPrev;if(!(w.y&&w.y.bor))for(const e of inv)if(e&&e.dcPrevY&&!e.bor)delete e.dcPrevY}catch(x){}};
 heal(S);if(dcWorld())for(const v of (typeof rivals!=="undefined"?rivals:[]))if(v&&!v.coop)heal(v);
 for(const [e,p,o] of back){try{log(o?`${dcNm(e.k)} đã trả về cho ${dcName(o)}.`:`${dcNm(e.k)} không còn chủ để trả, đã nộp về Nội vụ phủ.`)}catch(x){}}}
/* ---------- the gate frame (her) ---------- */
/* called by jdc0 inside the endTurn chain: old Hội phối đồ loans migrate, loans past their tuần come home (also in a tuần she dies: law 6c) */
function dcTurn(){if(!S)return;try{dcMigTs()}catch(e){console.error("dcMigTs",e)}try{dcReturn()}catch(e){console.error("dcReturn",e)}}
/* ---------- a borrowed piece is not hers: no selling, giving, pawning, planting (law 6c), for her and the NPC AI alike ---------- */
function dcIsBor(p,ix){try{const e=p&&p.inv&&p.inv[ix];return!!(e&&e.bor)}catch(x){return false}}
["wdSell","wdPawn","sellItem"].forEach(n=>{try{const f0=window[n];if(typeof f0!=="function")return;window[n]=function(p,ix){if(dcIsBor(p,ix))return"";return f0.apply(this,arguments)}}catch(e){}});
try{if(typeof wdSell==="function"&&window.wdSell!==wdSell){wdSell=window.wdSell;wdPawn=window.wdPawn;sellItem=window.sellItem}}catch(e){}
["giveTo","plantItem"].forEach(n=>{try{const f0=window[n];if(typeof f0!=="function")return;window[n]=function(a,t,ix){if(dcIsBor(a,ix))return"";return f0.apply(this,arguments)}}catch(e){}});
try{if(typeof giveTo==="function"&&window.giveTo!==giveTo){giveTo=window.giveTo;plantItem=window.plantItem}}catch(e){}
/* r3 review (law 6c, same family): nor lost through jlost «thất lạc» — loLose picks by loOk, loLoseE is the targeted road (ilGone "lost": the piece then
   goes to the ledger box, where the loan book finds it). Before, the case held the piece while the book gave the lender her copy: when the case was
   solved the piece came back too — two of one (dresscode-loan-scan, coop-dresscode-scan). A loan lasts one tuần; the lender's piece is safe meanwhile. */
(function(){try{if(typeof loOk==="function"){const o0=loOk;loOk=function(e){if(e&&e.bor)return false;return o0.apply(this,arguments)}}
 if(typeof loLoseE==="function"){const l0=loLoseE;loLoseE=function(p,e){if(e&&e.bor)return null;return l0.apply(this,arguments)}}}catch(e){}})();
(function(){if(typeof wdActBtns!=="function")return;const b0=wdActBtns;wdActBtns=function(e){try{if(e&&e.bor)return[]}catch(x){}return b0.apply(this,arguments)};window.wdActBtns=wdActBtns})();
function dcNm(k){try{return (WD_ITEMS[k]||{}).n||itm(k).n||"Món đồ"}catch(x){return"Món đồ"}}
function dcLoanRow(e){if(!e||!e.bor)return null;const o=dcByKey(e.bor.from);return["Mượn",`của ${o?dcName(o):"người khác"} · qua tuần sau trả`,"n"]}
/* ---------- co-op host: the guest's requests (jcoopask H, PROTOCOL §4.1); 1 = done, 0 = refused ---------- */
(function(){const CW=window.COOPW;if(!CW||!CW.askH)return;
 const npc=id=>(typeof rivals!=="undefined"?rivals:[]).find(v=>v&&v.id===id&&!v.coop)||null;
 /* dcout: the piece she borrowed leaves the NPC's chest (or the NPC's hair, if the NPC put it on this week) */
 CW.askH.dcout=function(a){const v=npc(a.from);if(!v)return 0;const inv=dcInv(v);const w=wdOf(v);
  /* r3 review: ONLY the same piece she took — its ledger id (a.b.iu), or, when her copy numbered it, the one still un-numbered here. Before: the first
     of that kind. A race (another consort borrowed / took that very piece on this seat the same week) then gave her a stand-in or nothing, and her
     «dcin» brought the piece back a second time (one id twice, coop-dresscode-scan). Now refused; the loan id is kept (dcNo) so her return is a no-op. */
  const m=e=>e&&e.k===a.pk&&!e.bor&&!e.dcPrev&&!e.h;const iu=a.b&&a.b.iu;let ok=0;
  for(const t of (a.b?[e=>!!iu&&e.iu===iu,e=>!e.iu]:[()=>true])/* a request without the piece (old client): any of that kind, as before */){const i=inv.findIndex(e=>m(e)&&t(e));if(i>=0){inv.splice(i,1);ok=1;break}if(w&&m(w.tram)&&t(w.tram)){w.tram=null;ok=1;break}}
  if(!ok&&a.bid)v.dcNo=(Array.isArray(v.dcNo)?v.dcNo:[]).slice(-19).concat([a.bid]);
  if(ok&&a.b&&a.bid){/* the NPC's loan book (the guest's copy of the NPC is not the world): the piece comes back through her «dcin» */const L=v.dcLent=Array.isArray(v.dcLent)?v.dcLent:[];
   if(!L.some(r=>r&&r.bid===a.bid))L.push({bid:a.bid,k:a.pk,iu:a.b.iu||0,to:"id:"+(window.COOPW.seat==="a"?902:901),due:dcDueIn(a)+(a.dur|0),e:a.b})}return ok};
 /* dcin: a piece goes into the NPC's chest; a loan TO the NPC is worn (her own trâm kept aside, dcPrev, as dcBorrow does) */
 CW.askH.dcin=function(a){const v=npc(a.to);if(!v||!a.e||!a.e.k)return 0;const e=JSON.parse(JSON.stringify(a.e));
  if(e.bor&&!a.rb){e.bor.due=dcDueIn(a)+(a.dur|0);if(e.bor.due<dcWk())return 1}/* r3: a loan TO the NPC on this seat's clock; arrived after its tuần (at the merge): it is over, the lender's book takes it home on her seat */const w=wdOf(v);const bid=dcBid(e);
  if(a.rb)dcUnrec(v,a.rb);/* the guest gave back what she borrowed: off the NPC's book */
  if(a.rb&&Array.isArray(v.dcNo)&&v.dcNo.includes(a.rb))return 1;/* r3: that loan was refused here (dcout above): the piece never left this NPC, nothing comes back */
  if(bid&&((w.tram&&dcBid(w.tram)===bid)||dcInv(v).some(x=>dcBid(x)===bid)))return 1;
  if(a.wear){const prev=w.tram;if(prev)dcInv(v).push(Object.assign(prev,{dcPrev:1}));w.tram=e}else dcInv(v).push(e);return 1};
 /* guest: a refused dcout (the NPC no longer had it) → the piece never came; her own trâm goes back on */
 CW.askBack=CW.askBack||{};CW.askBack.dcout=function(d,a,res){if(res[0]!==0||!d||!d.S)return;const bid=a.bid;const w=d.S.wd;const inv=Array.isArray(d.S.inv)?d.S.inv:[];
  if(w&&w.tram&&dcBid(w.tram)===bid){const pi=inv.findIndex(x=>x&&x.dcPrev);if(pi>=0){const p=inv.splice(pi,1)[0];delete p.dcPrev;w.tram=p}else w.tram=null}
  else{const i=inv.findIndex(x=>dcBid(x)===bid);if(i>=0)inv.splice(i,1)}
  const nm=(()=>{try{return itm(a.pk).n}catch(x){return"Món đồ"}})();d.S.askNote=(d.S.askNote||[]).concat([`${nm} định mượn đã không còn trong rương người cho mượn${a.dur?"":"; ngươi cài lại trâm của mình"}.`])}})();
/* KIT §70: the ONE item detail (kitItemDetailRows): a borrowed piece of any kind says whose it is */
(function(){if(typeof kitItemDetailRows!=="function")return;const r0=kitItemDetailRows;kitItemDetailRows=function(ref){const h=r0.apply(this,arguments);try{if(!h)return h;const R=typeof kitItemRef==="function"?kitItemRef(ref):null;if(!R||!R.e||!R.e.bor)return h;const lr=dcLoanRow(R.e);return lr?(typeof kitRowsJoin==="function"?kitRowsJoin(h,kitRows([lr])):h+kitRows([lr])):h}catch(err){console.error("dc loan row",err);return h}};window.kitItemDetailRows=kitItemDetailRows})();
window.dcBorrow=dcBorrow;window.dcReturn=dcReturn;window.dcGiveBack=dcGiveBack;window.dcTurn=dcTurn;window.dcFree=dcFree;window.dcLend=dcLend;
