/* ================= jendrev: K-END-REVEAL · kitEndReveal — THE ENDING REVEAL (KIT §91.8; owner OD 02/12 ~13:35Z, restates OD 21/11 ~04:00Z + OD 01/12 ~21:20Z END-DIR-ART) =================
   Owner (verbatim, 02/12 ~13:35Z): "Lại cái màn kết là như thế nào? Mày chỉ gửi cho tao là cái sự lựa chọn của cái hồi kết, nhưng mà cuối cùng khi mà tao chọn xong
   cái hồi kết nó là cái kết như thế nào, nó có ý tao là nó phải là có một cái hình tranh vẽ đẹp hay như thế nào đó để cho cái hồi kết của cái game của mình nó có một
   cái sự mãn nguyện hay như thế nào đó. Mày đưa cho tao cái hồi kết nhưng mà nó thực chất nó chưa phải là hồi kết."
   ONE kit part, played ONCE right after an ending is decided and BEFORE the summary card («Một kiếp nhìn lại», the §91 end card):
     kitEndReveal({dir, title, line, kind, pic, end, onDone})
       dir   = the ending's DIRECTION key (BAL.endc.dir: giu giữ phận · quyen nắm quyền · roi rời cung · theo theo người · ht theo Hoàng thượng · tu mệnh tận / lãnh cung;
               also mat = mất when that table lists it; an unknown key → the tone gradient, never a code-drawn picture)
       title = the ending title, e.g. «Đại kết cục · Nữ đế hiền minh» (the part before « · » is the small kicker line, the rest the big gold name) — the CALLER reads it
               from its own table (endName / BAL.endc / the catalogue), the kit types no words of its own except the button
       line  = ONE epilogue line (plain text) · kind = optional kicker when the title has no « · » · pic = optional explicit picture (mock / special)
       end   = the button words (default «Một kiếp nhìn lại») · onDone = called when the reveal closes (the caller's summary card shows next)
   What it shows (a kmStage scene, KIT §81 / §81b / §81c — no new overlay system): the direction's painting covers the WHOLE screen (kitFullPicHTML: Fold portrait =
   the -port painting, iPad landscape = the -land one when Foreman C lists `end-dir-<dir>-port|land` in img/INFO.json; until then the single picture chain below,
   object-fit:cover with the focus kept high so the sky / roof line stays), slow fade-in + slight zoom, then the gold title + the epilogue line on the bottom shade,
   then ONE kit button (§81 kitSceneEnd). A tap during the entrance skips to the final frame; on the final frame a tap anywhere or the button closes it.
   Picture chain (first that exists on the CDN index KIT_CDNHAVE; a load error steps to the next): (1) BAL.endc.dir[dir].next (C's END-DIR-ART single file)
   (2) BAL.endc.dir[dir].bg (3) KIT_END.rev.fb[dir] → img/end-bg-<type>.webp (LIVE §91 backgrounds; used while BAL.endc is not on LIVE) (4) the tone gradient.
   The end card under it waits: the scene is a kend job (jumps the END CARD HOLD queue) and body.kbh-endrev hides #modal.end / #modal.kes while it plays
   (same rule as the death ink, KIT_BODYHAS in jvfrz). Sound: one soft cue (KIT_END.rev.cue by tone, kitSfx) — the ending music itself is §96 (end-grand / end).
   Reduced motion / «Hiệu ứng: Gọn» (kmReduced) = the final frame at once, no zoom. Bots / quiet / no screen (kmOn false) = onDone at once.
   Numbers: none (law 4). Words: VANPHONG cổ trang, no digits / %. Test: node dev/test/kit-end-reveal.js (Fold + iPad, 3 directions). ===== */
(function(){
const KE=window.KIT_END||(window.KIT_END={});
KE.rev={
 /* LIVE placeholders by direction (the same pairing as BAL.endc.dir[*].bg on review/e2-n22-endcard-3): replaced by BAL.endc as soon as it is on LIVE */
 fb:{giu:"grand",quyen:"throne",roi:"leave",theo:"rare",ht:"fate",tu:"death",mat:"death"},
 mourn:["tu","mat"],
 cue:{fest:"rite",mourn:"death"},
 end:"Một kiếp nhìn lại",
 fx:{x:50,y:34},
 log:[]};
const esc=s=>String(s==null?"":s).replace(/<[^>]+>/g,"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])).trim();
const rel=s=>String(s||"").replace(/^.*?(?=img\/)/,"");
function revRow(d){try{const B=typeof BAL!=="undefined"&&BAL.endc&&BAL.endc.dir;return B&&B[d]||null}catch(e){return null}}
function revHave(s){try{if(typeof KIT_CDNHAVE!=="undefined"&&KIT_CDNHAVE)return KIT_CDNHAVE.has(rel(s))}catch(e){}return null}
/* the picture candidates of a direction, best first (dup-free, only files the CDN index has when the index is known) */
function kitEndRevealPics(d,pic){const r=revRow(d)||{},L=[];const add=s=>{if(s&&!L.includes(s))L.push(s)};
 add(pic);add(r.next);add(r.bg);if(KE.rev.fb[d]&&typeof KE.bg==="function")add(KE.bg(KE.rev.fb[d]));
 const known=L.filter(s=>revHave(s)!==false);return known.length?known:L}
window.kitEndRevealPics=kitEndRevealPics;
function kitEndRevealTone(d){return KE.rev.mourn.includes(d)?"mourn":"fest"}
window.kitEndRevealTone=kitEndRevealTone;
function kitEndReveal(o){o=o||{};const d=String(o.dir||"");const done=()=>{try{o.onDone&&o.onDone()}catch(e){console.error(e)}};
 KE.rev.log.push(d);if(KE.rev.log.length>20)KE.rev.log.shift();
 if(typeof kmStage!=="function"||typeof kmPush!=="function"||window.__bot||(typeof quiet!=="undefined"&&quiet&&!o.force)||(typeof kmOn==="function"&&!kmOn()&&!o.force)){done();return false}
 const tone=kitEndRevealTone(d),P=kitEndRevealPics(d,o.pic);
 const T=esc(o.title),cut=T.indexOf(" · ");const kick=cut>0?T.slice(0,cut):esc(o.kind||"");const name=cut>0?T.slice(cut+3):T;const line=esc(o.line);
 const html=kitFullPicHTML({key:"end-dir-"+d,fb:P[0]||"",mode:"cover",cls:"kerv-pic km-loop",fx:KE.rev.fx.x,fy:KE.rev.fx.y})+
  `<div class="kerv-cap">${kick?`<small class="kerv-kick">${kick}</small>`:""}${name?`<b class="kerv-ti">${name}</b>`:""}<i class="kerv-rule" aria-hidden="true"></i>${line?`<p class="kerv-line">${line}</p>`:""}</div>`;
 const job=fin=>{let st=null;const close=()=>{fin();done()};
  try{st=kmStage(`km-full km-endrev kerv-${tone} kerv-d-${d||"x"}`,html,{dur:2000,end:o.end||KE.rev.end,onEnd:close})}catch(e){console.error("kerv",e);close();return}
  const ov=st.ov;ov.setAttribute("aria-label",T||"Kết cục");
  /* a picture that fails steps down the chain; none left = the tone gradient (no <img>) */
  const im=ov.querySelector(".kfull-img");if(im&&!ov.querySelector(".kfull.kfull-art")){let i=0;im.onerror=()=>{i++;if(P[i])im.src=P[i];else{im.remove();ov.classList.add("kerv-nopic")}}}
  if(!im)ov.classList.add("kerv-nopic");
  /* the final frame: a tap anywhere closes it (the §81 button stays, same close) */
  ov.addEventListener("click",e=>{if(st.phase===1&&!e.target.closest("[data-km-close]")){e.stopImmediatePropagation();st.close()}},true);
  try{if(typeof kitSfx==="function"&&KE.rev.cue[tone])kitSfx(KE.rev.cue[tone],{at:ov.classList.contains("km-red")?0:250})}catch(e){}};
 job.kend=1;kmPush(job);return true}
window.kitEndReveal=kitEndReveal;
const css=`
.kmov.km-endrev{background:#0d0907;cursor:pointer;container-type:size}
.kmov.km-endrev>.kmst{position:absolute;inset:0;max-width:none;max-height:none;display:block}
.km-endrev .kerv-pic{animation:kervIn calc(1.2s*var(--pace,1)) ease-out both,kervZoom calc(9s*var(--pace,1)) cubic-bezier(.2,.6,.3,1) both;transform-origin:50% 40%}
.km-endrev.kerv-nopic .kerv-pic,.km-endrev .kerv-pic:not(:has(img)){background:radial-gradient(ellipse at 50% 35%,var(--kerv-g1) 0,var(--kerv-g2) 70%)}
.km-endrev.kerv-fest{--kerv-g1:#7a2a16;--kerv-g2:#2a0d08;--kerv-gold1:#fff1c4;--kerv-gold2:#e9bf5a;--kerv-gold3:#a8741c}
.km-endrev.kerv-mourn{--kerv-g1:#4a4a52;--kerv-g2:#141418;--kerv-gold1:#fbf7ee;--kerv-gold2:#e2d3ab;--kerv-gold3:#8f8670}
.km-endrev.kerv-mourn .kerv-pic>img{filter:saturate(.7) brightness(.92)}
.km-endrev .kerv-pic>.kfull-shade{background:linear-gradient(180deg,rgba(10,6,4,.35) 0,rgba(10,6,4,0) 22%,rgba(10,6,4,0) 42%,rgba(10,6,4,.62) 66%,rgba(10,6,4,.86) 100%)}
.km-endrev .kerv-cap{position:absolute;left:0;right:0;bottom:calc(var(--kmend-room) + clamp(14px,3.2cqh,36px));z-index:4;box-sizing:border-box;padding:0 max(16px,5cqw);
 display:flex;flex-direction:column;align-items:center;text-align:center;gap:clamp(4px,1cqh,10px);pointer-events:none}
.km-endrev .kerv-kick{font-family:var(--display);font-size:clamp(.86rem,2.3cqmin,1.15rem);letter-spacing:.18em;color:var(--kerv-gold2);text-shadow:0 1px 3px #000c;animation:kervUp calc(.8s*var(--pace,1)) ease-out calc(.5s*var(--pace,1)) both}
.km-endrev .kerv-ti{display:block;max-width:min(92cqw,900px);font-family:var(--display);font-weight:700;font-style:italic;font-size:clamp(1.9rem,6.4cqmin,3.4rem);line-height:1.18;letter-spacing:.03em;
 white-space:normal;text-wrap:balance;overflow-wrap:normal;word-break:keep-all;
 background:linear-gradient(180deg,var(--kerv-gold1) 0,var(--kerv-gold2) 55%,var(--kerv-gold3) 100%);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;
 filter:drop-shadow(0 2px 2px rgba(0,0,0,.85)) drop-shadow(0 0 14px rgba(233,191,90,.35));animation:kervUp calc(.9s*var(--pace,1)) ease-out calc(.7s*var(--pace,1)) both}
.km-endrev.kerv-mourn .kerv-ti{filter:drop-shadow(0 2px 2px rgba(0,0,0,.85)) drop-shadow(0 0 12px rgba(255,255,255,.18))}
.km-endrev .kerv-rule{display:block;width:min(46cqw,320px);height:1px;background:linear-gradient(90deg,transparent,var(--kerv-gold2),transparent);opacity:.85;animation:kervIn calc(.8s*var(--pace,1)) ease-out calc(1s*var(--pace,1)) both}
.km-endrev .kerv-line{margin:0;max-width:min(88cqw,720px);font-size:clamp(.98rem,2.6cqmin,1.3rem);line-height:1.5;color:#f8efdc;text-shadow:0 1px 4px #000e,0 0 10px #000a;text-wrap:balance;
 animation:kervUp calc(.8s*var(--pace,1)) ease-out calc(1.2s*var(--pace,1)) both}
.km-endrev .kmhint{z-index:5}
@keyframes kervIn{from{opacity:0}to{opacity:1}}
@keyframes kervZoom{from{transform:scale(1)}to{transform:scale(1.07)}}
@keyframes kervUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.km-endrev.km-red .kerv-pic,.km-endrev.km-red .kerv-cap *{animation:none!important;transform:none}
@media (prefers-reduced-motion:reduce){.km-endrev .kerv-pic,.km-endrev .kerv-cap *{animation:none!important;transform:none}}
/* the end card waits, unseen, under the reveal (same rule as the death ink, KIT_BODYHAS endrev) */
body.kbh-endrev.kbh-endrev.kbh-endrev :is(#modal.end,#modal.kes){visibility:hidden}
`;
try{const s=document.createElement("style");s.id="kerv-css";s.textContent=css;document.head.appendChild(s)}catch(e){}
/* KIT page sample §91.8 + the dev mock (3 directions) */
window.kervSample=function(d){const M={quyen:["Đại kết cục · Nữ đế hiền minh","Bốn bể thanh bình, sử sách lưu danh một đời hiền minh."],
  roi:["Kết cục · Mây trắng cố hương","Rời bỏ chốn cung son về lại quê xưa, sớm hôm bên ruộng dâu, lòng an như nước lặng."],
  tu:["Kết cục · Hương tiêu ngọc vẫn","Đèn tắt hương tàn, chốn thâm cung chỉ còn lại một tiếng thở dài."],
  giu:["Đại kết cục · Hiền tướng hậu cung","Một đời giữ trọn phận mình, hậu cung nhắc tên nàng bằng lòng kính trọng."],
  theo:["Kết cục · Bỏ gấm theo tình","Theo người mình thương, nửa đời sau gió mát trăng thanh."],
  ht:["Đại kết cục · Rồng phượng sum vầy","Theo Hoàng thượng đến cuối đời, tình quân thần hóa tình phu thê."]};
 const k=M[d]?d:"quyen";return kitEndReveal({dir:k,title:M[k][0],line:M[k][1],force:1,onDone:()=>{try{if(typeof kesSample==="function")kesSample(k==="tu"?"death":"grand")}catch(e){}}})};
try{if(typeof KIT_SAMPLES!=="undefined")KIT_SAMPLES.push({id:"§91.8",title:"kitEndReveal · màn tranh kết cục (trước thẻ Một kiếp nhìn lại)",where:"sau khi chọn Hồi kết: tranh lớn theo hướng kết, tên kết cục chữ vàng, một dòng hậu truyện, chạm → thẻ tổng kết",
 html:()=>`<div class="kpnote">Hướng: ${Object.keys(KE.rev.fb).join(" · ")} · <button type="button" class="kbtn" onclick="kervSample('quyen')">Nắm quyền</button> <button type="button" class="kbtn" onclick="kervSample('roi')">Rời cung</button> <button type="button" class="kbtn" onclick="kervSample('tu')">Mệnh tận</button></div>`})}catch(e){}
})();
