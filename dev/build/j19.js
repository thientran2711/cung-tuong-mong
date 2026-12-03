/* ================= ONE UI KIT: effect line, odds chip, act card; every card, choice and action button goes through it ================= */
/* act-text (owner 15/11): the sentiment words match WHOLE words only — "nguy" no longer hits "Vọng nguyệt", "thù" no longer hits
   "Thêu thùa", "giữ" no longer hits "giữa", "truy" no longer hits "Mệnh truyện" (gains were painted red / put in Kèm) */
const kWB=re=>kRx("(?<![\\p{L}\\p{M}])(?:"+re.source+")(?![\\p{L}\\p{M}])",re.flags.replace("u","")+"u");
const KRED=kWB(/(tru di|ban chết|lộ:|bị lộ|bị phạt|phạt|giáng|sảy|chết|lật tẩy|mất|tội|nguy|hỏng|không ai tin|bị bắt|cấm túc|báo cho chủ|lạnh nhạt|bị đồn|đuổi|truy)/i);
const KHOST=kWB(/(thù|oán|ghen|nàng nắm|nắm .*chứng cứ của ngươi|nhắm vào thai|nghi ngươi|bị đuổi)/i);
const KGOOD=kWB(/(\+\s?\d|dễ|được|biết|che chở|giữ|thân|thiện cảm|quý ngươi|chứng cứ|thăng|ban thưởng|bớt|tăng|tiến bộ)/i);
/* split a value list at its top level only: never inside ( ) « » [ ] or a tag, so "(chơi 5 phần, …)" stays one item */
function kSplitTop(str,sep){str=String(str==null?"":str);const out=[];let d=0,tag=false,cur="";const O="(«[“",C=")»]”";
 for(let i=0;i<str.length;i++){const ch=str[i];if(ch==="<")tag=true;else if(ch===">")tag=false;else if(!tag){if(O.includes(ch))d++;else if(C.includes(ch)&&d>0)d--}
  if(!tag&&d===0){sep.lastIndex=i;const m=sep.exec(str);if(m&&m.index===i&&m[0].length){out.push(cur);cur="";i+=m[0].length-1;continue}}cur+=ch}
 out.push(cur);return out}
/* ranges in player words (owner 15/11: "+1..2" is code): tiến bộ steps as words ("tiến bộ Thi một hai phần"), stat ranges "Sủng +3 đến +8" */
const NUMW=["không","một","hai","ba","bốn","năm","sáu","bảy","tám","chín","mười"];
function kStepW(a,b){const w=n=>NUMW[n]||String(n);return b==null||a===b?`${w(a)} phần`:b===a+1?`${w(a)} ${w(b)} phần`:`${w(a)} đến ${w(b)} phần`}
function kRangeW(t){return String(t==null?"":t).replace(/(tiến bộ(?: [^\s+<]+(?: [^\s+<]+)?)?) \+(\d+)(?:\.\.(\d+))?(?![\d.])/g,(m,p,a,b)=>`${p} ${kStepW(+a,b==null?null:+b)}`)
 .replace(/([+\-−])(\d+)\.\.(\d+)/g,"$1$2 đến $1$3")}
const KNEU=/^(không|không tốn|không mất gì|không được mất gì|chỉ |—|\d+ (khắc|việc)|2 khắc|tốn 2 khắc|chọn )/i;
/* WORDING-GAIN (owner OD 26/11 ~18:50Z (7)): a stat said in marks «Danh −−» / «Sủng ++» is read like «Danh −2» / «Sủng +2» by every colour / row rule (bands BAL.mark.cut, ONE CORE); display is untouched */
const kMk=s=>String(s).replace(/(^|[\s:(])([+−])(\2{0,2})(?=$|[\s,;.)·:])/g,(m,a,g,r)=>a+g+(1+r.length));
/* WORDING-GAIN (RV-161 fail 4, law 4): a static mark line «Danh −−» is the ONLY source of that stat's size when the option carries no typed amount; when the option's own
   fx (w / l / c) already names the stat, the number printed from BAL wins and the typed mark is dropped here (never two sources). */
const WG_STAT={"Danh":"danh","Sủng":"sung","Đức":"duc","Sức":"suc","Bạc":"bac","Tâm cơ":"tamco","Tai mắt":"mat","Tài":"tai","Sắc":"sac"};
function wgDrop(t,...fx){t=String(t||"");if(!t||!/[+−]/.test(t))return t;const has=k=>fx.some(o=>o&&typeof o==="object"&&o[k]);
 return t.split(kRx("(?<=[,;]) ")).filter(i=>{const m=i.replace(/[,;]\s*$/,"").match(/^(?:[^:,;]+: )?(Danh|Sủng|Đức|Sức|Bạc|Tâm cơ|Tai mắt|Tài|Sắc) [+−]{1,3}$/);return !(m&&has(WG_STAT[m[1]]))}).join(" ").replace(/[,;]\s*$/,"")}
function kcls(t){const s=kMk(t.replace(/<[^>]+>/g,"").trim());if(!s)return"n";if(/bớt (ghen|thù|oán)|hết (ghen|thù)/i.test(s))return"g";if(KNEU.test(s))return"n";if(KHOST.test(s))return"r";
 if(/(quý|thiện cảm|tin|mến|nể|kính) ngươi\s*[-−]\s?\d|thiện cảm\s*[-−]\s?\d/i.test(s))return"r";/* KK56 (E-GAIN3b #3): HER regard for the player dropping is a loss for the player, never a green gain, even with «nàng» in it */
 if(/(\bnàng\b|con nàng|của nàng)/i.test(s)&&(/-\s?\d|sảy|chết|mất|phế|bị phạt|tịch thu|sa sút|không được lật thẻ|rơi/i.test(s)))return"g";
 if(KRED.test(s))return"r";if(KGOOD.test(s))return"g";if(/-\s?\d/.test(s))return"r";return"n"}
/* one effect token -> coloured span; fmt() spans keep their colour */
/* R13 (MAIN 175 LOOK R12, whole family of stat marks): «Sủng +», «thiện cảm --», «Danh ++» never break between the word and its mark (a «+» alone on a line); the pair is one nowrap span, textContent unchanged */
/* K-NW-PRON (keeper B-KIT-ROWS-7, E2-N1-RIVAL-5 request): a «nàng» pronoun is never cut from its neighbour word — «nàng ta −−», «nàng ghen +», «nàng ta oán ta +» (up to 3 words after «nàng»), «→ nàng +» join as one piece, so the wording pass (j84 VP, per text node) reads them whole (no «nàng ta ta») */
function kNwMk(h){return String(h).replace(/(^|>)([^<]+)/g,(m,a,t)=>a+t.replace(/((?:[^\s<>]+[  ](?=[Nn]àng[  ][+−-])|[Nn]àng[  ](?:[^\s<>]+[  ]){0,2}(?=[^\s<>]+[  ][+−-]))?[^\s<>]+)([  ])([+−-]{1,3})(?![\w+−-])/g,'<span class="knw">$1$2$3</span>')/* K-EF-NBSP (keeper 21): the no-break space of a capped Sủng gain (j1 SG_NB «Sủng⍽+») is a separator too — before, «Sủng⍽+» never became a unit and the face's overflow-wrap broke it mid-word («Sủn / g +») */)}
/* the same wrap on chips that were built by DOM code (the hand card's copied rows .kdup): every .ef text leaf in root */
function kNwMkDom(root){try{(root||document).querySelectorAll(".ef").forEach(e=>{if(e.children.length||e.querySelector(".knw"))return;const t=e.textContent;if(!/[^\s][  ][+−-]{1,3}(?![\w+−-])/.test(t))return;e.innerHTML=kNwMk(t.replace(/&/g,"&amp;").replace(/</g,"&lt;"))})}catch(x){console.error("kNwMkDom",x)}}
function eff(t){return kNwMk(eff0(t))}
function eff0(t){t=String(t).trim();if(!t)return"";if(/^<span class="(g|r)">/.test(t)&&/<\/span>$/.test(t)&&(t.match(/<span/g)||[]).length===1)return t.replace(/^<span class="(g|r)">/,'<span class="ef $1">');
 if(/^<b class="r">/.test(t))return `<span class="ef r">${t.replace(/<[^>]+>/g,"")}</span>`;return `<span class="ef ${kcls(t)}">${t}</span>`}
function effList(x,def){const parts=[].concat(x).filter(Boolean).join(" · ");if(!parts)return eff("không");return kSplitTop(parts,/ · |, /y).filter(s=>s.trim()).map(s=>{let h=eff(s);if(def&&/class="ef n"/.test(h)&&!KNEU.test(s.replace(/<[^>]+>/g,"").trim()))h=h.replace('class="ef n"',`class="ef ${def}"`);return h}).join('<span class="ksep">·</span>')}
function oddsChip(w){if(!w)return"";w=kitOddsNorm(w);/* no odds word = no roll (ODDS CAP: the ladder has no "sure" word) */const m=String(w).match(ODDW);const k=m?m[1]:w;const lv=KIT_ODDS.indexOf(kitOddsCanon(k))<0?undefined:KIT_ODDS.indexOf(kitOddsCanon(k));const rest=String(w).replace(k,"").replace(/^\s*·\s*/,"");
 return `<span class="oc oc${lv==null?2:lv}">${k}</span>${rest?`<span class="ef ${/khó hơn/.test(rest)?"r":/dễ hơn/.test(rest)?"g":"n"}">${rest}</span>`:""}`}
/* parse a 'word · tốn: … · thành: … · hỏng: … · note' line into kit HTML */
function kitParse(str){str=String(str||"").trim();if(typeof kitNoUnk==="function")str=kitNoUnk(str);if(!str)return"";const segs=str.split(/ · (?![^<]*>)/);let odds="",out=[];let cur=null;
 for(let s of segs){const plain=s.replace(/<[^>]+>/g,"").trim();const mo=plain.match(new RegExp("^("+KIT_ODDS_ALT+")(?=$|\\s|·)"));
  if(!odds&&mo&&plain.length<=mo[1].length+2){odds=mo[1];continue}
  if(/^Quẻ: /.test(plain)&&odds){odds+=" · "+plain;continue}
  const ml=s.match(/^\s*(?:<[^>]+>)*\s*(tốn|thành|hỏng|bại|ngay|kèm|Tốn|Thành|Hỏng|Bại|Kèm)\s*:\s*/);if(ml){cur={l:ml[1].toLowerCase().replace('bại','hỏng'),v:[s.slice(ml[0].length)]};out.push(cur);continue}
  if(cur&&cur.l!=="tốn"&&!/^(<b|<br)/.test(s)){cur.v.push(s);continue}out.push({l:"",v:[s]})}
 return (odds?oddsChip(odds):"")+out.map(o=>(o.l?`<span class="kl">${o.l}</span>`:"")+(o.l==="kèm"?kemCol(effList(o.v,"r")):effList(o.v,o.l==="thành"?"g":o.l==="hỏng"||o.l==="tốn"?"r":""))).join(" ")}
/* KIT §28.6r TIER RANGE READER `kitLineRange(lines, o)` (owner OD 30/11 ~02:35Z/~02:40Z, OD L2896–L2897 verbatim «chi tiết kết quả vẫn giữ … kết quả là do máy tự
   chọn»: when buttons merge, the merged ways stay as the tier's REAL outcome variants and «the face before the tap shows the tier's Tốn/Được/Mất range»; MAIN 211
   order 30/11 ~03:17Z (1) engine-wide, every ONE door; law 3 / 4). ONE reader over the KIT LINES of the kept variants (each «odds · tốn: … · thành: … · hỏng: … ·
   kèm: …», optLine / a member's own line) → ONE kit line of the same grammar, read by the same kit (kitParse / kaRows), nothing typed:
     Tốn  — per stat the lowest to the highest price («Bạc 19 đến 30», «2 khắc»; a price only some variants pay stands as it is);
     Được / Mất / Kèm — the UNION of the variants' pieces (each said once, the variant's own words and colour);
     odds — one word when every variant has the same; else the LOWEST word in the odds place (never better than the worst way) + the note «(khả năng từ X đến Y)»
            (the plaque reads the note back as a range, kitFaceOf). o.note = extra note text (the variants' names). A single line comes back unchanged. */
/* a variant given as KIT ROW HTML (a member whose line is already the kit block: .kodds meter + .kb rows Tốn / Thành / Được / Bại / Mất / Kèm / Ghi chú) → the same
   line grammar, each piece with its own colour (<span class="g|r">); a raw line comes back unchanged */
const KLO=new Map(),KLR=new Map();try{if(typeof lifeStore==="function")lifeStore("KLO KLR kit line read memo (keys = line html of that life)",()=>{KLO.clear();KLR.clear()})}catch(e){}/* perf (quickcheck long tasks): one read per distinct line / line set — a paint folds the same doors many times */
function kitLineOf(h){h=String(h==null?"":h);if(!/class="(kb|kr |kr-|kodds)/.test(h)||typeof document==="undefined")return h;{const c=KLO.get(h);if(c!=null)return c}const r=kitLineOf0(h);if(KLO.size>600)KLO.clear();KLO.set(h,r);return r}
function kitLineOf0(h){const t=document.createElement("template");t.innerHTML=h;const R=t.content;
 const T=e=>e.textContent.replace(/\s+/g," ").trim(),out=[];const od=R.querySelector(".kodm b,.kodds b")||R.querySelector(".oc");if(od&&T(od))out.push(T(od));
 const chips=r=>[...r.querySelectorAll(".krv .ef")].filter((e,i,A)=>!A.some(x=>x!==e&&x.contains(e))).map(e=>{const c=/\bg\b/.test(e.className)?"g":/\br\b/.test(e.className)?"r":"";const x=T(e);return c?`<span class="${c}">${x}</span>`:x}).filter(Boolean);
 const L={ton:"tốn",thanh:"thành",duoc:"thành",bai:"hỏng",mat:"hỏng",kem:"kèm"};
 R.querySelectorAll(".kr").forEach(r=>{const k=(r.className.match(/\bkr-(ton|thanh|duoc|bai|mat|kem|note)\b/)||[])[1];if(!k)return;const C=k==="ton"?[...r.querySelectorAll(".krv .ef")].map(T).filter(x=>x&&!/^không$/i.test(x)):chips(r);if(!C.length)return;
  if(k==="note"){C.forEach(x=>out.push(/^\(.*\)$/.test(x.replace(/<[^>]+>/g,""))?x:`(${x})`));return}out.push(`${L[k]}: ${C.join(k==="ton"?", ":" · ")}`)});/* a chip may hold a comma («Tốn công, không được gì»): the pieces of a row are segments (kitParse continuation), the Tốn pieces stay one comma list */
 return out.join(" · ")}
window.kitLineOf=kitLineOf;
function kitLineRange(L,o){o=o||{};const key=[].concat(L||[]).join("\u0001")+"\u0002"+(o.note||"")+"\u0002"+(o.sure?1:0);{const c=KLR.get(key);if(c!=null)return c}const r=kitLineRange0(L,o);if(KLR.size>400)KLR.clear();KLR.set(key,r);return r}
function kitLineRange0(L,o){L=[].concat(L||[]).map(x=>kitLineOf(String(x==null?"":x)).trim()).filter(Boolean);if(!L.length)return"";if(L.length===1&&!o.note&&!o.sure)return L[0];
 const P=h=>String(h).replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim(),OD=new RegExp("^("+KIT_ODDS_ALT+")$");const lvs=[],ton=new Map(),tonX=[],G={thành:[],hỏng:[],kèm:[],ngay:[],"":[]},seen=new Set();let rolled=0;
 const add=(g,h)=>{const k=g+"|"+P(h);if(!P(h)||seen.has(k))return;seen.add(k);G[g].push(h)};
 let vi=-1;for(const ln of L){vi++;let lab="",first=true,lv=KIT_ODDS.length-1;/* a sure way reads as the top word */
  for(const s0 of kSplitTop(ln,/ · /y)){const s=s0.trim(),p=P(s);if(!p)continue;
   if(first&&OD.test(p)){const w=kitOddsCanon(kitOddsNorm(p));const i=KIT_ODDS.indexOf(w);if(i>=0){lv=i;rolled++}first=false;continue}first=false;
   const ml=s.match(/^\s*(?:<[^>]+>)*\s*(tốn|thành|hỏng|bại|ngay|kèm)\s*:\s*/i);let v=s;if(ml){lab=ml[1].toLowerCase().replace("bại","hỏng");v=s.slice(ml[0].length)}else if(lab==="tốn")lab="";
   if(lab==="tốn"){for(const q0 of kSplitTop(P(v),/, /y)){const q=q0.trim();if(!q||/^không$/i.test(q))continue;/* K-TON-ZERO: «không» is no price (a tier that takes nothing: its range starts at 0) */let m=q.match(/^(\d+)(?:\s+đến\s+(\d+))?\s+(khắc)$/),k,n,h,u=0;if(m){k="khắc";n=+m[1];h=m[2]!=null?+m[2]:n;u=1}else{m=q.match(/^([\p{L}][\p{L} ]*?)\s+[-−]?(\d+)(?:\s+đến\s+[-−]?(\d+))?$/u);if(m){k=m[1];n=+m[2];h=m[3]!=null?+m[3]:n}}
     if(k==null){if(!tonX.includes(q))tonX.push(q);continue}const e=ton.get(k)||{u,n:k,v:new Map()};const o0=e.v.get(vi)||[0,0];e.v.set(vi,[o0[0]+Math.min(n,h),o0[1]+Math.max(n,h)]);ton.set(k,e)}continue}/* one variant's pieces of the same stat add up; the range is over the variants *//* K-TIER-RANGE-DUP (RV-D-20 F1, P5 «Dò la» tier door): a piece that is ALREADY a range («0 đến 2 khắc», «Bạc 0 đến 62» — a tier's own kline fed to the door reader) is read as its low–high, keyed by its UNIT, so one unit = ONE range (it stood beside the others as raw text) */
   add(G[lab]?lab:"",v.trim())}
  lvs.push(lv)}
 const rng=(a,u)=>{const lo=Math.min(...a),hi=Math.max(...a);return lo===hi?String(lo):`${lo} đến ${hi}`};
 /* a price only some variants pay: its range starts at 0 (the cheaper ways pay none of it) */const T=[...ton.values()].map(e=>{const a=[...e.v.values()].flat();if(e.v.size<L.length)a.push(0);return e.u?`${rng(a)} khắc`:`${e.n} ${rng(a)}`}).concat(tonX);
 const lo=Math.min(...lvs),hi=Math.max(...lvs),out=[];if(rolled&&!o.sure)out.push(KIT_ODDS[lo]);if(T.length)out.push("tốn: "+T.join(", "));
 /* F-PNUM B37 (law 3, C-PLAY-1 «Chủ tin ++, công lao +, công lao ++»): the union over the ways names each stat ONCE — the same stat with the same sign in two
    ways is one piece «công lao +1 đến 3» (the range over the ways, read by the one choice formatter as its marks), never the stat twice */
 const mg=A=>{const rx=/^([\p{L}][\p{L} ]*?)\s([+\-−])\s?(\d+)$/u,keyOf=a=>{const m=P(a).match(rx);return m?[m[1].toLowerCase()+"|"+(m[2]==="+"?"+":"-"),+m[3]]:null};
   const items=A.map(h=>kSplitTop(String(h),/, /y).map(a=>a.trim()).filter(Boolean));const cnt=new Map();for(const it of items)for(const a of it){const k=keyOf(a);if(k)cnt.set(k[0],(cnt.get(k[0])||0)+1)}
   if(![...cnt.values()].some(n=>n>1))return A;/* nothing named twice: the pieces stay exactly as they were */
   const first=new Map();const out=items.map(it=>it.map(a=>{const k=keyOf(a);if(!k||cnt.get(k[0])<2)return a;const e=first.get(k[0]);if(!e){const o={raw:a,lo:k[1],hi:k[1],ref:null};first.set(k[0],o);return o}e.lo=Math.min(e.lo,k[1]);e.hi=Math.max(e.hi,k[1]);return null}));
   return out.map(it=>it.filter(a=>a!==null).map(a=>typeof a==="string"?a:a.lo===a.hi?a.raw:a.raw.replace(/(\d+)(?!.*\d)/,`${a.lo} đến ${a.hi}`)).join(", ")).filter(Boolean)};
 for(const g of ["thành","hỏng","kèm","ngay"])if(G[g].length){const M=mg(G[g]);out.push(`${g}: `+M.join(" · "))}out.push(...G[""]);
 const nt=[];if(rolled&&lo!==hi)nt.push(`khả năng từ ${KIT_ODDS[lo]} đến ${KIT_ODDS[hi]}`);else if(rolled&&o.sure)nt.push(`khả năng ${KIT_ODDS[lo]}`);if(o.note)nt.push(o.note);if(nt.length)out.push(`(${nt.join("; ")})`);
 return out.join(" · ")}
window.kitLineRange=kitLineRange;
/* KÈM side effects read red by default, but a value is coloured by its MEANING (owner 15/11 "Tại sao + mà màu đỏ"): an explicit gain ("tiến bộ Thêu thùa +1..2", "Danh +2") stays green, never red because of the row */
function kemCol(h){return String(h).replace(/<span class="ef ([gn])">([\s\S]*?)<\/span>/g,(m,c,x)=>{const p=x.replace(/<[^>]+>/g,"");return /\+\s?\d/.test(p)&&kcls(p)==="g"?`<span class="ef g">${x}</span>`:`<span class="ef r">${x}</span>`})}
/* the act card */
function cardH(a,i){const poor=!a.lock&&!canPay(a),o=oddsOf(a),capd=oddsCapped(a),sft=capd||agSoft(o+lotB(S,a.dom));/* AG soft fail at the cap: one rule with runOpt */const dis=!can(cardCost(a))||a.done||poor||a.lock||S.dead||(a.b!=null&&(S.buoi||0)!==a.b);const rolled=o<100&&!a.lock;
 const ow=rolled?(capd?capW():word(optOdds(a))+lotTag(a.dom,o)):"";
 return `<button class="card kcard" data-i="${i}" ${dis?"disabled":""}><h4>${a.n}</h4><span class="ktime">${pips(cardCost(a))} ${cardCostW(a)} khắc${a.b!=null?` · Chỉ ${BUOI[a.b].toLowerCase()}`:""}</span><p>${a.t||""}</p><span class="krow">${oddsChip(ow)}</span>
 <span class="kgrid"><span class="kl">Tốn</span><span>${effList([fmt(a.c)||"không",ducWarnTxt(a.c)])}</span><span class="kl">Thành</span><span>${effList([fmt(a.w||{}),String(a.x||"").split(/ · kèm: /)[0]],"g")}</span>${/ · kèm: /.test(a.x||"")?`<span class="kl">Kèm</span><span>${kemCol(effList(String(a.x).split(/ · kèm: /)[1],"r"))}</span>`:""}${rolled?`<span class="kl">Bại</span><span>${effList(sft?kitSoftW(a.c):payWinFail(a,failTxt(a))||"không mất gì","r")}</span>`:""}</span></button>`}
/* route the older line builders through the kit */
function ducWarnTxt(c){const d=c&&c.duc;if(!d||d>=0||!S||S.rank>=7)return"";const after=S.duc+d,nd=hhNeed(S).duc;return after<nd?`Đức ${S.duc} → ${after}`:""}/* owner 07:05Z: the card shows only "Đức a → b"; the threshold lives in the top-bar Đức chip (jk3), read from BAL */
let actLineRaw;(function(){const o1=optLine,o2=dilLine,o3=actLine;actLineRaw=o3;optLine=a=>kitParse(o1(a));dilLine=c=>kitParse(o2(c));actLine=(k,w,c)=>kitParse(o3(k,w,c))})();
function kitOffLast(root){/* KK56 (X12 / C6, KIT-STD-AUDIT): in ONE list of act cards the enabled ones come first, the dimmed (disabled) after, each keeping its order; a list is only touched when every child is a card */
 try{(root||document).querySelectorAll(".pcb,.rbtn,.kskacts,.cards,.opts.khand").forEach(c=>{const ch=[...c.children];if(ch.length<2)return;const card=x=>x.matches&&x.matches("button")?x:(x.matches&&x.matches(".kpanec")?x.querySelector(":scope > button"):null);if(!ch.every(x=>card(x)))return;const off=x=>{const b=card(x);return !!(b&&(b.disabled||b.classList.contains("kitoff")||b.classList.contains("kdis")||b.classList.contains("khlock")))};const want=ch.filter(x=>!off(x)).concat(ch.filter(off));if(want.some((x,i)=>x!==ch[i]))want.forEach(x=>c.appendChild(x))})}catch(e){}}
(function(){let busy=0;try{new MutationObserver(R=>{if(busy)return;const L=".pcb,.rbtn,.kskacts,.cards,.opts.khand";if(!R.some(r=>{const t=r.target;return (t&&t.closest&&t.closest(L))||[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches(L)||n.querySelector(L)))}))return;busy=1;try{kitOffLast(document)}finally{busy=0}}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["class","disabled"]})}catch(e){}})();/* every list of act cards is re-ordered (enabled first) after any DOM change, wherever it was built */
function kitFix(root){kitOffLast(root);(root||document).querySelectorAll(".rbtn button small,.btn small,.pcb button small,.opt small").forEach(sm=>{if(sm.dataset.kp||sm.querySelector(".oc,.kl,.ef"))return;sm.dataset.kp=1;sm.innerHTML=kitParse(sm.innerHTML)})}
/* ONE portrait frame: the tall gold-framed 3:4 box, one size per breakpoint, for every person who is the subject (cards, dialogs, summaries) */
function pframe(f,col){return `<div class="pfwrap">${pcPort(f||{},col||(f&&f.col)).replace('class="pcp','class="pcp pfr')}${f&&f.rw?`<span class="pfrw">${f.rw}</span>`:""}</div>`}
function pframeArt(src){return `<div class="pcp pfr art"${src?` style="background-image:url(${src})"`:""}></div>`}
/* ===== RESULT FEEDBACK after every act and choice: seal THÀNH / BẠI, the real deltas, one WHY line ===== */
const RKEYS=[["sung","Sủng"],["danh","Danh"],["suc","Sức"],["bac","Bạc"],["duc","Đức"],["th","Thái hậu quý ngươi"],["hh","Hoàng hậu quý ngươi"],["sac","Sắc"],["tai","Tài"],["tamco","Tâm cơ"],["mat","Tai mắt"],["an","Ân tình"]];
/* F-PNUM (law 3 + law 4): ONE reader of a result-card stat — the value the top bar shows. Sắc = the Sắc she plays with (jfcond FC.sacNow = effSac:
   worn pieces + face conditions), every other key = S[k]. Every snapshot (rsnap) and every card diff reads it, so a card never says a change the bar does not show. */
function rkVal(k,p){p=p||S;if(!p)return 0;try{const F=window.KIT_FCOND;if(k==="sac"&&F&&typeof F.sacNow==="function")return F.sacNow(p)}catch(e){}return p[k]||0}
function rsnap(){if(!S)return null;const o={};RKEYS.forEach(([k])=>o[k]=rkVal(k));o.maid=S.maid?S.maid.loyal:0;o.seq=S.logSeq||0;o.rank=S.rank;o.inv=typeof kitOwned==="function"?kitOwned():(S.inv||[]).slice()/* KIT §54.2: what she owns (bag ∪ worn) for the act card's item rows (j63, kitInvDelta) */;return o}
const FAILRE=/(hỏng|không thành|bị phát hiện|bị lộ|lạnh nhạt|không ai tin|từ chối|không động lòng|chưa chuẩn|bỏ qua|bị đuổi|phải lui|không biết gì mới|chỉ cười|bị bắt|thất bại)/i;
function resultShow(title,before,okHint){if(!S||!before||S.dead)return;const d=RKEYS.map(([k,n])=>[n,rkVal(k)-before[k]]).filter(x=>x[1]);if(S.maid&&S.maid.loyal!==before.maid)d.push(["Thiện cảm của cung nữ",S.maid.loyal-before.maid]);
 const n=Math.max(0,Math.min(S.logs.length,(S.logSeq||0)-before.seq));const L=S.logs.slice(0,n).map(plain).reverse();const why=L.join(" ").replace(/\s+/g," ").trim();
 const ok=okHint!=null?okHint:!FAILRE.test(why);if(!d.length&&!why&&okHint==null)return;
 if(window.__bot)return;let t=$("rtoast");if(!t){t=document.createElement("div");t.id="rtoast";document.body.appendChild(t);t.onclick=()=>t.classList.remove("on")}
 t.className="rtoast "+(ok?"ok":"bad");t.innerHTML=`<b class="seal">${ok?"THÀNH":"BẠI"}</b><div class="rt"><b>${title}</b><div class="rd">${d.map(([k,v])=>{const key=(RKEYS.find(x=>x[1]===k)||[])[0];const now=key?rkVal(key):null;return `<span class="ef ${v>0?"g":"r"}">${k} ${now!=null?`${now-v} → ${now}`:(v>0?"+":"")+v}</span>`}).join('<span class="ksep">·</span>')||'<span class="ef n">không đổi chỉ số</span>'}</div>${why?`<small>${why.length>140?why.slice(0,138)+"…":why}</small>`:""}</div>`;
 void t.offsetWidth;t.classList.add("on");clearTimeout(window.__rtT);window.__rtT=setTimeout(()=>t.classList.remove("on"),3200)}
function wrapR(name,titleOf,okOf){const f=window[name];if(typeof f!=="function")return;window[name]=function(){const b=rsnap(),ttl=titleOf?titleOf.apply(null,arguments):"";let r;r=f.apply(this,arguments);try{if(b&&(S.logSeq||0)!==b.seq||(b&&RKEYS.some(([k])=>rkVal(k)!==b[k])))resultShow(ttl,b,okOf?okOf(r,arguments):null)}catch(e){}return r}}
wrapR("act",i=>deck[i]?deck[i].n:"",()=>window.__lastOk==null?null:window.__lastOk==="sure"?"sure"/* review/m-fix-3: a sure / inner act seals XONG, never a THÀNH its inner roll did not earn */:!!window.__lastOk);
wrapR("doAct",(i,k)=>ACT[k]?ACT[k].n:"");
wrapR("talk",oi=>{try{return talkOpts(curPeople()[popIdx])[oi].n}catch(e){return""}});
wrapR("servAct",a=>({thuong:"Thưởng",phat:"Phạt",hoi:"Hỏi chuyện",doi:"Đổi người",che:"Che chở",mua:"Mua chuộc",doa:"Dọa tố"})[a]||"");
wrapR("courtAct",a=>a==="thuong"?"Biếu":"Hỏi chuyện");
wrapR("empAct",(i,k)=>({judge:"Định tội theo chứng cứ",conf:"Tịch thu trang sức",reward:"Ban thưởng",pardon:"Ân xá"})[k]||"");
wrapR("recommend",()=>"Tiến cử");
wrapR("chooseM",i=>{try{return Q[0].opts[i].n}catch(e){return""}});
/* exact result for deck cards: runOpt knows */
(function(){const ro=runOpt;runOpt=function(a){const r=ro.apply(this,arguments);window.__lastOk=r;return r}})();
(function(){const f=window.act;window.act=function(i){window.__lastOk=null;return f.apply(this,arguments)}})();
/* why a card cannot be played, in words */
function cardWhy(a){if(S.dead)return"";if(a.done)return"Đã làm trong buổi này";if(a.b!=null&&(S.buoi||0)!==a.b){const nm=BUOI[a.b].toLowerCase();return (S.buoi||0)>a.b?`Đã qua ${nm} — mở lại ${nm} mai`:`Chỉ ${nm} — chờ đến ${nm}`}
 if(a.c&&a.c.bac&&S.bac+a.c.bac<0)return `Thiếu bạc (cần ${-a.c.bac})`;if(a.lock)return a.t||"Chưa đủ điều kiện";const w=whyTime(cardCost(a));return w?(/khắc/.test(w)?"Hết khắc buổi này — chờ buổi sau":w):""}
(function(){const ch=cardH;cardH=function(a,i){let h=ch(a,i);const txt=(a.t||"")+" "+(a.x||"");const vs=rivals.filter(v=>txt.includes(v.name));if(vs.length)h=h.replace("<h4>",`<h4>${vs.slice(0,2).map(v=>mdH(pv(v),"xs")).join("")}`);const w=cardWhy(a);return w?h.replace('<span class="krow">',`<span class="kwhy">${w}</span><span class="krow">`):h}})();
/* ===== RANK GROUNDS for every portrait frame and avatar ===== */
function rkOfFace(kind,o){if(kind==="consort"){if(o.out){const t=typeof coldTitleOf==="function"?coldTitleOf(o):0;/* PUNISH-TIER: a consort sent in for a nặng crime keeps her title */return["cold",`${typeof outTitleN==="function"?outTitleN(o):t>0?(t>=7?"Hoàng hậu":RANKS[t].n):"Phế phi"} · lãnh cung`]/* RV-184 F1: the one plate word (jpun outTitleN; a kept Đáp ứng too) */}const r=o===S?S.rank:(o.queen?7:o.rank);return["c"+r,typeof kitHieuJoin==="function"?kitHieuJoin(r>=7?"Hoàng hậu":RANKS[r].n,o):r>=7?"Hoàng hậu":RANKS[r].n]}
 if(kind==="serv"){const r=srk(o);return[(o.role==="maid"?"sv":"eu")+r,srkName(o)]}return[kind,""]}
/* ===== the always-visible status row (was inside Hành động) ===== */
const HX={get buoi(){return `Mỗi buổi có ${BAL.time.khac} khắc. Mỗi việc tốn khắc; hết khắc thì sang buổi sau.`},get date(){return `Ngày tháng trong cung. Mỗi tuần có ${B4N} buổi (sáng, trưa, chiều, tối), mỗi tháng 3 tuần.`},get lot(){return typeof KIT_GLOSS==="object"&&KIT_GLOSS["Quẻ"]?KIT_GLOSS["Quẻ"]:`Quẻ đầu tuần. Gieo lại tốn ${BAL.lot.bac} bạc và ${BAL.lot.k} khắc.`},set lot(v){},sac:"Sắc: nhan sắc. Giúp múa, thị tẩm, được để ý.",tai:"Tài: tài học. Giúp đàn, thơ, nói chuyện với Hoàng thượng.",tamco:"Tâm cơ: mưu trí. Giúp dò la, mưu kế, nhìn thấu.",duc:"Đức: tiếng hiền. Cần để lên Hoàng hậu (ngưỡng: xem chú giải Đức).",mat:"Tai mắt: người của ngươi khắp cung. Giúp biết tin, phát giác mưu hại.",th:"Thái hậu quý ngươi: lòng thương của Thái hậu.",hh:"Hoàng hậu quý ngươi: lòng quý của Hoàng hậu (âm là ghét), một con số duy nhất.",get maid(){return `Thiện cảm của cung nữ thân tín. Dưới ${balAb(BAL.loy.warn)} dễ bị mua chuộc.`},set maid(v){},con:"Khả năng có thai mỗi lần thị tẩm.",dem:"Khả năng được lật thẻ bài mỗi tuần.",an:"Ân tình: tình nghĩa với Hoàng thượng, tích qua các đêm."};
const HXN={sac:"Sắc",tai:"Tài",tamco:"Tâm cơ",duc:"Đức",mat:"Tai mắt",th:"Thái hậu",hh:"Hoàng hậu",maid:"Thiện cảm của cung nữ",an:"Ân tình",aw:"Ân thưởng"};
function renderHud2(){const el=$("hud2");if(!el||!S)return;const prev=window.__h2p||{};const cur={};
 const c=(k,label,val,cls,ico)=>{cls=(cls||"")+(["buoi","lot","date"].includes(k)?" keep":"");cur[k]=val;const ch=prev[k]!=null&&typeof val==="number"&&prev[k]!==val?val-prev[k]:0;return `<button class="hc ${cls||""}${ch?" flash":""}" data-hx="${k}">${ico?ic(ico,12):""}${label}${val!=null&&val!==""?` <b>${val}</b>`:""}${ch?`<i class="${ch>0?"g":"r"}">${ch>0?"+":""}${ch}</i>`:""}</button>`};
 const st=[S.preg?c("preg",pregLab(S),pregNT(S),"hot","thai"):"",illOf(S)?c("ill",illName(S),"","hot"):"",S.fakeIll?c("fake","Giả bệnh","","hot"):"",S.out?c("out","Lãnh cung","","hot"):"",S.block?c("block","Thẻ bài bị rút",`${S.block} tuần`,"hot"):"",S.doctor?c("doc","Thái y tâm phúc","","ok"):"",S.preg&&typeof pgCareOn==="function"&&pgCareOn(S)?c("care","Ngự y chăm thai","","ok"):"",S.confined?c("conf","Cấm túc",`${S.confined} tháng`,"hot"):"",S.shield?c("shield","Hoàng hậu che chở","","ok"):"",S.preg>=6&&!S.fake?c("birth","Hiểm sinh nở",chanceLvl(Math.round(birthRisk(S))),birthRisk(S)>BAL.birthHot?"hot":""):""];
 let colz=window.__h2c!=null?window.__h2c:true;try{const v=localStorage.getItem("hclh-h2c");if(v!=null)colz=v==="1"}catch(e){}el.classList.toggle("col",colz);el.innerHTML=`<button class="h2t" data-h2t="1" aria-label="${colz?"Mở rộng":"Thu gọn"}">${colz?"▾":"▴"}</button>`+c("date",`T${S.month}/${S.year} · ${TUAN[S.tuan]}`,"")+c("buoi",`${BUOI[hudClock().b].replace("Buổi ","")} · còn`,`${hudClock().left} khắc`)+(S.lot?c("lot",`Quẻ ${LV[S.lot.lv]}·${S.lot.dom}`,"",LVB[S.lot.lv]<0||S.lot.dom==="Hung"&&S.lot.lv>=3?"hot":LVB[S.lot.lv]>0?"ok":""):"")+(typeof cdChip==="function"?cdChip(c):"")+
  c("sac","Sắc",(window.sacShow?sacShow(S):S.sac),"","sac")+c("tai","Tài",S.tai,"","tai")+c("tamco","Tâm cơ",S.tamco,"","tam-co")+c("duc","Đức",S.duc,S.rank<7&&S.duc<50?"hot":"","duc")+c("mat","Tai mắt",S.mat,"","tai-mat")+c("th","Thái hậu quý ngươi",S.th,"","thai-hau")+(queenP()&&queenP()!==S?c("hh","Hoàng hậu quý ngươi",S.hh,S.hh<=netHh("ghet")?"hot":S.hh>=netHh("than")?"ok":"","hoang-hau"):"")+(S.maid?c("maid",S.maid.name.split(" ").pop(),S.maid.loyal,S.maid.loyal<BAL.loy.warn?"hot":""):"")+c("con","Có thai (năm)",seasonConcW())+c("dem","Lật thẻ",chanceLvl(nightCh()))+c("an","Ân tình",S.an||0,(S.an||0)>=50?"ok":"")+c("bl","Bổng lộc sau",`${3-S.tuan} tuần`)+c("aw","Ân thưởng",(S.awards||[]).length)+st.join("");
 if(colz){const chg=Object.keys(cur).filter(k=>typeof cur[k]==="number"&&prev[k]!=null&&prev[k]!==cur[k]).map(k=>`${(HXN[k]||k)} ${cur[k]-prev[k]>0?"+":""}${cur[k]-prev[k]}`);if(chg.length)el.insertAdjacentHTML("beforeend",`<span class="h2pulse">${chg.join(" · ")}</span>`)}window.__h2p=cur;
 el.onclick=e=>{if(e.target.closest(".h2t")||(el.classList.contains("col")&&e.target.closest(".hc.keep"))){const nv=el.classList.contains("col")?"0":"1";window.__h2c=nv==="1";try{localStorage.setItem("hclh-h2c",nv)}catch(x){}window.__h2p=cur;renderHud2();return}const b=e.target.closest(".hc");if(!b||Q.length||S.dead)return;const k=b.dataset.hx;
  if(k==="bai"&&typeof cdOpen==="function"){cdOpen();return}
  if(k==="lot"&&S.lot){const can1=!S.relot&&S.bac>=BAL.lot.bac&&can(BAL.lot.k);Q.unshift({t:`Quẻ ${LV[S.lot.lv]} · ${S.lot.dom}`,h:lotHTML(S.lot)+`<p class="past">${HX.lot}</p>`+(can1?`<div class="opts"><button class="opt" id="relot2">Gieo lại<small>${kitParse("tốn: Bạc -"+(BAL.lot.bac)+", "+(BAL.lot.k)+" khắc")}</small></button></div>`:"")});showModal();const r=$("relot2");if(r)r.onclick=()=>{Q.shift();showModal();reLot(false)};return}
  if(k==="preg"&&typeof pregCanHide==="function"&&pregCanHide(S)){/* PREG-CARD (OD 30/11 01:20Z (2)): the hidden chip opens «Báo hay giấu thai» */Q.unshift(pregAskCard());showModal();return}
  if(k==="preg"&&S.preg&&!S.fake&&typeof gtCard==="function"){/* E-N3-THAI (law 2 core ≤2 taps): the pregnancy chip opens «Long thai» (thái y lines + Giữ thai set + bắt mạch) */Q.unshift(gtCard());showModal();return}
  if(k==="bl"){Q.unshift({t:"Bổng lộc",h:blCard()});showModal();return}if(k==="aw"){Q.unshift({t:"Ân thưởng",h:awCard()});showModal();return}const t=HX[k]||b.textContent;Q.unshift({t:b.textContent.replace(/[+-]\d+$/,"").trim(),h:`<p>${t}</p>`});showModal()}}
/* keep the Pixi scene the size of the stage whenever the layout changes (not only on window resize) */
(function(){let ro=null;setInterval(()=>{try{if(PX&&PX.app&&!ro&&window.ResizeObserver){const st=$("stage");ro=new ResizeObserver(()=>{try{PX.app.resize()}catch(e){}try{if(typeof kitStagePause==="function")kitStagePause()}catch(e){}});ro.observe(st)}}catch(e){}},1000)})();
/* every disabled button says why */
/* review/home-way-nits (law 11): a reason the code KNOWS (data-why, the kit reason attribute: j75 lk, jplrule homeWay, jfx kfWhy) wins over any guess */
function guessWhy(b){const t=b.textContent;if(S&&S.dead)return"";if(b.dataset&&b.dataset.why)return b.dataset.why;const m=t.match(/Bạc -(\d+)/);if(m&&S.bac<+m[1])return `thiếu bạc (cần ${m[1]})`;if(/việc|khắc/.test(t)&&!can(BAL.actK))return used>=BAL.time.khac?"hết khắc buổi này":"Sức dưới "+(BAL.time.sucMin)+"";if(S.confined)return"đang cấm túc";return"chưa đủ điều kiện"}
(function(){const kf=kitFix;kitFix=function(root){kf(root);(root||document).querySelectorAll(".rbtn button:disabled,.btn:disabled,.pcb button:disabled").forEach(b=>{if(b.querySelector(".kwhy"))return;const sm=b.querySelector("small");const w=guessWhy(b);if(!w)return;if(sm)sm.insertAdjacentHTML("afterbegin",`<span class="kwhy">${w}</span> `);else b.insertAdjacentHTML("beforeend",`<small><span class="kwhy">${w}</span></small>`)})}})();
