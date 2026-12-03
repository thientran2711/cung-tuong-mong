/* ================= jil.js — ONE ITEM LEDGER + ITEM CONSERVATION (owner 16/11 13:30Z (3), 13:40Z ONE LEDGER, 13:42Z "cuốn sổ" = core rule) =================
   Law: no item in the game ever vanishes. Every piece is always in exactly one place:
     a person's chest (p.inv), worn (p.wd.tram / p.wd.y, p.vl), at the pawnshop (p.wdPawn[].e), or in the off-person BOX S.il.box:
       "mkt" market outside the palace (sold / pawn forfeited)      → comes back: her Nội vụ phủ tray (BAL.il.shopP) or a ransom visit by the ceiling
       "nvp" Nội vụ phủ store (confiscated, mending, a dead person's effects, returned stock) → atonement / mended / resold
       "cct" Cung Chính ti (tang vật: poisoned, planted, forbidden things seized as evidence) → kept
       "emp" / "th" held by Hoàng thượng / Thái hậu (gifts offered to them)                 → kept
       "srv" in a servant's hands (pilfered from the monthly goods)                          → back when the servant is caught
       "nha" at the sender's family home (a gift sent home through the gate, jfamg)          → kept
     Lost / stolen pieces stay in SOMEONE's chest (jlost cases; never "not found anywhere").
   ONE rule for everyone (player and NPCs): ilGone(p,e,how) routes any piece that leaves p's hands to where it really goes; ilGuard wraps the
   game functions that remove pieces so each removal is routed (LUẬT SỬA CẢ NHÓM: the whole family, table in dev/handover/reports/item-ledger.md).
   The ledger S.il.log records every move [week, id, item, from, to, how]; S.il.at = last census (id → item, holder) so a piece that disappears
   without a route is caught by the weekly census and put in the Nội vụ phủ store ("net": counted by ilAudit, must stay 0 in the bot audit).
   Consumables used up (food, medicine, poison, incense, tea, charcoal, ice, cloth sewn, letters/evidence/story pieces) are not "lost": ilDur.
   Numbers: BAL.il (jbal2.js). Kit only: kitShop tiles, kitItemTag, kitItem/kitChip/kitFacts rows, pbtn act cards, PEND dialogs. */
/* S.il.at (the last census) is NOT saved (non-enumerable: ser() and the co-op canon skip it); a loaded save takes a fresh census — save size bounded (reviewer r1) */
function ilS(){if(!S.il||typeof S.il!=="object")S.il={};const I=S.il;I.seq=I.seq||0;I.log=I.log||[];I.box=I.box||[];I.net=I.net||0;
 const d=Object.getOwnPropertyDescriptor(I,"at");if(!d||d.enumerable)Object.defineProperty(I,"at",{value:(d&&d.value)||null,writable:true,enumerable:false,configurable:true});return I}
/* robot10 E-FIX-3 (E round 1 R1 «save exceeded the quota» at year 17; nc-B save = 4.97 M chars at year 14, S.il.box 2.08 M = 15 808 «kho» pieces):
   allotment CONSUMABLES (candles, hair oil, son phấn boxes) piled up in the Nội vụ phủ store one record each. Law 6c (every piece traceable, a piece
   with uses left never dropped), two cases:
   (1) USED UP (a candle burnt, hair oil / a son phấn box spent to its last use): the spender marks it ilUsedUp(e,p) before taking it out, so no
       guard routes it to the store and the census never «nets» it; the ledger keeps the count: S.il.used[owner][item] (like tea / medicine /
       charcoal, IL_USED_KD, but counted).
   (2) RETURNED WITH USES LEFT (an NPC's or a servant's surplus beyond the keep: unburnt candles, oil with lượt left): Nội vụ phủ takes them back
       into its COUNTED stock S.il.stock[item(.lượt)] (fungible goods, one number per kind, not one record per piece) and hands them out again
       first when it issues that item to an NPC (ilStockTake in jstip). The stock is real and findable (law 6c), and the save stays small. */
const IL_USED=new Set();
function ilEnd(e){try{Object.defineProperty(e,"used",{value:1,writable:true,enumerable:false,configurable:true})}catch(z){e.used=1}if(e.iu)IL_USED.add(e.iu)}
function ilUsedUp(e,p,own){if(!e||typeof e!=="object"||!e.k)return;ilEnd(e);try{const I=ilS();I.used=I.used||{};const o=own!=null?String(own):ilKey(p)||"?";const m=I.used[o]=I.used[o]||{};m[e.k]=(m[e.k]||0)+1}catch(z){}}
function ilStockKey(e){return e.k+(e.u>=0&&/^aldau/.test(e.k)?"."+e.u:"")}
function ilStock(e,n,p){if(!e||typeof e!=="object"||!e.k)return;/* E-FIX-3 r4: an EMPTY bottle (0 lượt) is spent, not stock → counted used up for its holder */if(/^aldau/.test(e.k)&&e.u!=null&&!(e.u>0)){ilUsedUp(e,p,p?null:"kho");return}ilEnd(e);try{const I=ilS();I.stock=I.stock||{};const s=ilStockKey(e);I.stock[s]=(I.stock[s]||0)+(n||1)}catch(z){}}
/* one FULL piece of item k out of the counted stock → the piece to issue, or null (mint a new one as before).
   E-FIX-3 r4 (E81r r2 item 2, law 1: ONE rule for her and every NPC): an issue is always a full piece — a whole candle, a bottle with all its
   lượt (BAL.allot.oil.uses) — exactly what her own monthly issue mints. Part-used bottles stay COUNTED in the stock (law 6c: real, findable),
   never handed out as a month's share. */
function ilStockTake(k){try{const I=ilS();const T=I.stock;if(!T)return null;const full=BAL.allot&&BAL.allot.oil&&BAL.allot.oil.uses;let best=null;for(const s in T){if(!(T[s]>0))continue;const [kk,u]=s.split(".");if(kk!==k)continue;if(u==null||(full>0&&+u>=full)){best=s;break}}
 if(!best)return null;if(!--T[best])delete T[best];const e={k};const u=best.split(".")[1];if(u!=null)e.u=+u;return e}catch(z){return null}}
window.ilUsedUp=ilUsedUp;window.ilStock=ilStock;window.ilStockTake=ilStockTake;
/* old saves: an allotment consumable already sitting in the store as «kho» / «net» record (owner not her, or her spent remains) is moved to the
   counted ledger once per loaded ledger: spent → S.il.used[owner] ; with uses left → S.il.stock. Her own pieces with uses left stay as records. */
function ilOldStock(x){try{const e=x&&x.e;if(!e||x.at!=="nvp"||(x.why!=="kho"&&x.why!=="net")||x.dh)return 0;const al=typeof alOf==="function"&&alOf(e.k),lx=typeof lxOf==="function"&&lxOf(e.k);if(!al&&!lx)return 0;
 const spent=x.why==="net"/* vanished without a route: every unguarded splice of these is a spend site (scan r10e-consume-scan) */||(lx||al.kind==="dau")&&!(e.u>0);
 if(spent)return 1;return x.own==="me"||lx?0:2/* a son phấn box with lượt left keeps its record (colour, lượt) */}catch(z){return 0}}
function ilOldMove(I){let used=0,stock=0;I.box=I.box.filter(x=>{const c=ilOldStock(x);if(!c)return true;if(c===1){ilUsedUp(x.e,null,x.own||"kho");used++}else{ilStock(x.e);stock++}if(x.e.iu&&I.at)delete I.at[x.e.iu];return false});
 if(used||stock){I.conv=I.conv||[];I.conv.push([typeof wk==="function"?wk():0,used,stock])}return {used,stock}}
function ilKey(p){return p===S?"me":(p&&p.id)||""}
function ilP(k){if(k==="me")return S;try{return typeof RV==="function"?RV(k):null}catch(e){return null}}
function ilAlive(p){return !!p&&(p===S?!S.dead:p.alive!==false)}
/* co-op (jcoopworld): the friend's proxy entry (coop:true) is HER game's chest, kept by her own ledger; NPC pieces are world state:
   each side routes only the removals its own acts make (world functions run on the host only), and no side "nets" an NPC piece
   (the other side may have moved it) — reviewer r1.
   item-ledger-solo (owner 17/11 02:05Z: no co-op patching): pieces travel between the two games ONLY on the live co-op path (jcoopworld
   res.items → her "Quà tặng" dialog, res.fam ops). The ledger does not carry pieces itself: it only RECORDS what that path delivers —
   a piece of mine that lands in her entry is logged "sang hảo hữu" (never also put in my box: one gift = one item), a piece the live
   path takes out of my chest (res.fam "rm") is logged "hảo hữu lấy" and not netted. Co-op transport of jil parked at 7aba5de9. */
function ilCoop(){try{return !!(window.COOPW&&COOPW.on)}catch(e){return false}}
function ilGuest(){return ilCoop()&&!!(window.coopGuest&&coopGuest())}
function ilPeople(){const L=[S];try{for(const v of rivals||[])if(v&&!v.coop&&L.indexOf(v)<0)L.push(v)}catch(e){}return L}
/* every container slot of a person: chest, worn hairpin / robe (not the base robe), veil, pawned */
function ilSlots(p){const o=[];if(!p)return o;for(const e of p.inv||[])if(e&&typeof e==="object"&&e.k)o.push(e);
 const w=p.wd;if(w&&typeof w==="object")for(const sl of ["tram","y"]){const e=w[sl];if(e&&typeof e==="object"&&e.k&&e.from!=="base")o.push(e)}
 if(p.vl&&typeof p.vl==="object"&&p.vl.k)o.push(p.vl);for(const P of p.wdPawn||[])if(P&&P.e)o.push(P.e);return o}
function ilHas(p,e){return ilSlots(p).indexOf(e)>=0}
function ilSame(a,e){return a===e||(!!e.iu&&a.iu===e.iu)}
/* open lost cases (jlost) whose piece is not in any chest yet: the case holds it */
/* only a case still "lost" (not yet found) holds the piece itself; once found/held the piece is the copy in a chest, and if that copy leaves,
   the guard must route it (a found/held case left without its copy is closed by jlost; it must never hide the removal — reviewer r1) */
function ilCases(){try{return (S.lost||[]).filter(c=>c&&c.st==="lost"&&c.e&&!(typeof loEntry==="function"&&loEntry(c)))}catch(e){return[]}}
function ilWhere(e){if(!e)return null;for(const p of ilPeople())if(ilSlots(p).some(a=>ilSame(a,e)))return ilKey(p);const x=ilS().box.find(b=>ilSame(b.e,e));if(x)return x.at;
 const c=ilCases().find(c=>ilSame(c.e,e));if(c)return "lo"+c.id;
 try{for(const m of (typeof Q!=="undefined"?Q:[])){const d=m&&m.pp&&m.pp.e;if(d&&typeof d==="object"&&ilSame(d,e))return "dlg"}}catch(z){}return null}
/* identity (not id) location: is THIS object somewhere? (a stale twin with the same id — an old lost case, a gift copy — must never hide a real removal; reviewer r1) */
function ilAt(e){if(!e)return false;for(const p of ilPeople())if(ilSlots(p).indexOf(e)>=0)return true;if(ilS().box.some(x=>x.e===e))return true;
 if(ilCases().some(c=>c.e===e))return true;try{for(const m of (typeof Q!=="undefined"?Q:[]))if(m&&m.pp&&m.pp.e===e)return true}catch(z){}return false}
/* how many objects carry each id in ids, everywhere a piece can be (chests/worn/pawn, box, open lost cases, gifts on the way) */
function ilCount(ids){const C=new Map();if(!ids.size)return C;const f=e=>{if(e&&e.iu&&ids.has(e.iu))C.set(e.iu,(C.get(e.iu)||0)+1)};
 for(const p of ilPeople())ilSlots(p).forEach(f);for(const x of ilS().box)f(x.e);for(const c of ilCases())f(c.e);
 try{for(const m of (typeof Q!=="undefined"?Q:[]))if(m&&m.pp&&m.pp.e&&typeof m.pp.e==="object")f(m.pp.e)}catch(z){}return C}
function ilIt(e){try{const w=typeof wdItem==="function"?wdItem(e):null;if(w)return w}catch(x){}return (typeof IT==="object"&&e&&IT[e.k])||null}
function ilNm(e){if(!e)return"món đồ";if(e.wk&&e.wk.n)return e.wk.n;const it=ilIt(e);return it&&it.n||"món đồ"}
/* durable = must never vanish. Used-up kinds are not durable (eaten, drunk, burnt as incense, sewn, read, handed in for a story). */
const IL_USED_KD=["Thuốc","Thuốc bổ","Độc dược","Hương liệu","Trà","Than sưởi","Băng","Điểm tâm","Rượu","Thư từ","Vật chứng"];
function ilDur(e){if(!e||!e.k||e.from==="base")return false;if(e.wk)return e.wk.p==null;
 let w=null;try{w=typeof wdItem==="function"?wdItem(e):null}catch(x){}if(w)return true;const it=(typeof IT==="object"&&IT[e.k])||null;if(!it)return false;
 if(it.sl==="scent"||it.k==="tp")return true;if(it.use||it.anti||it.ant||it.fert||it.dr||it.il||it.evi||it.story)return false;if(it.wxg)return false;/* weather gear wears out (jweather e.wxe, BAL.wx.gearMo): used up */if(IL_USED_KD.includes(it.kd))return false;
 if(["kimbac","giaycoi"].includes(e.k))return false;return true}
function ilVal(e){try{if(e.wk&&typeof wkSellVal==="function")return wkSellVal(e.wk);if(typeof wdPrice==="function")return wdPrice(e)|0}catch(x){}return ((IT[e.k]||{}).pr)|0}
/* a new id given between two censuses (by a guard) is entered in the census map at once, so a later unrouted removal is still caught (reviewer r1) */
function ilUid(e,p){const I=ilS();if(!e.iu){e.iu=((ilCoop()&&(COOPW.ctx||COOPW.seat)!=="a")?1e7:0)/* the guest's numbers, also when the host runs her act in her context (coop-thin B/E/F): her S.il.seq never makes the host's numbers */+(++I.seq);if(I.at&&p)I.at[e.iu]=[e.k,ilKey(p),e.wk?1:0]}return e.iu}
function ilLog(e,f,t,how){const I=ilS();I.log.push([typeof wk==="function"?wk():0,ilUid(e),e.k,f||"",t||"",how||""]);const cap=(BAL.il&&BAL.il.logCap)||600;if(I.log.length>cap)I.log.splice(0,I.log.length-cap)}
function ilRng(a){return a[0]+R(a[1]-a[0]+1)}
/* ---- the ONE rule: where a piece goes when it leaves p's hands ---- */
const IL_HOW={sell:"bán",pawn:"cầm cố quá hạn",conf:"bị tịch thu",evid:"tang vật",fix:"đem sửa",burn:"cháy, đem sửa",pil:"kẻ hầu bớt xén",lost:"thất lạc",maid:"tặng cung nữ",emp:"dâng Hoàng thượng",th:"dâng Thái hậu",dead:"di vật",kho:"trả Nội vụ phủ",net:"Nội vụ phủ nhặt được",demote:"thu khi giáng phẩm"};
function ilGone(p,e,how,o){if(!e||typeof e!=="object"||!e.k)return null;if(e.used)return null;/* E-FIX-3: used up or counted into the stock (S.il.used / S.il.stock), not lost */if(ilAt(e))return null;{const f=ilToFriend(e);if(f){/* E44g T6: an NPC's piece that landed in her entry (a gift outside the host's diffed calls) goes to her seat (jcoopworld npcToFriend), logged from THAT giver */if(p&&p!==S&&typeof COOPW==="object"&&COOPW.npcToFriend)try{COOPW.npcToFriend(p,e,f)}catch(z){console.error(z)}ilSent(e,f,p);return null}}o=o||{};const I=ilS();const B=BAL.il;const own=o.own||ilKey(p);
 if(how!=="sell"&&how!=="pawn"&&!o.keep&&!ilDur(e))return null;/* charge-followups (a): o.keep = a seized consumable (poison, forbidden drug) is tang vật, not used up */if((how==="sell"||how==="pawn")&&e.wk&&e.wk.p!=null)return null;
 if(how==="lost"&&p&&ilAlive(p)&&typeof loLoseE==="function"){const c=loLoseE(p,e,o.cause);if(c){ilUid(e);ilLog(e,own,"lo"+c.id,"thất lạc");return c}}
 for(const f of ["w","h","lo","gh","by"])if(how!=="lost")delete e[f];
 const at=how==="sell"||how==="pawn"?"mkt":how==="evid"?"cct":how==="emp"?"emp":how==="th"?"th":how==="pil"||how==="maid"?"srv":how==="home"?"nha":"nvp";/* D-FAMILY-GIFT: "nha" = at the sender's own family home outside the palace (jfamg), kept */
 const x={e,at,why:how,own,w:wk(),by:o.by||""};
 if(at==="mkt"){x.ret=wk()+ilRng(B.retW);x.pr=Math.max(1,Math.round(ilVal(e)*B.ransomPct/100))}
 if(how==="conf")x.rel=wk()+B.confW;if(how==="fix"||how==="burn")x.rel=wk()+ilRng(B.fixW);
 try{if(typeof dhIsItem==="function"&&dhIsItem(e))x.dh=1}catch(z){}/* sắc phong book / seal: jdh2 owns its road in the store */
 I.box.push(x);ilUid(e);ilLog(e,own,at,how);return x}
/* charge-followups (a) LAW 6c REAL OBJECTS — the ONE «tịch thu» road: the piece leaves p (chest / worn slot / veil / pawn) and goes where it really
   goes via ilGone: "conf" → Nội vụ phủ store (atonement road), "evid" → Cung Chính ti as tang vật (o.keep: also a consumable). Every confiscation
   site calls this (dev/test/seize-scan.py family «seize_unrouted» = 0); the census «net» stays 0 (dev/test/seize-ledger.js). */
function ilSeize(p,e,how,o){if(!p||!e)return null;ilOut(p,e);return ilGone(p,e,how||"conf",o)}
/* the over-rank pieces a proven «vượt phẩm» takes = EXACTLY what vpItems(t) lists (worn jewellery above her rank, the WD slots of a Vượt phẩm
   outfit, a dress of over-rank cloth), each real piece by reference through ilSeize "conf" (vpItems returns copies {k, wd}); a WD slot gets
   the rank's plain piece back (as j92 wdAccuse). ONE rule for j8 vpAccuse, the Hoàng thượng look (j8 night), jcharge Vượt phẩm xa xỉ. */
function vpSeize(t){const L=typeof vpItems==="function"?vpItems(t):[];const out=[],used=new Set();
 for(const x of L){const n=(IT[x.k]||{}).n||"";
  if(x.dress){t.dress=null;out.push(n);continue}
  if(x.wd){try{const w=wdOf(t),e=w[x.wd];if(e){w[x.wd]=null;ilGone(t,e,"conf");const k=wdDefault(t,x.wd);if(k)w[x.wd]={k,from:"base"};out.push(n)}}catch(z){console.error(z)}continue}
  const e=(t.inv||[]).find(z=>z&&!used.has(z)&&z.k===x.k&&z.w&&!z.h);if(e){used.add(e);ilSeize(t,e,"conf");out.push(n)}}
 return out}
/* take a piece out of the box into a person's chest */
function ilTake(x,p,how){const I=ilS();const i=I.box.indexOf(x);if(i<0||!p)return false;I.box.splice(i,1);p.inv=p.inv||[];invAdd(p,x.e);ilLog(x.e,x.at,ilKey(p),how||"về");/* E44g T5: a box piece handed to her entry on the host goes to her seat (one «add», as an NPC gift) */if(p.coop&&typeof COOPW==="object"&&COOPW.npcToFriend)try{COOPW.npcToFriend({id:null},x.e,p)}catch(z){console.error(z)}return true}
/* guard: wrap a game function; whatever durable piece leaves the listed people during the call and is nowhere afterwards is routed by ilGone */
function ilGuard(name,how,who){const f=window[name];if(typeof f!=="function"||f.__il)return;
 const g=function(){let P=[];try{P=(who?who.apply(null,arguments):[arguments[0]]).filter(x=>x&&typeof x==="object")}catch(e){}
  const before=P.map(p=>{const L=ilSlots(p);L.forEach(e=>ilUid(e,p));return [p,L]});const ids=new Set();for(const [,L] of before)for(const e of L)ids.add(e.iu);
  let C0=null;try{C0=ilCount(ids)}catch(e){}const A=arguments;const r=f.apply(this,A);
  /* a piece that left p: moved as a copy (a new object now carries its id: gift, plant, borrow) → fine; otherwise one object with that id is gone → route it */
  try{let C1=null;for(const [p,L] of before)for(const e of L){if(ilHas(p,e)||ilAt(e))continue;if(!C1)C1=ilCount(ids);if(C0&&(C1.get(e.iu)||0)>=(C0.get(e.iu)||0))continue;
   ilGone(p,e,typeof how==="function"?how(e,...A):how);C1=null}}catch(e){console.error("ilGuard "+name,e)}return r};
 g.__il=1;window[name]=g}
/* ---- census: ids for every piece, a dead person's effects to the store, anything vanished without a route caught ("net") ---- */
function ilStaleCases(){const held=new Map();for(const p of ilPeople())for(const a of ilSlots(p))if(a.iu)held.set(a.iu,[p,a]);
 for(const c of ilCases()){const h=c.e&&c.e.iu&&held.get(c.e.iu);if(!h||h[1]===c.e)continue;c.st="done";c.end=wk();c.how="tra";ilLog(c.e,"lo"+c.id,ilKey(h[0]),"đã ở rương")}}
const IL_DH=["sacphong","ngocan"];
const IL_BOXES=["mkt","nvp","cct","emp","th","srv","dlg","nha"];
function ilCensus(){if(!S)return;const I=ilS();const now={};const seen=new Set();const RT=new Map();/* id → the owner a dead holder's piece was just handed back to (that one copy keeps the id) */try{ilStaleCases()}catch(z){}
 /* a found/held lost case and the copy in the holder's chest are ONE piece: same id (old saves had none; lostReturn hands back a copy of c.e) */
 try{for(const c of (S.lost||[]))if(c&&c.st!=="done"&&c.e&&typeof loEntry==="function"){const x=loEntry(c);if(x&&x.e){ilUid(x.e);c.e.iu=x.e.iu}}}catch(z){}
 for(const p of ilPeople()){const k=ilKey(p);const dead=p!==S&&(p.alive===false)&&!ilGuest();
  for(const e of ilSlots(p)){if(e.iu&&seen.has(e.iu)){if(RT.get(e.iu)===k)RT.delete(e.iu);else e.iu=0}const fresh=!e.iu;ilUid(e);
   if(fresh&&I.at)ilLog(e,e.from||e.giver||"",k,"nhận");
   /* E42: a dead holder's piece is routed BEFORE its id counts as seen: the owner's chest (lostReturn) or the box keeps the SAME id
      (before: an owner listed later in the census found the id already seen → a fresh id = the piece's trace broken, law 6c) */
   if(dead&&ilDur(e)){const o=e.gh&&e.gh!==k?ilP(e.gh):null;ilOut(p,e);if(o&&ilAlive(o)&&typeof lostReturn==="function"&&e.lo){if(lostReturn(e,"nop")){ilLog(e,k,ilKey(o),"di vật về chủ");if(e.iu){seen.add(e.iu);now[e.iu]=[e.k,ilKey(o),0];RT.set(e.iu,ilKey(o))}}}else ilGone(p,e,"dead",{own:k});continue}
   seen.add(e.iu);now[e.iu]=[e.k,k,e.wk?1:0]}}
 for(const x of I.box){ilUid(x.e);seen.add(x.e.iu);now[x.e.iu]=[x.e.k,x.at,0]}
 for(const c of ilCases()){ilUid(c.e);seen.add(c.e.iu);now[c.e.iu]=[c.e.k,"lo"+c.id,0]}
 /* a gift on its way (a dialog still waiting for her answer) */
 try{for(const m of (typeof Q!=="undefined"?Q:[])){const e=m&&m.pp&&m.pp.e;if(e&&typeof e==="object"&&e.k&&e.iu){seen.add(e.iu);now[e.iu]=[e.k,"dlg",0]}}}catch(z){}
 if(I.at)for(const id in I.at){if(seen.has(+id))continue;if(IL_USED.has(+id))continue;/* E-FIX-3: used up */const [k,h,wkf]=I.at[id];const e0={k,iu:+id};if(wkf||!ilDur(e0))continue;if(IL_DH.includes(k))continue;/* jdh2 census keeps one book + one seal per hiệu (drops copies, recreates a missing one) */if(ilCoop()&&h!=="me"&&!IL_BOXES.includes(h)&&!/^lo/.test(h))continue;
  /* vanished without a route: the piece is still in the game (Nội vụ phủ found it); ilAudit counts these (bot audit target 0) */
  I.net++;I.box.push({e:e0,at:"nvp",why:"net",own:h,w:wk()});ilLog(e0,h,"nvp","net");now[id]=[k,"nvp",0]}
 I.at=now;IL_USED.clear()}
function ilOut(p,e){const i=(p.inv||[]).indexOf(e);if(i>=0){p.inv.splice(i,1);return}const w=p.wd;if(w)for(const sl of ["tram","y"])if(w[sl]===e){w[sl]=null;return}if(p.vl===e){p.vl=null;return}
 if(p.wdPawn){const j=p.wdPawn.findIndex(P=>P&&P.e===e);if(j>=0)p.wdPawn.splice(j,1)}}
/* ---- weekly: the box moves on (returns, ransom, atonement, mending, resale) ---- */
function ilWant(v,x,o,pr){const W=BAL.ag.why.g2il;if(!v||v===o||(v.bac||0)<(pr!=null?pr:x.pr)+W.spare)return 0;const has=(v.inv||[]).some(e=>e&&e.k===x.e.k);
 return (has?0:W.lack)+(o&&o!==v?Math.max(0,hostility(v,o))*W.hostW:0)}
function ilWeek(){if(!S||S.dead)return;const I=ilS(),B=BAL.il;let ask=false,askF=false;
 /* E-FIX-3: once per loaded ledger, an old save's allotment consumable records in the store move to the counted ledger (ilOldMove) */if(ilWeek.m!==I){ilWeek.m=I;ilOldMove(I)}
 for(const x of I.box.slice()){const o=ilP(x.own);const live=o&&ilAlive(o)&&!(o!==S&&o.out);
  if(x.at==="mkt"){
   if(live&&o===S){if(!x.shop&&roll(B.shopP)){x.shop=1;log(`Thái giám Nội vụ phủ báo: khay đồ mua ngoài cung có ${ilNm(x.e)}, giống đồ cũ của ngươi.`)}
    /* the ceiling holds (reviewer r1): due → queued even when other dialogs wait (one ransom visit a week) */if(!ask&&wk()>=x.ret&&ilWorth(x.e)){ask=true;x.ret=wk()+ilRng(B.againW);pushDil(mkP("ilback",{u:x.e.iu}),"Đồ cũ trở về")}continue}
   if(live&&o.coop){if(!askF&&wk()>=x.ret&&ilWorth(x.e)&&typeof COOPW==="object"&&COOPW.ilAsk){askF=true;x.ret=wk()+ilRng(B.againW);COOPW.ilAsk("back",x)}continue}/* E44j (b): her piece: the same ransom visit, on her seat */
   if(live&&o!==S&&npcWhy("ilBack",{p:o,x},()=>roll(B.npcBackP))){/* npc-purpose G2c: she wants her piece back. E2-W10-FIX (law 1 / L2733): the SAME roads as hers —
     vừa «Chuộc về»: bạc when her purse holds the price, else a piece of hers worth as much (it goes ownerless to the holder outside, law 6c); else nhẹ: the eunuch asks
     (BAL.il.askP; a miss raises the price by askUp %) */const pay=ilBackPay(x,o);
    if(pay&&pay.bac){ap(o,{bac:-x.pr});ilTake(x,o,"chuộc về");continue}if(pay&&pay.it){ilSwapGive(pay.it,o);ilTake(x,o,"đổi lại");continue}
    if((o.suc||0)<B.askSuc)continue;/* RV-E2-52 (law 1): as hers — the nhẹ ask needs Sức askSuc (her card is greyed by the kit without it) */ap(o,{suc:-B.askSuc});if(roll(B.askP)){ilTake(x,o,"xin về");continue}x.pr=Math.round(x.pr*(100+B.askUp)/100);ilLog(x.e,"mkt","mkt","người giữ đòi thêm");continue}
   {const bw=npcWhy("ilBuy",{x,o},()=>roll(B.npcBuyP));if(bw){const v=bw.who;ap(v,{bac:-x.pr});ilTake(x,v,"mua");continue}}/* npc-purpose G2c: the buyer = one who wants that piece and can pay */
   if(!live&&!x.shop&&npwPick(liveRivals(true),v=>ilWant(v,x,null))&&roll(B.shopP))x.shop=1;continue}/* npc-purpose G2c: put on the tray only when someone would buy it */
  /* the box keeps moving so it stays small (save size bounded; reviewer r1): a servant sells what she pocketed (→ market: it comes back to the owner like any sold piece);
     tang vật is released to the Nội vụ phủ store after cctW weeks; Hoàng thượng / Thái hậu hand pieces beyond heldCap down to the Nội vụ phủ store */
  if(x.at==="srv"&&x.why==="pil"&&wk()-x.w>=B.srvW){x.at="mkt";x.why="sell";x.ret=wk()+ilRng(B.retW);x.pr=Math.max(1,Math.round(ilVal(x.e)*B.ransomPct/100));ilLog(x.e,"srv","mkt","kẻ hầu bán ra ngoài");continue}
  if(x.at==="cct"&&wk()-x.w>=B.cctW){x.at="nvp";x.why="kho";x.own="";x.w=wk();ilLog(x.e,"cct","nvp","tang vật trả kho");continue}
  if(x.at!=="nvp")continue;
  if(x.dh)continue;/* jdh2 (sắc phong book / seal): its own atonement / census road; never resold */
  if((x.why==="fix"||x.why==="burn")&&wk()>=x.rel){if(live){ilTake(x,o,"sửa xong");if(o===S)Q.push({t:"Đồ sửa xong",who:pMe(),h:`${ilTag(x.e)}<p>Nội vụ phủ sửa xong <b>${ilNm(x.e)}</b>, sai người đem trả về rương ngươi.</p>`,btn:"Đã hiểu"})}else{x.why="dead";x.own=""}continue}
  if(x.why==="conf"&&wk()>=x.rel){if(live&&o.coop){if(!askF&&typeof COOPW==="object"&&COOPW.ilAsk){askF=true;x.rel=wk()+ilRng(B.againW);COOPW.ilAsk("conf",x)}}/* E44j (b): her piece: the same atonement ask, on her seat */else if(live&&o===S){if(!ask){ask=true;x.rel=wk()+ilRng(B.againW);pushDil(mkP("ilconf",{u:x.e.iu}),"Đồ bị tịch thu")}}
   else if(live&&npcWhy("ilConf",{p:o,x},()=>roll(B.npcConfP)))ilTake(x,o,"xin lại");/* npc-purpose G2c: she asks for it back when it matters to her */else if(!live){x.why="dead";x.own=""}continue}
  if((x.why==="dead"||x.why==="kho"||x.why==="net")&&!live&&npwPick(liveRivals(true),v=>ilWant(v,x,null,Math.round(ilVal(x.e)*B.ransomPct/100)))&&roll(B.resaleP)){x.at="mkt";/* npc-purpose G2c: resold only when someone in the cung wants it */x.why="sell";x.own="";x.pr=Math.max(1,Math.round(ilVal(x.e)*B.ransomPct/100));x.ret=1e9;ilLog(x.e,"nvp","mkt","bán lại")}}
 /* ownerless pieces outside (a dead person's effects resold, released stock) beyond mktCap: Nội vụ phủ buys them back and hands them out
    as allotment to a consort (they stay in the game, the box stays small) */
 {const M=I.box.filter(x=>x.at==="mkt"&&!x.own);if(M.length>B.mktCap){const L=liveRivals(true).filter(v=>v&&!v.out&&!v.coop&&ilAlive(v));if(L.length)for(const x of M.slice(0,M.length-B.mktCap))ilTake(x,pick(L),"Nội vụ phủ cấp phát")}}
 for(const at of ["emp","th"]){const L=I.box.filter(x=>x.at===at);for(const x of L.slice(0,Math.max(0,L.length-B.heldCap))){x.at="nvp";x.why="kho";x.own="";x.w=wk();ilLog(x.e,at,"nvp",at==="emp"?"Hoàng thượng ban xuống kho":"Thái hậu ban xuống kho")}}
 ilCensus()}
function ilFind(u){return ilS().box.find(x=>x.e&&x.e.iu===u)||null}
function ilTag(e){try{if(typeof kitItemTag==="function"&&typeof kitItemInfo==="function")return kitItemTag(kitItemInfo(e)).replace('class="kiev"','class="kiev kiev-own kiev-txt"')}catch(x){}return""}
/* ITEM-CULL rule 1 (owner OD 30/11 ~01:16Z «Những cái món nào có giá trị thôi… Hay là những cái món mà tôi bị người ta ăn cắp hay… vu oan»):
   a piece is worth a NOTICE (ransom visit «Đồ cũ trở về», «Đồ thất lạc» frames) only when it is worth ≥ BAL.il.backMin bạc, or it is a bond piece
   (keep / ngự tứ / story / gift of Hoàng thượng · Thái hậu · Hoàng hậu · kin · dowry · heirloom · prize, or a named giver). Pieces TAKEN ON PURPOSE are
   loud at the caller (jlost cause riv / a named taker). A low piece still exists and stays traceable (box / case / Tư trang › Việc): only a Sổ ghi line. */
const IL_BOND_FROM=["emp","th","hh","kc","nha","home","story","rare","ge","ban","thi"];
function ilBond(e){if(!e||!e.k)return false;const it=(typeof IT==="object"&&IT[e.k])||{};if(it.keep||it.nt||it.story||it.grOf||it.evi)return true;if(e.giver||IL_BOND_FROM.includes(e.from))return true;
 if(!(it.pr>0)&&!e.wk&&e.k!=="tp"&&it.kd!=="Y phục")return true/* a pr-0 prize piece (Núi ngọc, Ngọc tỷ nhỏ…) */;return false}
function ilWorth(e){if(!e||!e.k)return false;if(ilBond(e))return true;let v=0;try{v=ilVal(e)}catch(z){}return v>=((BAL.il&&BAL.il.backMin)||0)}
/* ransom visit (owner: "có người mang đến cho mình chuộc", ceiling time; cannot pay → it comes again later) */
/* E44j (b) (E52r finding b, law 1 + 6c): pp.f = HER piece in the HOST's box (co-op guest seat): the host keeps the box record (world truth) and asks
   her seat with the same dialog (jcoopworld ilAsk); her choice goes back (COOPW.ilWant) and the host hands the piece to her entry (one «add») */
const ilFx=pp=>pp&&pp.f&&pp.e&&pp.e.k?{e:pp.e,pr:pp.pr|0,at:pp.kind==="conf"?"nvp":"mkt",why:pp.kind==="conf"?"conf":"sell",own:"me",f:1}:null;
const ilGo=(x,pp,how,pay)=>()=>{if(x.f){if(typeof COOPW==="object"&&COOPW.ilWant)COOPW.ilWant(pp,how,pay)}else ilTake(x,S,how)};
/* EV-DECLINE (owner OD 29/11 ~20:24Z «Rồi nút chọn không chuộc đâu?»): a card that asks her to decide shows the NO road as a real card, never only ✕
   (a bare «Thôi» is the kit ✕, KIT 32.10): «Thôi, không chuộc» with its Tốn / Được / Mất; «Chuộc về» stays on show (greyed by the kit when bạc is short) */
/* EV-DECLINE-2 (law 2 Nhẹ·Vừa·Nặng, OD 27/11 ~00:46Z; every bạc road has a matching road): nhẹ = ask the eunuch to plead (Sức, odds word,
   a miss makes the holder ask more) · vừa = «Chuộc về» (bạc, sure) ↔ «Đem <món> đổi lại» (her cheapest durable piece worth at least as much, sure;
   law 6c: that piece goes to the holder outside, traceable in the box, it may be sold on) · the NO road stays a card. Numbers: BAL.il.ask*. */
/* E2-W10-FIX (RV-E2-47 item 1, law 2 + L2897): the bạc road and the piece road are ONE «Chuộc về · vừa» (same matter, same result kind); the game picks
   the payment for her: bạc when she has it, else her cheapest fitting piece (both outcomes kept). The same roads serve NPC owners (item 3, law 1 / L2733): ilBackPay. */
function ilSwapPick(x,p){p=p||S;const v=ilVal(x.e);if(!(v>0))return null;let best=null,bv=1e9;
 for(const e of p.inv||[]){if(!e||typeof e!=="object"||!e.k||e===x.e||(x.e.iu&&e.iu===x.e.iu)||!ilDur(e)||e.lo||e.gh)continue;try{if(typeof dhIsItem==="function"&&dhIsItem(e))continue}catch(z){}
  const w=ilVal(e);if(w>=v&&w<bv){best=e;bv=w}}return best}
function ilSwapGive(e,p){p=p||S;ilOut(p,e);ilUid(e);const y=ilGone(p,e,"sell");if(y){y.own="";y.ret=1e9;y.by="đổi lại"}/* the holder's now (ownerless outside, like a resold piece): never offered back to its old owner as HER ransom piece */}
/* the vừa payment p would make for x: {bac} when the purse holds the price, else {it} (a piece worth at least as much), else null (cannot pay) */
function ilBackPay(x,p){p=p||S;if((p.bac||0)>=x.pr)return{bac:x.pr};const it=ilSwapPick(x,p);return it?{it}:null}
PEND.ilback=pp=>{const x=ilFx(pp)||ilFind(pp.u);if(!x||x.at!=="mkt"||x.own!=="me")return null;const nm=ilNm(x.e),pr=x.pr,B=BAL.il;const ok=S.bac>=pr;const sw=ok?null:ilSwapPick(x),sn=sw&&ilNm(sw);
 /* every option carries showOut (ILBACK-FIX (c), law 3: Tốn / Được / Mất before the tap); «Chuộc về» always on show, the kit greys it when bạc is short (MAIN 211, j3 kitOffBac → jgrey kitWhyBac) */
 const O=[{n:"Nhờ thái giám dò hỏi xin về · nhẹ",showOut:true,fx:{suc:-B.askSuc},p:B.askP,j67:`tốn: Sức -${B.askSuc} · thành: người giữ nể mặt, ${nm} về lại rương · hỏng: người giữ đòi thêm, giá chuộc lên ${Math.round(pr*(100+B.askUp)/100)} bạc`,
  go:()=>{if(roll(B.askP)){ilGo(x,pp,"xin về",null)();log(`Thái giám dò hỏi khéo, người giữ trả lại ${nm}.`)}else{const np=Math.round(pr*(100+B.askUp)/100);if(!x.f)x.pr=np;/* RV-E2-52 (law 3): the miss names the real new price */log(`Người giữ ${nm} không chịu trả không, đòi thêm bạc${x.f?"":`: giá chuộc lên ${np} bạc`}.`)}}},
  /* ONE vừa card (law 2): the face shows the payment the game will use (law 3): Tốn Bạc N, or Tốn <món> (kit tonIt, KIT §13.16) with the piece leaving her under Mất;
     neither → the bạc face, greyed by the kit with its reason (MAIN 211, j3 kitOffBac → jgrey kitWhyBac) */
  (sw&&!ok)?{n:"Chuộc về · vừa",showOut:true,tonIt:[sw],fx:{},j67:`thành: ${nm} về lại rương · mất: ${sn} về tay người giữ ngoài cung`,
   go:()=>{if(S.inv.indexOf(sw)<0)return;ilSwapGive(sw);ilGo(x,pp,"đổi lại",x.f?{iu:sw.iu}:null)();log(`Ngươi chuộc lại ${nm}, trả bằng ${sn} thay bạc.`)}}
  :{n:"Chuộc về · vừa",showOut:true,fx:{bac:-pr},j67:`tốn: Bạc -${pr} · thành: ${nm} về lại rương`,go:()=>{ilGo(x,pp,"chuộc về",{bac:pr})();log(`Ngươi chuộc lại ${nm}: Bạc -${pr}.`)}}];
 /* a bare «Thôi» with no fx becomes the kit ✕ (kitCancelIx) and its loss never showed → a named card with its rows */
 O.push({n:"Thôi, không chuộc",showOut:true,fx:{},j67:`được: giữ bạc trong túi · mất: ${nm} còn ở ngoài cung · kèm: ít lâu sau có thể lại có người mang đến`,go:()=>{log(`Ngươi chưa chuộc ${nm}; món đồ còn ở ngoài cung.`)}});
 /* ILBACK-FIX (b): the eunuch's own quoted words, he names her by rank (kSay) */return{who:pEunCourt("ped"),t:`<p>Thái giám Nội vụ phủ khom người bẩm: “${kSay({srv:"m"},S,"{Goi}")}, ${kSay({srv:"m"},S,"{xung}")} dò được <b>${nm}</b>, đồ cũ của ${kSay({srv:"m"},S,"{goi}")}, ra khỏi cung đã ${Math.max(1,wk()-(x.w!=null?x.w:wk()))} tuần, nay đang ở ngoài cung. Người giữ chịu đem vào nếu được chuộc Bạc ${pr}.”</p>${ok?"":`<p class="past">Trong túi còn ${S.bac} lượng bạc, thiếu ${pr-S.bac}.</p>`}`,o:O}};
/* confiscated: after the minimum wait she may atone to ask for it back (owner 13:20Z (5): back only through atonement, minimum wait) */
PEND.ilconf=pp=>{const x=ilFx(pp)||ilFind(pp.u);if(!x||x.at!=="nvp"||x.why!=="conf"||x.own!=="me")return null;const nm=ilNm(x.e),s=BAL.il.confSuc;
 /* E2-REPEAT-2 (law 2 / 6, repeat family): the REAL weeks since it was taken (x.w); it read «Đã 8 tuần» each time it came back (againW), 12 a year word for word */
 const ago=x.w!=null?Math.max(BAL.il.confW,wk()-x.w):BAL.il.confW;
 return{who:pEunCourt("ped"),t:`<p>Đã ${ago} tuần từ khi <b>${nm}</b> bị tịch thu. Thái giám Nội vụ phủ ngầm báo: chép kinh sám hối dâng lên, có thể xin lại.</p>`,o:[
  {n:"Chép kinh sám hối, xin lại",showOut:true,fx:{suc:-s},j67:`tốn: Sức -${s} · thành: ${nm} về lại rương`,go:()=>{ilGo(x,pp,"sám hối xin lại",null)();log(`Ngươi chép kinh sám hối, xin lại ${nm}.`)}},
  {n:"Thôi, chưa xin",showOut:true,fx:{},j67:`được: giữ sức · mất: ${nm} còn ở Nội vụ phủ · kèm: ít lâu sau lại xin được`,go:()=>{}}/* ILBACK-FIX (c) same family: a named card, not the ✕ */]}};
/* Nội vụ phủ tray: her sold pieces that came back appear as one more tile (kitShop, same tile as every other) */
function ilShopTiles(){const I=ilS();return I.box.filter(x=>x.at==="mkt"&&x.shop&&(x.own==="me"||!ilAlive(ilP(x.own)))).map(x=>{const e=x.e,nm=ilNm(e);
 const info=(()=>{try{return typeof kitItemInfo==="function"?kitItemInfo(e):null}catch(z){return null}})()||{};const a=typeof itemArt==="function"?itemArt(e.k):null;
 const pr=Math.max(1,Math.round(ilVal(e)));const crafted=!!e.wk;
 return{k:crafted?"il"+e.iu:e.k,crafted,cat:typeof kitShopCat==="function"?kitShopCat(e.k,crafted):"tap",src:info.src||(typeof kitItemSrc==="function"?kitItemSrc(e.k,""):""),src512:a&&a.src512||"",name:nm,sub:x.own==="me"?"Đồ cũ của ta":"Đồ cũ",
  grade:info.grade!=null?info.grade|0:(a?a.grade|0:0),lux:0,price:pr,eff:crafted?"tự tay làm":(typeof kitShopEff==="function"?kitShopEff(e.k):""),rows:crafted?"":(typeof kitItemRows==="function"&&IT[e.k]?kitItemRows(e.k):""),
  stock:1,have:()=>0,onBuy:()=>{if(S.bac<pr||ilS().box.indexOf(x)<0)return;apply({bac:-pr});ilTake(x,S,"mua lại");log(`Mua lại ${nm}. Bạc -${pr}`)}}})}
(function(){if(typeof kitShop!=="function")return;const k0=kitShop;kitShop=function(o){try{if(o&&o.key==="nvp"&&Array.isArray(o.items))o.items=o.items.concat(ilShopTiles())}catch(e){console.error("ilShop",e)}return k0.apply(this,arguments)}})();
/* Tư trang › Việc: where her pieces are now (box) — same rows as Đồ thất lạc (kitItem + kitChip + kitFacts) */
function ilMineHTML(){if(!S||S.dead)return"";const L=ilS().box.filter(x=>x.own==="me"&&x.at!=="emp"&&x.at!=="th"&&x.why!=="maid");if(!L.length)return"";
 const ST={mkt:["Ở ngoài cung","no"],nvp:["Ở Nội vụ phủ","no"],cct:["Cung Chính ti giữ làm tang vật","no"],srv:["Lọt vào tay kẻ hầu","no"]};
 let h=`<div class="kwd"><div class="kpsec"><h4 class="kpst">Đồ ở nơi khác</h4>`;
 for(const x of L){const st=ST[x.at]||["Ở nơi khác","no"];const f=[`${ilNm(x.e)} · ${IL_HOW[x.why]||""}`];
  if(x.at==="mkt")f.push(x.shop?"Đang có trong khay đồ của thái giám Nội vụ phủ":"Có thể quay lại: trong khay đồ Nội vụ phủ, hoặc có người mang đến chuộc");
  if(x.why==="conf"&&!x.dh)f.push(wk()<x.rel?`Còn ${x.rel-wk()} tuần mới xin lại được`:"Đã xin lại được: chờ Nội vụ phủ báo");
  if(x.why==="fix"||x.why==="burn")f.push(`Còn ${Math.max(0,x.rel-wk())} tuần sửa xong`);
  let pic="";try{pic=typeof loPic==="function"?loPic(x.e,"md"):""}catch(z){}
  h+=`<div class="kwdsel">${pic}<div>${kitChip(st[0],st[1])}${kitFacts(f)}</div></div>`}
 return h+`</div></div>`}
/* in the Việc pane right under "Đồ thất lạc" (jlost's section, which jinv places in Tư trang › Việc) */
(function(){if(typeof loInvHTML!=="function")return;const i0=loInvHTML;loInvHTML=function(){const h=i0.apply(this,arguments)||"";let x="";try{x=ilMineHTML()}catch(e){console.error(e)}return h+x}})();
/* ---- guards: every function that removes pieces (audit table in the report) ---- */
ilGuard("sellItem","sell");ilGuard("wkSell","sell");ilGuard("wdSell","sell");ilGuard("econSell","sell");ilGuard("wdPawnMonth","pawn");
ilGuard("vpAccuse","conf",(a,t)=>[t,a]);ilGuard("wdAccuse","conf",(a,t)=>[t,a]);
ilGuard("inspect","evid");ilGuard("search","evid");ilGuard("npcMonth","evid",()=>ilPeople());
ilGuard("tsbBurn","burn");ilGuard("wkGive",(e,a,r)=>r==="emp"?"emp":r==="th"?"th":r==="maid"?"maid":"net",(a,r)=>[a,typeof r==="object"?r:null]);
ilGuard("giveTo",(e,a,r)=>r==="emp"?"emp":r==="th"?"th":"evid",(a,r)=>[a,r]);ilGuard("itemAct","evid",()=>[S]);ilGuard("stipGoods","kho");ilGuard("stipRestore","kho");
ilGuard("eitPilfer","pil");ilGuard("rivalsMonth",e=>e.t?"evid":"conf",()=>ilPeople());ilGuard("empAct","conf",()=>ilPeople());
(function(){if(typeof eitPilBack!=="function")return;const b0=eitPilBack;eitPilBack=function(X){try{const I=ilS();const i=I.box.findIndex(x=>x.at==="srv"&&x.own==="me"&&x.e.k===X.k);if(i>=0){const x=I.box[i];I.box.splice(i,1);ilLog(x.e,"srv","me","lấy lại")}}catch(e){}return b0.apply(this,arguments)}})();
/* weekly hook (after every other weekly rule) + census at load (old saves: every piece gets its id, nothing to move) */
(function(){const e0=endTurn;endTurn=function(){const w0=S&&wk();const r=e0.apply(this,arguments);try{if(S&&!S.dead&&wk()!==w0){const q=Q.length;ilWeek();if(Q.length>q){render();showModal()}}}catch(e){console.error("ilWeek",e)}return r}})();
setTimeout(()=>{try{if(typeof S!=="undefined"&&S&&!S.dead&&(!S.il||!S.il.at))ilCensus()}catch(e){}},0);
/* a new life (start / co-op rebuild): census at once, so a piece that leaves her chest before the first week is known (co-op res log) */
(function(){if(typeof start!=="function")return;const s0=start;start=function(){const r=s0.apply(this,arguments);try{if(S&&!S.dead&&(!S.il||!S.il.at))ilCensus()}catch(e){console.error("ilCensus start",e)}return r}})();
/* a save loaded from the title (deser): an old save has no S.il → census at once (ids for every piece, nothing moves) — reviewer r1 */
(function(){if(typeof deser!=="function")return;const d0=deser;deser=function(){const r=d0.apply(this,arguments);try{if(S&&!S.dead&&(!S.il||!S.il.at))ilCensus()}catch(e){console.error("ilCensus load",e)}return r}})();
/* co-op rebirth (jcoopworld: the new life is put into the SAME world): her past life's pieces stay in that world —
   her chest / worn / pawned pieces become her effects in the Nội vụ phủ store ("di vật", later resold), and everything of hers
   still out (market, store, tang vật…) stays there, ownerless; ids continue (no reuse) — reviewer r1 */
function ilInherit(old){const O=(old&&old.il)||{};const I=ilS();I.seq=Math.max(I.seq||0,O.seq||0);
 for(const x of O.box||[]){if(x.own==="me")x.own="";if(x.why==="conf"||x.why==="fix"||x.why==="burn")x.why="dead";I.box.push(x)}
 for(const e of ilSlots(old))if(ilDur(e)&&!ilAt(e)){I.box.push({e,at:"nvp",why:"dead",own:"",w:wk(),by:""});ilUid(e);ilLog(e,"me","nvp","di vật")}
 I.at=null;ilCensus()}
(function(){if(typeof nlRun!=="function")return;const f=nlRun;nlRun=function(){let old=null;try{if(ilCoop()&&S&&S.dead)old=S}catch(e){}const r=f.apply(this,arguments);
 try{if(old&&S&&S!==old)ilInherit(old);else if(S&&!S.dead&&(!S.il||!S.il.at))ilCensus()}catch(e){console.error("ilInherit",e)}return r}})();
/* dev audit (main / bots): every piece and where it is now; "net" = removals with no route (must be 0) */
function ilAudit(){const I=ilS();const rows=[];for(const p of ilPeople())for(const e of ilSlots(p))rows.push([e.iu||0,ilNm(e),ilKey(p),p===S?"":(p.alive===false?"chết":"")]);
 for(const x of I.box)rows.push([x.e.iu,ilNm(x.e),x.at,x.why+(x.own?" · của "+x.own:"")]);return{n:rows.length,net:I.net,box:I.box.length,rows,log:I.log.slice(-50)}}
window.ilGone=ilGone;window.ilAudit=ilAudit;window.ilCensus=ilCensus;window.ilWhere=ilWhere;window.ilDur=ilDur;
/* inline removals (filter a chest) go through the same rule */
function ilFilter(p,keep,how){const out=(p.inv||[]).filter(e=>!keep(e));p.inv=(p.inv||[]).filter(keep);for(const e of out)ilGone(p,e,how);return p.inv}
window.ilFilter=ilFilter;
/* co-op, RECORD ONLY (item-ledger-solo): the live path (jcoopworld) carries the piece; the ledger writes the line and the census does not net it */
/* E44j (a) (E52r finding a, law 6c): her entry taken out of the harem for the host's week end (jcoopworld withoutFriend: COOPW.pulled) is still her
   entry: jil ilGuard's after-check of rivalsMonth runs OUTSIDE the call that puts her back, so a piece an NPC gave her there read as «gone from
   the NPC, nowhere» and went into the host box «bị tịch thu» while b4Ops had already sent it to her seat = 2 places (coop-famops-unit 29) */
function ilFriends(){if(!ilCoop())return[];try{const L=(rivals||[]).filter(v=>v&&v.coop);const P=typeof COOPW==="object"&&Array.isArray(COOPW.pulled)?COOPW.pulled:[];for(const x of P){const v=x&&x[1];if(v&&v.coop&&L.indexOf(v)<0)L.push(v)}return L}catch(e){return[]}}
/* the friend's entry that now holds this piece (same object, or the live path's copy carrying its id: Cài đồ) */
function ilToFriend(e){if(!e||!ilCoop())return null;for(const f of ilFriends())if(ilSlots(f).some(a=>a===e||(!!e.iu&&a.iu===e.iu)))return f;return null}
const IL_SENT=new WeakSet();
function ilSent(e,f,p){if(IL_SENT.has(e))return;IL_SENT.add(e);const I=ilS();ilUid(e);ilLog(e,p&&p!==S?ilKey(p):"me","coop:"+((f&&f.id)||""),"sang hảo hữu");if(I.at)delete I.at[e.iu]}
/* my acts on her entry: whatever left my hands and now sits in her entry goes to her game on the live path (gift, Cài đồ, a work given) */
(function(){if(typeof runAct!=="function")return;const f0=runAct;runAct=function(a,t){if(!ilCoop()||a!==S||!t||!t.coop)return f0.apply(this,arguments);
 let L0=[];try{L0=ilSlots(S).slice();L0.forEach(e=>ilUid(e,S))}catch(e){}const r=f0.apply(this,arguments);
 try{for(const e of L0)if(!ilHas(S,e)&&!ilAt(e)&&ilToFriend(e))ilSent(e,t)}catch(e){console.error("ilSent",e)}return r}})();
/* her acts on me reach me as a "res" (jcoopworld onRes → famApply): a piece its "rm" op took out of my chest is in HER game now
   (stolen → her chest, burnt, handed over); the ledger records it and the census does not net it (one piece, one place) */
function ilCoopRes(m){try{if(!ilCoop()||!m||m.from===COOPW.seat||!S||S.dead||!Array.isArray(m.fam))return;const I=ilS();if(!I.at)return;
 const now=new Set();for(const e of ilSlots(S))if(e.iu)now.add(e.iu);const RM={lost:"hảo hữu lấy (thất lạc)",burn:"hảo hữu đốt",taken:"nộp cho hảo hữu",gone:"hảo hữu lấy"};
 for(const o of m.fam){if(!o||o.op!=="rm"||!o.k)continue;
  /* E44e: the op names its piece (famDiff / b4Ops carry e.iu): label THAT id; only an op without iu falls back to the first missing id of the kind */
  if(o.iu&&I.at[o.iu]&&I.at[o.iu][1]==="me"&&!now.has(+o.iu)&&!ilWhere({k:I.at[o.iu][0],iu:+o.iu})){ilLog({k:I.at[o.iu][0],iu:+o.iu},"me","coop:"+(m.from||""),RM[o.how]||RM.gone);delete I.at[o.iu];continue}
  for(const id in I.at){const [k,h]=I.at[id];if(h!=="me"||k!==o.k||now.has(+id)||ilWhere({k,iu:+id}))continue;
   const e0={k,iu:+id};ilLog(e0,"me","coop:"+(m.from||""),RM[o.how]||RM.gone);delete I.at[id];break}}}catch(e){console.error("ilCoopRes",e)}}
setTimeout(()=>{try{if(typeof COOP==="object"&&COOP&&typeof COOP.on==="function")COOP.on("res",m=>Promise.resolve().then(()=>ilCoopRes(m)))}catch(e){}},0);
/* cướp y phục (jty): the robe goes to whoever sent the robber (kept in her chest: a lost case, found by tra xét / recognised when worn);
   an unknown thug → a lost case (it turns up in someone's chest, or hidden) — never into thin air */
function ilRob(p,e,by){if(!e||!ilDur(e)||!p)return null;ilUid(e);
 if(by&&by!==p&&ilAlive(by)&&typeof loLoseE==="function"){const c=loLoseE(p,e,"riv");if(c){ilUid(e);if(typeof loKeepBy==="function"&&loKeepBy(c,by,"",{rob:1})){try{c.tip=wk()+LO.tipW[0]+R(LO.tipW[1]-LO.tipW[0]+1)}catch(z){}ilLog(e,ilKey(p),c.by,"cướp")}return c}}/* E42: the one keep road (jlost loKeepBy) */
 /* DRESS-FIX (5): an unknown thug → a lost case of cause "rob" (jlost LO.home.rob = 0: it never drops back into her chest; it turns up with a real holder) */
 if(typeof loLoseE==="function"){const c=loLoseE(p,e,"rob");if(c){ilUid(e);ilLog(e,ilKey(p),"lost","cướp");return c}}
 return ilGone(p,e,"lost",{cause:"srv"})}
window.ilRob=ilRob;
/* §64 item events: the ransom / atonement dialogs show the piece in the picture frame; "Chuộc về" / "xin lại" fly it into the chest */
setTimeout(()=>{try{IEV_PID.ilback=(pp,m)=>{const x=ilFx(pp)||ilFind(pp&&pp.u);return x?{e:x.e,acts:((m&&m.opts)||[0,0]).map(o=>o&&/^Thôi/.test(o.n||"")?null:"back")}:null};IEV_PID.ilconf=pp=>{const x=ilFx(pp)||ilFind(pp&&pp.u);return x?{e:x.e,acts:["back",null]}:null}}catch(e){}},0);

window.ilWorth=ilWorth;window.ilBond=ilBond;
