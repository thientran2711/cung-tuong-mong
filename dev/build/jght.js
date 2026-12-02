/* ================= jght: N22 (5) «Cùng người du ngoạn thiên hạ» — the ending group «theo Hoàng thượng» (review/e2-n22-theo-ht) =================
   Owner (verbatim in dev/OWNER_DECISIONS.md, handover branch, 01/12 ~21:05Z): «Còn cái đoạn vui nhường ngôi đó không có cần thiết phải vẽ mấy cái hình đó đâu,
   lấy đại cái hình nào làm đại diện cũng được …» + MAIN 220 21:15Z: a new ending GROUP «theo Hoàng thượng» on EVERY road whose conditions fit, via gen cat.py +
   variety guard; law 1: he can leave her too. REUSES: the live abdication engine (jreignend: S.re.end k «abd» — when he abdicates and who takes the throne)
   and the reign-end card (jnotefix reEndAsk / PEND.reAsk). The road's ending = GE_HT[road] (jgecat.js, generated from dev/test/ge_guard/cat.py HT, checked
   by check.py). Numbers: BAL.ge.ht (law 4). Picture: the approved act art img/act-duong-xa.webp (reuse, no new art). */
(function(){
const HB=()=>BAL.ge&&BAL.ge.ht;
const HT_ART="img/act-duong-xa.webp";
function htEnd(){const R=S&&S.re&&S.re.end;return R&&!R.done&&R.k==="abd"?R:null}
/* the new Emperor's mother: null when it is her (j51 kvOrder: v null = hers) */
function htMom(){try{const h=S.heir&&S.heir.k&&S.heir.k.alive?S.heir:null;if(!h)return undefined;return h.v&&h.v!==S?h.v:S}catch(e){return undefined}}
function htRoad(){try{const b=(S.ge&&S.ge.b)||(S.st&&S.st.f14&&S.st.f14.rd);if(b&&GE_HT[b])return b;const o=S.origin&&S.origin.k;const k=Object.keys(GE_HT).find(x=>x.split("_")[0]===o);return k||Object.keys(GE_HT)[0]}catch(e){return null}}
/* ONE rule for her and every consort (law 1) */
function htOk(p){try{const B=HB();if(!B||!B.on||!htEnd()||!p||(p===S?S.dead:p.alive===false))return false;
 if(p===S?(S.out||(typeof isSrv==="function"&&isSrv())):p.out)return false;if(htMom()!==p)return false;
 const E=S.emp||{},A=(BAL.re&&BAL.re.abd&&BAL.re.abd.age)||0;if(!((E.age||0)>=A||E.ill))return false;
 return (p===S?S.rank:p.rank)>=B.rank&&(p.sung||0)>=B.sung&&((S.year||1)-1)>=B.yrs}catch(e){return false}}
function htTitle(){const b=htRoad();return b&&GE_HT[b]?GE_HT[b][0]:"Cùng người du ngoạn"}
function htOpt(){const ti=htTitle();return {n:"Cùng người du ngoạn thiên hạ",fx:{},x:`thành: rời cung cùng Thái thượng hoàng, đi khắp thiên hạ đến cuối đời (${ti}) · kèm: bỏ ngôi Hoàng thái hậu và mọi việc triều chính · kết thúc kiếp này`,
 go:()=>{setTimeout(()=>{try{if(!S||S.dead||!S.reAsk||!htEnd())return;htClose()}catch(e){console.error("ht close",e)}},0)}}}
function htClose(){const R=htEnd();S.reAsk=null;if(R)R.done=1;const b=htRoad(),ti=htTitle(),line=b&&GE_HT[b]?GE_HT[b][1]:"";
 const pre=typeof reEndPre==="function"?reEndPre():"";
 const t=`${pre}Ngài nắm tay ngươi bước qua cổng Ngọ Môn, không mang theo một chiếc ấn nào. ${line} Mấy mùa xuân sau, người ta còn gặp hai người ở một bến sông xa, cùng ngắm hoa đào nở.`;
 try{const g=store.get("ctm-ght")||{};g[b]=(g[b]||0)+1;store.set("ctm-ght",g)}catch(e){}
 return over(`Theo Hoàng thượng · ${ti}`,t,`Cùng Thái thượng hoàng du ngoạn: ${ti}`,true)}
/* law 1: at the abdication end the Emperor may leave with the NEW Emperor's mother when SHE is an NPC who fits (and the player does not hold more Sủng):
   news, she leaves the palace as a real person (dieMk «left», never a death), the player's own road goes on */
function htNpc(){try{const R=htEnd();if(!R||R.ht)return;R.ht=1;const v=htMom();if(!v||v===S||!htOk(v))return;if(htOk(S)&&(S.sung||0)>=(v.sung||0))return;
 v.alive=false;v.htLeft=1;try{dieMk(v,"left")}catch(e){}const ti=htTitle();
 const h=`Thái thượng hoàng không ở lại kinh thành. Ngài nắm tay ${v.name}, mẹ của tân đế, rời cung đi du ngoạn thiên hạ. Thiên hạ gọi chuyện ấy là «${ti}».`;
 try{Q.push({t:"Tin trong cung",kind:"news",h:`<p class="past">${typeof when==="function"?when():""}</p><p>${h}</p>`})}catch(e){}try{log(h)}catch(e){}}catch(e){console.error("htNpc",e)}}
/* hook: before the reign-end card / flow (jnotefix empDieSeq is called by j3 when mortEmpDue says the reign ends) */
(function(){const e0=window.empDieSeq;if(typeof e0!=="function")return;window.empDieSeq=function(ev){try{if(htEnd())htNpc()}catch(e){}return e0.apply(this,arguments)}})();
window.htOk=htOk;window.htOpt=htOpt;window.htClose=htClose;window.htNpc=htNpc;window.HT_ART=HT_ART;
})();
