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
   Co-op: off (j95on is off in co-op). Old saves: S.hg is lazy. ============================================================================== */
const HG={busy:0,memo:null,chip:""};
function hgB(){return typeof BAL==="object"&&BAL.hg&&BAL.hg.on?BAL.hg:null}
function hgOn(){try{return !!(hgB()&&typeof j95on==="function"&&j95on()&&S&&!S.dead&&!S.out&&!(typeof isSrv==="function"&&isSrv())&&S.roster&&S.roster.key===j95key())}catch(e){return false}}
function hgZ(){const k=j95key();if(!S.hg||S.hg.key!==k)S.hg={key:k,st:{},why:{},ling:{}};return S.hg}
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
function hgCard(v){const B=hgB(),z=hgZ(),nm=v.name;let d=B.decl;try{d=Math.max(1,Math.round(B.decl*nv(v,"hgDecl")))}catch(e){}
 const fo=B.fact,kh0=()=>j95kh();try{visitSeen(v)}catch(e){}
 const opts=[
  {n:"Nhẹ · Cáo bệnh, không tiếp",fx:{},x:`thành: ${nm} quay về cung mình · kèm: thiện cảm -${d}`,go:()=>{z.st[v.id]="out";relAdd(S,v,-d);hgLeave(v,kh0(),"bị cáo bệnh không tiếp, quay về");hgResync();
    log(`Ngươi sai người ra thưa là đang cáo bệnh. ${nm} không được tiếp, quay về cung mình. Thiện cảm -${d}.`)}},
  {n:"Vừa · Mời trà, tiếp chuyện",fx:{bac:-B.tea},x:`tốn: Bạc ${B.tea} · thành: ${nm} vào ngồi uống trà, thiện cảm +${B.recv} · kèm: khách ở trong phòng, việc ngươi làm lúc ấy có thể bị trông thấy; hết khắc này thì cáo từ`,
   go:()=>{relAdd(S,v,B.recv);const L=hgAfter(v,kh0());hgResync();log(`Ngươi cho mời ${nm} vào dùng trà, tiếp chuyện. Thiện cảm +${B.recv}. ${L?`Nàng nói xong chưa về ngay: ${L} thêm một khắc.`:"Hết khắc này nàng sẽ cáo từ."}`)}},
  {n:"Nặng · Giữ lại dùng bữa, dò ý",fx:{bac:-B.feast},x:`${hgOw(fo)} · tốn: Bạc ${B.feast}, ${B.feastKh} khắc · thành: thiện cảm +${B.feastRel}, biết thêm một chuyện thật về ${nm} · hỏng: không moi được gì · kèm: khách ở lại suốt buổi, việc ngươi làm có thể bị trông thấy`,
   go:()=>{z.st[v.id]="in";hgPut(v,kh0(),3,"visit","ở lại dùng bữa");relAdd(S,v,B.feastRel);try{if(can(B.feastKh))spend(B.feastKh)}catch(e){}let got="";
    if(roll(fo)){try{const F=(j78facts(v)||[]).filter(f=>f&&f.txt).sort((a,b)=>(b.pri||0)-(a.pri||0));const f=F[0];if(f){try{if(f.go)f.go()}catch(e){}got=String(f.txt).replace(/<[^>]+>/g,"")}}catch(e){}}
    hgResync();log(`Ngươi giữ ${nm} lại dùng bữa. Thiện cảm +${B.feastRel}. ${got?`Rượu vào lời ra: ${got}`:"Nàng giữ miệng kín, không moi được gì."} Nàng ở lại suốt buổi.`)}}];
 let arr="";try{arr=visitArrive(v)}catch(e){}
 return{ev:1,__hg:v.id,t:"Có khách tới thăm",who:pv(v),h:`<p>${arr||`${nm} tới cửa cung ngươi.`}</p><p>${hgWhyTxt(v)}</p>`,opts}}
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
 if(card)setTimeout(()=>{try{const M=$("modal");if(Q.length&&M&&M.hidden)showModal()}catch(e){}},0);
 return ch}
/* the chip on the screen she is looking at */
function hgChip(){try{const G=hgGuests();const z=S&&S.hg;const s=G.map(v=>v.name+(z&&z.ling[v.id]&&S.roster.P["v"+v.id][j95kh()][1]==="stay"?` (${z.ling[v.id]})`:"")).join(", ");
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
 const o=Math.max(...L.map(x=>hgWitO(S,x[0])));const nm=L.slice(0,hgB().names).map(x=>chWitNm(x[0])).filter(Boolean).join(", ")+(L.length>hgB().names?` và ${L.length-hgB().names} người khác`:"");
 return`${nm} đang ở đây, có thể trông thấy (${hgOw(o)})`}
(function(){if(typeof j95sync!=="function")return;
 /* 1. the gate on the record → stage */
 const s0=j95sync;j95sync=function(){const r=s0.apply(this,arguments);if(HG.busy||!hgOn())return r;HG.busy=1;try{if(hgScan())s0.call(this);hgChip()}catch(e){console.error("jhguest",e)}finally{HG.busy=0}return r};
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
 /* before the tap: the act line names who is there and the odds (kèm → the kit Mất row) */
 if(typeof actLine==="function"){const a0=actLine;actLine=function(k){const s=a0.apply(this,arguments);try{const t=hgSeeTxt(k);if(t)return s+" · kèm: "+t}catch(e){}return s}}
})();
