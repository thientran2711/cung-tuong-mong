/* ===== KIT §95.6 kitTalk «NHẬT KÝ ĐỐI THOẠI» — the DIALOGUE LOG of a two-person event (owner OD 30/11 ~12:55Z, canon overwrite of the one-box §102.2 talk
   bubble and of the EV-SPEECH «choices inside the speech box as option rows»; B-KIT-TALK, review/kit-talk-log). Owner (verbatim, the spec): «… những cái mà liên
   quan tới sự kiện mà mấy cái khung mà nó hiện ra vậy nè, mà có cái sự đối thoại giữa hai người á, làm phải hiện hai người ra, người bên trái, người bên phải,
   hiểu không? Người nào nói thì người đó sáng. Rồi á, cái dòng chữ mà trong khung hội thoại á, nó không phải nằm ở dưới mà nó bắt đầu từ ở trên xuống. … Tức là
   sẽ thấy khi nhìn tổng thể cái màn hình là vẫn thấy từng câu luôn, chứ không phải là một khung mà nó thay đổi chữ … Câu đầu tiên người bên trái nói, câu thứ
   hai ở dưới người bên phải nói … Rồi á, sau đó đến lúc mà nó hỏi là tao cần phải làm cái gì á, thì nó hiện ra mấy cái lá bài chọn.»
   ONE part (law 9), every host (the §102 stage of a two-person event; any kitScene layer):
   kitTalk.open(host,{lines,box,at,light,onLine,onEnd}) → T
     lines = [{side:"l"|"r"|"n", who:"<name>", text}]  ("l" = the person on the LEFT speaks, "r" = HER on the right, "n" = narration, centred, nobody lit)
     box   = {x,y,w,h} layer-local px: the log column (between the plaque and the hand); T.place(box) moves it (re-layouts)
     at    = lines already read (a re-rendered frame shows them at once and goes on from there)
     light(side) = the host lights the speaker and dims the other (side null = both lit)
     onEnd() = the last line is typed → the host deals its choices (the «Bàn bài» hand, KIT §101) — no extra tap
   - each line is its OWN bubble, added UNDER the previous one; earlier bubbles STAY (a vertical chat): left speaker's bubble on the left, hers on the right;
   - the line types word by word (kitTypeLine §95: every word a span, hidden until typed → the bubble never reflows); tap / Enter / Space = finish the line,
     the next tap = the next line; the ▸ mark blinks on a finished bubble while lines remain;
   - nothing is ever cut or shrunk: the log column scrolls (newest kept in view); text keeps its font size;
   - calm / reduced motion = whole line at once (kitTypeLine), no slide.
   Geometry knobs KIT_TALK (layout px like KIT_STAGE); speed = BAL.kdlg.msWord (law 4, §95). */
const KIT_TALK={bw:[.84,.80]/* bubble max width share of the log [one page, two pages] */,gap:8,pad:[6,10],slide:180,scroll:240};
function ktalkIp(){try{return kitView().pages===2?1:0}catch(e){return document.documentElement.classList.contains("kv2")?1:0}}
function ktalkStill(){try{return typeof kitHandStill==="function"?kitHandStill():(typeof kscnCalm==="function"&&kscnCalm())}catch(e){return false}}
const kitTalk={open(host,o){o=o||{};const lines=(o.lines||[]).filter(l=>l&&String(l.text||"").trim());const el=document.createElement("div");el.className="ktalk";el.setAttribute("aria-live","polite");
  const T={host,el,lines,i:-1,cur:null,ended:false,dead:false};const ip=ktalkIp();el.style.setProperty("--ktbw",Math.round(KIT_TALK.bw[ip]*100)+"%");el.style.setProperty("--ktgap",KIT_TALK.gap+"px");el.style.setProperty("--ktpad",KIT_TALK.pad[ip]+"px");
  const keep=()=>{try{el.scrollTo({top:el.scrollHeight,behavior:ktalkStill()?"auto":"smooth"})}catch(e){el.scrollTop=el.scrollHeight}};
  /* earlier lines that scrolled up fade out at the top edge (they are there: drag the log to read them) — never a hard cut through a line */
  el.addEventListener("scroll",()=>el.classList.toggle("ktscr",el.scrollTop>2),{passive:true});
  const mark=()=>{el.querySelectorAll(".ktalk-b.ktmore").forEach(b=>b.classList.remove("ktmore"));const b=el.lastElementChild;if(b&&T.cur&&T.cur.done&&T.i<lines.length-1)b.classList.add("ktmore")};
  const bub=(ln,now)=>{const s=ln.side==="r"?"r":ln.side==="n"?"n":"l";const b=document.createElement("div");b.className="ktalk-b ktk-"+s;
   b.__ln=ln;if(s!=="n")whoOf(b);const tx=document.createElement("div");tx.className="ktalk-tx";b.appendChild(tx);el.appendChild(b);
   if(!now&&!ktalkStill())b.animate([{opacity:0,transform:`translateX(${s==="r"?14:s==="l"?-14:0}px) translateY(6px)`},{opacity:1,transform:"none"}],{duration:KIT_TALK.slide,easing:"ease-out"});return tx};
  /* the name: ln.who = text or fn() (the speaker's tag may be filled a moment after the frame opens: a bubble without a name gets it on the next place()) */
  const whoOf=b=>{if(b.querySelector(":scope>.ktalk-who"))return;const ln=b.__ln;let n="";try{n=typeof ln.who==="function"?ln.who():ln.who}catch(e){}n=String(n||"").trim();if(!n)return;const w=document.createElement("div");w.className="ktalk-who";w.textContent=n;b.insertBefore(w,b.firstChild)};
  const lit=ln=>{try{o.light&&o.light(ln?(ln.side==="r"?"r":ln.side==="n"?null:"l"):null)}catch(e){}};
  const end=()=>{if(T.ended)return;T.ended=true;mark();lit(null);try{o.onEnd&&o.onEnd(T)}catch(e){console.error("kitTalk onEnd",e)}};
  const next=()=>{if(T.dead||T.ended)return;if(T.i>=lines.length-1)return end();T.i++;const ln=lines[T.i];lit(ln);try{o.onLine&&o.onLine(T.i,ln)}catch(e){}
   const tx=bub(ln,false);keep();T.cur=kitTypeLine(tx,ln.text,{onDone:()=>{if(T.dead)return;keep();if(T.i>=lines.length-1)end();else mark()}})};
  T.tap=()=>{if(T.dead||T.ended)return false;if(T.cur&&!T.cur.done){T.cur.finish();return true}next();return true};
  T.place=b=>{if(!b)return;el.style.left=Math.round(b.x)+"px";el.style.top=Math.round(b.y)+"px";el.style.width=Math.round(b.w)+"px";el.style.maxHeight=Math.max(60,Math.round(b.h))+"px";T.box=b;el.querySelectorAll(":scope>.ktalk-b:not(.ktk-n)").forEach(whoOf);keep()};
  T.destroy=()=>{T.dead=true;try{T.cur&&T.cur.stop()}catch(e){}el.remove();document.removeEventListener("keydown",T.key)};
  T.key=e=>{if(T.dead||!el.isConnected)return document.removeEventListener("keydown",T.key);if(!/^(Enter| )$/.test(e.key)||T.ended)return;const a=document.activeElement;if(a&&a.matches&&a.matches("input,textarea,select"))return;if(T.tap())e.preventDefault()};
  document.addEventListener("keydown",T.key);
  (host||document.body).appendChild(el);if(o.box)T.place(o.box);
  /* lines already read: shown at once (a re-rendered frame keeps the log), then the next one types */
  const at=Math.max(0,Math.min(o.at|0,lines.length));for(let k=0;k<at;k++){const tx=bub(lines[k],true);kitTypeLine(tx,lines[k].text,{now:true});T.i=k}
  if(at>=lines.length&&lines.length){T.cur={done:true,finish(){},stop(){}};end();keep()}else if(lines.length)next();else end();
  return T}};
(function(){try{const st=document.createElement("style");st.id="kit-talk";st.textContent=`
.ktalk{position:absolute;z-index:6;display:flex;flex-direction:column;gap:var(--ktgap,8px);padding:var(--ktpad,8px);box-sizing:border-box;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;scrollbar-width:thin;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ktalk.ktscr{-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 34px);mask-image:linear-gradient(to bottom,transparent 0,#000 34px)}
.ktalk-b{position:relative;max-width:var(--ktbw,82%);box-sizing:border-box;padding:7px 13px 8px;border-radius:14px;background:#fffaf0f2;border:1px solid #b8901f88;box-shadow:0 2px 8px rgba(0,0,0,.20);color:#3a2616;font-size:1rem;line-height:1.45;flex:0 0 auto}
.ktalk-b.ktk-l{align-self:flex-start;border-top-left-radius:4px}
.ktalk-b.ktk-r{align-self:flex-end;border-top-right-radius:4px;background:#fdf1f1f2;border-color:#b0607088}
.ktalk-b.ktk-n{align-self:center;max-width:92%;background:#f6eedfe6;font-style:italic;text-align:center;border-radius:10px}
.ktalk-who{display:block!important;font-size:.8rem;font-weight:700;color:#8a5a14;margin-bottom:1px;letter-spacing:.01em}
.ktalk-b.ktk-r .ktalk-who{color:#9a3c50;text-align:right}
.ktalk-tx{display:block!important;overflow-wrap:anywhere}
.ktalk-b.ktmore{padding-right:22px}
.ktalk-b.ktmore::after{content:"▸";position:absolute;right:7px;bottom:1px;font-size:.85rem;color:#9a6a1c;animation:kstg-blink 1.1s ease-in-out infinite alternate}
@media (prefers-reduced-motion:reduce){.ktalk-b.ktmore::after{animation:none}}`;document.head.appendChild(st)}catch(e){}})();
window.kitTalk=kitTalk;window.KIT_TALK=KIT_TALK;
/* KIT PAGE §95.6: opens the REAL two-person talk frame (Lời nhờ, a consort asks her for help: §102 stage, two figures, the log, then the «Bàn bài» hand) with a five-line script */
function ktalkSample(){try{if(typeof S==="undefined"||!S||typeof liveRivals!=="function")return;const v=liveRivals().find(r=>r.alive&&!r.out);if(!v)return;Q.length=0;pushDil(mkP("rcvHelp",{a:v.id}),"Lời nhờ");if(!Q[0])return;
 Q[0].talkLines=[{who:"sp",text:"Muội muội, đêm qua ta mất ngủ cả đêm. Lệnh bà Hoàng hậu giao ta chép kinh Phật trước lễ Vu Lan, mà tay ta đau chẳng cầm nổi bút."},{who:"me",text:"Tỷ tỷ đừng lo lắng quá. Tỷ cứ nói rõ, muội giúp được gì thì giúp."},
  {who:"sp",text:"Nếu muội chịu chép thay ta vài quyển, ta xin ghi ơn muội suốt đời. Nhưng chuyện này mà lộ ra thì cả hai ta đều mang tội khi quân."},{who:"me",text:"Chuyện này hệ trọng, để muội nghĩ cho kỹ đã."},{who:"sp",text:"Muội tính sao?"}];showModal()}catch(e){console.error("ktalkSample",e)}}
try{if(typeof KIT_SAMPLES!=="undefined")KIT_SAMPLES.push({id:"§95.6",title:"kitTalk · nhật ký đối thoại (từng câu một bong bóng, trái / phải, câu cũ còn nguyên) + Bàn bài trong cùng cảnh",where:"mọi sự kiện có đối thoại hai người (khung sân khấu §102 «talk», cảnh thoại jdlgs qua <code>kitDialogue.play(Sc,{log:true})</code>)",
 html:()=>{const ok=typeof S!=="undefined"&&S&&typeof liveRivals==="function";return `<div class="kitpg-row"><button type="button" class="kbtn alt" onclick="ktalkSample()"${ok?"":" disabled"}>Mở: Lời nhờ (thoại rồi Bàn bài)</button></div>`+(ok?"":kitFacts(["Vào một kiếp rồi mở lại trang mẫu để xem cảnh."],{group:false}))}})}catch(e){}
window.ktalkSample=ktalkSample;
