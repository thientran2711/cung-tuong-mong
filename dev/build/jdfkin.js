/* ===== jdfkin — NO-BTN part 2 (MAIN 206, 29/11; owner OD 29/11 ~20:00Z iPad «không có nút gì vậy»; laws 1 + 6b; REUSE ONLY, no new act)
   On the place stage, another consort's thân tín maid («mm:N», v.maid) and another consort's child had NO act (j95.js:672 «no orders to them»):
   the person card / focus view / ring showed nothing. Their card now carries the EXISTING Hậu cung acts of their mistress v that are ABOUT them:
   - her thân tín maid: BAL.df.kinMaid (Mua chuộc cung nữ / Sai cung nữ thân tín lấy lòng — j8 / jecon acts whose target is v.maid, jrcv);
   - her child: every ACT with kid:1 (Phá việc học, Hạ độc con nàng, Đẩy con nàng xuống hồ, Vu con nàng trù ẻo, Xin bế con nàng về nuôi), narrowed to
     THIS child for the lock, the card line and the run (kidsOf(v) = [child] — the j51 way), so the act lands on the child she tapped.
   The buttons are v's OWN consort-card buttons (j15 rvGroups: same line, odds word, cost, lock reason; a locked child act is hidden there, kept so),
   filtered to those keys; same j61 name lock (an unnamed mistress: no act, as doAct), same WHERE (BAL.df.palace keys only at v's palace, ACT-MOVE).
   ONE source: the stage card (popCard) → the old pop-up, the focus view (jdf dfActs reads the card) and the ring all show them; a tap runs doAct(ri,k)
   narrowed to the child. Away from v's palace with nothing else to do, the card offers v's own «Ghé cung» (j21 visitBtn, as jamove gives other
   houses' servants). NPCs already run these acts against HER maid / children (ACT two-way, law 1).
   Not covered (no act exists in the game for them): the Quản sự of Tân Giả khố / Ngự thiện phòng, the Sư cô of Phật đường → kit line (jdfv DF_NONE). */
(function(){
 function kinOf(p){try{if(!p||typeof rivals==="undefined")return null;
  if(p.kind==="npc"&&typeof p.lid==="string"&&p.lid.indexOf("mm:")===0&&p.lid!=="mm:me"){const v=RV(+p.lid.slice(3));return v&&v.alive&&!v.out&&v.maid?{v,maid:v.maid}:null}
  if(p.kind==="kid"&&p.ref&&!(S.kids||[]).includes(p.ref)){const v=rivals.find(x=>x&&(x.kids||[]).includes(p.ref));return v&&v.alive&&!v.out?{v,kid:p.ref}:null}}catch(e){}return null}
 /* the child acts read kidsOf / sonsOf / tKid (j8): narrowed to the tapped child while the lock, the card line or the act runs */
 function only(K,fn){if(!K||!K.kid)return fn();const k0=kidsOf,v=K.v,kid=K.kid;kidsOf=function(p){return p===v?(kid.alive?[kid]:[]):k0.apply(this,arguments)};try{return fn()}finally{kidsOf=k0}}
 function keys(K){if(K.maid)return((BAL.df&&BAL.df.kinMaid)||[]).filter(k=>ACT[k]);return Object.keys(ACT).filter(k=>ACT[k]&&ACT[k].kid)}
 function atPal(v){try{return typeof palaceOf==="function"&&S.place===palaceOf(v)}catch(e){return false}}
 const KW=new Map();let kwN=0;
 /* her mistress's own card buttons for these keys (j15 rvGroups b(): data-r / data-a), stamped data-kin → the tap below narrows the run */
 function kinBtns(K){const ri=rivals.indexOf(K.v);if(ri<0||typeof rvGroups!=="function")return[];try{if(typeof k61Named==="function"&&!k61Named(K.v))return[]}catch(e){return[]}
  const pal=(BAL.df&&BAL.df.palace)||[],want=keys(K).filter(k=>!pal.includes(k)||atPal(K.v));if(!want.length)return[];
  let G=[];const raw=typeof DOORC==="object"&&DOORC;if(raw)raw.raw++;/* the raw consort-card buttons, as jdf doorCardAll reads them (the DOOR layer would fold them into doors) */try{G=only(K,()=>rvGroups(K.v,ri))}catch(e){console.error("dfkin card",e);return[]}finally{if(raw)raw.raw--}
  if(KW.size>200)KW.clear();const id=String(++kwN);KW.set(id,K);const out=[];
  for(const [,L] of G)for(const h of L||[]){const m=/data-a="([^"]+)"/.exec(String(h||""));if(m&&want.includes(m[1]))out.push(String(h).replace(/data-r="/,`data-kin="${id}" data-r="`))}
  return want.map(k=>out.find(h=>h.indexOf(`data-a="${k}"`)>=0)).filter(Boolean)}
 if(typeof popCard==="function"&&typeof pcard==="function"){const c0=popCard;popCard=function(p,i){const K=kinOf(p);if(!K)return c0.apply(this,arguments);
   let B=[],go="";try{B=kinBtns(K)}catch(e){console.error("dfkin",e)}
   try{if(!atPal(K.v)&&typeof visitBtn==="function"){const h=visitBtn(K.v);go=h&&typeof amRetitle==="function"?amRetitle(h,"Ghé cung"):h}}catch(e){}
   if(!B.length&&!go)return c0.apply(this,arguments);
   const pc0=pcard;pcard=function(o){try{if(o&&Array.isArray(o.groups)&&!o.groups.some(g=>g&&(g[1]||[]).some(Boolean)))o=Object.assign({},o,{groups:[["",B.length?B:[go]]]})}catch(e){}return pc0.apply(this,arguments)};
   try{return c0.apply(this,arguments)}finally{pcard=pc0}};window.popCard=popCard}
 /* the tap: the same doAct the consort card runs (j6 data-r / data-a), narrowed to the child; first in line so the plain handler does not run it un-narrowed */
 window.addEventListener("click",e=>{try{const b=e.target.closest&&e.target.closest("[data-kin][data-a]");if(!b)return;e.stopPropagation();e.preventDefault();if(b.disabled||!S||S.dead||Q.length)return;
   const K=KW.get(b.dataset.kin);if(!K)return;const ri=rivals.indexOf(K.v);if(ri<0)return;only(K,()=>doAct(ri,b.dataset.a));try{render()}catch(x){}}catch(x){console.error("dfkin tap",x)}},true);
 window.dfKinOf=kinOf;
})();
