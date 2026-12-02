/* ================= jght: N22 (5) «Cùng người du ngoạn thiên hạ» — the ending group «theo Hoàng thượng» (review/e2-n22-theo-ht → e2-n22-theo-ht-2) =================
   Owner (verbatim in dev/OWNER_DECISIONS.md, handover branch, 01/12 ~21:05Z): «Còn cái đoạn vui nhường ngôi đó không có cần thiết phải vẽ mấy cái hình đó đâu,
   lấy đại cái hình nào làm đại diện cũng được …» + MAIN 220 21:05Z «law 1 two-way: he can leave her too» + 21:15Z: a new ending GROUP «theo Hoàng thượng» on
   EVERY road whose conditions fit, via gen cat.py + variety guard. REUSES: the live abdication engine (jreignend: S.re.end k «abd») and the reign-end card
   (jnotefix reEndAsk / PEND.reAsk). The road's ending = GE_HT[road] (jgecat.js, generated from dev/test/ge_guard/cat.py HT, checked by check.py).
   Numbers: BAL.ge.ht (law 4). Picture: the approved act art img/act-duong-xa.webp (reuse, no new art).
   E2-N22-THEO-HT-2 (RV-E2-70 FAIL list): (1) LAW 1 two-way — ONE companion rule for her AND every NPC consort (htPick): he takes the best-fitting woman
   (the new Emperor's mother weighted, BAL.ge.ht.momW), or — nobody fits — leaves ALONE by one roll (aloneP), or stays; she may refuse, he then picks again.
   When she fits but is not taken she gets a named line (news + log: whom he took / that he left alone). (2) an NPC's journey is named as HER own journey,
   never the player's road title. (3) htRoad has no «first road» fallback: an origin without a road gets the neutral title. The pick is saved on S.re.end
   (htP: "me" | NPC id | "alone" | null, htNo: who refused) so a reload shows the same card. */
(function(){
const HB=()=>BAL.ge&&BAL.ge.ht;
const HT_ART="img/act-duong-xa.webp",HT_N="Cùng người du ngoạn";
function htEnd(){const R=S&&S.re&&S.re.end;return R&&!R.done&&R.k==="abd"?R:null}
/* the new Emperor's mother: S when it is her (j51 kvOrder: v null = hers), an NPC, or undefined */
function htMom(){try{const h=typeof empHeir==="function"?empHeir():(S.heir&&S.heir.k&&S.heir.k.alive?S.heir:null);if(!h)return undefined;return h.v&&h.v!==S?h.v:S}catch(e){return undefined}}/* RV-E2-80: the ONE heir pick (jnotefix empHeir, S.heir then kvOrder đích first), never a second copy */
function htRoad(){try{const b=(S.ge&&S.ge.b)||(S.st&&S.st.f14&&S.st.f14.rd);if(b&&GE_HT[b])return b;const o=S.origin&&S.origin.k;return Object.keys(GE_HT).find(x=>x.split("_")[0]===o)||null}catch(e){return null}}
function htTitle(){const b=htRoad();return b&&GE_HT[b]?GE_HT[b][0]:HT_N}
/* the Emperor's own gate: old or ill (the same for every woman) */
function htGo(){const B=HB();if(!B||!B.on||!htEnd())return false;const E=S.emp||{},A=(BAL.re&&BAL.re.abd&&BAL.re.abd.age)||0;return (E.age||0)>=A||!!E.ill}
/* ONE rule for her and every consort (law 1): may this woman go with him? */
function htOk(p){try{const B=HB();if(!htGo()||!p||(p===S?S.dead:p.alive===false))return false;
 if(p===S?(S.out||(typeof isSrv==="function"&&isSrv())):(p.out||p.coop))return false;
 return (p===S?S.rank:p.rank)>=B.rank&&(p.sung||0)>=B.sung&&((S.year||1)-1)>=B.yrs}catch(e){return false}}
function htScore(p){const B=HB();return (p.sung||0)+(htMom()===p?B.momW:0)}
const key=p=>p===S?"me":p.id;
const byK=k=>k==="me"?S:(rivals||[]).find(v=>v.id===k)||null;
/* his pick (saved): the best score among those who fit and did not refuse; nobody → alone by one roll (aloneP) or he stays */
function htPick(){const R=htEnd();if(!R)return null;if(R.htP!==undefined)return R.htP;if(!htGo()){R.htP=null;return null}
 const no=R.htNo||[];const C=[S].concat(typeof liveRivals==="function"?liveRivals(true):[]).filter(p=>!no.includes(key(p))&&htOk(p));
 const best=C.sort((a,b)=>htScore(b)-htScore(a))[0];R.htFit=C.map(key);
 R.htP=best?key(best):(roll(HB().aloneP)?"alone":null);return R.htP}
function htMe(){return htPick()==="me"}
function vNm(v){try{return `${rkName(v)} ${v.name}`}catch(e){return v.name}}
/* the news + log line (law 3 named result; law 6: the NPC leaves as a real person, dieMk «left», never a death) */
function htNews(h){try{Q.push({t:"Tin trong cung",kind:"news",h:`<p class="past">${typeof when==="function"?when():""}</p><p>${h}</p>`})}catch(e){}try{log(h)}catch(e){}}
function htGoAct(quiet){const R=htEnd();if(!R)return;const k=htPick(),fitMe=(R.htFit||[]).includes("me")&&!(R.htNo||[]).includes("me");
 if(k==="me"||k==null)return;
 if(k==="alone"){const h=`Thái thượng hoàng không ở lại kinh thành, cũng không đưa ai theo: ngài một mình rời cung, đi du ngoạn thiên hạ.${fitMe?" Ngươi đứng trong hàng tiễn đưa; ngài không ngoảnh lại.":""}`;return quiet?log(h):htNews(h)}
 const v=byK(k);if(!v)return;v.alive=false;v.htLeft=1;try{dieMk(v,"left")}catch(e){}
 const mom=htMom()===v;const h=`Thái thượng hoàng không ở lại kinh thành. Ngài nắm tay ${vNm(v)}${mom?", mẹ của tân đế,":""} rời cung, cùng nàng du ngoạn thiên hạ.${fitMe?` Ngài chọn ${v.name}, không chọn ngươi.`:(R.htNo||[]).includes("me")?" Ngươi đã xin ở lại, ngài đưa nàng đi thay.":""}`;
 return quiet?log(h):htNews(h)}
/* she refuses (stays / biệt cung): he picks again among the others, or alone by the same roll (law 1: the same rule for every woman) */
function htRefuse(){const R=htEnd();if(!R||R.htP!=="me")return;R.htNo=(R.htNo||[]).concat("me");R.htP=undefined;htGoAct(true)}
function htOpt(){const ti=htTitle();return {n:"Cùng người du ngoạn thiên hạ",fx:{},x:`thành: rời cung cùng Thái thượng hoàng, đi khắp thiên hạ đến cuối đời (${ti}) · kèm: ${typeof bietHeirMine==="function"&&bietHeirMine()?"bỏ ngôi Hoàng thái hậu và mọi việc triều chính":"bỏ tước Thái phi và mọi chỗ đứng trong hậu cung mới"} · kết thúc kiếp này`/* RV-E2-80: Mất names what she really gives up (Thái phi when her son is not the heir) */,
 go:()=>{setTimeout(()=>{try{if(!S||S.dead||!S.reAsk||!htEnd())return;htClose()}catch(e){console.error("ht close",e)}},0)}}}
function htClose(){const R=htEnd();S.reAsk=null;if(R)R.done=1;const b=htRoad(),ti=htTitle(),line=b&&GE_HT[b]?GE_HT[b][1]:"";
 const pre=typeof reEndPre==="function"?reEndPre():"";
 const t=`${pre}Ngài nắm tay ngươi bước qua cổng Ngọ Môn, không mang theo một chiếc ấn nào.${line?" "+line:""} Mấy mùa xuân sau, người ta còn gặp hai người ở một bến sông xa, cùng ngắm hoa đào nở.`;
 try{const g=store.get("ctm-ght")||{};const gk=b||"_";g[gk]=(g[gk]||0)+1;store.set("ctm-ght",g)}catch(e){}
 return over(`Theo Hoàng thượng · ${ti}`,t,`Cùng Thái thượng hoàng du ngoạn: ${ti}`,true)}
/* hook: at the reign end, before the reign-end card / flow (jnotefix empDieSeq): he decides once; an NPC / alone pick is told now */
(function(){const e0=window.empDieSeq;if(typeof e0!=="function")return;window.empDieSeq=function(ev){try{const R=htEnd();if(R&&!R.ht){R.ht=1;htGoAct(false)}}catch(e){console.error("htGoAct",e)}return e0.apply(this,arguments)}})();
window.htOk=htOk;window.htMe=htMe;window.htPick=htPick;window.htOpt=htOpt;window.htClose=htClose;window.htRefuse=htRefuse;window.htGoAct=htGoAct;window.htTitle=htTitle;window.HT_ART=HT_ART;
})();
