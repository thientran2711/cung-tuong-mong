/* ================= jfocus: kitFocus — Dư đồ FOCUS VIEW (KIT §92; K-FOCUS-1 + K-FOCUS-1b; owner OD 21/11 ~06:20Z, ~06:50Z, ~06:55Z) =================
   ONE full-canvas focus layer for a person standing on the place stage: DIM + BLUR veil over the painting, the person's stage figure walks to the centre at
   the one XL size, group tabs above the head (same look as the person-card tabs), the acts fan out left/right of the figure as ONE button size per mode,
   the stage name tag (plate) under the feet, a SAY box at the bottom for NPC-initiated encounters, a PLAY layer over the figure for a mini-game.
   PURE DISPLAY: no game logic, no numbers of its own — counts / odds words / costs come in the data. Every knob is in KIT_FOC (like KIT_EMOSEAL).
   kitIdle  (K-FOCUS-1b): CSS-only idle life on every stage figure (breath / sway / rare head turn), per kind, off with reduced motion / «Cảnh động» off / Gọn.
   kitMoodSay(figEl,text,{seal}) (K-FOCUS-1b): ONE short rare bubble beside a figure's head.
   API:  const F=kitFocus.open({p,fig,from,plate,groups,group,onAct,onClose});  F.setGroup(k) · F.setGroups(G) · F.say(lines,{onDone}) · F.choices(list,onPick) · F.play({skip:{n,sub,onSkip},onBack}) · F.intro({title,rows,go,sub,onGo}) · F.hud(mark,clock)
         · F.endPlay() · F.react({seal,line,deltas}) · F.close() (animated) · F.destroy() (instant) · F.figRect().
   groups:[{k,n,can,tot,acts:[{id,n,pic,word,ton,off,why,info}]}]  (info = §6.3 rows html shown by the «!» popover; why = reason shown when the act is off).
   Test: dev/test/kit-focus.js. */
(function(){try{
const KIT_FOC=window.KIT_FOC=window.KIT_FOC||{
 veilMs:360,walkMs:700,tabsAt:600,tabsMs:200,fanMs:220,fanStagger:40,foldOpenMs:120,foldCloseMs:160,closeMs:600,veilOutMs:300,fadeMs:150,reactMs:1600,sayRiseMs:220,
 col:{kv1:236,kv2:300},colMin:{kv1:150,kv2:170},slimW:{kv1:190,kv2:210},btnH:{kv1:64,kv2:72},pic:{kv1:56,kv2:64},floorPad:{kv1:64,kv2:56},tabH:34,tabGap:8,headGap:8,colGap:12,plateGap:3 /* KK84: feet → name plate, = the stage tag gap (j59 floor+3) */,plateFloor:4 /* KK84: plate bottom ≥ this many px above the layer bottom (tab bar) */,
 motion:null /* test hook: true = ignore reduced motion */,
 idle:{breath:[3.6,4.4],breathKid:[2.8,3.2],sway:[7,9],turnEvery:[9000,15000],turnGapMs:4000,turnMs:1200,sayMs:3500,sayFadeMs:300,sayMax:22}};
const kv=()=>document.documentElement.classList.contains("kv2")?"kv2":"kv1";
const still=()=>{if(KIT_FOC.motion===true)return false;try{return matchMatchMedia()}catch(e){}return false};
function matchMatchMedia(){return matchMedia("(prefers-reduced-motion: reduce)").matches||(typeof OPT!=="undefined"&&OPT.fxon===false)||document.documentElement.classList.contains("kf-still")}
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let CUR=null;
function area(){const g=document.getElementById("game")||document.body,gr=g.getBoundingClientRect();const st=document.getElementById("stage"),bar=document.querySelector("nav.bar,.bar");
 const sr=st?st.getBoundingClientRect():{top:gr.top+163};const br=bar&&bar.getBoundingClientRect().height?bar.getBoundingClientRect():null;
 const top=Math.max(sr.top,gr.top)-gr.top,bot=(br?br.top:gr.bottom)-gr.top-6;return {g,left:4,top,w:gr.width-8,h:Math.max(200,bot-top)}}
function picHTML(a){const u=a.pic;if(u&&/^(https?:|img\/|data:)/.test(u))return `<img class="kfoc-pic" alt="" src="${esc(u)}" draggable="false">`;if(u&&/^</.test(u))return `<span class="kfoc-pic">${u}</span>`;return `<span class="kfoc-pic kfoc-ph" aria-hidden="true"></span>`}
/* ===== KIT §98.1 ACT CARD (KK93; OWNER 29/11 ~20:33Z «Cố gắng để nút hiện thông tin cần thiết đi chứ», ~20:36Z, ~20:37Z «Kit chung layout chung đâu»; CANON OVERWRITE of «sub line only when lifted»):
   EVERY act choice of the game (Dư đồ ring / focus plaques, Hậu cung ring, pillow-talk, event answers, place cards) shows, AT REST, the SAME rows as the Hành sự card:
   odds word (kit ODDS part) · Tốn (every exact cost) · Được / Thành (main gain, green) · Mất / Bại (main loss, red) · «Chứng cứ n/m» for accuse acts. «!» only for a long story text (a.info).
   ONE CORE (law 4): the rows are read by kitActCore from the act's SOURCE — a.src (the act button / its html, the very card the Hành sự tab draws) or a.line (the raw option line the card is
   built from) — through the SAME j63 row core (kaModel / kaModelStr → kaRows) the Hành sự card uses; a host never types or computes its own Được / Mất. Explicit a.duoc / a.mat (arrays or
   strings) are allowed only when a host passes values it read from that same core / BAL effect text. a.proof={n,m} comes from the accuse proof function (ACCUSE-PLAQUE). */
const plain=h=>{const d=document.createElement("div");d.innerHTML=String(h==null?"":h);return d.textContent.replace(/\s+/g," ").trim()};
const CORE=new Map();
function coreOf(src,line){/* → {word,ton:[],g:[],r:[],one} from the act's source card / line via the kit row core; cached by source text */
 let html="",raw="";if(src&&src.nodeType===1)html=src.outerHTML;else if(typeof src==="string")html=src;if(!html&&line)raw=String(line);if(!html&&!raw)return null;
 const key=(html||"L:"+raw).slice(0,4000);if(CORE.has(key))return CORE.get(key);let out=null;
 try{let R=null,word="";
  if(html){const t=document.createElement("template");t.innerHTML=html;const root=t.content.querySelector("button")||t.content;
   if(root.querySelector&&root.querySelector(".kb .kr,.kb>.kr")){/* already kit rows (button.ka): read the rows the card shows */R={ton:[],duoc:[],mat:[],kem:[],one:!root.querySelector(".kr-bai,.kr-none.kb-b")};
    const od=root.querySelector(".kodds");word=od?plain(od.innerHTML):"";
    root.querySelectorAll(".kr").forEach(r=>{const k0=([...r.classList].find(c=>c.startsWith("kr-"))||"").slice(3),b=r.classList.contains("kb-b")?"b":r.classList.contains("kb-a")?"a":"t";
     r.querySelectorAll(".krv>.ef").forEach(e=>{const h=e.innerHTML,c=e.classList.contains("g")?"g":e.classList.contains("r")?"r":"n";
      if(k0==="ton")R.ton.push({h,c});else if(k0==="thanh"||k0==="bai")R[c==="r"?"mat":"duoc"].push({h,c,b});else if(k0==="duoc"||k0==="mat"||k0==="mat2"||k0==="kem")R[k0==="mat2"?"mat":k0].push({h,c,b})})})}
   else{const sm=root.querySelector&&[...root.children||[]].find(c=>c.tagName==="SMALL");const body=sm?sm.innerHTML:(root.querySelector&&root.querySelector("small")?root.querySelector("small").innerHTML:"");
    if(body&&typeof kaModel==="function"&&typeof kaRows==="function"){const M=kaModel(body);R=kaRows(M);word=M.odds||""}}}
  else if(typeof kaModelStr==="function"&&typeof kaRows==="function"){const M=kaModelStr(typeof sgTxt==="function"?sgTxt(raw):raw);R=kaRows(M);word=M.odds||""}
  if(R){const vp=t=>{try{return window.VP&&VP.fix?VP.fix(t):t}catch(e){return t}}/* B-RV-1 (law 4): the core holds the words the screen shows (the j84 wording pass «nàng quý ngươi» → «Nàng → ta: thiện cảm»), so plaque = card = core */,mk=(L,k)=>(L||[]).map(x=>vp(plain(typeof markTxt==="function"?markTxt(x.h,k):x.h))).filter(Boolean);/* MARKS as the card (kaBody markTxt) */
   const one=R.one!==false,g0=(R.duoc||[]).filter(x=>x.c!=="r"&&(one||x.b!=="b")),g=one?g0:g0.filter(x=>x.b==="a").concat(g0.filter(x=>x.b!=="a"))/* B-RV-4 (law 3/4): a rolled act's either-way gain is the card's «Được ngay» row (printed first) — the plaque labels it so, never «Thành» */,ga=one?0:g0.filter(x=>x.b==="a").length,loss=(R.mat||[]).filter(x=>one||x.b==="b").concat((R.mat||[]).filter(x=>!one&&x.b!=="b"),(R.duoc||[]).filter(x=>!one&&x.b==="b"&&x.c==="r"),(R.kem||[]).filter(x=>x.c==="r"));
   const w0=typeof KIT_ODDS!=="undefined"?(KIT_ODDS.slice().sort((x,y)=>y.length-x.length).find(w=>plain(word).indexOf(w)>=0)||""):"";
   out={word:w0,ton:mk(R.ton,"ton"),g:mk(g,"duoc"),ga:mk(g.slice(0,ga),"duoc").length,r:mk(loss,"mat"),one}}}catch(e){console.error("kitActCore",e)}
 if(CORE.size>800)CORE.clear();CORE.set(key,out);return out}
function kitActCore(a){if(!a)return {word:"",ton:[],g:[],r:[],one:true,proof:null};const arr=v=>v==null||v===""?[]:Array.isArray(v)?v.map(x=>plain(x&&typeof x==="object"&&x.t!=null?x.t:x)).filter(Boolean):String(v).split(/\s*·\s*/).map(plain).filter(Boolean);
 const src=a.src||(typeof a.info==="string"&&/^\s*<button[\s>]/i.test(a.info)?a.info:null),C=coreOf(src,a.line)||{};
 const ton0=arr(a.ton);let ton=C.ton&&C.ton.length?C.ton:ton0;
 /* K-PLAQUE-NOTE (PROGRESS_word-clear, LIVE PASS kit-plaque-toncut; lost in the lc51-b union): a locked way keeps its price + «(chưa làm được: <why>)» — the card's own Tốn row has no such note, so the host's note rides on the card's Tốn (never a second Tốn reading, only the why) */
 {const hn=(String(Array.isArray(a.ton)?a.ton.join(" · "):a.ton==null?"":a.ton).match(/\(chưa làm được:[^)]*\)/)||[])[0];if(hn&&ton.length&&ton!==ton0&&!ton.join(" ").includes(hn)){ton=ton.slice();ton[ton.length-1]+=" "+hn}}/* exact Tốn = the card's own Tốn row; a host's ton only when the act has no source card */
 /* LC51-B union (law 14): the act's SOURCE card rows (core) win at rest — plaque = card (B-RV-4); a host's a.duoc / a.mat (§98.20b kitFaceOf {t,c} arrays) only when the act has no source rows */const hc=!!(C.g&&C.g.length||C.r&&C.r.length),hx=!hc&&(a.duoc!=null||a.mat!=null);return {word:a.word||C.word||"",ton,g:hx?arr(a.duoc):(C.g||[]),r:hx?arr(a.mat):(C.r||[]),one:hx?!a.word:C.one!==false,ga:hx?0:(C.ga|0),proof:a.proof&&(a.proof.m||a.proof.none)?{n:a.proof.n|0,m:a.proof.m|0,w:a.proof.w|0,wm:a.proof.wm|0,none:!!a.proof.none,seen:!!a.proof.seen}:null}}
window.kitActCore=kitActCore;
/* the act's long story («!»): a.info only when it is text, not the source card (the card's rows are on the plaque itself now) */
function storyOf(a){const i=a&&a.info;if(!i)return"";if(typeof i==="string"&&/^\s*<button[\s>]/i.test(i))return"";
 /* the info that only repeats the source card's own line (now shown as rows on the plaque) is no story: no «!» */try{const src=a.src&&a.src.nodeType===1?a.src.outerHTML:a.src;if(src){const t=document.createElement("template");t.innerHTML=String(src);const sm=t.content.querySelector("small");const C=kitActCore(a);if(sm&&(C.ton.length||C.g.length||C.r.length)&&plain(sm.innerHTML).indexOf(plain(i))>=0)return""}}catch(e){}return i}
Object.assign(BAL.tbl,{KAC:{short:24}});const KAC=BAL.tbl.KAC;/* G1 one-core (G6): the number lives in BAL *//* main gain / main loss = the FIRST item of the card's row; a long item gives its first clause (the row's own «, » list split, as kaRows splits a list) at rest — the lifted plaque shows every item whole */
function mainOf(x){x=String(x||"");if(x.length<=KAC.short)return x;const P=(typeof kSplitTop==="function"?kSplitTop(x,/, /y):x.split(", ")).map(q=>String(q).trim()).filter(Boolean);return P[0]||x}
/* act-card3 ONE RENDER of the accuse facts (ACCUSE-PLAQUE jaccp = data only, a.proof={n,m,w,wm,none,seen} from jcharge / jaccr; OD 29/11 ~20:31Z): [cls, words] parts, green enough · red short */
function proofParts(P){if(!P)return[];if(P.none)return[["r","Chưa có chứng cứ"]];if(P.seen)return[["g","Chứng cứ: đã thấy"]];const o=[[P.n>=P.m?"g":"r",`Chứng cứ ${P.n}/${P.m}`]];if(P.wm>0)o.push([P.w>=P.wm?"g":"r",`Nhân chứng ${P.w}/${P.wm}`]);return o}
/* sub-line parts (plain text, aria / popover): odds · Tốn … · Được … · Mất … · Chứng cứ n/m (every item whole) */
/* B-RV-4: the gain parts as the card labels them: [label, items] — a rolled act's «Được ngay» items (either way) first, then «Thành» */
function gainParts(C){const gl=C.one?"Được":"Thành",k=C.one?0:Math.min(C.ga|0,C.g.length);return [k?["Được ngay",C.g.slice(0,k)]:null,C.g.length>k?[gl,C.g.slice(k)]:null].filter(Boolean)}
function subParts(a){const C=kitActCore(a),rl=C.one?"Mất":"Bại";return [C.word,...C.ton.map((x,i)=>i?x:"Tốn "+x),...gainParts(C).map(p=>p[0]+" "+p[1].join(", ")),C.r.length?rl+" "+C.r.join(", "):"",...proofParts(C.proof).map(x=>x[1])].filter(Boolean)}
/* KK54 (OWNER 27/11 ~04:33Z/04:39Z «được là xanh lá, mất là đỏ … quên hết kit chuẩn»; KIT §224 kaRows + §312 kcls + kit odds part) + KK93 ACT CARD: the sub-line of EVERY plaque / focus button is built by this ONE kit function, in kit rows:
   row 1 = the odds word (kit ODDS part, kitOdds) + each Tốn cost as a kit .ef chip (time «2 khắc» = .t ink, any other cost = .r red) + «Chứng cứ n/m» (.ef.n);
   row 2 (AT REST, .kac-main) = the main gain (.ef.g green, «Được …» / «Thành …») + the main loss (.ef.r red, «Mất …» / «Bại …»);
   rows 2–3 (LIFTED, .kac-full) = every gain item, every loss item, whole. Never plain one-colour text; the separator dot travels WITH the part after it. */
function subHTML(a){const C=kitActCore(a),GP=gainParts(C),gl=GP.length?GP[0][0]:"Được",rl=C.one?"Mất":"Bại";let n=0;const keep=x=>String(x).replace(/ (?=[+−\-]{1,3}(?:[\s,;]|$))/g,"\u00a0").replace(/ (?=\d)/g,"\u00a0").replace(/([+−\-])(?=[+−\-])/g,"$1\u2060")/* line-break law (OD 23/11 ~20:30Z): «thiện cảm +», «Bạc 30», «quý ta −−» never split */;const chip=(cls,x)=>`${n++?" ":""}<span class="ef ${cls}">${n>1?'<i class="ksepd">· </i>':""}${esc(keep(x))}</span>`;
 let r1="";if(C.word){if(typeof kitOdds==="function"&&typeof kitOddsLv==="function"&&kitOddsLv(C.word)>=0)r1+=`<span class="kfoc-od">${kitOdds(C.word)}</span> `;else r1+=chip("n",C.word)}
 let wy=0;C.ton.forEach((x,i)=>{const time=typeof KA_TIME!=="undefined"&&KA_TIME.test(x),way=/^[^:()]{1,40}: /.test(x)&&!/^(Nhẹ|Vừa|Nặng)\s/.test(x)&&wy++>0;/* a TIER list «Nhẹ …: · Vừa …:» stays whole (each tier's own price, LIVE canon RV-215 / d-focus-gm D-FOCUS-GM-4); it wraps (kpk-brk) */r1+=chip((time?"t":"r")+(way?" kac-lift":""),(i?"":"Tốn ")+x)});/* K-PLAQUE-TONCUT (LE-6 note 1, laws 3/10): a Tốn listed WAY BY WAY («Quạt mực: 2 khắc, Đức 4 · Hắt nước: …», a ONE door) shows AT REST only its first way — the one the ✓ runs (never a tier list) (RV-E2-91 queue 1) — and every way when lifted (.kac-lift, like .kac-main / .kac-full); the rest plaque stays one board height, never hidden below the stage */
 proofParts(C.proof).forEach(x=>{r1+=chip(x[0]+" kac-pf",x[1])});
 n=0;let r2="";if(C.g.length)r2+=chip("g",gl+" "+mainOf(C.g[0]));if(C.r.length)r2+=chip("r",rl+" "+mainOf(C.r[0]));
 n=0;let fg=GP.map(p=>chip("g",p[0]+" "+p[1].join(", "))).join("");n=0;let fr=C.r.length?chip("r",rl+" "+C.r.join(", ")):"";
 const same=fg+fr===""||(C.g.length<=1&&C.r.length<=1&&mainOf(C.g[0]||"")===(C.g[0]||"")&&mainOf(C.r[0]||"")===(C.r[0]||""));
 return (r1?`<span class="kac-r kac-r1">${r1}</span>`:"")+(r2?`<span class="kac-r kac-r2${same?"":" kac-main"}">${r2}</span>`:"")+(same?"":(fg?`<span class="kac-r kac-full">${fg}</span>`:"")+(fr?`<span class="kac-r kac-full">${fr}</span>`:""))}
/* KIT §98.20b PLAQUE FACE = Tốn / Được / Mất + odds word, EACH IN ITS OWN PLACE (law 3, owner OD 30/11 ~01:24Z «before: Tốn / Được / Mất + odds word»;
   MAIN 213 order 30/11 04:52Z + Foreman E KIT REQUEST 05:28Z, btn-count-3011 §v2 ②.a/②.b: a lifted plaque showed only «odds · Tốn», Mất empty on all 63 cards).
   An act that carries `duoc` / `mat` (arrays of {t,c}: c = "g" green / "r" red / "n" ink, from kitFaceOf) shows the kit ROW block (.kb: label column + value column,
   the same rows as every kit card): the odds word (kit meter, a range «Hiểm đến Có cơ» = two meters) on top, then «Tốn», «Được», «Mất» — an empty one says «không»
   (OD 26/11 ~17:55Z KEEP ALL rows). An act without them (a pure navigation plaque: «Chọn», «Theo đến») keeps the one-line «odds · Tốn». */
function oddsFace(w){if(!w||typeof kitOdds!=="function"||typeof kitOddsLv!=="function")return w?`<span class="ef n">${esc(w)}</span>`:"";const R=String(w).split(/\s+đến\s+/);
 if(R.length===2&&kitOddsLv(R[0])>=0&&kitOddsLv(R[1])>=0)return `${kitOdds(R[0])}<i class="ksepd kfoc-to"> đến </i>${kitOdds(R[1])}`;return kitOddsLv(w)>=0?kitOdds(w):`<span class="ef n">${esc(w)}</span>`}
function faceHTML(a){const ch=(x,c,i)=>`${i?'<i class="ksepd">· </i>':""}<span class="ef ${c||"n"}">${typeof kNwMk==="function"?kNwMk(esc(x)):esc(x)}</span>`;/* K-MK-NOWRAP: the kit .knw join (j19 kNwMk) keeps a mark with its word */
 const tn0=(a.ton?String(a.ton).split(/\s*·\s*/):[]).filter(Boolean);[].concat(a.tonX||[]).forEach(x=>{if(!tn0.some(y=>y.replace(/\s+/g," ")===String(x).replace(/\s+/g," ")))tn0.push(x)});/* K-TON-LATER: a later price the host's own Tốn left out */const tn=tn0.map(x=>({t:x,c:typeof KA_TIME!=="undefined"&&KA_TIME.test(x)?"t":"r"}));
 const row=(k,l,L)=>`<span class="kr kr-${k}"><span class="krl">${l}</span><span class="krv">${L.length?L.map((x,i)=>ch(x.t,x.c,i)).join(" "):ch("không","n",0)}</span></span>`;
 const pf=(a.pf||[]).map(x=>({t:x[1],c:x[0]}));/* act-card3: the accuse facts (Chứng cứ n/m · Nhân chứng) in their own row */
 return (a.word?`<span class="kfoc-od kfoc-odr">${oddsFace(a.word)}</span>`:"")+row("ton","Tốn",tn)+row("duoc","Được",[].concat(a.duoc||[]))+row("mat","Mất",[].concat(a.mat||[]))+(pf.length?row("proof","Chứng cứ",pf.map(x=>({t:x.t.replace(/^Chứng cứ:?\s*/,""),c:x.c}))):"")+(a.kem&&a.kem.length?row("kem","Kèm",[].concat(a.kem)):"")/* K-PLAQUE-KEM: the card's Kèm row (only when there is one, as on the cards) */+(a.ways&&a.ways.length?row("note",a.ways.length>1?"Ra một trong":"Ghi chú",[{t:a.ways.join(", "),c:"n"}]):"")+(a.road&&a.road.length?row("note","Ghi chú",[].concat(a.road)):"")}/* K-FACE-WAYS *//* K-PLAQUE-NOTE: the plot road the act will run, one quiet Ghi chú row (kitFaceOf o.road) */
const hasFace=a=>!!a&&(Array.isArray(a.duoc)||Array.isArray(a.mat));
/* the ONE reader of a kit card button's rows → the plaque face fields (every host that hangs a card's act as a plaque: jkpcard, jdf → ring / focus, jkstage).
   Được = the gain rows (Thành, Được) + a green «hỏng thì vẫn …» piece; Mất = the loss rows (Mất, Bại, Kèm) + a «Mất (…)» note piece (tier cards that keep
   their tier losses in Ghi chú); the odds word = the card's kit meter (or a range written «X đến Y»). Text only, the card's own colours. */
/* K-PLAQUE-NOTE (FOREMAN D 01/12 D-FOCUS-GM-5 (e); law 3 Mất = real outcomes only, law 4 one reader): a plot face carries its ROAD as Kèm pieces (j70FaceLine
   «Bày mưu <route>: chuẩn bị N tuần chờ …» + «ra tay ngay chỉ <odds> – <name> sinh nghi … bỏ mưu», K-HINT-ROAD) — a hint of the road that will run, never a loss:
   kitFaceOf keeps them OUT of Mất and gives them as o.road (the plaque's one quiet «Ghi chú» row, faceHTML), so every plaque host (jkpcard, jdf, jkstage) reads the same */
const KIT_FACE_ROAD=KIT_HINT_ROAD;window.KIT_FACE_ROAD=KIT_FACE_ROAD;/* B-RV-9 union (law 4 one reader, law 11): the plaque reads the road with the kit's ONE road test jk2b KIT_HINT_ROAD (K-HINT-ROAD-NGHI: every half + the «<name> sinh nghi thì khó thành hơn» / «sa xuống <odds> thì đành bỏ mưu» pieces), never a second regex that missed the split pieces (they went to Mất) */
function kitFaceOf(b){const T=e=>e?e.textContent.replace(/\s+/g," ").trim():"";const o={word:"",ton:"",duoc:[],mat:[],kem:[],road:[],tonX:[]};if(!b||!b.querySelector)return o;
 const cl=e=>/\bg\b/.test(e.className)?"g":/\br\b/.test(e.className)?"r":"n",seen=new Set();
 const put=(L,e,c)=>{const t=T(e).replace(/^·\s*/,"");if(!t||/^không$/i.test(t))return;if((L===o.mat||L===o.kem)&&KIT_FACE_ROAD.test(t))L=o.road,c="n";const k=(L===o.duoc?"d|":L===o.kem?"k|":"m|")+t;if(seen.has(k))return;seen.add(k);L.push({t,c:c||cl(e)})};
 const chips=r=>[...r.querySelectorAll(".krv .ef, .krv .kitem > .ef")].filter(e=>!e.closest(".kdup")||e.classList.contains("kdup")).filter((e,i,A)=>!A.some(x=>x!==e&&x.contains(e)));
 b.querySelectorAll(".kr-thanh, .kr-duoc").forEach(r=>chips(r).forEach(e=>put(o.duoc,e)));
 b.querySelectorAll(".kr-mat, .kr-bai, .kr-kem").forEach(r=>chips(r).forEach(e=>{if(cl(e)==="g"&&r.classList.contains("kr-bai"))put(o.duoc,e,"g");else if(cl(e)!=="g")put(r.classList.contains("kr-kem")?o.kem:o.mat,e,cl(e)==="n"?"n":"r")}));/* K-PLAQUE-KEM (FOREMAN D 01/12 17:35Z, RV-D-26 F1; law 3): a card's Kèm piece (side effect / either-way «kèm ngay», K-KEM-EITHER) is the plaque's own Kèm row (o.kem), never the act's own loss in Mất */
 b.querySelectorAll(".kr-note .krv .ef, .kr-note .krv").forEach(e=>{const t=T(e);const m=t.match(/^Mất \(([^)]*)\):\s*(.+)$/);if(m)put(o.mat,{textContent:`${m[1]}: ${m[2]}`,className:"ef r"},"r")});
 /* a line in the kitParse form (odds chip + «kl» labels + «ef» pieces, no .kr rows yet): the same places by label */
 if(!b.querySelector(".kr")){let lab="";b.querySelectorAll(".kl, .ef").forEach(e=>{if(e.classList.contains("kl")){lab=T(e).toLowerCase();return}if(e.closest(".oc"))return;
  if(lab==="thành"||lab==="ngay"&&cl(e)==="g"||!lab&&cl(e)==="g")put(o.duoc,e);else if(lab==="hỏng"||lab==="bại"||lab==="kèm"||lab==="mất")cl(e)==="g"?put(o.duoc,e,"g"):put(lab==="kèm"?o.kem:o.mat,e,cl(e)==="n"?"n":"r");else if(lab==="tốn"&&!o.ton0)o.ton0=1})}
 const ocs=[...b.querySelectorAll(".oc")].map(T).filter(w=>typeof kitOddsLv==="function"&&kitOddsLv(w)>=0);
 o.word=T(b.querySelector(".kodm>b,.kodds b"))||"";if(ocs.length===2&&/đến/.test(T(b.querySelector(".oc").parentElement)))o.word=ocs[0]+" đến "+ocs[1];else if(!o.word&&ocs[0])o.word=ocs[0];
 {const W="("+KIT_ODDS.join("|")+")",bt=T(b),m2=bt.match(new RegExp("khả năng từ "+W+" đến "+W)),m1=bt.match(new RegExp("\\(khả năng "+W+"[;)]"));if(m2)o.word=m2[1]+" đến "+m2[2];else if(m1&&!o.word)o.word=m1[1]}/* K-TIER-RANGE: the odds range of a tier / door face (kitLineRange note) */
 /* K-FACE-WAYS (E2-N1-RIVAL-3 KIT REQUEST, law 3 + OD L2897 «the face before the tap shows the tier's range»): the card's Ghi chú names the ways the tier
    picks among («ra một trong: Hắt nước, Hắt trà, Quạt mực», kitLineRange note) or the one way it runs «(Hạ nhục)» → o.ways = those names (the face row «Ra một trong») */
 {const nt=T(b.querySelector(".kr-note .krv"))||"";const m=nt.match(/ra một trong:?\s*([^;.()]+)/i),m1=!m&&nt.match(/^\(([^()]{1,40})\)$/);o.ways=m?m[1].split(/\s*,\s*|\s+hoặc\s+/).map(x=>x.trim()).filter(Boolean):m1?[m1[1].trim()]:[]}
 o.ton=T(b.querySelector(".kr-ton .krv"))||"";if(/^không$/i.test(o.ton))o.ton="";
 /* K-TON-LATER: the Tốn pieces paid only later («Bạc 25 khi ra tay», «… (khi thành)», «… chỉ khi …») ride as o.tonX, so a host that writes its own Tốn from the act's price (jdf ring acts, kit page) still names them exact (faceHTML adds the missing ones) */
 b.querySelectorAll(".kr-ton .krv .ef").forEach(e=>{const t=T(e);if(t&&/(khi\s+ra tay|\(khi\s+thành\)|chỉ khi\s)/.test(t)&&!o.tonX.includes(t))o.tonX.push(t)});return o}
window.kitFaceOf=kitFaceOf;
/* LC51-B union of §98.20b PLAQUE FACE (LIVE kit-tier-rows) + §98.1 ACT CARD (KK93): ONE plaque, two states — AT REST the KK93 rows (subHTML: the card's own rows, main items);
   LIFTED the §98.20b FACE block (faceHTML: odds · Tốn · Được · Mất each in its own row, «không» when empty, + «Chứng cứ» for an accuse act). The face fields come from the host
   (a.duoc / a.mat from kitFaceOf) or, for an act that only carries its source card / line (a.src / a.line: TALK-MERGE sets, dialog answers), from the SAME kitActCore. */
/* LC51-B × K-FACE-WAYS (law 11): an act that only carries its source card gets the same «Ra một trong / Ghi chú» ways from that card (kitFaceOf), as the jdf / jkpcard hosts do */
function waysOf(a){if(a.ways)return a.ways;try{const s=a.src&&a.src.nodeType===1?a.src.outerHTML:a.src;if(!s)return[];const t=document.createElement("template");t.innerHTML=String(s);const b=t.content.querySelector("button");return b?(kitFaceOf(b).ways||[]):[]}catch(e){return[]}}
function faceOf(a){if(!a)return null;const C=kitActCore(a),pf=proofParts(C.proof);if(hasFace(a))return Object.assign({},a,{word:a.word||C.word,ton:a.tonOwn?a.ton/* E2-DCHAIN-1 (law 3 face = tap, D-FOCUS-GM-3/6): a host that read its Tốn from the real source (jdf: plot pick, picked member, tier kline range) keeps it */:C.ton.length?C.ton.join(" · "):a.ton,pf,ways:waysOf(a)});/* the face's Tốn = the at-rest Tốn (kitActCore: the card's own Tốn row), never a second reading */
 if(!(C.g.length||C.r.length||C.ton.length||pf.length))return null;const L=(xs,c)=>xs.map(t=>({t,c}));return {word:C.word,ton:C.ton.join(" · "),duoc:L(C.g,"g"),mat:L(C.r,"r"),pf,ways:waysOf(a)}}
/* a.tag (ACCUSE-PLAQUE K-PLAQUE-FACT, folded into §98.1 ACT CARD): a short fact line of the act (the crime it names) — kit html from the host's kit reader, shown under the name at rest */
function btnHTML(a,i){const sub=subParts(a).join(" · "),st=storyOf(a),tg=a.tag&&!kitActCore(a).proof?String(a.tag):""/* act-card3 ONE RENDER: an act with proof facts shows them once, as kit chips in its rows (never the tag copy too) */,tgt=tg.replace(/<[^>]+>/g,"").trim();
 const full=[a.n,tgt,sub].filter(Boolean).join(" · ");const sh=sub?subHTML(a):"",FA=faceOf(a);return `<button type="button" class="kfoc-b${FA?" kfoc-face":""}${a.off?" kfoc-off kitoff":""}${(st||a.off&&a.why)?" kfoc-hasi":""}" data-i="${i}" data-id="${esc(a.id)}" aria-label="${esc(full)}" title="${esc(full)}">${picHTML(a)}<span class="kfoc-t"><b>${esc(a.n)}</b>${tg?`<i class="kfoc-tag">${tg}</i>`:""}${sh?`<small>${sh}</small>`:""}</span>${FA?`<small class="kb kfoc-kb">${faceHTML(FA)}</small>`:""}${(st||a.off&&a.why)?`<span class="khap kfoc-i" role="button" tabindex="0" aria-label="Chi tiết" title="Chi tiết">!</span>`:""}</button>`}
function fac(F){try{if(typeof j59fac==="function")return j59fac(F.src,F.p)||1}catch(e){}return 1}
function open(o){if(CUR)CUR.destroy();const A=area(),K=KIT_FOC,m=kv(),src=(o.fig&&(o.fig.currentSrc||o.fig.src))||(typeof o.fig==="string"?o.fig:"")||"";
 const F={o,A,m,src,p:o.p,groups:o.groups||[],group:o.group||(o.groups&&o.groups[0]&&o.groups[0].k),anims:[],open:true,playing:false};CUR=F;
 const el=F.el=document.createElement("div");el.className="kfoc kfoc-"+m;el.setAttribute("role","dialog");el.setAttribute("aria-label","Gặp riêng");
 el.style.cssText=`left:${A.left}px;top:${A.top}px;width:${A.w}px;height:${A.h}px`;
 el.innerHTML=`<div class="kfoc-bg" aria-hidden="true"></div><div class="kfoc-veil"></div><img class="kfoc-fig" alt="" draggable="false"><div class="kfoc-tabs pctabs"></div><div class="kfoc-col kfoc-l"></div><div class="kfoc-col kfoc-r"></div><div class="kfoc-plate"></div><div class="kfoc-play" hidden></div><div class="kfoc-hud kgame" hidden><span class="kgmk"></span><span class="kgclk"></span></div><div class="kfoc-say" hidden></div><div class="kfoc-skipw" hidden></div><button type="button" class="kit-x kfoc-x" aria-label="Lui" title="Lui">✕</button>`;
 try{const tk=o.fig&&o.fig.closest&&o.fig.closest(".tok");if(tk){F.tok=tk;F.tokVis=tk.style.visibility;tk.style.visibility="hidden"}}catch(e){}
 try{const si=document.getElementById("scimg");const bi=si&&(si.style.backgroundImage||getComputedStyle(si).backgroundImage);if(bi&&bi!=="none"){el.querySelector(".kfoc-bg").style.backgroundImage=bi;el.classList.add("kfoc-hasbg")}}catch(e){}
 if(still())el.classList.add("kfoc-still");
 A.g.appendChild(el);F.q=s=>el.querySelector(s);F.img=F.q(".kfoc-fig");F.tabs=F.q(".kfoc-tabs");F.cl=F.q(".kfoc-l");F.cr=F.q(".kfoc-r");F.plate=F.q(".kfoc-plate");
 F.img.src=src;
 const plate=o.plate||{};try{const p=o.p;F.plate.innerHTML=plate.html||(typeof j59tagHTML==="function"&&p?`<span class="kfoc-tag" style="--tc:${typeof j59col==="function"?j59col(p):"#5a6878"}">${j59tagHTML(p,p.name)}</span>`:`<span class="kfoc-tag"><span class="j59n">${esc(plate.name||"Người lạ")}</span></span>`)}catch(e){}
 const body=typeof kitFigBody==="function"&&src?kitFigBody(src,()=>{if(CUR===F&&F.open)layout(F)}):null;F.body=body;
 layout(F);build(F);
 F.q(".kfoc-x").addEventListener("click",()=>{if(F.playing){const ob=F.playO&&F.playO.onBack;if(ob){try{ob()}catch(e){}}if(F.playing)F.endPlay()}else F.close()});
 el.addEventListener("click",e=>{const b=e.target.closest(".kfoc-b");if(!b)return;if(b.closest(".kpk")){/* §98.11: a plaque — kitPick owns real taps (lift, ✓); a robot / keyboard click acts at once (unless kitPick just picked it) */if(e.detail!==0||F.__kpkT&&performance.now()-F.__kpkT<60)return;const a0=F.cur[+b.dataset.id];if(!a0||a0.off)return;try{F.kp&&F.kp.destroy();F.kp=null}catch(x){}if(F.pick){const f=F.pick;F.pick=null;f(a0.id);return}if(o.onAct)o.onAct(a0.id);return}const a=F.cur[+b.dataset.i];if(!a)return;
  if(e.target.closest(".kfoc-i")){e.stopPropagation();const sub=subParts(a).join(" · ");const head=b.classList.contains("kfoc-clamp")?`<div class="kpopt">${esc(a.n)}</div>${sub?`<p>${esc(sub)}</p>`:""}`:"";try{kpPop(b,head+(a.off&&a.why?`<div class="kpopt">${esc(a.why)}</div>`:"")+storyOf(a),{})}catch(x){}return}
  if(a.off){try{kpPop(b,`<div class="kpopt">${esc(a.why||"Chưa làm được")}</div>`,{})}catch(x){}return}
  if(F.pick){const f=F.pick;F.pick=null;f(a.id);return}
  if(o.onAct)o.onAct(a.id)});
 el.addEventListener("click",e=>{if(F.opening&&e.target.closest(".kfoc"))F.skipOpen()},true);
 F.setGroup=k=>setGroup(F,k);F.setGroups=G=>setGroups(F,G);F.say=(L,oo)=>say(F,L,oo||{});F.choices=(L,cb)=>choices(F,L,cb);F.play=oo=>playOn(F,oo||{});F.intro=oo=>intro(F,oo||{});F.endPlay=()=>playOff(F);F.hud=(mk,ck)=>hud(F,mk,ck);F.react=r=>react(F,r);
 F.close=()=>close(F);F.destroy=()=>destroy(F);F.figRect=()=>F.img.getBoundingClientRect();F.skipOpen=()=>{F.opening=false;[...F.anims].forEach(a=>{try{a.finish()}catch(e){}})};
 animateOpen(F);return F}
function stageRect(F){/* the figure's rect on the stage she stands on (live token if still in the DOM, else the rect passed at open) */
 try{const e=F.o.fig;if(e&&e.getBoundingClientRect&&e.isConnected){const r=e.getBoundingClientRect();if(r.width>20&&r.height>40)return r}}catch(x){}
 const f=F.o.from;return f&&f.width>20&&f.height>40?f:null}
function layout(F){const K=KIT_FOC,A=F.A,m=F.m,v=F.body||{t:.02,b:.99,ar:.42,ht:.05},Z=typeof KIT_SIZE==="object"?KIT_SIZE.fig.XL:{h:398,cw:220};
 /* OWNER 25/11 ~07:00Z: the focus figure is the STAGE figure copied 1:1 — same px size, same feet line, same spot on the painting (never a smaller figure). Only when no stage rect exists (no token) the old standard body applies. */
 let sr=stageRect(F);if(sr&&(sr.bottom>A.top+A.h+2||sr.top<A.top-2||sr.right<A.left||sr.left>A.left+A.w))sr=null;/* token scrolled out of the focus area: stage standard body instead */let ih,iw,cx,top,floor;
 if(sr){ih=sr.height;iw=sr.width;cx=sr.left+sr.width/2-A.left;top=sr.top-A.top;floor=top+v.b*ih;F.copy=true}
 else{const std=typeof KIT_FIG==='object'?Math.min(KIT_FIG.h*A.h,KIT_FIG.maxPx):Z.h,H=std*fac(F);ih=H/Math.max(.2,(v.b-v.t));iw=ih*(v.ar||.42);cx=A.w/2;floor=A.h-K.floorPad[m];top=floor-v.b*ih;F.copy=false}
 const half=Math.max(Z.cw,iw*Math.max(.3,(v.r||1)-(v.l||0)))/2,minRoom=200;/* both button columns need room: the spot only moves when a column would drop under minRoom (edge person) */
 /* KK60 (G1 BIG #21, law 11): when the screen cannot give BOTH sides minRoom (wide figure on Fold), the figure centres instead of the right clamp winning and pushing the left column off-screen */
 if(A.w-2*(half+K.colGap+4)<2*minRoom)cx=A.w/2;else{if(cx-half-K.colGap-4<minRoom)cx=minRoom+half+K.colGap+4;if(A.w-cx-half-K.colGap-4<minRoom)cx=A.w-minRoom-half-K.colGap-4}
 /* KK84 K-FOC-PLATE (OWNER 29/11 ~17:48Z «Lỗi tên dưới chân kìa», laws 10 + 11): the name plate under the feet (title plate + rank + name) is measured and sits WHOLE
    inside the focus layer, above the tab bar: plate top = feet + plateGap (the stage tag's own gap); when the layer has no room under the feet the PLATE rises
    over the hem by the missing px (§92.5: figure size + feet line never move; never the plate cut, never over the bar). Plate width = its one-line width
    (max-content, ≤ layer − 8 px), kept inside the layer sideways; never squeezed into a narrow pill. */
 const pW=F.plate.offsetWidth||F.plateW||0,pH=F.plate.offsetHeight||F.plateH||0;if(pH){F.plateW=pW;F.plateH=pH}
 const ht=(typeof kitFigTop==="function"?kitFigTop(v):v.t);const need=K.tabH+K.headGap+44;let head=top+ht*ih;if(head<need){top+=need-head;floor+=need-head;head=need}
 F.geo={cx,floor,ih,iw,top,head,cw:Z.cw,H:ih*(v.b-v.t)};
 const s=F.img.style;s.left=(cx-iw/2)+"px";s.top=top+"px";s.width=iw+"px";s.height=ih+"px";
 const tb=F.tabs.style;tb.left="0";tb.right="0";tb.bottom=(A.h-(head-K.headGap))+"px";
 const availL=cx-half-K.colGap-4,availR=A.w-cx-half-K.colGap-4;
 /* KK60 (G1 BIG #21): a column NEVER leaves the focus layer — width ≥ colMin (title 2 lines + «!» popover), ≤ half the layer; when the side room is smaller it steps over the figure's side edge (inside 4px of the layer edge) instead of being cut; plaque + «!» stay on screen (kit §92.1g) */
 const cMax=Math.floor(A.w/2-4-K.colGap/2);
 for(const [side,c] of [["l",F.cl],["r",F.cr]]){const room=side==="l"?availL:availR,cw=Math.min(K.col[m],cMax,Math.max(K.colMin[m],room)),cs=c.style;cs.width=cw+"px";c.classList.toggle("kfoc-slim",cw<K.slimW[m])/* narrow column: no act picture, the name + price get the room (as kpk-slim; a price is never cut) */;cs.top=Math.max(0,head+4)+"px";cs.height=Math.max(60,floor-head-4)+"px";
  if(side==="l")cs.left=Math.max(4,cx-half-K.colGap-cw)+"px";else cs.left=Math.min(A.w-4-cw,cx+half+K.colGap)+"px"}
 {const pt=Math.min(floor+K.plateGap,A.h-K.plateFloor-pH),half2=Math.min(pW,A.w-8)/2;F.plate.style.top=Math.max(0,pt)+"px";F.plate.style.left=Math.max(4+half2,Math.min(A.w-4-half2,cx))+"px"}
 const pl=F.q(".kfoc-play").style;pl.left=Math.max(0,cx-iw/2-40)+"px";pl.width=(iw+80)+"px";pl.top=top+"px";pl.height=ih+"px";
 el_btn(F);if(F.cur)clampMark(F)}
function el_btn(F){const h=KIT_FOC.btnH[F.m],p=KIT_FOC.pic[F.m];F.el.style.setProperty("--kfh",h+"px");F.el.style.setProperty("--kfp",p+"px")}
function build(F){const G=F.groups,g=G.find(x=>x.k===F.group)||G[0];F.cur=g?g.acts:[];
 F.tabs.innerHTML=G.length>1?G.map(x=>`<button type="button" class="pct${x.k===(g&&g.k)?" on":""}" data-k="${esc(x.k)}">${esc(x.n)}${x.tot!=null?` ${x.can!=null?x.can+"/":""}${x.tot}`:""}</button>`).join(""):"";
 F.tabs.onclick=e=>{const b=e.target.closest(".pct");if(b&&b.dataset.k!==F.group)setGroup(F,b.dataset.k)};
 fill(F,F.cur)}
function fill(F,list){if(fillPick(F,list))return;const L=[],R=[];list.forEach((a,i)=>(i%2?R:L).push(btnHTML(a,i)));F.cl.innerHTML=L.join("");F.cr.innerHTML=R.join("");clampMark(F)}
/* KIT §98.11 FOCUS ACTS = THẺ GỖ TREO (KIT-STAGE-R3; OD 26/11 ~19:00Z the new kit replaces every old frame of the same kind; ~18:55Z «bên phải là sẽ thả xuống mấy cái nút giao tiếp»;
   KIT §98 replace order (1) + (3), KK44 rows jdfv kitFocus acts / F.choices): the focus view's acts and the NPC-initiated choices hang as kitPick plaques on the
   signpost RIGHT of the person (side "r"; kitPick picks the left only when the right cannot hold them), never the old left/right button fan. The plaque IS the same
   kit act button (kitFocus.btn); the group tabs stay the focus view's tabs above the head; ✓ = the same act path (onAct / F.pick); a robot / keyboard click
   (detail 0) on a plaque runs the act at once as before. KIT_FOC.pick=false = the old fan (kit page sample only). */
function fillPick(F,list){try{if(KIT_FOC.pick===false||typeof kitPick==="undefined"||!F.open)return false;F.cl.innerHTML="";F.cr.innerHTML="";
 const acts=list.map((a,i)=>({id:String(i),n:a.n,pic:a.pic,word:a.word,ton:a.ton,off:!!a.off,why:a.why||"",info:a.info||"",src:a.src,line:a.line,duoc:a.duoc,mat:a.mat,proof:a.proof,tag:a.tag}))/* KK93 act card: the row sources travel with the act */;const go=(k=0)=>{if(!F.open||F.cur!==list)return;
  const r=F.img.getBoundingClientRect(),h=F.el.getBoundingClientRect();if(!r.width||!r.height||F.opening){if(k<40)setTimeout(()=>go(k+1),100);return}const A={x:r.left-h.left+r.width*.18,y:r.top-h.top,w:r.width*.64,h:r.height};
  try{F.kp&&F.kp.destroy()}catch(e){}F.kp=kitPick.open({host:F.el,anchor:A,side:"r",acts,dismiss:false,back:()=>{if(!F.open||F.cur!==list||(F.kp&&F.kp.open))return false;fillPick(F,list);return true}/* §98.1g */,onPick:id=>{const a=F.cur[+id];if(!a)return;F.__kpkT=performance.now();if(F.pick){const f=F.pick;F.pick=null;f(a.id);return}if(F.o.onAct)F.o.onAct(a.id)}/* a closed plaque's reason: kitPick itself (§98.1d), no host onOff */})};
 requestAnimationFrame(()=>go(0));return true}catch(e){console.error("kitFocus pick",e);return false}}
function pickOff(F){try{if(F.kp){F.kp.destroy();F.kp=null}}catch(e){}}
/* text never cut: title max 2 lines (clamp) + the sub-line «odds word · Tốn N khắc» whose two parts never break inside (nowrap spans), so on a narrow column it takes 2 lines and the price is never cut; a clamped button gets the «!» so the full name + sub-line show in the popover (aria/title carry it too) */
function clampMark(F){F.el.querySelectorAll(".kfoc-b:not(.kfoc-skip)").forEach(b=>{const t=b.querySelector("b"),s=b.querySelector("small");b.classList.remove("kfoc-sub3");if(s&&s.scrollHeight>s.clientHeight+1)b.classList.add("kfoc-sub3")/* a sub-line of 3 lines (2 costs on a narrow column): title gives up its 2nd line, the price is never cut */;const cut=(t&&t.scrollHeight>t.clientHeight+1)||(s&&s.scrollWidth>s.clientWidth+1);
  b.classList.toggle("kfoc-clamp",!!cut);if(cut&&!b.querySelector(".kfoc-i")){b.classList.add("kfoc-hasi");b.insertAdjacentHTML("beforeend",`<span class="khap kfoc-i" role="button" tabindex="0" aria-label="Chi tiết" title="Chi tiết">!</span>`)}})}
/* replace the groups (caller's live counts); keeps the current group if it still exists; no fold animation; during choices/play the acts wait until play/choices end */
function setGroups(F,G){F.groups=G||[];if(!F.groups.find(x=>x.k===F.group))F.group=F.groups[0]&&F.groups[0].k;if(F.pick||F.playing){F.saved=1;return}build(F)}
function wa(F,el,kf,opt){if(!el.animate)return null;const a=el.animate(kf,Object.assign({fill:"both"},opt));F.anims.push(a);a.onfinish=()=>{const i=F.anims.indexOf(a);if(i>=0)F.anims.splice(i,1)};return a}
function feetDelta(F){const f=F.o.from,r=F.img.getBoundingClientRect();if(!f)return null;const s=f.height/Math.max(1,r.height);return {dx:(f.left+f.width/2)-(r.left+r.width/2),dy:f.bottom-r.bottom,s}}
function animateOpen(F){const K=KIT_FOC,veil=F.q(".kfoc-veil");F.opening=true;const done=()=>{F.opening=false};
 if(still()){wa(F,F.el,[{opacity:0},{opacity:1}],{duration:K.fadeMs}).onfinish=done;return}
 wa(F,veil,[{opacity:0},{opacity:1}],{duration:K.veilMs,easing:"ease-out"});
 const d=feetDelta(F);F.img.style.transformOrigin="50% 100%";
 if(d){const P=n=>({dx:d.dx*(1-n),dy:d.dy*(1-n),s:d.s+(1-d.s)*n}),T=(n,up)=>{const q=P(n);return `translate(${q.dx}px,${q.dy-(up||0)}px) scale(${q.s})`};
  wa(F,F.img,[{transform:T(0),offset:0},{transform:T(.25,8),offset:.25},{transform:T(.5),offset:.5},{transform:T(.75,8),offset:.75},{transform:T(1),offset:1}],{duration:K.walkMs,easing:"cubic-bezier(.2,.7,.2,1)"})}
 else wa(F,F.img,[{opacity:0},{opacity:1}],{duration:K.walkMs});
 wa(F,F.plate,[{opacity:0},{opacity:1}],{duration:K.tabsMs,delay:K.walkMs*.85});
 wa(F,F.tabs,[{opacity:0,translate:"0 -6px"},{opacity:1,translate:"0 0"}],{duration:K.tabsMs,delay:K.tabsAt});
 fan(F,K.walkMs*.85);setTimeout(done,K.walkMs+K.fanStagger*8+K.fanMs)}
function fan(F,delay){const K=KIT_FOC;if(still())return;const bs=[...F.cl.querySelectorAll(".kfoc-b"),...F.cr.querySelectorAll(".kfoc-b")].sort((a,b)=>(+a.dataset.i)-(+b.dataset.i));
 const cx=F.geo.cx;bs.forEach((b,n)=>{const r=b.getBoundingClientRect(),er=F.el.getBoundingClientRect();const dx=(er.left+cx)-(r.left+r.width/2);wa(F,b,[{opacity:0,transform:`translateX(${dx}px) scale(.85)`},{opacity:1,transform:"none"}],{duration:K.fanMs,delay:delay+n*K.fanStagger,easing:"cubic-bezier(.2,.7,.2,1)"})})}
function setGroup(F,k){if(!F.open||k===F.group)return;const K=KIT_FOC;F.group=k;const swap=()=>{build(F);fan2(F)};
 if(still()){swap();return}
 const bs=[...F.el.querySelectorAll(".kfoc-b")];bs.forEach(b=>wa(F,b,[{opacity:1},{opacity:0,transform:"scale(.9)"}],{duration:K.foldOpenMs}));setTimeout(()=>{if(F.open)swap()},K.foldOpenMs)}
function fan2(F){const K=KIT_FOC;if(still())return;[...F.el.querySelectorAll(".kfoc-b")].forEach((b,n)=>wa(F,b,[{opacity:0,transform:"scale(.9)"},{opacity:1,transform:"none"}],{duration:K.fanMs,delay:n*K.fanStagger*.5}))}
function say(F,L,oo){pickOff(F);const box=F.q(".kfoc-say");const lines=(L||[]).slice();let i=0;F.cl.classList.add("kfoc-fold");F.cr.classList.add("kfoc-fold");F.plate.hidden=true;
 const show=()=>{const l=lines[i];if(!l){box.hidden=true;F.plate.hidden=false;F.cl.classList.remove("kfoc-fold");F.cr.classList.remove("kfoc-fold");sayLift(F,0);if(oo.onDone)oo.onDone();return}
  const face=l.face&&typeof kitFaceH==="function"?kitFaceH(l.face,"xs"):"";const last=i===lines.length-1;
  box.innerHTML=`<span class="kfoc-sayf">${face}</span><span class="kfoc-sayn">${esc(l.who||"")}</span><p>${esc(l.text)}</p><button type="button" class="kfoc-next">${last?"Tiếp ▸":"Tiếp ▸"}</button>`;box.hidden=false;
  if(!still())wa(F,box,[{opacity:0,translate:"0 12px"},{opacity:1,translate:"0 0"}],{duration:KIT_FOC.sayRiseMs});
  sayLift(F,1);box.querySelector(".kfoc-next").onclick=()=>{i++;show()}};
 const go=()=>show();if(F.opening)setTimeout(go,KIT_FOC.walkMs);else go()}
/* SAY box never covers the figure: while it shows, the tabs hide and the figure (individual `translate`, composes with the walk transform) rises by the overlap, never above the layer top */
function sayLift(F,on){const box=F.q(".kfoc-say");let dy=0;if(on&&!box.hidden){const bt=box.offsetTop,feet=F.geo.floor+4;dy=Math.max(0,Math.min(feet-bt,F.geo.top+F.geo.ih*(F.body?F.body.t:.02)-4))}
  F.tabs.style.visibility=dy?"hidden":"";F.img.style.translate=dy?`0 ${-dy}px`:"";F.lift=dy}
function choices(F,L,cb){sayLift(F,0);const box=F.q(".kfoc-say");box.hidden=true;F.plate.hidden=false;F.cur=L;F.pick=cb;fill(F,L);F.cl.classList.remove("kfoc-fold");F.cr.classList.remove("kfoc-fold");fan2(F)}
function playOn(F,oo){pickOff(F);F.playing=true;F.playO=oo;const sw=F.q(".kfoc-skipw");sw.innerHTML="";sw.hidden=true;
  if(oo.skip){const k=oo.skip;sw.innerHTML=`<button type="button" class="kfoc-b kfoc-skip" aria-label="${esc([k.n,k.sub].filter(Boolean).join(" · "))}"><span class="kfoc-t"><b>${esc(k.n||"Làm luôn")}</b>${k.sub?`<small>${esc(k.sub)}</small>`:""}</span></button>`;sw.hidden=false;
   sw.firstChild.onclick=e=>{e.stopPropagation();try{if(k.onSkip)k.onSkip()}catch(x){}}}
F.cl.classList.add("kfoc-fold");F.cr.classList.add("kfoc-fold");F.tabs.hidden=true;F.plate.hidden=true;const pl=F.q(".kfoc-play");pl.hidden=false;pl.innerHTML="";document.documentElement.classList.add("kfoc-playing");
 const x=F.q(".kfoc-x");x.classList.add("kfoc-back");x.textContent="◂";x.setAttribute("aria-label","Quay lại");x.title="Quay lại";return pl}
/* KIT §92.4 (review/kit-mg-intro) RULES CARD IN THE PLAY LAYER: F.intro({title,rows:[[label,text,cls]],go:"Sẵn sàng",sub:"bắt đầu chơi",onGo}) — call it right after F.play(): the same «Luật chơi · <title>» block the Điểm trang rules screen (kgReady, j82) shows
   (kit heading .kpst + kit rows kg82Rows + kit button .kgr-go), centred in the focus view (the play layer itself is only the figure's width; the card is a child of the focus root, removed when the play ends), ONE-line title, closes itself on go. The skip button F.play({skip}) already gives («Bỏ qua · kết quả thường») stays on top. Private card frames are forbidden (OD:L491): every
   mini-game that has a first «rules» screen on a figure calls this. Returns the card element (null when the layer is not up). */
function intro(F,o){try{if(!F.playing)return null;const host=F.el;const old=host.querySelector(":scope > .kfoc-intro");if(old)old.remove();
 const rows=(o.rows||[]).map(r=>[r[0],r[1],r[2]||"t"]);const rh=typeof kg82Rows==="function"?kg82Rows(rows):rows.map(r=>`<p><b>${esc(r[0])}</b> ${esc(r[1])}</p>`).join("");
 const bc=typeof kg82Btn==="function"?kg82Btn(false):"kbtn";
 const el=document.createElement("div");el.className="kgr kfoc-intro";
 el.innerHTML=`<h4 class="kpst">Luật chơi · ${esc(o.title||"")}</h4>${rh}<button type="button" class="${bc} kgr-go kfoc-introgo">${esc(o.go||"Sẵn sàng")}${o.sub?`<small>${esc(o.sub)}</small>`:""}</button>`;
 host.appendChild(el);const b=el.querySelector(".kfoc-introgo");b.onclick=e=>{e.stopPropagation();el.remove();try{if(o.onGo)o.onGo()}catch(x){console.error("kitFocus.intro",x)}};return el}catch(e){console.error("kitFocus.intro",e);return null}}
function playOff(F){if(!F.playing)return;F.playing=false;F.playO=null;const sw=F.q(".kfoc-skipw");sw.hidden=true;sw.innerHTML="";if(F.saved&&!F.pick){F.saved=null;build(F)}const pl=F.q(".kfoc-play");pl.hidden=true;pl.innerHTML="";const ic=F.el.querySelector(":scope > .kfoc-intro");if(ic)ic.remove();document.documentElement.classList.remove("kfoc-playing");F.q(".kfoc-hud").hidden=true;F.cl.classList.remove("kfoc-fold");F.cr.classList.remove("kfoc-fold");F.tabs.hidden=false;F.plate.hidden=false;
 const x=F.q(".kfoc-x");x.classList.remove("kfoc-back");x.textContent="✕";x.setAttribute("aria-label","Lui");x.title="Lui"}
function hud(F,mk,ck){const h=F.q(".kfoc-hud");h.hidden=false;try{if(mk!=null)kitGameMark(mk);if(ck!=null)kitGameClock(ck)}catch(e){}}
function react(F,r){r=r||{};try{if(r.seal&&typeof kitEmoSeal==="object"&&kitEmoSeal.lean)kitEmoSeal.lean(F.img)}catch(e){}
 if(r.line)kitMoodSay(F.img,r.line,{seal:r.seal,hold:KIT_FOC.reactMs});
 (r.deltas||[]).forEach((d,i)=>{const s=document.createElement("span");s.className="kfoc-delta";s.innerHTML=typeof chip==="function"?chip(esc(d.t||d),d.cls||""):esc(d.t||d);const g=F.geo;s.style.left=(g.cx+(i-(r.deltas.length-1)/2)*70)+"px";s.style.top=(g.top+g.ih*.45)+"px";F.el.appendChild(s);
  if(still()||!s.animate){setTimeout(()=>s.remove(),KIT_FOC.reactMs);return}
  const a=s.animate([{opacity:0,transform:"translate(-50%,0)"},{opacity:1,transform:"translate(-50%,-18px)",offset:.2},{opacity:1,transform:"translate(-50%,-46px)",offset:.75},{opacity:0,transform:"translate(-50%,-60px)"}],{duration:KIT_FOC.reactMs,delay:i*120});a.onfinish=()=>s.remove()})}
function close(F){if(!F.open)return;pickOff(F);const K=KIT_FOC;F.open=false;F.skipOpen();F.el.classList.add("kfoc-closing");/* robot M1 25/11 (DEAD BUTTON, Hành sự cards covered by .kfoc-veil/.kfoc-fig for ~0.8 s after ✕): the layer is only the closing animation now — taps go through to what is under it at once *//* OD 25/11 ~04:15Z «a frame must always be closable»: the focus ✕ also dismisses a ma ma tip (kitTip) shown over it */try{if(typeof window.kitTipOff==="function")window.kitTipOff()}catch(e){}
 if(still()){const a=wa(F,F.el,[{opacity:1},{opacity:0}],{duration:K.fadeMs});if(a)a.onfinish=()=>destroy(F,1);else destroy(F,1);return}
 [...F.el.querySelectorAll(".kfoc-b")].forEach(b=>wa(F,b,[{opacity:1},{opacity:0,transform:"scale(.85)"}],{duration:K.foldCloseMs}));wa(F,F.tabs,[{opacity:1},{opacity:0}],{duration:K.foldCloseMs});wa(F,F.plate,[{opacity:1},{opacity:0}],{duration:K.foldCloseMs});
 const d=feetDelta(F);F.img.style.transformOrigin="50% 100%";
 if(d){const T=(n,up)=>`translate(${d.dx*n}px,${d.dy*n-(up||0)}px) scale(${1+(d.s-1)*n})`;wa(F,F.img,[{transform:T(0),offset:0},{transform:T(.25,8),offset:.25},{transform:T(.5),offset:.5},{transform:T(.75,8),offset:.75},{transform:T(1),offset:1}],{duration:K.closeMs,delay:K.foldCloseMs*.5,easing:"cubic-bezier(.2,.7,.2,1)"})}
 wa(F,F.q(".kfoc-veil"),[{opacity:1},{opacity:0}],{duration:K.veilOutMs,delay:Math.max(0,K.closeMs-K.veilOutMs)});
 setTimeout(()=>destroy(F,1),K.closeMs+K.foldCloseMs*.5+40)}
function destroy(F,fromClose){if(!F||F.gone)return;pickOff(F);F.gone=true;if(F.playing)document.documentElement.classList.remove("kfoc-playing");F.open=false;[...F.anims].forEach(a=>{try{a.cancel()}catch(e){}});F.el.remove();try{if(F.tok)F.tok.style.visibility=F.tokVis||""}catch(e){}if(CUR===F)CUR=null;try{if(F.o.onClose)F.o.onClose()}catch(e){}}
window.kitFocus={open,btn:btnHTML,sub:subHTML,face:faceHTML,faceOf:kitFaceOf,core:kitActCore,parts:subParts,story:storyOf,current:()=>CUR,reposition:()=>{if(CUR&&CUR.open){CUR.A=area();const A=CUR.A;CUR.el.style.cssText=`left:${A.left}px;top:${A.top}px;width:${A.w}px;height:${A.h}px`;layout(CUR)}}};
try{addEventListener("resize",()=>kitFocus.reposition())}catch(e){}

/* ---------- kitMoodSay: ONE short bubble beside a figure's head (K-FOCUS-1b) ---------- */
let SAYB=null,SAYT=0;
function kitMoodSay(figEl,text,o){o=o||{};try{if(!figEl||!figEl.isConnected||!text)return null;const I=KIT_FOC.idle;if(SAYB){SAYB.remove();clearTimeout(SAYT);SAYB=null}
 const host=figEl.closest("#game")||document.body,hr=host.getBoundingClientRect(),r=figEl.getBoundingClientRect();if(!r.width)return null;
 let t=String(text);const b=document.createElement("div");b.className="kfoc-mood";b.setAttribute("role","status");b.textContent=t;host.appendChild(b);
 const v=window.__KITFB&&window.__KITFB[figEl.currentSrc||figEl.src];const ht=v&&v.v&&typeof kitFigTop==="function"?kitFigTop(v.v):.06;
 const hy=r.top+ht*r.height-hr.top,right=(r.left+r.width/2)<(hr.left+hr.width/2);const bw=Math.min(190,Math.max(90,t.length*8+24));
 b.style.width="max-content";b.style.maxWidth=bw+"px";b.style.top=Math.max(8,hy-4)+"px";
 if(right){b.style.left=(r.left+r.width*.62-hr.left)+"px";b.classList.add("kfoc-mr")}else{b.style.left=Math.max(4,(r.left+r.width*.38-hr.left)-b.offsetWidth)+"px";b.classList.add("kfoc-ml")}
 const hold=o.hold||I.sayMs;if(!still()&&b.animate)b.animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:220});
 b.addEventListener("click",()=>{b.remove();if(SAYB===b)SAYB=null});SAYB=b;
 try{if(o.seal&&typeof kitEmoSeal==="object"&&kitEmoSeal.lean)kitEmoSeal.lean(figEl)}catch(e){}
 SAYT=setTimeout(()=>{if(!b.isConnected)return;if(b.animate&&!still()){const a=b.animate([{opacity:1},{opacity:0}],{duration:I.sayFadeMs});a.onfinish=()=>b.remove()}else b.remove();if(SAYB===b)SAYB=null},hold);return b}catch(e){return null}}
window.kitMoodSay=kitMoodSay;

/* ---------- kitIdle: CSS idle life on every stage figure (K-FOCUS-1b) ---------- */
const rnd=(a,b)=>a+Math.random()*(b-a);
function kindOf(tok){let p=null;try{const ps=typeof curPeople==="function"?curPeople():null;p=ps&&ps[+tok.dataset.p]}catch(e){}if(!p)return "woman";if(p.kind==="emp")return "emp";const age=+p.age||0;if(p.kind==="kid"||p.kid||(age&&age<12))return "kid";if(p.sex==="m"||p.male||/^(eun|tg|ofc|off|min|gd|guard|th)/.test(String(p.kind||""))&&p.kind!=="th")return "man";return "woman"}
function idleScan(){try{const I=KIT_FOC.idle;document.querySelectorAll("#tokens .tok.fig img.figimg").forEach(im=>{const tok=im.closest(".tok");if(!tok)return;const k=kindOf(tok);if(im.dataset.kidl===k)return;im.dataset.kidl=k;im.classList.add("kidl");
  const b=k==="kid"?I.breathKid:I.breath,sw=I.sway;im.style.setProperty("--kidl-b",rnd(b[0],b[1]).toFixed(2)+"s");im.style.setProperty("--kidl-bd","-"+rnd(0,4).toFixed(2)+"s");im.style.setProperty("--kidl-s",rnd(sw[0],sw[1]).toFixed(2)+"s");im.style.setProperty("--kidl-sd","-"+rnd(0,8).toFixed(2)+"s");im.classList.toggle("kidl-sway",k==="woman"||k==="kid")})}catch(e){}}
let TURN=0,LASTTURN=0;
function turnLoop(){clearTimeout(TURN);const I=KIT_FOC.idle;TURN=setTimeout(()=>{try{if(!still()&&!CUR&&!document.hidden&&!(window.kitUnderCover&&kitUnderCover(document.getElementById("stage")))/* KIT §106: no turn starts under a veil */){const A=[...document.querySelectorAll("#tokens .tok.fig img.kidl")].filter(im=>im.getClientRects().length&&im.dataset.kidl!=="emp"&&im.dataset.kidl!=="kid"&&!document.querySelector(".kidl-turn")&&Date.now()-LASTTURN>I.turnGapMs);
   if(A.length){const im=A[Math.floor(Math.random()*A.length)],r=im.getBoundingClientRect(),host=document.getElementById("stage").getBoundingClientRect(),dir=(r.left+r.width/2)<(host.left+host.width/2)?1:-1;im.style.setProperty("--kidl-dx",(2*dir)+"px");im.style.setProperty("--kidl-r",(.8*dir)+"deg");im.classList.add("kidl-turn");LASTTURN=Date.now();const off=()=>{if(window.kitUnderCover&&kitUnderCover(im))return setTimeout(off,400);/* KIT §106: a turn caught by a veil holds its paused frame; it ends after the veil goes */im.classList.remove("kidl-turn")};setTimeout(off,I.turnMs)}}}catch(e){}turnLoop()},rnd(I.turnEvery[0],I.turnEvery[1]))}
let IDT=0;try{const mo=new MutationObserver(()=>{clearTimeout(IDT);IDT=setTimeout(idleScan,300)});const st=document.getElementById("stage");if(st)mo.observe(st,{childList:true,subtree:true});idleScan();turnLoop()}catch(e){}
window.kitIdle={scan:idleScan};

const css=document.createElement("style");css.id="kit-focus";css.textContent=`
.kfoc{position:absolute;z-index:46;overflow:hidden;border-radius:10px;touch-action:manipulation}
.kfoc-bg{position:absolute;inset:-12px;background-size:cover;background-position:center;filter:blur(6px)}.kfoc-still .kfoc-bg,html.kf-still .kfoc-bg{filter:none;inset:0}
.kfoc-veil{position:absolute;inset:0;background:rgba(20,12,8,.62);-webkit-backdrop-filter:blur(6px) brightness(.45);backdrop-filter:blur(6px) brightness(.45)}
.kfoc-hasbg .kfoc-veil{-webkit-backdrop-filter:none;backdrop-filter:none;background:rgba(20,12,8,.55)}
html.kf-still .kfoc-veil{-webkit-backdrop-filter:none;backdrop-filter:none;background:rgba(20,12,8,.62)}
.kfoc-fig{position:absolute;display:block;max-width:none!important;max-height:none!important;user-select:none;-webkit-user-drag:none;filter:drop-shadow(0 8px 10px rgba(0,0,0,.35))}
.kfoc-tabs{position:absolute;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:${KIT_FOC.tabGap}px;padding:0 10px;margin:0;z-index:3}
.kfoc-tabs .pct{height:${KIT_FOC.tabH}px;white-space:nowrap}
.kfoc-col{position:absolute;box-sizing:border-box;padding:9px 7px 4px 5px;display:flex;flex-direction:column;gap:8px;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;z-index:3;scrollbar-width:none}.kfoc-col::-webkit-scrollbar{display:none}
.kfoc-col.kfoc-fold{display:none}
.kfoc-col.kfoc-slim .kfoc-pic{display:none}.kfoc-col.kfoc-slim .kfoc-b{padding-left:9px}
.kfoc-b{position:relative;flex:none;display:flex;align-items:center;gap:8px;width:100%;height:var(--kfh,64px);min-height:var(--kfh,64px);box-sizing:border-box;padding:2px 8px 2px 4px;border-radius:10px;border:1px solid var(--gold,#b8892b);background:var(--k-card,#fffaf0);color:var(--ink,#3a2418);text-align:left;font:inherit;cursor:pointer;box-shadow:inset 0 0 0 2px var(--k-card,#fffaf0),0 2px 6px rgba(0,0,0,.25)}
.kfoc-pic{flex:none;width:var(--kfp,56px);height:var(--kfp,56px);border-radius:8px;object-fit:cover;display:block;background:#efe3c8;overflow:hidden}
.kfoc-ph{background:repeating-linear-gradient(45deg,#efe3c8,#efe3c8 6px,#e8d9b8 6px,#e8d9b8 12px)}
.kfoc-t{min-width:0;display:flex;flex-direction:column;justify-content:center;gap:0;line-height:1.1}.kfoc-t>b{font-size:.84rem;font-weight:800;white-space:normal;overflow-wrap:break-word;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;max-height:2.2em}.kfoc-t small{display:block;font-size:.72rem;color:var(--dim,#7a6a58);white-space:normal;overflow:hidden;max-height:2.2em}.kfoc-t small span{white-space:nowrap}
.kfoc-b.kfoc-face{flex-wrap:wrap;align-content:center}.kfoc-b>small.kb.kfoc-kb{display:none;flex:0 0 100%;box-sizing:border-box;grid-template-columns:max-content minmax(0,1fr);column-gap:6px;row-gap:1px;max-height:none;white-space:normal;font-size:.7rem;line-height:1.3;text-align:left;color:var(--ink);padding:3px 2px 1px;border-top:1px solid rgba(201,162,74,.35)}.kfoc-b>small.kfoc-kb .kfoc-odr{grid-column:1/-1;margin:0 0 1px;display:inline-flex;flex-wrap:wrap;max-width:100%;align-items:center;gap:2px}/* K-PLAQUE-TONCUT (LE-6 note 1, law 10): a range «Mong manh đến Có cơ» wider than the face wraps BETWEEN its meters (each meter stays whole, .kodm nowrap) */.kfoc-b>small.kfoc-kb .krl{font-size:.6rem;padding-top:.1rem}.kfoc-b>small.kfoc-kb .krv{min-width:0;overflow-wrap:anywhere}.kfoc-b>small.kfoc-kb .ef.g{color:var(--good)}.kfoc-b>small.kfoc-kb .ef.r{color:var(--bad)}.kfoc-b>small.kfoc-kb .ef.t{color:var(--ink);font-weight:600}/* §98.20b plaque face: the kit .kb row grid (label · values) under the name, the whole plaque width */.kpk-n.kpk-up .kfoc-b>small.kb.kfoc-kb{display:grid}/* LC51-B: the face block shows on the LIFTED plaque only; at rest the KK93 rows (small) */
.kfoc-t small .kac-r{display:block;white-space:normal}.kfoc-t small .kac-full{display:none}.kfoc-t small .kac-lift{display:none}/* KK93 act card rows (the fan button shows the main items) */.kfoc-t small .ef.g{color:var(--good)}.kfoc-t small .ef.r{color:var(--bad)}.kfoc-t small .ef.t{color:var(--ink);font-weight:600}.kfoc-t small .kfoc-od{display:inline-flex;vertical-align:middle;margin-right:4px}.kfoc-t small .ksepd{font-style:normal;color:var(--dim)}.kfoc-t small .kodm b{font-size:.64rem!important;font-weight:700;color:var(--oc)!important}.kfoc-t small .kodm .kseg i{width:4px}.kfoc-t small .kfoc-od{flex-wrap:wrap;max-width:100%}.kfoc-t small .kfoc-od .kodm{flex-wrap:wrap!important;white-space:normal!important;row-gap:0;max-width:100%}/* KK54: sub-line parts by meaning (kit §224 / §312) */.kfoc-b.kfoc-sub3 .kfoc-t small{max-height:3.3em}.kfoc-b.kfoc-sub3 .kfoc-t>b{-webkit-line-clamp:1;max-height:1.1em}
.kfoc-b.kfoc-hasi{padding-right:20px}
.kfoc-intro{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(92%,460px);max-height:90%;display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px;z-index:5;overflow:auto;box-sizing:border-box;background:var(--k-card,#fffaf0);color:var(--ink,#3a2418);border:1px solid var(--gold,#b8892b);border-radius:14px;box-shadow:0 6px 24px rgba(0,0,0,.35)}
.kfoc-intro.kgr{background:var(--k-card,#fffaf0)!important;opacity:1!important}
.kfoc-intro .kpst{white-space:nowrap;margin:0}
/* KIT §92.4: the fixed particle / weather / fx layers (z 9440-9470) never cover a rules card or the skip button: hidden while a kitFocus play layer is up (class on <html>, no :has() — it cost tab time) */
html.kfoc-playing #kfxcv,html.kfoc-playing .kfx-fl,html.kfoc-playing .kfxk,html.kfoc-playing .kfrip{visibility:hidden!important}
.kfoc-skipw{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);z-index:6}.kfoc-skipw .kfoc-skip{width:auto;min-width:150px;max-width:280px;padding:4px 18px;justify-content:center;text-align:center;background:#fff3c4}
.kfoc-b .kfoc-i{position:absolute;top:-6px;right:-4px}
.kfoc-b.kfoc-off{filter:grayscale(.85);opacity:.78}
.kfoc-plate{position:absolute;transform:translateX(-50%);z-index:2;pointer-events:none;text-align:center;width:max-content;max-width:calc(100% - 8px)}
.kfoc-tag{display:inline-block;width:max-content;max-width:100%;text-align:center}
.kfoc-tag .kdh{display:flex;width:max-content;max-width:100%;margin:0 auto 2px}
.kfoc-tag .j59t{display:block;font-size:.66rem;line-height:1.15;font-weight:600;color:var(--ink,#3a2418);background:color-mix(in srgb,var(--tc,#5a6878) 22%,#fffaf0);box-shadow:inset 3px 0 0 var(--tc,#5a6878);border-radius:6px;padding:0 4px 0 7px;margin:0 -2px 1px}
.kfoc-tag .j59n{display:block;line-height:1.2;font-weight:800;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.7)}
.kfoc-play{position:absolute;z-index:4}
.kfoc-closing,.kfoc-closing *{pointer-events:none!important}
.kfoc-hud{position:absolute;left:56px;right:56px;top:0;display:flex;justify-content:center;gap:10px;padding:6px;z-index:5}
.kfoc-say{position:absolute;left:12px;right:12px;bottom:10px;margin:0 auto;max-width:760px;min-height:84px;max-height:132px;box-sizing:border-box;padding:18px 14px 10px 76px;border-radius:12px;border:1px solid var(--gold,#b8892b);background:var(--k-card,#fffaf0);color:var(--ink,#3a2418);z-index:6;box-shadow:0 4px 14px rgba(0,0,0,.35)}
.kfoc-say p{margin:0;font-size:.95rem;line-height:1.35;}
.kfoc-say p{max-height:none;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.kfoc-sayf{position:absolute;left:10px;top:12px}
.kfoc-sayn{position:absolute;left:12px;top:-12px;padding:1px 10px;border-radius:999px;background:var(--gold,#b8892b);color:#fff;font-weight:800;font-size:.8rem}
.kfoc-next{position:absolute;right:10px;bottom:8px;min-height:32px;padding:2px 14px;border-radius:8px;border:1px solid var(--gold,#b8892b);background:#fff3c4;font:700 .85rem inherit;color:var(--ink,#3a2418);cursor:pointer}
.kfoc-x{position:absolute!important;top:6px;right:6px;z-index:8;min-width:44px;min-height:44px}
.kfoc-delta{position:absolute;z-index:7;pointer-events:none;transform:translate(-50%,0)}
.kfoc-mood{position:absolute;z-index:47;padding:5px 10px;border-radius:12px;background:#fffaf0;border:1px solid var(--gold,#b8892b);color:var(--ink,#3a2418);font-size:.8rem;line-height:1.25;box-shadow:0 2px 8px rgba(0,0,0,.3);cursor:pointer;overflow-wrap:anywhere}
.kfoc-mood::after{content:"";position:absolute;bottom:-6px;width:10px;height:10px;background:#fffaf0;border:1px solid var(--gold,#b8892b);border-top:0;border-left:0;transform:rotate(45deg)}
.kfoc-mr::after{left:12px}.kfoc-ml::after{right:12px}
/* kitIdle: individual transform properties (the stage already pins transform:none on figures) */
@keyframes kidl-b{from{scale:1 1}to{scale:1 1.006}}@keyframes kidl-s{from{rotate:-.35deg}to{rotate:.35deg}}@keyframes kidl-t{0%{rotate:0deg;translate:0 0}25%,70%{rotate:var(--kidl-r,.8deg);translate:var(--kidl-dx,2px) 0}100%{rotate:0deg;translate:0 0}}
#tokens .tok.fig img.kidl{transform-origin:50% 100%;animation:kidl-b var(--kidl-b,4s) ease-in-out var(--kidl-bd,0s) infinite alternate}
#tokens .tok.fig img.kidl.kidl-sway{animation:kidl-b var(--kidl-b,4s) ease-in-out var(--kidl-bd,0s) infinite alternate,kidl-s var(--kidl-s,8s) ease-in-out var(--kidl-sd,0s) infinite alternate}
#tokens .tok.fig img.kidl.kidl-turn{animation:kidl-b var(--kidl-b,4s) ease-in-out var(--kidl-bd,0s) infinite alternate,kidl-t 1.2s ease-in-out 1}
html.kf-still #tokens .tok.fig img.kidl,.kf-off #tokens .tok.fig img.kidl{animation:none!important}
@media (prefers-reduced-motion:reduce){#tokens .tok.fig img.kidl{animation:none!important}}
`;document.head.appendChild(css);
try{if(typeof KIT_SAMPLES!=="undefined")KIT_SAMPLES.push({id:"§92",title:"kitFocus · gặp riêng một người trên sân khấu (khung focus + quạt nút trái/phải + bảng tên) · kitIdle · kitMoodSay",
 html:()=>`<div class="kitpg-row"><p>Mở bằng <code>kitFocus.open({p,fig,from,plate,groups,onAct,onClose})</code> trên sân khấu Dư đồ; nút chỉ có một cỡ mỗi chế độ (cao 64 Fold / 72 iPad), tab nhóm đặt trên đầu, «!» mở chi tiết. Không có mẫu tĩnh: xem <code>dev/test/kit-focus.js</code>.</p></div>`})}catch(e){}
}catch(e){console.error("jfocus",e)}})();

/* KIT §92.4 sample (kit page): the focus rules card, static */
try{if(typeof KIT_SAMPLES!=="undefined")KIT_SAMPLES.push({id:"§92.4",title:"kitFocus.intro · thẻ «Luật chơi» trong màn Dư đồ focus (Sẵn sàng + Bỏ qua · kết quả thường)",where:"mọi trò tài nghệ chơi trên hình người trong màn focus (Vuốt, Chạm liên tục, Chạm đúng nhịp, Kéo, Giữ …): F.play({skip}) rồi F.intro({title,rows,onGo}); thẻ cùng kiểu «Luật chơi» của Điểm trang (kgReady); lớp hiệu ứng cố định ẩn khi đang chơi",
 html:()=>`<div class="kgr kfoc-intro" style="position:static;transform:none;margin:0 auto"><h4 class="kpst">Luật chơi · Chạm đúng nhịp</h4>${typeof kg82Rows==="function"?kg82Rows([["Việc","Ôm đàn cho Nhụy phi","t"],["Chạm","Vòng khép dần quanh nàng: chạm đúng lúc vòng chuyển xanh, ba nhịp.","t"],["Được","Đúng nhịp càng nhiều càng thành.","t"]]):""}<button type="button" class="${typeof kg82Btn==="function"?kg82Btn(false):"kbtn"} kgr-go">Sẵn sàng<small>bắt đầu chơi</small></button></div>`})}catch(e){}
/* KIT §98.1 ACT CARD sample (KK93): three plaques built from REAL option lines through the ONE kit core (kitActCore → j63 kaRows) — a sure act, a rolled act, an accuse act with «Chứng cứ n/m» */
try{if(typeof KIT_SAMPLES!=="undefined")KIT_SAMPLES.push({id:"§98.1",title:"Thẻ hành động (act card): thẻ treo hiện sẵn Tốn · tỷ lệ · Được · Mất — giống thẻ Hành sự",where:"mọi chỗ chọn việc: Dư đồ, vòng người, Hậu cung, gối chăn, sự kiện, thẻ nơi chốn",
 html:()=>{try{const C=BAL.time.cost;/* RV-208 law 4: the sample reads its khắc from BAL (one-core-guard) */const A=[{id:"s1",n:"Giao hảo",line:`tốn: ${C.talk} khắc · được: nàng quý ngươi +`},{id:"s2",n:"Khiêu khích",line:`Có cơ · tốn: ${C.talk} khắc · thành: Danh +, nàng ghen + · hỏng: nàng oán ngươi ++`},{id:"s3",n:"Tố giác · tội hạ độc",line:`Khó lường · tốn: ${C.harm} khắc · thành: nàng bị phạt · hỏng: ${typeof chFailTxt==="function"?chFailTxt():"Danh −−"}`,proof:{n:2,m:3,w:0,wm:1}}/* act-card3: accuse facts drawn ONCE by the card (proofParts); a failed accusation = Đức / Danh from BAL */,{id:"s4",n:"Tố giác",line:`tốn: ${C.harm} khắc`,proof:{n:0,m:2,none:true},off:true,why:"chưa có chứng cứ tội nào của nàng: sai người dò la trước"}];
  return `<div class="kpk kpk-kv1" style="position:relative;display:flex;gap:8px;flex-wrap:wrap">${A.map((a,i)=>`<div class="kpk-n" style="position:relative;width:180px;height:auto">${kitFocus.btn(a,i).replace('class="kfoc-b','class="kfoc-b kpk-b')}</div>`).join("")}</div>`}catch(e){return""}}})}catch(e){}
