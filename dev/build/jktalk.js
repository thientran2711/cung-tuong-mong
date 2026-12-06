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
/* KIT_TALK lives in BAL.tbl (law 4, one core G6): the geometry knobs are rulebook numbers; the const is only the alias */
Object.assign(BAL.tbl,{KIT_TALK:{bw:[.94,.86]/* box width share of the room [one page, two pages] */,gap:10,minH:64/* the least a dimmed box keeps when the speaker needs the room (its label + a line) */,pad:10,midMin:340/* iPad: the boxes go BETWEEN the figures when that gap is this wide */,faceK:.24/* face = the top share of a painted figure the boxes keep clear of (one page) */,holdMax:180000/* a held scene never outlives 3 min without its card */,dim:.68/* opacity of the box of the one NOT speaking (still readable) */,fade:200,
 /* r11 TWO-BOX OLD LAYOUT (owner OD 02/12 ~13:10Z + OD:L2289): the RIGHT person = HALF BODY at the bottom-right — her picture is k × the full-figure height and only
    the top `show` share of it stands above the layer bottom (the layer clips the legs); [one page, two pages] */
 half:{show:.72}/* Fold only: the right person is the SAME-SCALE figure cropped at the layer bottom — this share of her stands above it (KIT_SIZE guard: two people in one frame = one scale); iPad keeps both people FULL BODY */,hFade:56/* OD 2977: px of soft fade just above the dealt hand — her half body ends there, a card never lies over her chest */,maxW:[9999,760]/* box L widest [one page, two pages] (iPad: a short line never runs the whole stage) */}});
const KIT_TALK=BAL.tbl.KIT_TALK;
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
  const mk=s=>{const b=document.createElement("div");b.className="ktalk-sb ktk-"+s;b.hidden=true;const w=document.createElement("div");w.className="ktalk-who";w.hidden=true;const tx=document.createElement("div");tx.className="ktalk-tx";b.append(w,tx);el.appendChild(b);return b};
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
  /* r11 TWO-BOX OLD LAYOUT (box.two, from kitTalk.two): the LEFT person's box TOP-RIGHT (right of the full-body left figure, above the right figure's head); the RIGHT
     person's box DIRECTLY UNDER it (top = left box bottom + gap), left of the half-body right figure — no gap, never over a figure (owner OD 02/12 ~13:10Z) */
  T.fit2=()=>{const b=T.box,t=b.two,g=KIT_TALK.gap,mn=KIT_TALK.minH;B.l.style.maxHeight=Math.max(mn,Math.round(t.lBot-b.y))+"px";
   const rt=B.l.hidden?b.y:B.l.offsetTop+B.l.offsetHeight+g;B.r.style.top=Math.round(rt)+"px";B.r.style.maxHeight=Math.max(mn,Math.round(b.y+b.h-rt))+"px";if(!B.l.hidden){host.__ktRt=rt;kitTalk.lift(host,rt)}};
  T.fit=()=>{const b=T.box;if(!b)return;if(b.two)return T.fit2();const g=KIT_TALK.gap,H=Math.max(112,b.h),mn=KIT_TALK.minH;const nat=x=>{if(x.hidden)return 0;const m=x.style.maxHeight;x.style.maxHeight="none";const h=x.offsetHeight;x.style.maxHeight=m;return h};
   const nl=nat(B.l),nr=nat(B.r);if(nl+nr+g<=H){B.l.style.maxHeight=B.r.style.maxHeight=H+"px";return}
   const cur=T.i>=0&&lines[T.i]&&lines[T.i].side==="r"?"r":"l",a=cur==="r"?B.r:B.l,o2=cur==="r"?B.l:B.r,na=cur==="r"?nr:nl,no=cur==="r"?nl:nr;
   const ha=Math.min(na,H-g-(no?Math.min(no,mn):0));a.style.maxHeight=ha+"px";o2.style.maxHeight=Math.max(Math.min(no,mn),H-g-ha)+"px"};
  T.place=b=>{if(!b)return;T.box=b;if(b.two){const t=b.two;Object.assign(B.l.style,{left:Math.round(t.lx)+"px",top:Math.round(b.y)+"px",bottom:"",width:Math.round(t.lw)+"px"});
    Object.assign(B.r.style,{left:Math.round(t.rx)+"px",bottom:"",width:Math.round(t.rw)+"px"});T.fit();
    [B.l,B.r].forEach(x=>{const wv=x.querySelector(":scope>.ktalk-who");if(x.__ln&&x.__ln.side!=="n"&&!wv.textContent.trim())ktalkWhoSet(wv,x.__ln)});return T.named()}
   B.l.style.bottom="";B.r.style.top="";const w=Math.round(b.w*KIT_TALK.bw[ip]),half=Math.max(56,Math.floor((b.h-KIT_TALK.gap)/2));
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
/* ===== KIT §95.7 K-TALK-API / K-TALK-HOLD / K-TALK-TAG (EV-TALK KIT REQUEST, KIT_REQUESTS 30/11 ~15:30Z; B-KIT-TALK-2, review/kit-talk-api) =====
   The ONE call of a dialogue scene (jdlgs dlgsPlay = every dialogue family): the caller opened the kitScene (bg + figs[0] LEFT, figs[1] RIGHT); the kit draws the rest.
   kitTalk.play(Sc,{people:[{src,name,person?,side:"L",box:"top"},{…,side:"R",box:"bottom"}],lines:[{side:0|1|null,who,text,focus}],watch,log:true,box?,at?,onLine,onDone})
     → {skip(),stop(),index,talk}: the §95.6 TWO boxes on the scene (people[0] = the TOP box + left figure, people[1] = the BOTTOM box + right figure; side null =
     narration, top box, no name, both lit); the speaker's figure (kitScene.light) + box lit, the other dimmed; «Xem thêm» = the whole log. onDone = the tap AFTER the
     last line is typed (nothing is torn down: the caller may hold the scene). box = the room {x,y,w,h} (default kitTalk.room(L): iPad between the two figures when
     there is room, one page = the width under the faces). Label (K-TALK-TAG, OD L2849): the name is ONLY the KIT 48.6 entry on top of its speaker's box (people[i].person
     → rank + name, the §61 veil holds; else people[i].name) — never a tag over a picture, never two tags over each other (a scene figure carries no tag).
   kitTalk.hold(Sc,{card}) → {release()}: the scene STAYS (figures + the two boxes, read) under the next card (OD 26/11 ~18:15Z «same scene»): the card's own stage
     ground / figures / story box step aside (body.ktalk-held, CSS below) so the Bàn bài hand deals in the scene; the boxes re-lay above the hand. The kit releases the
     scene when the card has left Q[0] and its result card is gone, when another card shows, or after KIT_TALK.holdMax ms.
   K-TALK-CARD: a Q item with evTalk:1 is a «Bàn bài» hand (jkhand kitKind → "hand", never thẻ gỗ / the long-name list; jkstage: no second talk on its stage).
   K-TALK-AT (FOREMAN D EV-TALK-2 KIT REQUEST 30/11 ~17:55Z; keeper B-KIT-ROWS-6): play forwards o.at to kitTalk.open = the first `at` lines stand READ in their boxes
     (each box shows its last read line at once, whole in «Xem thêm»), typing starts at line `at` (caller CA-D5: at = lines − BAL.dlgs.ask). Default 0 = every line types.
   K-TALK-RING (same request): a talk card dealt as the Bàn bài hand (evTalk:1 → kitKind "hand", K-TALK-CARD) is NEVER turned into the people ring (jkring modalRing),
     even when every card is a face: the ring would open its own kitScene (the held scene closes) and its .kring-band would lie over the dealt hand and take the tap.
     Its face cards stay the hand IN the held scene (OD 26/11 ~18:15Z «same scene»). A real person / group picker (kind "ring" / "group") keeps its own part, as
     K-TALK-CARD says. kitTalkHolds(m) is the ONE test (jkring reads it). */
function kitTalkHolds(m){try{return !!(m&&m.evTalk===1&&typeof kitKind==="function"&&kitKind(m)==="hand")}catch(e){return false}}
/* r11 TWO-BOX OLD LAYOUT — the ONE geometry of the two boxes (every host: kitTalk.room for a kitScene, jkstage kstgTalkPlace for the §102 stage):
   c = {W, y0, y1 (the room's top / bottom), l (left figure painted RIGHT edge), r (right figure painted LEFT edge), rt (right figure painted TOP = head)} layer px
   → {x,y,w,h, two:{lx,lw,lBot,rx,rw}}: box L from l to the layer's right edge, its bottom above the right figure's head; box R from l to r, under box L */
kitTalk.two=function(c){const p=KIT_TALK.pad,g=KIT_TALK.gap,ip=ktalkIp(),x=Math.round(c.l+p),rw=Math.max(96,Math.round(c.r-p-x))/* RV-E2-92 F3: never wider than the free room between the figures (was max(160,…): a late / big figure left 160 px that overlapped it); 96 px = the readable floor */,
 /* OD 03/12 ~03:05Z (r11 ruling 2): iPad = BOTH people FULL BODY, one each side (the layout she approved) — both boxes sit BETWEEN the figures (same width, box R directly under box L), no head to clear;
    Fold = the left person full body + her box top-right, the right person half body under it (box L runs to the layer's right edge, above her head) */
 lw=ip?Math.min(rw,KIT_TALK.maxW[1]):Math.max(160,Math.min(KIT_TALK.maxW[0],Math.round(c.W-p-x)));
 return{x,y:Math.round(c.y0),w:lw,h:Math.max(KIT_TALK.minH*2,Math.round(c.y1-c.y0)),two:{lx:x,lw,lBot:Math.round((!ip&&c.rt!=null?c.rt:c.y1)-g),rx:x,rw:Math.min(rw,lw)}}};
/* the half-body place of the RIGHT figure (r11): fh = the full-figure height → {fh, top} of her picture in a layer of height H */
kitTalk.half=function(fh,H){const ip=ktalkIp(),K=KIT_TALK.half;if(ip)return{fh,top:Math.round(H-fh)};/* iPad: FULL BODY (OD 03/12 ~03:05Z) */return{fh,top:Math.round(H-fh*K.show)}/* Fold: the same scale, only the top `show` share stands above the layer bottom */};
/* RV-E2-90 F1 (OD 03/12 ~03:05Z ruling 2, Fold, EVERY host — law 11): the RIGHT person stands DIRECTLY UNDER box L: her head top = box L's bottom + gap (= box R's top), so there is no empty gap between the speech boxes and her head
   (the §102 stage included: her `.kstg-me` --fy follows). Only her top moves (same scale; the lower part fades — a bust); iPad keeps both people full body. The head top she had before the lift (`__rt0`) stays the cap kitTalk.room gives box L. */
kitTalk.lift=function(L,rt,hy){try{if(ktalkIp()||!L)return;const bust=(f,fh)=>{/* raised, she is a BUST: the lower part fades out (the same soft mask as the dealt-hand fade) instead of standing with her feet in the air — the crop the layer bottom gave her before */const cut=Math.round(fh*KIT_TALK.half.show);f.__bst=cut;f.style.setProperty("--bst",cut+"px");f.classList.add("ktk-bust")};
  const f=L.figs&&L.figs[1];if(f){if(!f.offsetWidth||!f.offsetHeight)return;const ob=f.ob||{t:0};if(f.__rt0==null)f.__rt0=f.offsetTop+ob.t*f.offsetHeight;
   const top=Math.round(rt-ob.t*f.offsetHeight);if(Math.abs(top-f.offsetTop)>1)f.style.top=top+"px";bust(f,f.offsetHeight);return}
  /* the §102 stage: her figure is the `.kstg-me` of the stage layer (CSS vars --fy / --fh, kstgPlace); the hand's fade follows her new top */
  const me=L.querySelector?L.querySelector(":scope>#mb>.kstg-me"):null;if(!me)return;const fh=parseFloat(me.style.getPropertyValue("--fh")),im=me.querySelector("img");if(!(fh>0))return;
  const ob=(typeof kstgOb==="function"&&im&&kstgOb(im))||{t:.02},fy=Math.round(rt-ob.t*fh);me.style.setProperty("--fy",fy+"px");bust(me,fh);
  if(hy==null){const g=L.querySelector(".opts.khand"),c=L.__kstC;if(g&&c)hy=c.H-4-(g.offsetHeight||parseFloat(getComputedStyle(g).getPropertyValue("--khH"))||0)}/* the same expression kstgPlace uses for the dealt hand's top */if(hy!=null)kitTalk.handFade(me,hy-fy)}catch(e){}};
/* OD 2977 (sếp re-LOOK r11, Fold: the dealt hand lay over the RIGHT person's chest): while the Bàn bài hand is dealt her half body fades out just ABOVE the cards
   (KIT_TALK.hFade px) — kitTalk.handFade(el, y) with y = the hand's top in the figure's own box (px from the figure's top); y == null clears it; the fade shows only while the hand is dealt (.ktalk-ask on the stage / .kscn-held on the scene). ONE call for every host
   (the §102 stage talk kstgPlace, the held scene kitTalk.hold). */
kitTalk.handFade=function(el,y){try{if(!el)return;if(y==null||!(y>0)){el.classList.remove("ktk-hmask0");el.style.removeProperty("--fmb");return}el.style.setProperty("--fmb",Math.round(el.__bst?Math.min(y,el.__bst):y)+"px");el.classList.add("ktk-hmask0")}catch(e){}};
/* the two figures of a scene hug the layer edges (painted left of the left person at pad, painted right of the right person at W − pad), as on the §102 stage —
   the boxes get the whole room between them (a centred cx left a 110 px slit on Fold) */
kitTalk.hug=function(L){try{const W=(L.g&&L.g.w)||L.clientWidth,p=KIT_TALK.pad;(L.figs||[]).slice(0,2).forEach((f,i)=>{const ob=f.ob||{l:.1,r:.9},fw=f.offsetWidth;if(!fw)return;
  const x=i===0?Math.round(p-ob.l*fw):Math.round(W-p-ob.r*fw);if(Math.abs(x-f.offsetLeft)>1)f.style.left=x+"px"})}catch(e){}};
kitTalk.room=function(L){const g=L.g||{w:L.clientWidth,H:L.clientHeight},W=g.w,H=g.H;let l=0,r=W,rt=null;kitTalk.hug(L);
 /* the figures' LAYOUT place (offset box, layer px), never their entrance transform (a figure still walking in measured 50 px off) */
 (L.figs||[]).forEach((f,i)=>{const fx=f.offsetLeft,fy=f.offsetTop,fw=f.offsetWidth,fh=f.offsetHeight,ob=f.ob||{l:.1,r:.9,t:0,b:1};
  if(i===0)l=Math.max(l,fx+ob.r*fw);else{r=Math.min(r,fx+ob.l*fw);const t=(f.__rt0!=null?f.__rt0:fy+ob.t*fh);rt=rt==null?t:Math.min(rt,t)}});
 const p=KIT_TALK.pad;return kitTalk.two({W,y0:p,y1:H-p,l,r,rt})};
/* a figure that arrives late (picture decoded after the talk opened) changes its painted box: the two boxes re-lay on the new geometry (r11, Fold scene probe) */
kitTalk.track=function(L,T){try{(L.figs||[]).forEach(f=>{if(f.complete&&f.naturalWidth)return;f.addEventListener("load",()=>setTimeout(()=>{try{if(!T.dead&&T.el.isConnected&&T.box&&T.box.two&&!T.box.held)T.place(kitTalk.room(L))}catch(e){}},160),{once:true})})}catch(e){}};
kitTalk.play=function(Sc,o){o=o||{};const L=Sc.L,ppl=o.people||[];let ended=false;
 const lab=s=>{const q=ppl[s]||{};return q.person||q.who||q.name||""};
 const lines=(o.lines||[]).filter(l=>l&&String(l.text||"").trim()).map(l=>{const s=l.side===0||l.side===1?l.side:null;return{side:s===0?"l":s===1?"r":"n",fig:s,focus:!!l.focus&&s!=null,who:s==null?"":(lab(s)||l.who||""),text:String(l.text)}});
 let T=null;const lit=s=>{try{kitScene.light(L,s==null?null:(s==="l"?0:1))}catch(e){}};
 const onLine=(i,ln)=>{try{if(ln.focus&&typeof kitScene.focus==="function")kitScene.focus(L,{fig:ln.fig});else if(typeof kitScene.unfocus==="function")kitScene.unfocus(L)}catch(e){}try{o.onLine&&o.onLine(i,(o.lines||[])[i])}catch(e){}};
 const off=()=>{L.removeEventListener("click",tap);document.removeEventListener("keydown",key)};
 const done=()=>{if(ended)return;ended=true;off();try{typeof kitScene.unfocus==="function"&&kitScene.unfocus(L)}catch(e){}try{o.onDone&&o.onDone()}catch(e){console.error("kitTalk.play onDone",e)}};
 const tap=e=>{if(ended||!T)return;if(e&&e.target&&e.target.closest&&e.target.closest(".kmend,button,.ktalk-full"))return;if(T.fullOn)return;if(T.ended)return done();T.tap()};
 const key=e=>{if(ended||!T||!T.ended||T.fullOn||!/^(Enter| )$/.test(e.key))return;const a=document.activeElement;if(a&&a.matches&&a.matches("input,textarea,select,button"))return;e.preventDefault();done()};
 T=kitTalk.open(L,{lines,box:o.box||kitTalk.room(L),light:lit,onLine,at:o.at|0});/* K-TALK-AT: lines already read stand in their boxes (+ «Xem thêm») */L.__ktalk=T;if(!o.box)kitTalk.track(L,T);
 L.addEventListener("click",tap);document.addEventListener("keydown",key);
 return{skip:()=>tap(),stop:()=>{ended=true;off();try{T.destroy()}catch(e){}lit(null)},get index(){return T?T.i:-1},talk:T}};
kitTalk.hold=function(Sc,o){o=o||{};const L=Sc&&Sc.L;if(!L)return{release(){}};const card=o.card||null,T=L.__ktalk;let gone=false,sig="",raf=0,tmax=0,gObs=null;
 L.classList.add("kscn-held");document.body.classList.add("ktalk-held");
 /* EVENT-DRIVEN (keeper condition 30/11 16:35Z: no polling while held): DOM changes of #modal / #rtoast / the scene's host, size changes of the card frame + hand, window resize → ONE check per frame */
 const res=()=>{const r=document.getElementById("rtoast");return !!(r&&!r.hidden&&r.getClientRects().length&&r.classList.contains("karesult"))};
 const mo=new MutationObserver(()=>kick()),ro=typeof ResizeObserver==="function"?new ResizeObserver(()=>kick()):null;
 const release=now=>{if(gone)return;gone=true;cancelAnimationFrame(raf);clearTimeout(tmax);try{mo.disconnect();ro&&ro.disconnect()}catch(e){}removeEventListener("resize",kick);document.body.classList.remove("ktalk-held");try{if(kitScene.cur===Sc)kitScene.close(!!now);else L.remove()}catch(e){try{L.remove()}catch(x){}}};
 const check=()=>{raf=0;try{if(gone)return;if(!L.isConnected)return release(true);const M=document.getElementById("modal"),q=typeof Q!=="undefined"?Q[0]:null,up=!!(M&&!M.hidden);
  if(card?q!==card:!up){if(up&&q)return release(true);if(!res())return release()}/* the card left: its result card keeps the scene; another card = its own frame */
  if(!T||T.dead||!up)return;const g=M.querySelector(".opts.khand"),k=M.querySelector(".dlg>.kph");
  if(ro&&g&&g!==gObs){if(gObs)try{ro.unobserve(gObs)}catch(e){}gObs=g;ro.observe(g)}
  /* the two boxes re-lay above the dealt hand (layout place of the cards, not their deal / lift transform) and under the card's plaque — never over the cards */
  const R=L.getBoundingClientRect(),b0=kitTalk.room(L);let y=b0.y,bt=b0.y+b0.h;
  if(k&&k.getClientRects().length){const kr=k.getBoundingClientRect();y=Math.max(y,Math.round(kr.bottom-R.top+6))}
  if(g&&g.getClientRects().length){const gr=g.getBoundingClientRect(),cs=[...g.querySelectorAll(":scope>button.kopt")],ot=cs.length?Math.min(...cs.map(c=>c.offsetTop)):0;bt=Math.min(bt,Math.round(gr.top+ot-R.top-KIT_TALK.pad))}
  {const f=(L.figs||[])[1];if(f){let hy=null;if(g&&g.getClientRects().length){const gr=g.getBoundingClientRect(),cs=[...g.querySelectorAll(":scope>button.kopt")],ot=cs.length?Math.min(...cs.map(c=>c.offsetTop)):0;hy=Math.round(gr.top+ot-R.top-f.offsetTop)}if(!ktalkIp())kitTalk.handFade(f,hy)}}
  const b={x:b0.x,y,w:b0.w,h:Math.max(KIT_TALK.minH*2,bt-y),two:b0.two,held:1},s2=[b.x,b.y,b.w,b.h].join();if(s2!==sig){sig=s2;T.place(b)}}catch(e){console.error("kitTalk.hold",e)}};
 const kick=()=>{if(!gone&&!raf)raf=requestAnimationFrame(check)};
 try{const M=document.getElementById("modal");if(M){mo.observe(M,{attributes:true,attributeFilter:["hidden","class"],childList:true,subtree:true});if(ro){const d=M.querySelector(".dlg");if(d)ro.observe(d)}}
  mo.observe(document.body,{childList:true});const r=document.getElementById("rtoast");if(r)mo.observe(r,{attributes:true,attributeFilter:["hidden","class"]});if(L.parentNode&&L.parentNode!==document.body)mo.observe(L.parentNode,{childList:true})}catch(e){console.error("kitTalk.hold",e)}
 addEventListener("resize",kick);tmax=setTimeout(()=>release(),KIT_TALK.holdMax);kick();
 return{release:()=>release()}};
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
.ktalk-full,.kscn .dlg.kscn-box.ktalk-full{z-index:12;pointer-events:auto}/* K-TALK-LOG-Z: beats the kit scene-box z 4 (.kscn .dlg.kscn-box) so the log sits OVER the .ktalk speech boxes (z 6) */
.ktalk-log{display:flex;flex-direction:column;gap:8px;padding:4px 2px 8px;overflow-y:auto;max-height:100%}
.ktalk-b{max-width:86%;box-sizing:border-box;padding:6px 12px 7px;border-radius:12px;background:#fffaf0;border:1px solid #b8901f66;color:#3a2616;font-size:.98rem;line-height:1.42}
.ktalk-b.ktk-l{align-self:flex-start}.ktalk-b.ktk-r{align-self:flex-end;background:#fdf1f1;border-color:#b0607066}.ktalk-b.ktk-n{align-self:center;font-style:italic;text-align:center}
/* §95.7 HOLD: the card shows IN the held scene — its own stage ground, figures, tags and story box step aside (the scene's figures + the two boxes stay) */
html body.ktalk-held #modal#modal#modal#modal#modal#modal.kstg .dlg.kstage{background:transparent!important;box-shadow:none!important}
html body.ktalk-held #modal#modal#modal#modal#modal#modal.kstg .dlg.kstage>.kstg-bg,html body.ktalk-held #modal#modal#modal#modal#modal#modal.kstg .dlg.kstage>.kstg-veil,html body.ktalk-held #modal#modal#modal#modal#modal#modal.kstg .dlg.kstage .kstg-fig,html body.ktalk-held #modal#modal#modal#modal#modal#modal .dlg .kpmain{display:none!important}
html body.ktalk-held #modal#modal#modal#modal#modal#modal:not(.kstg){background:transparent!important}
html body.ktalk-held #modal#modal#modal#modal#modal#modal:not(.kstg) .dlg{background:transparent!important;box-shadow:none!important;border-color:transparent!important}
html body.ktalk-held #modal#modal#modal#modal#modal#modal:not(.kstg) .dlg::before,html body.ktalk-held #modal#modal#modal#modal#modal#modal:not(.kstg) .dlg::after{display:none!important}
.ktk-bust{-webkit-mask-image:linear-gradient(#000 calc(var(--bst) - ${KIT_TALK.hFade}px),transparent var(--bst));mask-image:linear-gradient(#000 calc(var(--bst) - ${KIT_TALK.hFade}px),transparent var(--bst))}
.ktalk-ask .ktk-hmask0,.kscn-held .ktk-hmask0{-webkit-mask-image:linear-gradient(#000 calc(var(--fmb) - ${KIT_TALK.hFade}px),transparent var(--fmb));mask-image:linear-gradient(#000 calc(var(--fmb) - ${KIT_TALK.hFade}px),transparent var(--fmb))}
.kscn.kscn-held{z-index:41!important}/* under #modal (z 42): the card deals OVER the held scene */
@media (prefers-reduced-motion:reduce){.ktalk-sb.ktmore::after{animation:none}}`;document.head.appendChild(st)}catch(e){}})();
window.kitTalk=kitTalk;window.KIT_TALK=KIT_TALK;
/* KIT PAGE §95.6: opens the REAL two-person talk frame (Lời nhờ, a consort asks her for help: §102 stage, two figures, the log, then the «Bàn bài» hand) with a five-line script */
function ktalkSample(){try{if(typeof S==="undefined"||!S||typeof liveRivals!=="function")return;const v=liveRivals().find(r=>r.alive&&!r.out);if(!v)return;Q.length=0;pushDil(mkP("rcvHelp",{a:v.id}),"Lời nhờ");if(!Q[0])return;
 Q[0].talkLines=[{who:"sp",text:"Muội muội, đêm qua ta mất ngủ cả đêm. Lệnh bà Hoàng hậu giao ta chép kinh Phật trước lễ Vu Lan, mà tay ta đau chẳng cầm nổi bút."},{who:"me",text:"Tỷ tỷ đừng lo lắng quá. Tỷ cứ nói rõ, muội giúp được gì thì giúp."},
  {who:"sp",text:"Nếu muội chịu chép thay ta vài quyển, ta xin ghi ơn muội suốt đời. Nhưng chuyện này mà lộ ra thì cả hai ta đều mang tội khi quân."},{who:"me",text:"Chuyện này hệ trọng, để muội nghĩ cho kỹ đã."},{who:"sp",text:"Muội tính sao?"}];showModal()}catch(e){console.error("ktalkSample",e)}}
try{if(typeof KIT_SAMPLES!=="undefined")KIT_SAMPLES.push({id:"§95.6",title:"kitTalk · hai khung thoại (trên = người bên trái, dưới = người bên phải; câu mới chạy trong khung người nói; «Xem thêm» = toàn bộ lời) + Bàn bài trong cùng cảnh",where:"mọi sự kiện có đối thoại hai người (khung sân khấu §102 «talk», cảnh thoại jdlgs qua <code>kitDialogue.play(Sc,{log:true})</code>)",
 html:()=>{const ok=typeof S!=="undefined"&&S&&typeof liveRivals==="function";return `<div class="kitpg-row"><button type="button" class="kbtn alt" onclick="ktalkSample()"${ok?"":" disabled"}>Mở: Lời nhờ (thoại rồi Bàn bài)</button></div>`+(ok?"":kitFacts(["Vào một kiếp rồi mở lại trang mẫu để xem cảnh."],{group:false}))}})}catch(e){}
window.ktalkSample=ktalkSample;
/* KIT PAGE §95.7: a REAL dialogue scene through the scene call (kitScene + kitTalk.play), then kitTalk.hold keeps it under the REAL card (Lời nhờ, evTalk:1 → Bàn bài) */
function ktalkSceneSample(){try{if(typeof S==="undefined"||!S||typeof liveRivals!=="function"||typeof kitScene==="undefined")return;const v=liveRivals().find(r=>r.alive&&!r.out);if(!v)return;Q.length=0;
 const M=document.getElementById("modal");if(M)M.hidden=true;const Sc=kitScene.open({intro:0}),g=Sc.L.g,fh=Math.round(g.H*(((BAL.dlgs||{})[ktalkIp()?"ipad":"fold"]||{}).fh||.86))/* the dialogue scene's own figure height (BAL.dlgs, law 4) */,
 hb=kitTalk.half(fh,g.H);
 Promise.all([Sc.fig(v,{cx:g.w*.2,top:g.H-fh,fh,z:2}),Sc.fig(S,{cx:g.w*.8,top:hb.top,fh:hb.fh,z:3})]).then(()=>{Sc.show();
  kitTalk.play(Sc,{people:[{name:v.name,person:v,side:"L",box:"top"},{name:S.name,person:S,side:"R",box:"bottom"}],log:true,
   lines:[{side:null,text:"Chiều tà, gió thổi qua hành lang, mang theo mùi trầm nhè nhẹ."},{side:0,text:"Muội muội, đêm qua ta mất ngủ cả đêm. Lệnh bà Hoàng hậu giao ta chép kinh Phật trước lễ Vu Lan, mà tay ta đau chẳng cầm nổi bút."},
    {side:1,text:"Tỷ tỷ đừng lo lắng quá. Tỷ cứ nói rõ, muội giúp được gì thì giúp."},{side:0,text:"Nếu muội chịu chép thay ta vài quyển, ta xin ghi ơn muội suốt đời."}],
   onDone:()=>{try{pushDil(mkP("rcvHelp",{a:v.id}),"Lời nhờ");if(!Q[0])return Sc.close();Q[0].evTalk=1;kitTalk.hold(Sc,{card:Q[0]});showModal()}catch(e){console.error("ktalkSceneSample",e)}}})})}catch(e){console.error("ktalkSceneSample",e)}}
try{if(typeof KIT_SAMPLES!=="undefined")KIT_SAMPLES.push({id:"§95.7",title:"kitTalk.play + hold · cảnh thoại (kitScene) rồi Bàn bài trong cùng cảnh (evTalk:1)",where:"mọi họ cảnh thoại jdlgs (dlgsPlay → kitTalk.play, rồi kitTalk.hold dưới lá bài)",
 html:()=>{const ok=typeof S!=="undefined"&&S&&typeof liveRivals==="function";return `<div class="kitpg-row"><button type="button" class="kbtn alt" onclick="ktalkSceneSample()"${ok?"":" disabled"}>Mở: cảnh thoại rồi Bàn bài</button></div>`+(ok?"":kitFacts(["Vào một kiếp rồi mở lại trang mẫu để xem cảnh."],{group:false}))}})}catch(e){}
window.ktalkSceneSample=ktalkSceneSample;
