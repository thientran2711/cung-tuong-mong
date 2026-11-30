/* ===== KIT §95.6 kitTalk «HAI KHUNG THOẠI» — the ONE dialogue layout of a two-person event (owner OD 30/11 ~12:55Z row, point (2) CANON OVERWRITE 30/11 ~14:45Z;
   B-KIT-TALK, review/kit-talk-log). Owner (verbatim, the spec): «… mình sẽ dùng một cái khung, tức là gọi là cái layout chung á, cho cái chuyện đối thoại là như thế nào.
   Tức là bên trái là người, bên phải là tôi, đúng không? Cái khung ở trên á, khung mà hội thoại ở trên là của cái người bên trái, khung hội thoại ở dưới là của người bên
   phải. Mình không có cần xếp hàng nó từng cái khung mà trên theo hàng dọc là 1, 2, 3, 4, 5, 6, 7, 8 cái khung nói chuyện nó không cần. Chỉ cần duy nhất 2 cái khung hội
   thoại cho người bên trái và người bên phải. … Người nào nói chuyện thì người đó sáng, thì cái khung nói chuyện của người đó cũng sáng luôn. … cái câu của cái người đó nói
   sẽ chạy ở trên cái khung của chính người đó … Tức là mình xuất hiện một câu mới … ở dưới góc bên phải hay là cái góc nào đó sẽ có một cái dòng gọi là xem thêm hoặc là xem
   chi tiết. Thì khi mình bấm vào là mình sẽ thấy toàn bộ những cái câu mà người này đã nói … khi mà mình không bấm vào, nó chỉ hiện tại ở ngoài, chỉ có một cái câu hiện tại
   người đó nói thôi».
   ONE part (law 9), every host (the §102 stage of a two-person event; any kitScene layer through kitDialogue.play(Sc,{log:true})):
   kitTalk.open(host,{lines,box,at,light,onLine,onEnd}) → T {tap(), place(box), destroy(), full(), i, ended}
     lines = [{side:"l"|"r"|"n", who:text|fn, text}]  ("l" = the person on the LEFT, "r" = the person on the RIGHT (her, or the second of two others), "n" = narration)
     box   = {x,y,w,h} layer px: the room for the two boxes (between the plaque / faces and the hand); T.place(box) re-lays
     at    = lines already read (a re-rendered frame shows each box's last line at once and goes on)
     light(side) = the host lights the speaker's figure and dims the other (null = both lit)
     onEnd() = the last line is typed → the host deals its choices («Bàn bài» hand, KIT §101) — no extra tap
   - EXACTLY TWO speech boxes: TOP = the left person (`.ktalk-sb.ktk-l`), BOTTOM = the right person (`.ktk-r`); a box appears with its person's first line;
   - a new line types out (kitTypeLine §95, word by word, the box never reflows) INSIDE its speaker's own box, REPLACING that box's previous line; the speaker's box is LIT,
     the other box dimmed (`.ktoff`) like its figure; narration (side "n") types in the top box without a name, both lit;
   - «Xem thêm» (kit link) in the bottom-right corner opens the WHOLE scene log (every line in order, the left person's on the left, the right person's on the right) in a kit
     dialog box (§93.3 kitDlgBox, kit ✕ kitXAdd); closing it goes back to the same line;
   - tap / Enter / Space = finish the typing line, the next tap = the next line («▸» while more remain); nothing is cut or shrunk (a long line scrolls inside its box);
   - calm / reduced motion = whole line at once. Geometry knobs KIT_TALK (layout px like KIT_STAGE); speed = BAL.kdlg.msWord (§95, law 4). */
const KIT_TALK={bw:[.94,.86]/* box width share of the room [one page, two pages] */,gap:10,minH:64/* the least a dimmed box keeps when the speaker needs the room (its label + a line) */,dim:.68/* opacity of the box of the one NOT speaking (still readable) */,fade:200};
function ktalkIp(){try{return kitView().pages===2?1:0}catch(e){return document.documentElement.classList.contains("kv2")?1:0}}
function ktalkStill(){try{return typeof kitHandStill==="function"?kitHandStill():(typeof kscnCalm==="function"&&kscnCalm())}catch(e){return false}}
/* the speaker label = THE ONE kit rank + name entry (KIT 48.6 kitRankName → kitNameRank, OD L2429; keeper B-KIT-ROWS-5 15:55Z (5)): who = a person object
   (rank + name from kszRankName, so the §61 name veil «???» holds) | {rank,name,col,me} parts | a plain name (no rank known) | a function giving one of these */
function ktalkWhoParts(ln){let v=null;try{v=typeof ln.who==="function"?ln.who():ln.who}catch(e){}if(v==null||v==="")return null;
 if(typeof v==="object"){const parts=typeof v.rank==="string"&&!v.src&&!v.kind&&v.id==null&&!(typeof S!=="undefined"&&v===S);if(!parts){let p=v;try{if(typeof kitWhoPerson==="function")p=kitWhoPerson(v)}catch(e){}
   if(p&&typeof kszRankName==="function"&&(p.name||p.nm||(typeof S!=="undefined"&&p===S))){const rn=kszRankName(p);let col="";try{col=kitPersonCol(p)}catch(e){}return {rank:rn[0]||"",name:rn[1]||"",col,me:typeof S!=="undefined"&&p===S}}
   const n=String(v.nm||v.name||"").trim();return n?{rank:"",name:n}:null}
  return v.name||v.rank?{rank:v.rank||"",name:v.name||"",col:v.col,me:v.me}:null}
 const n=String(v).trim();return n?{rank:"",name:n}:null}
function ktalkWho(ln){const q=ktalkWhoParts(ln);return q?[q.rank,q.name].filter(Boolean).join(" "):""}
function ktalkWhoH(ln,line){const q=ktalkWhoParts(ln);if(!q)return"";try{if(typeof kitRankName==="function")return kitRankName(null,{form:line?"line":"",parts:q})}catch(e){}return ""}
function ktalkWhoSet(w,ln,line){const h=ln.side==="n"?"":ktalkWhoH(ln,line);w.innerHTML=h;w.hidden=!h;return !!h}
const kitTalk={open(host,o){o=o||{};const lines=(o.lines||[]).filter(l=>l&&String(l.text||"").trim()).map(l=>Object.assign({},l,{side:l.side==="r"?"r":l.side==="n"?"n":"l"}));
  const el=document.createElement("div");el.className="ktalk";el.setAttribute("aria-live","polite");const ip=ktalkIp();
  const T={host,el,lines,i:-1,cur:null,ended:false,dead:false};
  const mk=s=>{const b=document.createElement("div");b.className="ktalk-sb ktk-"+s;b.hidden=true;const w=document.createElement("div");w.className="ktalk-who";const tx=document.createElement("div");tx.className="ktalk-tx";b.append(w,tx);el.appendChild(b);return b};
  const B={l:mk("l"),r:mk("r")};
  const more=document.createElement("button");more.type="button";more.className="lnk ktalk-xt";more.textContent="Xem thêm";more.hidden=true;
  more.addEventListener("click",e=>{e.stopPropagation();T.full()});
  const boxOf=ln=>ln.side==="r"?B.r:B.l;
  /* K-TALK-TAG: the host knows which box shows a NAME now (data-ktalk-l / data-ktalk-r) — a figure tag of the host steps aside only while its box names that person */
  T.named=()=>{try{[["l",B.l],["r",B.r]].forEach(([k,x])=>{const w=x.querySelector(":scope>.ktalk-who");const on=!x.hidden&&w&&!w.hidden;if(on)host.setAttribute("data-ktalk-"+k,"1");else host.removeAttribute("data-ktalk-"+k)})}catch(e){}};
  const show=(ln,now)=>{const b=boxOf(ln);b.hidden=false;b.classList.toggle("ktnar",ln.side==="n");const w=b.querySelector(":scope>.ktalk-who"),tx=b.querySelector(":scope>.ktalk-tx");
   ktalkWhoSet(w,ln);b.__ln=ln;T.named();
   /* lit = the speaker's box; the other dimmed (narration: both lit) */
   B.l.classList.toggle("ktoff",ln.side==="r");B.r.classList.toggle("ktoff",ln.side!=="r"&&ln.side!=="n");
   if(!now&&!ktalkStill())b.animate([{opacity:.35},{opacity:1}],{duration:KIT_TALK.fade,easing:"ease-out"});
   /* «Xem thêm» in the bottom-right corner of the lower box on screen, once there is something earlier to read */
   const h2=!B.r.hidden?B.r:B.l;if(more.parentNode!==h2)h2.appendChild(more);more.hidden=T.i<1;T.fit();return tx};
  const mark=()=>{[B.l,B.r].forEach(b=>b.classList.remove("ktmore"));const b=T.i>=0?boxOf(lines[T.i]):null;if(b&&T.cur&&T.cur.done&&T.i<lines.length-1)b.classList.add("ktmore")};
  const lit=ln=>{try{o.light&&o.light(ln?(ln.side==="n"?null:ln.side):null)}catch(e){}};
  const end=()=>{if(T.ended)return;T.ended=true;mark();try{o.onEnd&&o.onEnd(T)}catch(e){console.error("kitTalk onEnd",e)}};
  const next=()=>{if(T.dead||T.ended)return;if(T.i>=lines.length-1)return end();T.i++;const ln=lines[T.i];lit(ln);try{o.onLine&&o.onLine(T.i,ln)}catch(e){}
   const tx=show(ln,false);T.cur=kitTypeLine(tx,ln.text,{onDone:()=>{if(T.dead)return;if(T.i>=lines.length-1)end();else mark()}});mark();T.fit()};
  T.tap=()=>{if(T.dead||T.ended||T.fullOn)return false;if(T.cur&&!T.cur.done){T.cur.finish();return true}next();return true};
  /* the room is shared by need, not cut in two halves: the SPEAKER's box takes its whole line (up to the room less a dimmed sliver of the other), the other box the rest
     (a short room on iPad between the plaque and the hand: before, the half cap hid «Xem thêm» and cut the line); label + «Xem thêm» never scroll away (only the text scrolls) */
  T.fit=()=>{const b=T.box;if(!b)return;const g=KIT_TALK.gap,H=Math.max(112,b.h),mn=KIT_TALK.minH;const nat=x=>{if(x.hidden)return 0;const m=x.style.maxHeight;x.style.maxHeight="none";const h=x.offsetHeight;x.style.maxHeight=m;return h};
   const nl=nat(B.l),nr=nat(B.r);if(nl+nr+g<=H){B.l.style.maxHeight=B.r.style.maxHeight=H+"px";return}
   const cur=T.i>=0&&lines[T.i]&&lines[T.i].side==="r"?"r":"l",a=cur==="r"?B.r:B.l,o2=cur==="r"?B.l:B.r,na=cur==="r"?nr:nl,no=cur==="r"?nl:nr;
   const ha=Math.min(na,H-g-(no?Math.min(no,mn):0));a.style.maxHeight=ha+"px";o2.style.maxHeight=Math.max(Math.min(no,mn),H-g-ha)+"px"};
  T.place=b=>{if(!b)return;T.box=b;const w=Math.round(b.w*KIT_TALK.bw[ip]),half=Math.max(56,Math.floor((b.h-KIT_TALK.gap)/2));
   Object.assign(B.l.style,{left:Math.round(b.x)+"px",top:Math.round(b.y)+"px",width:w+"px",maxHeight:half+"px"});
   Object.assign(B.r.style,{left:Math.round(b.x+b.w-w)+"px",bottom:Math.round((host.clientHeight||0)-(b.y+b.h))+"px",width:w+"px",maxHeight:half+"px"});T.fit();
   [B.l,B.r].forEach(x=>{const wv=x.querySelector(":scope>.ktalk-who");if(x.__ln&&x.__ln.side!=="n"&&!wv.textContent.trim())ktalkWhoSet(wv,x.__ln)});T.named()};
  /* the whole scene log (owner: «xem thêm … thấy toàn bộ những cái câu»): a kit dialog box over the scene, kit ✕ */
  T.full=()=>{if(T.dead||T.fullOn||typeof kitDlgBox!=="function")return;const lg=document.createElement("div");lg.className="ktalk-log";
   lines.slice(0,T.i+1).forEach(ln=>{const b=document.createElement("div");b.className="ktalk-b ktk-"+ln.side;{const w=document.createElement("div");w.className="ktalk-who";if(ktalkWhoSet(w,ln,true))b.appendChild(w)}const tx=document.createElement("div");tx.className="ktalk-tx";tx.textContent=ln.text;b.appendChild(tx);lg.appendChild(b)});
   const W=host.clientWidth||600,H=host.clientHeight||600,bw=Math.min(W-16,ip?620:W-16),pos={x:Math.round((W-bw)/2),y:Math.round(H*.06),w:bw};/* height = its lines, at most the room (the log scrolls inside) */
   const box=kitDlgBox(host,"Những lời đã nói",[lg],pos,null,{kind:"notice",noSeal:true});box.classList.add("ktalk-full");T.fullOn=box;box.style.maxHeight=Math.round(H*.88)+"px";box.style.display="flex";box.style.flexDirection="column";lg.style.minHeight="0";lg.style.flex="1 1 auto";{const col=lg.parentElement;if(col){col.style.minHeight="0";col.style.overflowY="auto"}}box.style.left=Math.round(Math.max(8,(W-box.offsetWidth)/2))+"px";/* centred on its REAL width (the kit box may cap it) */
   const close=()=>{try{box.remove()}catch(e){}if(host.boxes)host.boxes=host.boxes.filter(x=>x!==box);T.fullOn=null};
   /* the kit ✕ (kitXHTML) with its own data-kitx: kitCloseSync clears every data-kitx="panel" ✕ of an event frame that has no closer, never this one */
   try{const h=box.querySelector(":scope>.kph");if(h&&typeof kitXHTML==="function"){h.insertAdjacentHTML("beforeend",kitXHTML('data-kitx="talklog"'));const x=h.lastElementChild;x.addEventListener("click",e=>{e.stopPropagation();e.preventDefault();close()})}}catch(e){}box.addEventListener("click",e=>e.stopPropagation());lg.scrollTop=lg.scrollHeight};
  T.destroy=()=>{T.dead=true;try{host.removeAttribute("data-ktalk-l");host.removeAttribute("data-ktalk-r")}catch(e){}try{T.cur&&T.cur.stop()}catch(e){}try{T.fullOn&&T.fullOn.remove()}catch(e){}el.remove();document.removeEventListener("keydown",T.key)};
  T.key=e=>{if(T.dead||!el.isConnected)return document.removeEventListener("keydown",T.key);if(!/^(Enter| )$/.test(e.key)||T.ended)return;const a=document.activeElement;if(a&&a.matches&&a.matches("input,textarea,select,button"))return;if(T.tap())e.preventDefault()};
  document.addEventListener("keydown",T.key);
  (host||document.body).appendChild(el);if(o.box)T.place(o.box);
  /* lines already read (a re-rendered frame): each box shows its person's LAST line at once, then the next one types */
  const at=Math.max(0,Math.min(o.at|0,lines.length));for(let k=0;k<at;k++){T.i=k;const tx=show(lines[k],true);kitTypeLine(tx,lines[k].text,{now:true})}if(at>0)T.fit();
  if(at>0)lit(lines[at-1]);
  if(at>=lines.length&&lines.length){T.cur={done:true,finish(){},stop(){}};end()}else if(lines.length)next();else end();
  return T}};
(function(){try{const st=document.createElement("style");st.id="kit-talk";st.textContent=`
.ktalk{position:absolute;inset:0;z-index:6;pointer-events:none}
.ktalk-sb{position:absolute;box-sizing:border-box;display:flex;flex-direction:column;padding:8px 14px 9px;border-radius:14px;background:#fffaf0f4;border:1px solid #b8901f88;box-shadow:0 3px 12px rgba(0,0,0,.22);color:#3a2616;font-size:1rem;line-height:1.45;overflow:hidden;cursor:pointer;pointer-events:auto;transition:opacity .22s ease,filter .22s ease}
.ktalk-sb[hidden]{display:none!important}
.ktalk-sb.ktk-l{border-top-left-radius:4px}
.ktalk-sb.ktk-r{border-bottom-right-radius:4px;background:#fdf1f1f4;border-color:#b0607088}
.ktalk-sb.ktoff{opacity:${KIT_TALK.dim};filter:saturate(.6) brightness(.94)}
.ktalk-sb.ktnar .ktalk-tx{font-style:italic}
.ktalk-who{display:block!important;margin-bottom:2px}
.ktalk-who[hidden]{display:none!important}
.ktalk-who>.knr{align-items:flex-start;text-align:left}
.ktalk-tx{display:block!important;overflow-wrap:anywhere;flex:1 1 auto;min-height:1.45em;overflow-y:auto;overscroll-behavior:contain}
.ktalk-who,.ktalk-xt{flex:0 0 auto}
.ktalk-sb.ktmore{padding-right:24px}
.ktalk-sb.ktmore::after{content:"▸";position:absolute;right:8px;bottom:2px;font-size:.85rem;color:#9a6a1c;animation:kstg-blink 1.1s ease-in-out infinite alternate}
.ktalk-xt{display:block;margin:2px 0 -2px auto;font-size:.8rem;pointer-events:auto}
.ktalk-xt[hidden]{display:none!important}
.ktalk-full{z-index:12;pointer-events:auto}
.ktalk-log{display:flex;flex-direction:column;gap:8px;padding:4px 2px 8px;overflow-y:auto;max-height:100%}
.ktalk-b{max-width:86%;box-sizing:border-box;padding:6px 12px 7px;border-radius:12px;background:#fffaf0;border:1px solid #b8901f66;color:#3a2616;font-size:.98rem;line-height:1.42}
.ktalk-b.ktk-l{align-self:flex-start}.ktalk-b.ktk-r{align-self:flex-end;background:#fdf1f1;border-color:#b0607066}.ktalk-b.ktk-n{align-self:center;font-style:italic;text-align:center}
@media (prefers-reduced-motion:reduce){.ktalk-sb.ktmore::after{animation:none}}`;document.head.appendChild(st)}catch(e){}})();
window.kitTalk=kitTalk;window.KIT_TALK=KIT_TALK;
/* KIT PAGE §95.6: opens the REAL two-person talk frame (Lời nhờ, a consort asks her for help: §102 stage, two figures, the log, then the «Bàn bài» hand) with a five-line script */
function ktalkSample(){try{if(typeof S==="undefined"||!S||typeof liveRivals!=="function")return;const v=liveRivals().find(r=>r.alive&&!r.out);if(!v)return;Q.length=0;pushDil(mkP("rcvHelp",{a:v.id}),"Lời nhờ");if(!Q[0])return;
 Q[0].talkLines=[{who:"sp",text:"Muội muội, đêm qua ta mất ngủ cả đêm. Lệnh bà Hoàng hậu giao ta chép kinh Phật trước lễ Vu Lan, mà tay ta đau chẳng cầm nổi bút."},{who:"me",text:"Tỷ tỷ đừng lo lắng quá. Tỷ cứ nói rõ, muội giúp được gì thì giúp."},
  {who:"sp",text:"Nếu muội chịu chép thay ta vài quyển, ta xin ghi ơn muội suốt đời. Nhưng chuyện này mà lộ ra thì cả hai ta đều mang tội khi quân."},{who:"me",text:"Chuyện này hệ trọng, để muội nghĩ cho kỹ đã."},{who:"sp",text:"Muội tính sao?"}];showModal()}catch(e){console.error("ktalkSample",e)}}
try{if(typeof KIT_SAMPLES!=="undefined")KIT_SAMPLES.push({id:"§95.6",title:"kitTalk · hai khung thoại (trên = người bên trái, dưới = người bên phải; câu mới chạy trong khung người nói; «Xem thêm» = toàn bộ lời) + Bàn bài trong cùng cảnh",where:"mọi sự kiện có đối thoại hai người (khung sân khấu §102 «talk», cảnh thoại jdlgs qua <code>kitDialogue.play(Sc,{log:true})</code>)",
 html:()=>{const ok=typeof S!=="undefined"&&S&&typeof liveRivals==="function";return `<div class="kitpg-row"><button type="button" class="kbtn alt" onclick="ktalkSample()"${ok?"":" disabled"}>Mở: Lời nhờ (thoại rồi Bàn bài)</button></div>`+(ok?"":kitFacts(["Vào một kiếp rồi mở lại trang mẫu để xem cảnh."],{group:false}))}})}catch(e){}
window.ktalkSample=ktalkSample;
