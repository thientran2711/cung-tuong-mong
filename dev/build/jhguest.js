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
   Co-op: off (j95on is off in co-op). Old saves: S.hg is lazy. ============================================================================== */
const HG={busy:0,memo:null,chip:""};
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
/* a card for v already waiting in the queue (her own visit card) */
function hgQHas(v){try{return Q.some(m=>m&&m.who&&(m.who===v||m.who.ref===v))}catch(e){return false}}
function hgWhyTxt(v){const w=hgZ().why[v.id]||{},P=k61Cap(grPron(v));if(w.act==="provoke")return`${P} mặt mày không vui, e là tới để gây sự.`;
 const y=String(w.why||"");if(!y||/được mời|sang thăm|đổi chỗ/.test(y))return`${P} sang thăm hỏi.`;return`${P} tới vì ${y}.`}
/* the real thiện cảm change (her → me), through the nết engine (law 3: the result prints what really changed) */
function hgRel(v,n){let a0=0;try{a0=aff(v,S)}catch(e){}relAdd(S,v,n);let d=n;try{d=aff(v,S)-a0}catch(e){}return d}
function hgSg(d){return (d>0?"+":"")+d}
function hgPv(v,n){try{return pvQuy(v,n,"thiện cảm")}catch(e){return"thiện cảm "+hgSg(n)}}
/* TEA (OD 30/11 ~18:50Z, law 6c): the best tea p can pour for a guest (never Trà mốc), its index in p.inv */
const HG_TEA=["trahop","tragoi"];
function hgTeaIx(p){try{const L=(p&&p.inv)||[];for(const k of HG_TEA){const i=L.findIndex(e=>e&&e.k===k&&!e.h&&(typeof dcFree!=="function"||dcFree(e)));if(i>=0)return i}}catch(e){}return -1}
function hgTeaK(p){const i=hgTeaIx(p);return i>=0?p.inv[i].k:null}
function hgTeaVal(k){try{return (IT[k]&&IT[k].host)|0}catch(e){return 0}}
function hgTeaLeft(p){try{return (p.inv||[]).filter(e=>e&&IT[e.k]&&IT[e.k].kd==="Trà"&&!e.h).length}catch(e){return 0}}
/* the one spend: 1 tea out of p's chest (used up — it is gone for good, named in the log by the caller) */
function hgTeaUse(p){const i=hgTeaIx(p);if(i<0)return null;const k=p.inv[i].k;p.inv.splice(i,1);return k}
function hgTeaNm(k){try{return stipNm(k,1)}catch(e){return "1 gói trà"}}
/* law 1: the host (a consort) receives her: 1 tea from the HOST's chest, its hosting value (BAL.stip.teaHost) on both sides (relAdd) */
function hgTeaHost(v){if(!hgB()||!v||v===S||!v.alive||!S||S.dead||popIdx==null)return"";const P=curPeople();const p=P[popIdx];if(!p||p.ref!==v||S.place!==palaceOf(v))return"";
 const z=hgZ();z.tea=z.tea||{};if(z.tea[v.id])return"";const k=hgTeaUse(v);z.tea[v.id]=k||"-";if(!k)return"";const r=hgRel(v,hgTeaVal(k));
 const t=`${v.name} sai cung nữ pha ${hgTeaNm(k).replace(/^1 \S+ /,"")} mời ngươi (trà trong rương của nàng, dùng hết ${hgTeaNm(k)}). Thiện cảm ${hgSg(r)}.`;try{log(t)}catch(e){}return t}
/* must-visits (BAL.hg.must): she cannot turn them away */
function hgMust(v){const M=hgB().must||{};try{if(M.queen&&v&&v.queen)return"Hoàng hậu là chủ lục cung";const w=hgZ().why[v.id]||{};if(M.re&&new RegExp(M.re).test(String(w.why||"")))return"nàng tới theo lệnh trên"}catch(e){}return""}
function hgCard(v){const B=hgB(),z=hgZ(),nm=v.name;let d=B.decl;try{d=Math.max(1,Math.round(B.decl*nv(v,"hgDecl")))}catch(e){}
 const fo=B.fact,kh0=()=>j95kh();try{visitSeen(v)}catch(e){}const must=hgMust(v);const tk=hgTeaK(S),tv=tk?hgTeaVal(tk):B.recv;
 const opts=[];
 if(!must)opts.push({n:"Nhẹ · Cáo bệnh, không tiếp",fx:{},x:`thành: ${nm} quay về cung mình · kèm: ${hgPv(v,-d)}`,go:()=>{z.st[v.id]="out";const r=hgRel(v,-d);hgLeave(v,kh0(),"bị cáo bệnh không tiếp, quay về");hgResync();
    log(`Ngươi sai người ra thưa là đang cáo bệnh. ${nm} không được tiếp, quay về cung mình. Thiện cảm ${hgSg(r)}.`)}});
 opts.push(tk?{n:"Vừa · Mời trà, tiếp chuyện",fx:{},x:`tốn: ${hgTeaNm(tk)} trong rương · thành: ${nm} vào ngồi uống trà, ${hgPv(v,tv)} · kèm: khách ở trong phòng, việc ngươi làm lúc ấy có thể bị trông thấy; hết khắc này thì cáo từ`,
   go:()=>{const k=hgTeaUse(S)||tk,n=hgTeaVal(k);const r=hgRel(v,n);const L=hgAfter(v,kh0());hgResync();
    log(`Ngươi pha ${hgTeaNm(k).replace(/^1 \S+ /,"")} mời ${nm} vào tiếp chuyện (dùng hết ${hgTeaNm(k)}, rương còn ${hgTeaLeft(S)} món trà). Thiện cảm ${hgSg(r)}. ${L?`Nàng nói xong chưa về ngay: ${L} thêm một khắc.`:"Hết khắc này nàng sẽ cáo từ."}`)}}
  :{n:"Vừa · Tiếp chuyện",fx:{},x:`thành: ${nm} vào ngồi tiếp chuyện, ${hgPv(v,B.recv)} · kèm: rương không còn trà mời khách; khách ở trong phòng, việc ngươi làm lúc ấy có thể bị trông thấy; hết khắc này thì cáo từ`,
   go:()=>{const r=hgRel(v,B.recv);const L=hgAfter(v,kh0());hgResync();log(`Ngươi mời ${nm} vào tiếp chuyện (trong rương không còn trà để pha). Thiện cảm ${hgSg(r)}. ${L?`Nàng nói xong chưa về ngay: ${L} thêm một khắc.`:"Hết khắc này nàng sẽ cáo từ."}`)}});
 opts.push({n:"Nặng · Giữ lại dùng bữa, dò ý",fx:{bac:-B.feast},x:`${hgOw(fo)} · tốn: Bạc ${B.feast}, ${B.feastKh} khắc · thành: ${hgPv(v,B.feastRel)}, biết thêm một chuyện thật về ${nm} · hỏng: không moi được gì · kèm: khách ở lại suốt buổi, việc ngươi làm có thể bị trông thấy`,
   go:()=>{z.st[v.id]="in";hgPut(v,kh0(),3,"visit","ở lại dùng bữa");const r=hgRel(v,B.feastRel);try{if(can(B.feastKh))spend(B.feastKh)}catch(e){}let got="";
    if(roll(fo)){try{const F=(j78facts(v)||[]).filter(f=>f&&f.txt).sort((a,b)=>(b.pri||0)-(a.pri||0));const f=F[0];if(f){try{if(f.go)f.go()}catch(e){}got=String(f.txt).replace(/<[^>]+>/g,"")}}catch(e){}}
    hgResync();log(`Ngươi giữ ${nm} lại dùng bữa. Thiện cảm ${hgSg(r)}. ${got?`Rượu vào lời ra: ${got}`:"Nàng giữ miệng kín, không moi được gì."} Nàng ở lại suốt buổi.`)}});
 let arr="";try{arr=visitArrive(v)}catch(e){}
 return{ev:1,__hg:v.id,t:"Có khách tới thăm",who:pv(v),h:`<p>${arr||`${nm} tới cửa cung ngươi.`}</p><p>${hgWhyTxt(v)}</p>${must?`<p>Không thể cáo bệnh từ chối: ${must}.</p>`:""}`,opts}}
function hgResync(){if(HG.busy)return;try{j95sync()}catch(e){}try{hgChip()}catch(e){}}
/* the gate: returns true when it changed the record */
function hgScan(){if(!hgOn())return false;const z=hgZ(),R=S.roster,kh=j95kh();let ch=false,card=false;
 for(const v of liveRivals(true)){if(v===S||sameHouse(S,v))continue;const row=R.P["v"+v.id];if(!row||!row[kh]||row[kh][0]!=="home")continue;const st=z.st[v.id];
  if(st==="in")continue;
  if(st==="out"){hgLeave(v,kh,"đã về cung mình");ch=true;continue}
  /* at the door: her card is waiting (it is the one way in); a card lost from the queue is told again */
  if(st==="door"){hgLeave(v,kh,"đứng chờ ngoài cửa");ch=true;if(!Q.some(m=>m&&m.__hg===v.id)){try{Q.push(hgCard(v));card=true}catch(e){z.st[v.id]="out"}}continue}
  z.why[v.id]={act:row[kh][1],why:row[kh][3]};
  if(S.place!=="home"){z.st[v.id]="out";hgLeave(v,kh,"sang thăm, gặp lúc chủ cung đi vắng, quay về");ch=true;try{log(`${v.name} sang thăm cung ngươi, gặp lúc ngươi đi vắng, đành quay về.`)}catch(e){}continue}
  if(hgQHas(v)){hgAfter(v,kh);ch=true;continue}
  z.st[v.id]="door";hgLeave(v,kh,"đứng chờ ngoài cửa");ch=true;try{Q.push(hgCard(v));card=true}catch(e){console.error("jhguest card",e);z.st[v.id]="out"}}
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
    for(const v of hgGuests()){if(v===t)continue;if(roll(hgWitO(S,"v"+v.id))){rumA(v,S,B.rum);relAdd(S,v,-B.spyRel);log(`${v.name} đang ngồi đó, nghe được ngươi sai người đi dò la. Thiện cảm -${B.spyRel}; chuyện này rồi sẽ lan ra.`)}
     else log(`${v.name} ngồi đó nhưng không nghe ra ngươi sai người đi dò la.`)}}}catch(e){console.error("jhguest spy",e)}return r}}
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
