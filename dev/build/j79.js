/* ================= j79 PANEL KIT (kit owner, 11/14): ONE frame for every modal / panel / pop-up =================
   Spec: dev/kit/KIT.md section 8 (panels), 9 (facts, rows, chips, people), 10 (intel / evidence / threat), 11 (odds meter), 12 (glossary), 6 (Cần row).
   Workers pass DATA only: kitPanel({...}) / kitFacts([...]) / kitRows([...]) / kitChip(...) / kitPersonLine(p) / kitIntel / kitEvidence / kitThreat / kitOdds.
   Every legacy modal (Q.push({t,h,opts,who})) is converted here automatically: kit header + seal, subject portrait only when it is a person,
   run-on text split into one fact per row (face + rank title + name), deltas as green/red chips, one button style. No random room art. */
const KP_SEAL={rule:"LUẬT",info:"ĐIỀU",news:"TIN",notice:"BÁO",choice:"VIỆC",result:"KẾT QUẢ",night:"ĐÊM",end:"KIẾP",intel:"MẬT BÁO",threat:"CẢNH GIÁC",evidence:"CHỨNG CỨ",person:"NGƯỜI",reward:"BAN THƯỞNG"};
const kpPlain=h=>String(h==null?"":h).replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/\s+/g," ").trim();
const kpEsc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const kpN=n=>(n>0?"+":n<0?"−":"")+Math.abs(Math.round(n*100)/100);

/* ---------- people: title (rank word) + name coloured by rank, face ---------- */
function kitTitle(p){try{if(!p)return"";if(p===S)return"";if(S&&p===S.emp)return"Hoàng thượng";if(S&&(p===S.thO||p.kind==="th"))return"Thái hậu";
 const f=kitFace(p);let rw=String(f&&f.rw||"").split("·")[0].trim();if(/^(Hoàng tử|Công chúa|Thái tử)/.test(p.name||""))return"";return rw}catch(e){return""}}
/* fig-label (owner 20/11 "vừa cung nữ tam đẳng, vừa cung nữ thân tín … chọn một thứ một thôi"): ONE merged title for a role that carries a rank.
   kitMaidTitle(m,lower) = role + rank said once, rank from SRK.maid (never typed): "Cung nữ thân tín tam đẳng"; a rank that is not a "Cung nữ ..." rung
   keeps its own word + the role: "Chưởng sự cô cô thân tín". EVERY place that shows her role AND rank (stage figure caption, person card, home list, staff list) calls this. */
function kitMaidTitle(m,lower){let t="Cung nữ thân tín";try{m=m||(S&&S.maid);if(m&&typeof SRK!=="undefined"&&typeof srk==="function"){const r=SRK.maid[srk(m)]||"";t=/^Cung nữ /.test(r)?"Cung nữ thân tín "+r.slice(8):r?r+" thân tín":t}}catch(e){}return lower?t.charAt(0).toLowerCase()+t.slice(1):t}
/* KIT 48.1: the rank-title colour of a title (kitRankTone lives in jk4, later in the build; until then the CSS falls back to --rc) */
function kitRtOf(t,col){try{return typeof kitRankTone==="function"?kitRankTone(t,col):""}catch(e){return""}}
function kitPersonCol(p){try{if(typeof rivals!=="undefined"&&rivals.includes(p))return p.out?KIT_COLD_COL:RCOL[p.queen?7:cl(p.rank||0,0,7)];if(p===S)return S.out?KIT_COLD_COL:RCOL[cl(S.rank||0,0,7)];
 const d=kitDecor(kitFace(p));return d.col||KIT_ROLE.slate}catch(e){return KIT_ROLE.slate}}
function kitName(p,o){o=o||{};if(!p)return"";if(p===S&&o.named){const srv=typeof isSrv==="function"&&isSrv();return `<b class="kname kmy" style="--rc:${kitPersonCol(S)}">${srv||o.noTitle?"":`<span class="kti" style="--rt:${kitRtOf(outTitleN(S)||meRankN())}">${outTitleN(S)||meRankN()}</span> `}${S.name}</b>`}if(p===S)return `<b class="kname kme" style="--rc:${kitPersonCol(S)}">${o.cap?"Ngươi":"ngươi"}</b>`;
 const t=o.noTitle?"":kitTitleOf(p);let nm=S&&p===S.emp?"":S&&(p===S.thO||p.kind==="th")?"":(p.name||"");if(t&&nm)nm=kitTitledName(t,nm);else if(o.pre&&nm)nm=kitTitledName(String(o.pre).trim().split(" ").slice(-5).join(" "),nm);/* old saves: "Tổng quản thái giám Tổng quản Tào Đức Hải" in a stored log */
 return `<b class="kname" style="--rc:${kitPersonCol(p)}">${t?`<span class="kti" style="--rt:${kitRtOf(t,kitPersonCol(p))}">${t}</span>${nm?" ":""}`:""}${nm}</b>`}
/* KIT 9 (owner 11/15 "Cung nữ Cung nữ thân tín …", "Tổng quản thái giám Tổng quản Tào Đức Hải"): ONE rule for every title + name builder —
   some names carry their own title ("Tổng quản Tào Đức Hải"); the words of the name's start that the title already says are dropped.
   kitTitledName(t,n) → the name part to print after t; kitTitled(t,n) → "t n" without a repeat (case ignored). */
/* only words that are titles, never a surname that is also a rank word (Tần Khinh Vũ, rank Tần) */
const KIT_NAME_TITLE_RX=/^(tổng quản|thái giám|cung nữ|cung nữ thân tín|thái y|ma ma|cô cô|thị vệ|nữ quan|nhũ mẫu|nhạc sư|họa sư|thợ \S+|tể tướng|thượng thư|thị lang|tướng quân|công tử|vương gia|hoàng tử|công chúa|phế phi|quản sự|sứ thần|quan)$/;
/* KIT 48.2 (owner 17/11 "Kính sự phòng là cái phẩm hả?", OD:L1351): ONE tag rule for every figure that is not a consort — line 1 = the person's RANK / post grade (Thái giám, Tổng quản thái giám,
   Cung nữ, Thái y, Thị vệ, Vương gia, Hoàng tử…), line 2 = the bare NAME. The office or place (Kính sự phòng, Thái y viện…) is the dialog title, never the rank line. kitTitleOf = kitTitle,
   and for a person with no rank field (court men, children, bare NPCs) the title words their name starts with ("Thị vệ Mạnh Tử Khiêm" → Thị vệ + Mạnh Tử Khiêm). Read by kszRankName (v3 frame tag)
   and kitName (32.7 column tag, inline names); kitTitledName then drops the repeat from the name. */
const KIT_TAG_TITLE_RX=/^(tổng quản|thái giám|cung nữ|cung nữ thân tín|thái y|ma ma|cô cô|thị vệ|nữ quan|nhũ mẫu|nhạc sư|họa sư|thợ \S+|tể tướng|thượng thư|thị lang|tướng quân|công tử|vương gia|hoàng tử|công chúa|phế phi|quản sự|sứ thần)$/;
function kitTitleOf(p){let t="";try{t=kitTitle(p)}catch(e){}if(t||!p||typeof p.name!=="string")return t;const w=p.name.trim().split(/\s+/);
 for(let k=Math.min(3,w.length-1);k>=1;k--){if(KIT_TAG_TITLE_RX.test(w.slice(0,k).join(" ").toLowerCase()))return w.slice(0,k).join(" ")}return""}
window.kitTitleOf=kitTitleOf;
function kitTitledName(t,n){t=String(t||"").trim();n=String(n||"").trim();if(!t||!n)return n;const tl=t.toLowerCase(),w=n.split(" ");
 for(let k=Math.min(4,w.length-1);k>=1;k--){const pre=w.slice(0,k).join(" ").toLowerCase();if(!KIT_NAME_TITLE_RX.test(pre))continue;if(tl===pre||tl.startsWith(pre+" ")||tl.endsWith(" "+pre)||tl.includes(" "+pre+" "))return w.slice(k).join(" ")}return n}
function kitTitled(t,n){const m=kitTitledName(t,n);return t?(m?`${t} ${m}`:t):m}
window.kitTitled=kitTitled;window.kitTitledName=kitTitledName;
/* dialog-person (owner 21/11 #79 "ảnh vỡ ở Bạch Lan"): a SERVANT object carries `src` = where she came from ("home" / "pick") — that is NOT a picture. Only a real face
   object ({src: url / path / "", ini, rk, col…}) is drawn as is; every person object goes through kitFace. */
function kitIsFaceObj(p){return !!p&&(p.ini!==undefined||(typeof p.src==="string"&&(/^(https?:|img\/|data:|blob:|\.\/|\/)/.test(p.src)||(p.src===""&&p.col!==undefined))))}
function kitFaceH(p,size){try{if(!p)return"";if(kitIsFaceObj(p))return mdH(p,size||"sm");return mdH(kitFace(p),size||"sm")}catch(e){return""}}
/* one person line: face + title/name + sub line (chips allowed) */
function kitPersonLine(p,o){o=o||{};return `<div class="kpl">${kitFaceH(p,o.size||"sm")}<span class="kplt">${kitName(p,{cap:true})}${o.sub?`<small>${o.sub}</small>`:""}</span>${o.chips?`<span class="kplc">${o.chips}</span>`:""}</div>`}
/* every named person the text can mention, longest name first */
function kpPeople(){const L=[];const add=(n,p)=>{if(n&&p&&n.length>=4&&!L.some(x=>x[0]===n))L.push([n,p])};
 try{(typeof rivals!=="undefined"?rivals:[]).forEach(v=>add(v.name,v));(S.staff||[]).forEach(s=>add(s.name,s));if(S.maid)add(S.maid.name,S.maid);
  (typeof allKids==="function"?allKids():[]).forEach(([k])=>add(k.name,k));if(S.court)Object.values(S.court).forEach(c=>c&&add(c.name,c));(S.men||[]).forEach(m=>add(m.name,m));
  if(S.name)add(S.name,S)}catch(e){}
 L.sort((a,b)=>b[0].length-a[0].length);return L}

/* ---------- chips: one delta / tag ---------- */
function kpSent(label,n){const t=`${label} ${n>0?"+":"-"}${Math.abs(n)}`;let c="n";try{c=kcls(t)}catch(e){}if(c==="n")c=n>0?"g":n<0?"r":"n";return c}
/* kitChip(label, n)        -> green/red delta chip "Kho lúa +12" (sentiment for her: ghen +, oán + are red)
   kitChip(text, "g"|"r"|"n"|"ok"|"no") -> plain chip; ok = ✓ green, no = ✗ red */
function kitChip(label,v,cls){if(typeof v==="number"){const c=cls||kpSent(label,v);return `<span class="kchip ${c}">${kitGloss(label)} <b>${kpN(v)}</b></span>`}
 const k=v||"n";const mark=k==="ok"?"✓ ":k==="no"?"✗ ":"";const c=k==="ok"?"g":k==="no"?"r":k;return `<span class="kchip ${c}">${mark}${label}</span>`}
function kitChips(list){return `<span class="kchips">${(list||[]).map(x=>Array.isArray(x)?kitChip(x[0],x[1],x[2]):x).join("")}</span>`}

/* ---------- rows: the act-card label grid (same .kb as j63) ---------- */
/* kitRows([[label, value(html|array of chips/values), cls]]) cls: g|r|n|t (value colour), "need" for a Cần row of chips */
/* KIT §62.1 NO VISIBLE «Ghi chú» ROW (owner 21/11 ~04:30Z, repeat of OD L1867): a row labelled «Ghi chú» is not drawn; its text goes behind a kit round «!» (.khap.kgnb) at the end of the row it explains (the row just above it),
   tap → the kit pop-up titled «Ghi chú». A Ghi chú with no row above it (first row) stays as a row. Every kitRows caller (dialog info frames, item cards, results, books) gets it from here — no caller changes. */
function kitNoteBang(text,title){const t=title||"Ghi chú";return `<span class="khap kgl kfx kgnb" role="button" tabindex="0" aria-label="${kpEsc(t)}" title="${kpEsc(t)}" data-kfxt="${kpEsc(t)}" data-kfx="${kpEsc(String(text))}">!</span>`}/* title optional (mini-game intro «Phần của ngươi» …): the ONE «!» part */
/* a line that starts a row starts with a capital (owner 24/11: «Một vị Phi …», never «một vị …» at the start of a line) */
function kitLineCap(x){return String(x).replace(/^(\s*<span class="ef t">)m(ột )/,"$1M$2")}
/* KIT §7.4d ONE ROW LENGTH (MAIN 208 29/11 ~22:10Z TEXT-HYGIENE G4 [resrow] > 70, law 11 + law 4): a result-card row is ONE line of at most
   BAL.noise.text.lineMax.resrow letters (the number text-hygiene measures). kitRowMax() reads it; kitRowFit(text) shortens a PLAIN line that is over it, by meaning first:
   (1) the clauses after the last «;» go, (2) a lead-in «Hậu cung truyền nhau:» / «Nghe nói:» (≤ 30 letters before the first «:») goes, (3) the clauses after the
   last «,» / « — » go, (4) last resort: cut at a word + «…». The full line stays where it was written (Sổ ghi); only the card row is the short form. For news / plain lines only: a person line «Tên: …» shortens by its own parts (jwhyn whyText), never by (2). */
const KIT_ROW_LEAD=/^(Hậu cung truyền nhau|Trong cung truyền tai nhau|Tai mắt thấy|Lời đồn hậu sự|Nghe nói|Có người thấy)$/;/* KIT §7.4d step (2): the hearsay lead-ins a card row may drop (RV-216 r9: a «Tên: …» lead is the subject, never dropped) */
function kitRowMax(){try{const T=BAL.noise&&BAL.noise.text,m=T&&T.lineMax&&T.lineMax.resrow;return m>0?m:70}catch(e){return 70}}
function kitRowFit(t,max){max=max||kitRowMax();let s=String(t==null?"":t).replace(/\s+/g," ").trim();const L=x=>[...x].length;if(L(s)<=max)return s;
 const end=/[.!?…]$/.test(s)?s.slice(-1):"";const dot=x=>x.replace(/[\s,;:·—-]+$/,"")+(end&&!/[.!?…]$/.test(x)?end:"");
 const back=(x,re)=>{let m,best=-1;re.lastIndex=0;while((m=re.exec(x)))if(L(x.slice(0,m.index))>=12)best=m.index;return best>0?dot(x.slice(0,best)):x};
 for(let k=0;k<4&&L(s)>max;k++){const n=back(s,/;\s/g);if(n===s)break;s=n}
 if(L(s)>max){const m=s.match(/^([^:]{3,30}):\s+(.+)$/);if(m&&KIT_ROW_LEAD.test(m[1].trim())&&L(m[2])>=12)/* RV-216: only a hearsay lead-in goes, never a name or a deed («Tần Lý Uyển: được thăng…» keeps who) */s=m[2].charAt(0).toLocaleUpperCase("vi")+m[2].slice(1)}
 for(let k=0;k<6&&L(s)>max;k++){const n=back(s,/(?:,| —)\s/g);if(n===s)break;s=n}
 if(L(s)>max){s=[...s].slice(0,max-1).join("").replace(/\s+\S*$/,"").replace(/[\s,;:·—-]+$/,"")+"…"}return s}
const KIT_PLINE=/^\s*<span class="ef t">[^<]{1,80}:<\/span>/;
function kitRows(rows){const R=[];(rows||[]).filter(r=>r&&r[1]!=null&&r[1]!==""&&!(Array.isArray(r[1])&&!r[1].length)).forEach(r=>{
  if(/^\s*ghi chú\s*$/i.test(String(r[0]))&&R.length){const v=Array.isArray(r[1])?r[1]:[r[1]];const prev=R[R.length-1];prev.bang=(prev.bang?prev.bang+" · ":"")+v.join(" · ");return}
  R.push({l:r[0],v:r[1],c:r[2]})});
 return `<span class="kb kpkb">`+R.map(({l,v,c,bang})=>{const vals=Array.isArray(v)?v:[v];
 /* KK41 (MAIN 157, law 11 — result rows that list people): a row holding PERSON lines «<Tên>: thiện cảm +6» (the night card's Được / Mất) is the Kèm list form:
    one line per person (or per plain value), the name never split from its value, never run together with «·» (KIT §7, kitKemRow) */
 if(vals.some(x=>KIT_PLINE.test(String(x))))return `<span class="kr"><span class="krl">${l}</span><span class="krv kklist">${vals.map(x=>kitLineCap(x)).map(x=>`<span class="kitem kkemi">${KIT_PLINE.test(String(x))||/^\s*<(span|b) class="(ef|kchip|kname)/.test(String(x))?x:`<span class="ef ${c||"n"}">${x}</span>`}</span>`).join("")}${bang?kitNoteBang(bang):""}</span></span>`;
 /* KIT §6.6 GAIN LIST (OB-KIEP): a Tốn / Được / Mất / Kèm / Thành / Bại row of an info table follows the same list rule as the option rows (kaListCls, j63) */
 const lc=/^\s*(tốn|được|được ngay|mất|kèm|thành|bại)\s*$/i.test(String(l))&&typeof kaListCls==="function"&&!vals.some(x=>/^\s*<span class="kchip/.test(String(x)))?kaListCls("duoc",vals.map(x=>({h:String(x)}))):"";
 return `<span class="kr"><span class="krl">${l}</span><span class="krv${lc}">${vals.map(x=>/^\s*<span class="(kchip|ef|kname)/.test(x)||/^\s*<b class="kname/.test(x)?(typeof kaEfTag==="function"?kaEfTag(x):x):`<span class="ef ${c||"n"}${typeof kaUnit==="function"&&kaUnit(x)?" kef1":""}">${x}</span>`).join(vals.every(x=>/^\s*<span class="kchip/.test(x))?'':'<span class="ksep">·</span>')/* chips carry their own border: no "·" between them (a wrapped line never starts with a stray "·", owner kit review 15:00Z) */}${bang?kitNoteBang(bang):""}</span></span>`}).join("")+`</span>`}
/* KIT §51 kitRowsJoin(kitRows(a), kitRows(b), …) -> ONE table: kit tables written one after another (price rows + the item's rows)
   are merged into a single grid, so their values line up too. Pass only kitRows / kitItemRows output (or ""). */
function kitRowsJoin(){return [...arguments].filter(Boolean).join("").replace(/(<\/span><\/span>)<\/span>\s*<span class="kb kpkb">/g,"$1")}
/* KIT §73b kitFactRows([{l:label, f:fact(html), d:{src,how,when}|null}]) — owner 17/11 ~14:15Z + ~14:40Z (review/pcard-facts): a known-fact row shows the FACT first, short
   ("Thích Cầm"); when / how / who found it open in a kit pop-up on tapping the fact (kit dotted underline, tip style). No prefix, no "…" cut-off.
   kitFactTap(factHtml, detail) = ONE fact (several facts in one row: pass the array as the row value). Detail missing -> plain text, nothing to open. */
function kitFactDetail(d){if(!d)return"";if(typeof d==="string")return d;const R=[["Khi nào",d.when&&typeof kpDateText==="function"?kpDateText(String(d.when)):d.when],["Cách biết",d.how],["Nguồn",d.src&&typeof d.src==="object"?d.src.name:d.src]].filter(r=>r[1]);
 return R.map(r=>`<div class="kpopx"><b>${r[0]}:</b> ${r[1]}</div>`).join("")}
function kitFactTap(f,d){const det=kitFactDetail(d);return det?`<span class="kgl kfx" tabindex="0" data-kfx="${kpEsc(det)}">${f}</span>`:f}
/* KIT §73.2 TAP-WORD (owner 21/11 ~03:40Z CANON, review/kit-tap-word): a WORD with the kit dotted underline (.kgl.kfx); tap → the small kit popup with ONLY that word's meaning (the word as its title). Used for the traits in the person header
   («Tính nết | Đa nghi, Hiếu thảo», «Trọng | tài nghệ, sắc») — no bullet trait box, no avatar «!» for them. ONE word per trait game-wide (the word comes from ETRAITS, never a variant).
   kitTapWord(word, meaning) = one tap-word (meaning = plain text or HTML; empty → the plain word); kitTraitWords(keys|words) = «Đa nghi, Hiếu thảo» — each trait (ETRAITS key «danghi» or its word «Đa nghi») as a tap-word, comma-joined. */
function kitTapWord(word,meaning){return meaning?kitFactTap(word,String(meaning)):String(word==null?"":word)}
function kitTraitWords(list){const E=typeof ETRAITS==="object"&&ETRAITS?ETRAITS:{};const by={};Object.keys(E).forEach(k=>{by[k]=E[k];by[E[k][0]]=E[k]});
 return (list||[]).map(x=>{const e=by[x];return e?kitTapWord(e[0],e[1]):(typeof x==="string"?x:"")}).filter(Boolean).join(", ")}
window.kitTapWord=kitTapWord;window.kitTraitWords=kitTraitWords;
function kitFactTipHtml(el){return `<div class="kpopt">${el.dataset.kfxt!=null?el.dataset.kfxt:el.innerHTML}</div>${el.dataset.kfx}`}
function kitFactRows(items){return kitRows((items||[]).filter(x=>x&&x.f).map(x=>[x.l||"",Array.isArray(x.f)?x.f:kitFactTap(x.f,x.d),x.c||"t"]))}
/* KIT §51 kitReqRows([[ok, "Sủng 8 (cần 15)"], ...]) -> a requirement list as ONE kit table: label = what is needed, value = ✓/✗ + the
   numbers (green met / red unmet). "Sủng 8 (cần 15)" -> Sủng | ✗ 8 (cần 15); "Ghế Phi: còn chỗ" -> Ghế Phi | ✓ còn chỗ;
   "Hoàng hậu không chặn (Hoàng hậu -5, …)" -> Hoàng hậu không chặn | ✗ Hoàng hậu -5, …; a bare sentence -> sentence | ✓ đủ / ✗ chưa đủ. */
function kitReqSplit(t){t=String(t||"").trim();let m=t.match(/^([^(\d:]+?)(?::\s*|\s+)(-?\d[\s\S]*)$/);if(m)return [m[1],m[2]];
 m=t.match(/^([^:(]+?):\s+([\s\S]+)$/);if(m)return [m[1],m[2]];m=t.match(/^([^(]+?)\s*\(([\s\S]+)\)$/);if(m)return [m[1],m[2]];return [t,""]}
function kitReqRows(list){return kitRows((list||[]).filter(Boolean).map(([ok,t])=>{const [l,v]=kitReqSplit(t);return [l,`${ok?"✓":"✗"} ${v||(ok?"đủ":"chưa đủ")}`,ok?"g":"r"]}))}
/* tiers / ladders: [{k:"30–59", n:"hại nhỏ", d:"Tung tin đồn, Dò la", on:true, c:"r"}] */
function kitTiers(list,o){o=o||{};const N=list.length;/* tainghe-info: a label longer than the 5.2rem column («Bậc 1 · Nhập môn · 10 phần») stacks the row: label (+ «đang ở») on line 1, the text under it; never drawn over the text */
 const stk=o.stack!=null?o.stack:list.some(t=>String(t.k||"").replace(/<[^>]+>/g,"").length>9);return `<div class="ktiers${stk?" kstk":""}">${list.map((t,i)=>`<div class="ktier${t.on?" on":""}" style="--lv:${(i+1)/N}"><span class="ktk">${t.k}</span><span class="ktb"><b class="${t.c||""}">${t.n}</b>${t.d?`<small>${t.d}</small>`:""}</span>${t.on?`<span class="kchip n">${o.here||"đang ở"}</span>`:""}</div>`).join("")}</div>`}

/* ---------- facts: one fact per row (never a run-on paragraph) ---------- */
/* split an HTML run into sentences, keeping inline tags balanced across the cut */
const KP_UP="A-ZÀÁẢÃẠĂẮẰẲẴẶÂẤẦẨẪẬĐÈÉẺẼẸÊẾỀỂỄỆÌÍỈĨỊÒÓỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÙÚỦŨỤƯỨỪỬỮỰỲÝỶỸỴ0-9";
const KP_ENDS=/[.!?]["”)]?\s+$/,KP_ENDS0=/[.!?]["”)]?\s*$/,KP_STARTS=new RegExp(`^\\s+["“(]?[${KP_UP}]`);
function kpSentences(html){const toks=String(html||"").split(/(<[^>]+>)/);const out=[];let cur="",stack=[],qd=0;const qOn=(String(html).match(/“/g)||[]).length===(String(html).match(/”/g)||[]).length;
 /* a quoted speech “…” stays ONE row (review/toilette, KIT 31.14): no cut while inside the quotes (qd>0) */
 const qc=s=>{if(qOn)for(const c of s){if(c==="“")qd++;else if(c==="”")qd=Math.max(0,qd-1)}};
 const cut=()=>{const close=stack.slice().reverse().map(t=>`</${t.n}>`).join("");if(kpPlain(cur))out.push(cur+close);cur=stack.map(t=>t.o).join("")};
 for(const tk of toks){if(!tk)continue;if(tk[0]==="<"){const m=tk.match(/^<\s*(\/)?\s*([a-z0-9]+)/i);if(m){const n=m[2].toLowerCase();if(/^(br|img|hr)$/.test(n)){if(n==="br"){cut();continue}cur+=tk;continue}
    /* owner 11/15 ("chứng cứ dính vào dòng tấn phong"): a sentence that ends right before an opening tag ("… 42. <b>Thánh chỉ …") is a row of its own */
    if(!m[1]&&qd===0&&KP_ENDS0.test(kpPlain(cur))&&/\s$/.test(cur.replace(/<[^>]*>/g,"")))cut();
    if(m[1]){const i=stack.map(x=>x.n).lastIndexOf(n);if(i>=0)stack.splice(i,1)}else if(!/\/>$/.test(tk))stack.push({n,o:tk})}cur+=tk;continue}
  /* … and one that ends inside a tag, the next text starting a new sentence ("…nặng.</span> Hoàng hậu …") */
  if(qd===0&&KP_ENDS0.test(kpPlain(cur))&&KP_STARTS.test(tk))cut();
  const parts=tk.split(kRx("(?<=[.!?][\"”)]?)\\s+(?=[\"“(]?[A-ZÀÁẢÃẠĂẮẰẲẴẶÂẤẦẨẪẬĐÈÉẺẼẸÊẾỀỂỄỆÌÍỈĨỊÒÓỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÙÚỦŨỤƯỨỪỬỮỰỲÝỶỸỴ0-9])",""));
  parts.forEach((p,i)=>{cur+=p;qc(p);if(i<parts.length-1){if(qd===0)cut();else cur+=" "}})}
 if(kpPlain(cur))out.push(cur);const R=out.map(s=>s.trim()).filter(s=>kpPlain(s)&&kpPlain(s)!==".");
 /* the reason of a fact ("Lý do: …", "Vì …:") stays on the fact's row */
 /* … and so does a note in brackets right after it ("(Chứng cứ X +1.)" = what that act gave); a reason said twice is kept once */
 for(let i=R.length-1;i>0;i--){const pl=kpPlain(R[i]);/* review r6: a sentence that is ONLY stat changes ("Danh -1.", "Kho lúa -8, nhà X thế lực -6.") is the result of the fact before it: same row */const onlyD=!/[:“"]/.test(pl)&&pl.replace(/\.\s*$/,"").split(/\s*[,;·]\s*/).every(x=>/^[A-Za-zÀ-ỹĐđ][^.!?]{0,40} [+\-−]\d+(?:[.,]\d+)?$/.test(x.trim()));if(onlyD){R.splice(i-1,2,R[i-1]+" "+R[i]);continue}if(/^(Lý do|Vì)\b/.test(pl)||/^\(/.test(pl)){if(kpPlain(R[i-1]).includes(pl))R.splice(i,1);else R.splice(i-1,2,R[i-1]+" "+R[i])}}return R}
/* text segments only (never inside a tag) */
function kpMapText(html,fn){return String(html).split(/(<[^>]+>)/).map(s=>s&&s[0]==="<"?s:fn(s)).join("")}
const KP_DELTA=/((?:[A-Za-zÀ-ỹĐđ]+ ){0,2}[A-Za-zÀ-ỹĐđ]+) ([+\-−])(\d+(?:[.,]\d+)?)(?![\d.,]*\d)(?!\s*[–-]\s*\d)/g;
function kpChipify(html){return kpMapText(html,s=>s.replace(KP_DELTA,(m,l,sg,n)=>{if(/^(năm|tháng|tuần|ngày|tuổi|lần|khắc)$/i.test(l.split(" ").pop()))return m;const v=(sg==="+"?1:-1)*parseFloat(n.replace(",","."));return kitChip(l,v)}))}
/* decorate the first mention of each person: rank title + name in rank colour (title not doubled) */
/* the text already names a (different) title right before the name, e.g. "Thái tử" + a Hoàng tử: keep the text's title, never "Thái tử Hoàng tử X" */
const KP_CONS_RX=/(Hoàng quý phi|Quý phi|Phi|Tần|Quý nhân|Thường tại|Đáp ứng) $/;
/* owner 11/15 ("Cung nữ Cung nữ thân tín Tiểu Đào"): ANY title the text already puts before the name keeps the text's words — court ranks,
   servants, officials, artisans, family words — and so does the start of the person's own title ("Cung nữ" before a "Cung nữ thân tín") */
const KP_TITLE_RX=/(Thái tử|Hoàng tử|Công chúa|Hoàng hậu|Hoàng quý phi|Quý phi|Phi|Tần|Quý nhân|Thường tại|Đáp ứng|Thái hậu|Hoàng thượng|Phế phi|Thái y|Thị vệ|Ma ma|Cô cô|[Cc]ung nữ(?: thân tín)?|[Tt]hái giám|[Tt]ổng quản|[Nn]ữ quan|[Nn]hũ mẫu|[Nn]hạc sư|[Hh]ọa sư|[Tt]hợ [^ ]+|[Tt]ể tướng|[Tt]hượng thư|[Tt]hị lang|[Tt]ướng quân|[Cc]ông tử|[Tt]iểu chủ|[Cc]hủ tử|[Nn]ương nương|[Tt]ú nữ) $/;
/* the text ends with the first word(s) of t (her own title, shortened) */
function kpTitleTail(pre,t){const w=String(t||"").split(" ").filter(Boolean);for(let k=w.length;k>=1;k--){const x=w.slice(0,k).join(" ")+" ";if(pre.endsWith(x)||pre.toLowerCase().endsWith(x.toLowerCase()))return true}return false}
/* whole names only (flip-newlife / outside-r2 bug: "Lan Chi" was painted INSIDE the already-painted "Mộc Lan Chi", giving "Đoan Cung nữ thân tín Mộc Lan Chi"):
   an occurrence counts only if it is not glued to letters and does not lie inside an occurrence of a longer, already-painted name (cov) */
function kpFindName(s,n,cov){const L=/[A-Za-zÀ-ỹĐđ]/;const rg=[];for(const c of cov||[])if(c!==n&&c.includes(n)){let j=-1;while((j=s.indexOf(c,j+1))>=0)rg.push([j,j+c.length])}
 let i=-1;while((i=s.indexOf(n,i+1))>=0){const e=i+n.length;if(L.test(s[i-1]||"")||L.test(s[e]||""))continue;if(rg.some(r=>i>=r[0]&&e<=r[1]))continue;return i}return -1}
function kpPeopleIn(html,people){const who=[];let h=html;const plain=kpPlain(html);const cov=[];
 for(const [n,p] of people){if(!plain.includes(n)||who.includes(p)||kpFindName(plain,n,cov)<0)continue;who.push(p);cov.push(n);let done=false;
  h=kpMapText(h,s=>{if(done)return s;const i=kpFindName(s,n,cov.slice(0,-1));if(i<0)return s;done=true;const t=kitTitle(p);let pre=s.slice(0,i);if(t&&pre.endsWith(t+" "))pre=pre.slice(0,-(t.length+1));
   /* owner 11/15 16:55Z (fix-float): an older line still carries her rank of that day ("Đáp ứng X" after she became Thường tại): a consort is
      always drawn with her CURRENT title, the old one is dropped */
   else if(t&&KP_CONS_RX.test(pre)&&(p===S||(typeof rivals!=="undefined"&&rivals.includes(p))))pre=pre.replace(KP_CONS_RX,"");
   /* review night-end-r2: HER name (kitTitle "") after a rank in the text ("Thánh chỉ: Thường tại X …", "Đêm qua Đáp ứng X hầu giá") — kitName(named)
      draws her current rank itself, so the rank in the text is dropped (it doubled: "Thường tại Thường tại X") */
   else if(p===S&&/(Hoàng quý phi|Quý phi|Phi|Tần|Quý nhân|Thường tại|Đáp ứng|Phế phi) $/.test(pre))pre=pre.replace(/(Hoàng quý phi|Quý phi|Phi|Tần|Quý nhân|Thường tại|Đáp ứng|Phế phi) $/,"");
   const rest=s.slice(i+n.length);const tr=p===S&&S?(outTitleN(S)||meRankN()):t;/* her own rank is drawn by kitName(named) */
   const own=!!t&&(KP_TITLE_RX.test(pre)||kpTitleTail(pre,t))||!!tr&&/^\s*(?:được\s+)?(?:tấn phong|sắc phong|phong|thăng|làm|lên|thành)\s/.test(rest)&&rest.includes(tr);/* KIT 48.3 (owner 15/11 s8): the text's own title before the name goes INSIDE the name block, in its rank tone (it stayed plain ink) */
   const tm=KP_TITLE_RX.exec(pre);if(tm&&p!==S){const k=kitName(p,{noTitle:true,pre});const j=k.indexOf(">");if(j>0&&/^<b class="kname/.test(k)){const tt=tm[1];const col=typeof kitPersonCol==="function"?kitPersonCol(p):"";
    return pre.slice(0,pre.length-tm[0].length)+k.slice(0,j+1)+`<span class="kti" style="--rt:${typeof kitRankTone==="function"?kitRankTone(tt,col):""}">${tt}</span> `+k.slice(j+1)+s.slice(i+n.length)}}
   return pre+kitName(p,{named:p===S,noTitle:own,pre:own||KP_TITLE_RX.test(pre)?pre:""})/* review r6: a name that carries its own title (kitTitle "") after a title in the text: "Tổng quản thái giám Tổng quản X" */+s.slice(i+n.length)})}
 /* owner 11/15 (news rows showed the wrong person): the row's face = the person named FIRST in the sentence (the subject), not the one
    with the longest name — names are matched longest-first (no partial overlaps), then ordered by where they stand in the text */
 if(who.length>1){const at=p=>{const e=people.find(x=>x[1]===p);const i=e?plain.indexOf(e[0]):-1;return i<0?1e9:i};who.sort((a,b)=>at(a)-at(b))}
 const lead=plain.replace(/^[^A-Za-zÀ-ỹĐđ]+/,"");
 if(/^(Hoàng thượng|Thánh thượng)/.test(lead)&&S&&S.emp&&!who.length)who.push(S.emp);
 if(/^Thái hậu/.test(lead)&&S&&!who.length)who.push(S.thO||{kind:"th"});
 if(!who.length&&/(^|\s)(ngươi|Ngươi)(\s|[.,!?]|$)/.test(plain))who.push(S);
 if(!who.length&&/Hoàng thượng|Thánh thượng/.test(plain)&&S&&S.emp)who.push(S.emp);
 if(!who.length&&/Thái hậu/.test(plain)&&S)who.push(S.thO||{kind:"th"});
 return [h,who]}
/* one fact object -> row.  fact = "html" | {who, text, chips:[[label,n]], why, when, kind:"me"|"person"|"world"} */
/* KIT 9: a title said twice in a row in stored text (old saves / old logs): "Tổng quản thái giám Tổng quản X" → "Tổng quản thái giám X",
   "Cung nữ Cung nữ thân tín X" → "Cung nữ thân tín X" */
const KIT_DUP_T=/(^|[\s>(:,])(Tổng quản|Thái giám|thái giám|Cung nữ|cung nữ|Thái y|thái y|Ma ma|ma ma|Cô cô|cô cô|Thị vệ|thị vệ)((?: (?:thái giám|thân tín))?) ((?:<[^>]+>)*)\2(?=[\s<])/g;
function kitDedupTitle(h){return String(h||"").replace(KIT_DUP_T,(m,a,t,suf,tags)=>suf?`${a}${t}${suf}${tags?" "+tags:""}`:`${a}${tags}${t}`)}
window.kitDedupTitle=kitDedupTitle;
/* owner 11/15 ("Sủng nàng ta 30 → 30"): a number that did not move says nothing — every "label N → N" clause is dropped from a fact row
   (all producers, old logs too); a row left with no words is not drawn (kitFacts) */
const KIT_NOCH=/(^|[.;·,:]\s*|\s)((?:[^\s.;·,:<>]+ ){0,5}?)(−?-?\d+(?:[.,]\d+)?)\s*→\s*\3(?=\s*(?:[.;·,]|$))\s*[;·,]?\s*/g;
/* review/pick-hint: the tidy-up runs only on a text piece where a "N → N" clause was really dropped — before, every piece that ended in ", "
   just before a name/chip tag lost its comma ("thái giám canh cung, <name>" → "canh cungCung nữ …") */
/* review/pick-hint-r1: the harmless tidies (double space, space before a full stop) still run on every piece as before; only the
   separator strip at the end of a piece waits for a dropped clause */
function kitNoChange(h){try{return kpMapText(String(h||""),s=>{KIT_NOCH.lastIndex=0;const hit=KIT_NOCH.test(s);KIT_NOCH.lastIndex=0;
 if(!hit)return s.replace(/ {2,}/g," ").replace(/\s+\./g,".");
 return s.replace(KIT_NOCH,(m,a)=>/[.;·,:]/.test(a)?a.replace(/\s+$/,"")+" ":a).replace(/ {2,}/g," ").replace(/\s+\./g,".").replace(/[;·,]\s*(\.|$)/g,"$1")})}catch(e){return h}}
window.kitNoChange=kitNoChange;
/* a row that starts in lower case after a clause was dropped gets a capital first letter */
function kitCapFirst(h){let done=false;try{return kpMapText(String(h||""),s=>{if(done)return s;const i=s.search(/\S/);if(i<0)return s;done=true;return s.slice(0,i)+s[i].toLocaleUpperCase("vi")+s.slice(i+1)})}catch(e){return h}}
const KFP_MAP=new Map();let KFP_N=0;function kfpReg(p){const id=++KFP_N;KFP_MAP.set(id,p);if(KFP_MAP.size>800){const k=KFP_MAP.keys().next().value;KFP_MAP.delete(k)}return id}function kfpGet(id){return KFP_MAP.get(+id)||null}
window.kfpGet=kfpGet;window.kitIsFaceObj=kitIsFaceObj;
function kpFactRow(f,people){const SKIP=window.__kpSkip;if(typeof f==="string")f={text:f};let text=kitCapFirst(kitNoChange(kitDedupTitle(f.text||""))),who=f.who?[].concat(f.who):null;
 if(f.auto!==false){let w;[text,w]=kpPeopleIn(text,people);if(!who)who=w;text=kpChipify(kitRankText(text)).replace(/(<b>[^<]*<\/b><\/span>)\s*\.\s*$/,"$1").replace(/(<b>[^<]*<\/b><\/span>)\s*[,;·]\s*(?=<span class="kchip)/g,"$1 ")/* review r6: no lone "." after a row-end chip */}
 const p=who&&who[0];const world=f.kind==="world"||!p;const face=p&&p!==SKIP?kitFaceH(p,"sm"):`<span class="kfdot" aria-hidden="true"></span>`;
 const chips=f.chips&&f.chips.length?kitChips(f.chips):"";
 /* ONE AVATAR RULE (owner 21/11 #62 #64 #65 #78): the row remembers WHO its avatar is and how many people the line names; the frame decides at layout time (jksize kszAvatarRule3) */
 const kfp=p?kfpReg(p):"",kfn=who?who.length:0;
 return `<div class="kfact${world?" kfworld":""}${p===S?" kfme":""}"${kfp!==""?` data-kfp="${kfp}" data-kfn="${kfn}"`:""}>${face}<span class="kft">${f.when?`<small class="kfwhen">${f.when}</small>`:""}${text}${f.why?`<small class="kfwhy">Vì: ${f.why}</small>`:""}${chips}</span></div>`}
/* kitFacts(facts, {group:true|false, title}) -> rows; groups (Ngươi / Người trong cung / Triều đình · thiên hạ) when there are 4+ facts of 2+ kinds */
function kitFacts(facts,o){o=o||{};const people=kpPeople();let F=[];
 for(const f of (facts||[])){if(typeof f==="string"){kpSentences(f).forEach(s=>F.push({text:s}))}else if(f)F.push(f)}
 F=F.map(f=>{let t=f.text||"";const pl=kpPlain(t);let kind=f.kind;
  const mm=pl.match(/^(Tháng này|Tin triều đình|Triều đình|Thiên hạ)\s*:\s*/);if(mm){t=t.replace(/^((?:<[^>]+>)*)\s*(Tháng này|Tin triều đình|Triều đình|Thiên hạ)\s*:\s*/,"$1");kind=kind||"world"}
  return Object.assign({},f,{text:t,kind})});
 F=F.filter(f=>{const t=kpPlain(kitNoChange(f.text||""));return !(f.text&&!/[A-Za-zÀ-ỹĐđ]{2}/.test(t))&&!/^[\s.;·,:]*$/.test(t)||(f.chips&&f.chips.length)});
 const rows=F.map(f=>{const [h,w]=f.who?[f.text,[].concat(f.who)]:kpPeopleIn(f.text,people);const k=f.kind||(w[0]===S?"me":w.length?"person":"world");return{k,html:kpFactRow(Object.assign({},f,{text:h,who:w.length?w:null}),[])}});
 const kinds=[...new Set(rows.map(r=>r.k))];
 if(o.group!==false&&rows.length>=4&&kinds.length>=2){const G=[["me","Ngươi"],["person","Người trong cung"],["world","Triều đình · thiên hạ"]];
  return G.filter(([k])=>rows.some(r=>r.k===k)).map(([k,l])=>`<div class="kpsec"><h4 class="kpst">${l}</h4><div class="kfacts">${rows.filter(r=>r.k===k).map(r=>r.html).join("")}</div></div>`).join("")}
 return `${o.title?`<h4 class="kpst">${o.title}</h4>`:""}<div class="kfacts">${rows.map(r=>r.html).join("")}</div>`}

/* ---------- intel list / evidence card / threat card ---------- */
/* kitIntel([{src:person|"text", week:"T3/1 thượng tuần", fact:"html", about:person}]) */
function kitIntel(list,o){o=o||{};if(!list||!list.length)return `<div class="kfacts"><div class="kfact kfworld"><span class="kfdot"></span><span class="kft">${o.empty||"Chưa nghe được tin nào."}</span></div></div>`;
 return `<div class="kintel">${list.map(x=>`<div class="kint">${x.about?kitFaceH(x.about,"sm"):`<span class="kfdot"></span>`}<span class="kft">${x.about?kitName(x.about,{cap:true})+": ":""}${kpChipify(x.fact||"")}<small class="kisrc">Nguồn: ${x.src&&typeof x.src==="object"?kitName(x.src,{cap:true}):(x.src||"tai mắt")}${x.week?` · ${x.week}`:""}</small></span></div>`).join("")}</div>`}
/* kitEvidence({what, against:person, how, when, strength:n, acts:[{n, odds, ton, duoc, mat, kem}]}) */
function kitEvidence(e){return `<div class="kcardp kev"><div class="kcph">${e.against?kitFaceH(e.against,"sm"):""}<span class="kcpt"><b>${e.what}</b>${e.against?`<small>chống lại ${kitName(e.against)}</small>`:""}</span>${e.strength!=null?kitChip(`Sức nặng ${e.strength}`,"n"):""}</div>`+
 kitRows([["Chứng minh",e.proves&&e.proves!==e.what?e.proves:"","t"],["Có được",[e.how,e.when].filter(Boolean).join(" · "),"n"]])+(e.acts&&e.acts.length?`<div class="kpacts">${e.acts.map(kitActMini).join("")}</div>`:"")+`</div>`}
/* kitThreat({who:person, how, sure:"Khá chắc", when, defs:[{n, odds, ton, duoc, mat, kem}]}) */
function kitThreat(t){return `<div class="kcardp kth"><div class="kcph">${t.who?kitFaceH(t.who,"sm"):`<span class="kfdot"></span>`}<span class="kcpt"><b>${t.who?kitName(t.who,{cap:true}):"Kẻ chưa rõ mặt"}</b><small>${t.how}</small></span>${t.sure?kitOdds(t.sure,{label:"Tin này"}):""}</div>`+
 kitRows([["Khi nào",t.when,"t"]])+(t.defs&&t.defs.length?`<h4 class="kpst">Cách đỡ</h4><div class="kpacts">${t.defs.map(kitActMini).join("")}</div>`:"")+`</div>`}
/* a priced option through the ONE act-card frame (j63 kitParse + kaNorm) */
function kitActMini(a){const line=[a.odds||"",a.ton&&`tốn: ${a.ton}`,a.duoc&&`thành: ${a.duoc}`,a.mat&&`hỏng: ${a.mat}`,a.kem&&`kèm: ${a.kem}`].filter(Boolean).join(" · ");
 return `<button class="opt kmini"${a.attrs?" "+a.attrs:""}${a.dis?" disabled":""}>${a.n}<small>${kitParse(line)}</small></button>`}

/* ---------- odds meter: 7 steps, red → amber → green, word beside, tap = whole ladder ---------- */
/* KIT_ODDS lives in j0.js (ONE SOURCE) */
const KIT_ODDS_TXT=["rất dễ hỏng","dễ hỏng hơn là ổn","hơi nghiêng về hỏng","hên xui, tùy duyên","hơi nghiêng về ổn","thường ổn, ít khi hỏng","rất vững vàng, ít khi hỏng"];/* owner 23/11 ~21:40Z: no ladder meaning reads as a promise (no «thành», no «chắc», no numbers) */
const KIT_ODDS_COL=["#b8321f","#d0662a","#c99a1e","#a3a52a","#6f9a34","#3f8a43","#2d7a52"];
function kitOddsLv(w){if(typeof w==="number")return w<=0?-1:oddsLv(w);const i=KIT_ODDS.indexOf(kitOddsCanon(String(w).trim()));return i}
function kitOdds(w,o){o=o||{};const lv=kitOddsLv(w);const word=lv<0?(o.none||"Không có"):KIT_ODDS[lv];
 return `<span class="kodm" data-kodds="${lv}" role="button" tabindex="0" title="${o.label?o.label+": ":""}${word}" style="--oc:${lv<0?"#9a8f80":KIT_ODDS_COL[lv]}"><span class="kseg">${KIT_ODDS.map((x,i)=>`<i${i<=lv?` style="background:${KIT_ODDS_COL[i]}"`:""}></i>`).join("")}</span><b>${word}</b></span>`}
function kitOddsLadder(lv){return `<div class="kpopt">Thang cơ hội</div>`+KIT_ODDS.map((x,i)=>`<div class="kpopr${i===lv?" on":""}"><span class="kseg">${KIT_ODDS.map((y,j)=>`<i${j<=i?` style="background:${KIT_ODDS_COL[j]}"`:""}></i>`).join("")}</span><b style="color:${KIT_ODDS_COL[i]}">${x}</b><small>${KIT_ODDS_TXT[i]}</small></div>`).reverse().join("")}
/* the existing odds chip (j19 oddsChip) now draws the meter, keeping .oc for old selectors */
(function(){if(typeof oddsChip!=="function")return;const o0=oddsChip;oddsChip=function(w){const s=kitOddsNorm(w==null?"":w);if(!s)return"";const k=KIT_ODDS.find(x=>s===x||s.startsWith(x+" "))||KIT_ODDS.slice().sort((a,b)=>b.length-a.length).find(x=>s.includes(x));
 if(!k)return o0.apply(this,arguments);const rest=s.replace(k,"").replace(/^\s*·\s*/,"").trim();return kitOdds(k).replace('class="kodm"','class="kodm oc"')+(rest?` <span class="ef n">${rest}</span>`:"")}})();

/* ---------- glossary: plain-word meaning of every game term, tap to read ---------- */
const KIT_GLOSS={
 "Sủng":"Hoàng thượng thương ngươi bao nhiêu (0–100). Cao thì hay được lật thẻ, được ban thưởng, dễ thăng bậc.",
 "Danh":"Tiếng tăm của ngươi trong cung. Cần để thăng bậc; mất khi bị bắt quả tang hay bị chê cười.",
 "Đức":`Tiếng hiền đức. Hoàng hậu cần Đức ${BAL.hhDuc} (mẹ Thái tử ${BAL.hhDucHeir}). Làm việc ác bị lộ thì mất Đức.`,
 "Sắc":"Nhan sắc. Giúp múa, thị tẩm và được Hoàng thượng để ý.",
 "Tài":"Tài học: đàn, thơ, chữ. Giúp hầu chuyện Hoàng thượng và thi tài.",
 "Tâm cơ":"Mưu trí, sự khôn khéo. Giúp dò la, bày mưu, nhìn thấu mưu của người khác.",
 "Tai mắt":"Số người ngầm báo tin cho ngươi khắp cung. Nhiều thì biết trước mưu hại, dễ có chứng cứ.",
 "Ân tình":"Tình nghĩa riêng giữa Hoàng thượng và ngươi, tích qua những đêm hầu hạ. Giữ sủng lâu, khó bị bỏ rơi.",
 "Sức":`Sức lực để làm việc trong ngày. Dưới ${BAL.time.sucMin} thì không làm được việc nặng; về 0 là bệnh nặng, nguy đến tính mạng. Sức tối đa do Sức khỏe định.`,
 "Sức khỏe":"Thân thể lâu dài, định Sức tối đa. Tuổi càng cao, sinh nở, bệnh nặng, trúng độc càng hạ; nghỉ ngơi, ở cữ trọn tháng, thuốc bổ chỉ bù lại phần hao tạm, không vượt mức tuổi và vết thương cũ cho phép.",
 "Bạc":"Tiền riêng của ngươi: bổng lộc hằng tháng, ban thưởng. Dùng để mua đồ, đút lót, thưởng kẻ hầu.",
 "Chủ tin":`Chủ nhân tin ngươi bao nhiêu (0–100). Cao thì được thưởng, tiến cử; dưới ${BAL.srvx.tinOut} dễ bị đày Tân Giả khố.`,
 "Ghen":"Người ấy ghen với ngươi bao nhiêu. Ghen cao thì dễ ra tay hại ngươi.",
 "Oán":"Người ấy oán hận ngươi bao nhiêu (vì ngươi từng hại họ). Oán cao thì dễ trả thù.",
 "Thù":"Như Oán: người ấy thù ghét ngươi bao nhiêu. Cao thì dễ trả thù.",
 "Thiện cảm":"Thiện cảm của người ấy với ngươi (âm là ghét). Cao thì giúp đỡ, che chở ngươi.",
 "Chứng cứ":"Số bằng chứng ngươi đang giữ về lỗi của người ấy. Đủ thì tố giác được, khó bị cho là vu cáo.",
 "Nguy hiểm":"Mức một người muốn hại người khác: lấy Ghen, Oán hoặc ghét cao nhất, cộng tính nết.",
 get "Quẻ"(){return `Quẻ đầu tuần: vận may tuần này. Cát thì việc dễ thành hơn, Hung thì khó hơn. Gieo lại tốn ${BAL.lot.bac} bạc và ${BAL.lot.k} khắc.`},
 "Quẻ tuần":"Quẻ đầu tuần: vận may tuần này. Cát thì việc dễ thành hơn, Hung thì khó hơn.",
 "Phục vị":"Được trả lại phẩm vị cũ sau khi bị giáng hay vào lãnh cung.",
 get "khắc"(){return `Đơn vị thời gian: mỗi buổi có ${BAL.time.khac} khắc. Mỗi việc tốn khắc; hết khắc thì sang buổi sau.`},
 "Thị tẩm":"Được gọi hầu Hoàng thượng qua đêm. Có thể có thai, tăng Sủng và Ân tình.",
 "Lật thẻ":"Mỗi tối Hoàng thượng lật thẻ bài để chọn người hầu đêm. Khả năng ngươi được chọn mỗi tuần.",
 "Lãnh cung":"Cung lạnh: nơi giam phi tần bị phế. Mất phẩm vị, chỉ còn đường xin phục vị.",
 "Cấm túc":"Bị giữ trong cung của mình một thời gian, không được ra ngoài, không được lật thẻ.",
 get "Bổng lộc"(){return `Bạc phát đầu mỗi tháng theo phẩm vị (${BAL.pay[0]}–${BAL.pay[BAL.pay.length-1]} bạc).`},
 "Ân thưởng":"Những lần ngươi được Hoàng thượng, Thái hậu ban thưởng và vật đã nhận.",
 "Tranh ghế":"Cuộc thi giành một ghế phẩm vị còn trống: thi tài nghệ rồi xét đức hạnh.",
 "Tuyển tú":"Ba năm một lần, cung đón thêm tú nữ mới.",
 "Thế lực":"Sức mạnh của một nhà quan trong triều. Thế lực nhà ngoại cao thì ngươi được nể.",
 "Công lao":"Điểm công việc của cung nữ/thái giám. Đủ thì được thăng bậc.",
 "Kính sự phòng":"Nơi giữ thẻ bài các phi tần và ghi chép việc thị tẩm.",
 "Nội vụ phủ":"Nơi lo đồ dùng, kẻ hầu và việc vặt của hậu cung.",
 "Tân Giả khố":"Nơi đày cung nữ, thái giám có tội làm việc nặng.",
 "Thai":"Khả năng có thai mỗi lần thị tẩm.",
 "Cơ hội":"Thang cơ hội, từ thấp lên cao: "+KIT_ODDS.join(", ")+"."};
/* jreg: built on first use, so glossary words of later modules are in it (was built at load: 27 later words missed) */
let KP_GLRE0=null,KP_GLN=-1;const KP_GLREf=()=>{const n=Object.keys(KIT_GLOSS).length;if(!KP_GLRE0||n!==KP_GLN){KP_GLN=n;KP_GLRE0=new RegExp("^("+Object.keys(KIT_GLOSS).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")$")}return KP_GLRE0};
/* kitGloss("Tâm cơ") -> the term with a dotted underline; tap shows its meaning. Unknown terms come back as plain text. */
function kitGloss(term,label){const t=String(term||"").trim();const k=Object.keys(KIT_GLOSS).find(x=>x.toLowerCase()===t.toLowerCase());return k?`<span class="kgl" data-kgl="${kpEsc(k)}">${label||t}</span>`:(label||t)}
/* HUD help texts read the glossary too (one source) */
(function(){try{if(typeof HX==="object"){const map={tamco:"Tâm cơ",an:"Ân tình",mat:"Tai mắt",duc:"Đức",sac:"Sắc",tai:"Tài",sung:"Sủng",danh:"Danh",bac:"Bạc",suc:"Sức"};for(const k in map)HX[k]=`${map[k]}: ${KIT_GLOSS[map[k]].charAt(0).toLowerCase()+KIT_GLOSS[map[k]].slice(1)}`;/* HX.lot reads KIT_GLOSS["Quẻ"] itself (j19 getter) */0}}catch(e){}})();

/* ---------- ROAD-AWARE GLOSSES (review/small-bugs-2, LUẬT SỬA CẢ NHÓM): a stat's meaning follows her road. On the cung nữ road
   (isSrv) and in lãnh cung (S.out) the consort-only goals (lập Hoàng hậu, thăng bậc phi tần, thị tẩm, bổng lộc) mean nothing, so every
   header cell, tap explanation (HX) and glossary popover reads the road's own text. kitGlossText(term) = the one lookup; kitRoad() = the road. */
function kitRoad(){try{if(typeof isSrv==="function"&&isSrv())return"srv";if(S&&S.out)return"cold"}catch(e){}return""}
const KIT_GLOSS_ROAD={
 srv:{"Sủng":"Hoàng thượng thương một phi tần bao nhiêu (0–100). Phận cung nữ chưa có Sủng; điều ngươi có là Hoàng thượng để ý.",
  "Đức":"Tiếng hiền đức. Đức cao thì chủ nhân và người trong cung dễ tin, việc nhờ cậy dễ thành. Làm việc ác bị lộ thì mất Đức.",
  "Danh":"Tiếng tăm của ngươi trong đám cung nhân. Danh cao thì được tin cậy, có người để ý xin cưới; mất khi bị bắt quả tang hay bị chê cười.",
  "Sắc":"Nhan sắc. Giúp được người khác quý, được Hoàng thượng để ý.",
  "Tài":"Tài học: đàn, thơ, chữ. Giúp làm tròn việc chủ giao, được Hoàng thượng để ý.",
  "Bạc":"Tiền riêng của ngươi: lương tháng, tiền thưởng. Dùng để mua đồ, đút lót, nhờ người.",
  "Ân tình":"Tình nghĩa riêng giữa Hoàng thượng và một phi tần. Phận cung nữ chưa có Ân tình; được Hoàng thượng để ý, nâng làm phi tần rồi mới có."},
 cold:{"Sủng":"Hoàng thượng còn thương ngươi bao nhiêu (0–100). Còn sủng thì dễ được nhớ đến, được ân xá ra khỏi lãnh cung.",
  "Đức":"Tiếng hiền đức. Giữ được Đức thì dễ được minh oan, được ân xá. Làm việc ác bị lộ thì mất Đức.",
  "Danh":"Tiếng tăm của ngươi trong cung. Ở lãnh cung Danh mòn dần; còn Danh thì người ngoài còn nhớ đến mà nói giúp.",
  "Sắc":"Nhan sắc. Giúp Hoàng thượng còn nhớ đến ngươi.",
  "Tài":"Tài học: đàn, thơ, chữ. Thơ văn gửi ra ngoài có thể làm Hoàng thượng động lòng.",
  "Bạc":"Tiền riêng của ngươi. Ở lãnh cung không còn tiền phát hằng tháng; dùng để đút lót, nhờ người đưa tin.",
  "Ân tình":"Tình nghĩa riêng giữa Hoàng thượng và ngươi, còn lại từ những ngày được gần ngài. Còn Ân tình thì thư từ lãnh cung được ngài đọc, xin tha tội dễ thành. Ở đây không gặp được ngài nên Ân tình phai dần."}};
function kitGlossText(term){const r=kitRoad();const R=r&&KIT_GLOSS_ROAD[r];return R&&R[term]!=null?R[term]:(KIT_GLOSS[term]||"")}
window.kitRoad=kitRoad;window.kitGlossText=kitGlossText;
/* KIT §12.2 «Cách giảm» row (K-GLOSS-LOWER, owner OD 26/11 ~08:25Z «làm cách nào để giảm bớt oán ... giảm cái độ nguy hiểm», OB-OAN): every glossary
   explanation of a stat that can turn against her carries ONE more kit row: the real ways to bring it back. Text = kitLowerText(term) (ONE table, jts.js TS_LOWER,
   owned by OB-OAN; "" = no row). Label: «Cách giảm» for a stat whose RISE hurts her (Oán, Thù, Ghen, Nguy hiểm…), «Cách tăng» for one whose FALL hurts her
   (Thiện cảm, Quý, Sủng, Sức khỏe, Danh). Consort road only (the acts named are consort acts). kitLowerRow(term) → [label, text] | null;
   kitGlossPopHtml(term) = the one glossary popover body (title · meaning · «Cách …» row); the header help panel (HX) adds the same row. */
const KIT_LOWER_UP={"Thiện cảm":1,"Quý":1,"Sủng":1,"Sức khỏe":1,"Danh":1};const KIT_LOWER_ALIAS={"Sức":"Sức khỏe"};
function kitLowerRow(term){try{if(kitRoad())return null;let t=String(term||"").trim();t=KIT_LOWER_ALIAS[t]||t;const x=typeof kitLowerText==="function"?kitLowerText(t):"";return x?[KIT_LOWER_UP[t]?"Cách tăng":"Cách giảm",x.charAt(0).toUpperCase()+x.slice(1)]:null}catch(e){return null}}
function kitGlossPopHtml(term){const r=kitLowerRow(term);return `<div class="kpopt">${term}</div><div class="kpopx">${kitGlossText(term)}</div>`+(r?`<div class="kpopx kplow"><b>${r[0]}:</b> ${r[1]}</div>`:"")}
window.kitLowerRow=kitLowerRow;window.kitGlossPopHtml=kitGlossPopHtml;
/* HX (header tap texts) follows the road: rebuilt from kitGlossText when the road changes; the consort texts are kept as they were */
const KIT_HXMAP={tamco:"Tâm cơ",an:"Ân tình",mat:"Tai mắt",duc:"Đức",sac:"Sắc",tai:"Tài",sung:"Sủng",danh:"Danh",bac:"Bạc",suc:"Sức"};let KIT_HX0=null,KIT_HXR="";
function kitHxRoad(){try{if(typeof HX!=="object")return;const r=kitRoad();if(r===KIT_HXR&&KIT_HX0)return;if(!KIT_HX0){KIT_HX0={};for(const k in KIT_HXMAP)KIT_HX0[k]=HX[k]}KIT_HXR=r;
 for(const k in KIT_HXMAP){const R=r&&KIT_GLOSS_ROAD[r],t=KIT_HXMAP[k];HX[k]=R&&R[t]!=null?`${t}: ${R[t].charAt(0).toLowerCase()+R[t].slice(1)}`:KIT_HX0[k]}}catch(e){}}
window.kitHxRoad=kitHxRoad;
/* ---------- popover (odds ladder, glossary): never a modal, never covers the scene for long; any tap closes ---------- */
function kpPop(anchor,html,o){o=o||{};let p=document.getElementById("kpop");if(!p){p=document.createElement("div");p.id="kpop";p.className="kpop";document.body.appendChild(p)}
 p.innerHTML=html+(typeof kitXHTML==="function"?kitXHTML('data-kitx="kpop"',"Đóng").replace('class="kit-x"','class="kit-x kxpop"'):"");p.hidden=false;const r=anchor.getBoundingClientRect();/* OB-M3UI: the kit ✕ in its corner (also Esc / Back, jk4 kitTopClose); any tap still closes */
 /* o.inside (act-dedupe UI): the pop-up sits ON the tapped card (never below it), so it cannot cover the next card in the list/grid */
 let W=o.inside?Math.max(120,Math.min(300,r.width-8,innerWidth-24)):Math.min(300,innerWidth-24);p.style.width=W+"px";
 /* LINE BREAKS AT THE RIGHT PLACE (KIT §5): the ladder's rows (bar · word · meaning) never wrap while the screen has room — the pop-up widens to its longest row (owner 23/11) */
 if(p.querySelector(".kpopr")){p.style.width="max-content";p.style.maxWidth=(innerWidth-24)+"px";const nw=Math.ceil(p.offsetWidth)+2;p.style.maxWidth="";W=Math.min(innerWidth-24,Math.max(W,nw));p.style.width=W+"px"}
 let x=Math.max(o.inside?4:12,Math.min(innerWidth-W-(o.inside?4:12),r.left+r.width/2-W/2));p.style.left=x+"px";p.style.top="0px";const h=p.offsetHeight;
 if(o.inside){const vt=Math.max(r.top,8),vb=Math.min(r.bottom,innerHeight-8);/* the visible part of the card */let y=vt+Math.max(4,(vb-vt-h)/2);if(h>r.height-8)y=r.top+4;p.style.top=Math.max(4,y)+"px";return}
 let y=r.bottom+6;if(y+h>innerHeight-8)y=Math.max(8,r.top-h-6);p.style.top=y+"px"}
/* OB-M3UI (robot M3 26/11, fault 1 «option-card tap → odds legend soft-lock», whole family): ONE list of option-card shapes whose tap always CHOOSES — dialog options, scene options (.kscn-box), bare scene options (kitBareOpt .kbare); jwhy reads the same list */
const KIT_OPT_TAP="button.opt,button.kopt,.opts>button,.kpopts>button,.k3btns>button,.kfoc-b,#mr>button,.kszopts>button,.kscn-box .opts>button,button.kbare";window.KIT_OPT_TAP=KIT_OPT_TAP;
document.addEventListener("click",e=>{const p=document.getElementById("kpop");let od=e.target.closest(".kodm"),gl=e.target.closest(".kgl");/* OWNER-ish rule (MAIN 136 25/11, robot M2/M3 + KIT BUG #2a): a tap ANYWHERE on an option card chooses it — the odds meter / a glossary word inside the card must not steal the tap; the explanation stays on the kit help («!» / legend) */if((od||gl)&&e.target.closest(KIT_OPT_TAP)&&!e.target.closest(".kopinfo")){od=null;gl=null}/* inside the «!» card overlay (.kopinfo, disabled copy) the meter still opens the ladder: that is where the explanation lives */
 if(od||gl){e.stopPropagation();e.preventDefault();if(od)kpPop(od,kitOddsLadder(+od.dataset.kodds));else if(gl.dataset.kfx!=null)kpPop(gl,kitFactTipHtml(gl));else kpPop(gl,kitGlossPopHtml(gl.dataset.kgl));return}
 if(p&&!p.hidden){p.hidden=true;if(e.target.closest&&e.target.closest("#kpop")){e.stopPropagation();e.preventDefault()}}},true);/* OB-M3UI: a tap ON the pop-up (its ✕ included) only closes it; it never reaches what lies under it */
/* the HUD standing chances (Có thai, Lật thẻ) read on the chance scale Rất thấp…Rất cao (j64 + chanceLvl in j1), never the act ladder */

/* ---------- the PANEL ---------- */
/* kitPanel({kind, title, sub, subject:person|face, sections:[{h, html}|{h, facts}|{h, rows}], facts, rows, opts, btn, cls, onClose}) -> pushed to the modal queue.
   kind: rule | info | news | notice | choice | result | night | end | intel | threat | evidence | reward.  Returns the queue item. */
function kitPanel(spec,front){const m={t:spec.title||"",h:"",kit:spec,warn:spec.warn?1:0/* KIT §6.2k */,opts:spec.opts,btn:spec.btn,cls:spec.cls,who:spec.subject&&(spec.subject.src!==undefined?spec.subject:kitFace(spec.subject))||null,onClose:spec.onClose};
 /* news-layout (owner 29/11 ~18:20Z «giao diện tùm lum»: the «Tin báo» list stood HER full figure — guessed from «ta vẫn ở …» in one row — and pushed the news out of view): a VIEW panel (spec.view: the «Tin báo» list, every kitStatusIcon panel) is a list of matters; it never guesses a person from its words. Its left slot = its own picture; a person stands there only when the spec names one (spec.subject). */
 if(spec.view&&!spec.subject)m.subject="matter";
 /* button-crawl-fix-2 (whole family: every look-up panel, spec.look): ONE panel per title in the queue. Opening the same look-up again
    replaces the waiting copy with the fresh one (no pile of «Tâm trạng · X» to close N times; a co-op save held 1998 copies) */
 /* button-crawl-fix-5 (robots s6d/s7/s9: 3× «Tin chờ người sai đi», 4×/7× «Tin báo» waiting in Q): a VIEW panel (spec.view: a status panel built from
    the live state — kitStatusIcon «Tin chờ / Tin báo», the «Tin báo» notice list, «Lịch tháng») is one per title too; the fresh copy replaces the waiting one */
 if((spec.look||spec.view)&&m.t){for(let i=Q.length-1;i>=0;i--){const q=Q[i];if(q&&q.kit&&(q.kit.look||q.kit.view)&&q.t===m.t)Q.splice(i,1)}}
 if(front)Q.unshift(m);else Q.push(m);return m}
/* ONE COPY of a panel she opens by a tap (news-sieve, LIVE fault «Tin báo» ×9 in the queue + «Lui» dead: every tap on the box / a status icon
   queued ANOTHER copy, and each «Lui» only took one off). key = what the panel is (e.g. "notice", "st:tin"): an older queued copy of the same
   key is dropped before the fresh one goes in front, so one «Lui» closes it. */
/* KIT §51.1 ONE BLOCK = ONE LABEL COLUMN (owner 15/11 "Hàng trên hàng dưới chưa alignment"): kit tables (.kpkb) that read as one block
   are joined into ONE grid, so the widest label of the block sets the column and every value starts on one vertical line:
   (a) a kit table right after another kit table; (b) a section with no heading whose first child is a kit table, right after a section
   (or table) that ends with a kit table; (c) a bare kit table right after such a section. A heading (h4.kpst) always starts a new block.
   Runs on every kit panel (kpBuild), for spec sections and legacy html alike. */
function kitRowsAlign(root){if(!root)return;const KB=e=>e&&e.matches&&e.matches(".kb.kpkb")?e:null;
 const tail=e=>KB(e)||(e&&e.matches&&e.matches(".kpsec")?KB(e.lastElementChild):null);
 const head=e=>KB(e)||(e&&e.matches&&e.matches(".kpsec")&&!e.querySelector(":scope>.kpst,:scope>h1,:scope>h2,:scope>h3,:scope>h4,:scope>h5,:scope>h6")?KB(e.firstElementChild):null);
 [...root.querySelectorAll(".kpkb")].map(k=>k.parentElement).filter((p,i,a)=>p&&a.indexOf(p)===i).concat([root]).forEach(par=>{
  let prev=null;for(const e of [...par.children]){const h=head(e),t0=prev&&tail(prev);
   if(h&&t0&&t0!==h){while(h.firstChild)t0.appendChild(h.firstChild);h.remove();if(e!==h&&!e.children.length&&!e.textContent.trim()){e.remove();continue}}
   if(e.parentElement===par)prev=e}})}
/* KP18 (review/kit-modal-spin): a kit dialog opened while the title screen (#title) is up sits on the TITLE layer (class kptitle = .modal.kptitle z 55, j74) — one rule here, so kitConfirm / notice / pick work from any title sub-panel
   and no caller patches it (the jcloud dropAsk patch is gone). Nothing else changes: kptitle is the existing "a screen of the title, not an event" mark (isMenuCard, saves). */
/* KIT BUG #5 (KK29, robot M5): a layer opened on top of a modal whose render throws (a half-built frame: no button, no ✕) must never be the end of the screen — the failed layer leaves the queue and the layer under it is shown again (kitModalSafe) */
function kitModalSafe(m){try{showModal()}catch(e){console.error("kitModal render",e);try{const i=Q.indexOf(m);if(i>=0)Q.splice(i,1)}catch(x){}try{showModal()}catch(x){console.error("kitModal restore",x);try{Q.length=0;document.getElementById("modal").hidden=true}catch(y){}}}}
function kitModal(spec){const m=kitPanel(spec,true);try{const t0=document.getElementById("title");if(t0&&!t0.hidden&&!/\bkptitle\b/.test(m.cls||""))m.cls=((m.cls||"")+" kptitle").trim()}catch(e){}kitModalSafe(m);return m}
/* ================= KIT 83.9 · DANGER BUTTON + kitConfirm (kit request cloud-del / Foreman D, s18) =================
   `.kbtn.kdanger` = the button for an IRREVERSIBLE action: same size and shape as `.kbtn`, but charcoal with a cinnabar rim (never the lacquer red of `.kbtn`).
   `kitConfirm({title, lines:[…], yes, no, type?, onYes, onNo})` = a centre pop-up on kitModal: the lines, optional "type <code> to confirm" field (kitInput; the danger button stays
   disabled until it matches), `.kbtn.alt` no (the panel's own button) and `.kbtn.kdanger` yes. onYes runs once, then the pop-up closes. */
function kitConfirm(o){o=o||{};const id="kcf"+(window.__kcf=(window.__kcf||0)+1),need=o.type?String(o.type):"";let done=false;
 const body=`<div class="kcf" data-kcf-id="${id}">${(o.lines||[]).map(l=>`<p>${l}</p>`).join("")}${need?`<p class="kcf-t">Gõ <b>${need}</b> để xác nhận.</p>${typeof kitInput==="function"?kitInput({id:id+"i",label:"Xác nhận",placeholder:need}):`<input id="${id}i" class="kinput">`}`:""}<div class="kcf-b"><button type="button" class="kbtn kdanger" data-kcf-yes="${id}"${need?" disabled":""}>${o.yes||"Xóa"}</button></div></div>`;
 window.__kcfH=window.__kcfH||{};window.__kcfH[id]=()=>{if(done)return;done=true;try{o.onYes&&o.onYes()}catch(e){console.error(e)}try{closeModal()}catch(e){}};
 return kitModal({kind:"notice",title:o.title||"Chắc chắn?",sections:[{h:"",html:body}],btn:o.no||"Thôi",onClose:()=>{if(!done){done=true;try{o.onNo&&o.onNo()}catch(e){}}}})}
window.kitConfirm=kitConfirm;
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-kcf-yes]");if(b&&!b.disabled){const h=window.__kcfH&&window.__kcfH[b.dataset.kcfYes];if(h)h()}});
document.addEventListener("input",e=>{const i=e.target;if(!i||!i.id||!/^kcf\d+i$/.test(i.id))return;const id=i.id.slice(0,-1),w=i.closest(".kcf"),need=w&&w.querySelector(".kcf-t b"),y=w&&w.querySelector("[data-kcf-yes]");if(y&&need)y.disabled=i.value.trim()!==need.textContent});
(function(){const st=document.createElement("style");st.id="kit-danger";st.textContent=`html body .kbtn.kdanger{background:linear-gradient(#3a2d28,#241a16)!important;color:#ffe9dc!important;border:1px solid #d9482b!important;box-shadow:inset 0 0 0 1px #ff9c7a40,0 1px 0 #d9c49a!important}
html body .kbtn.kdanger:disabled{opacity:1;background:#d8cdbd!important;color:#6b5643!important;border-color:#b9a98f!important;box-shadow:none!important;cursor:not-allowed}
.kcf p{margin:.3em 0}.kcf-t{color:var(--k-lab,#8a7350)}.kcf-b{display:flex;justify-content:center;margin-top:.7em}`;document.head.appendChild(st)})();
function kpKind(m){if(m.kit&&m.kit.kind)return m.kit.kind;const t=String(m.t||""),c=String(m.cls||"");
 if(/night/.test(c))return"night";if(/\bend\b/.test(c))return"end";if(/^Tin trong cung/.test(t))return"news";if(/^Tai mắt|báo tin/.test(t))return"intel";
 if(/^Kết quả|^Bị bắt|^Bị từ chối|^Được (yết kiến|mời)/.test(t))return"result";if(/ban thưởng|Ân thưởng|Bổng lộc/.test(t))return m.opts?"choice":/Bổng lộc|Ân thưởng$/.test(t)?"rule":"reward";
 if(m.opts)return"choice";if(/^(Thang|Ra vào|Quẻ)/.test(t)||(typeof HX==="object"&&Object.keys(HXN||{}).some(k=>HXN[k]===t)))return"rule";return"notice"}
/* convert the rendered legacy body into kit blocks */
function kpConvert(root,m){const blocks=[];let sub="",prose=[],chipsLine="";
 const flush=()=>{if(prose.length){const h=prose.join(" ");prose=[];if(kpPlain(h))blocks.push(kitFacts([h],{group:kpKind(m)==="news"}))}};
 const nodes=[...root.childNodes];let first=true;
 for(const n of nodes){
  if(n.nodeType===3){if(n.textContent.trim())prose.push(kpEsc(n.textContent));continue}
  if(n.nodeType!==1)continue;const tg=n.tagName;
  if(tg==="P"&&n.classList.contains("past")){const pl=kpPlain(n.innerHTML);
   if(first&&!sub&&pl.length<90){sub=n.innerHTML;first=false;continue}
   flush();if((pl.match(/ · /g)||[]).length>=2&&!n.classList.contains("nochip")){blocks.push(`<div class="kpsec">${kitChips(n.innerHTML.split(/ · /).map(x=>`<span class="kchip n">${x}</span>`))}</div>`)}
   else blocks.push(`<div class="kpnote">${kpChipify(n.innerHTML)}</div>`);continue}
  first=false;
  if(tg==="P"||tg==="SPAN"&&!n.className||tg==="B"||tg==="I"||tg==="EM"||tg==="STRONG"||tg==="SMALL"&&!n.className||tg==="A"){prose.push(tg==="P"?n.innerHTML:n.outerHTML);if(tg==="P")flush();continue}
  if(/^(SPAN|B)$/.test(tg)&&/^(g|r|ef)/.test(n.className)){prose.push(n.outerHTML);continue}
  if(tg==="BR"){flush();continue}
  if(/^H[1-6]$/.test(tg)){flush();blocks.push(`<h4 class="kpst">${n.innerHTML}</h4>`);continue}
  flush();n.classList.add("kpraw");blocks.push(n)}
 flush();return{sub,blocks}}
function kpHeader(kind,title,sub,seal){return `<div class="kph"><b class="kpseal kp-${kind}">${seal||KP_SEAL[kind]||"BÁO"}</b><span class="kpht"><span class="kptitle">${title||""}</span>${sub?`<small class="kpsub">${sub}</small>`:""}</span></div>`}
function kpSubject(f,m){if(!f)return"";const p=f.__kp||null;let name="",role="";
 try{if(p){name=kitName(p,{cap:true})}else{name=`<b class="kname" style="--rc:${f.col||"#8a7350"}">${f.rw||""}</b>`}}catch(e){}
 return `<div class="kpsubj">${pframe(f)}<div class="kpsn">${name}</div></div>`}
/* build the kit panel from the queue item; keeps the nodes the old renderer made (options, faces, person cards) */
function kpBuild(M,m){const dlg=M.querySelector(".dlg"),mb=$("mb"),mt=$("mt");if(!dlg||!mb)return;
 if(/pcm/.test(m.cls||"")){dlg.classList.add("kpanel","kp-person");return}
 const kind=kpKind(m);dlg.classList.add("kpanel");dlg.dataset.kind=kind;dlg.style.setProperty("--dart","none");
 const opts=mb.querySelector(":scope > .opts");if(opts)opts.remove();
 const faces=mb.querySelector(":scope > .faces");if(faces)faces.remove();
 let src=mb.querySelector(":scope > .spk > .spkt")||mb;const spec=m.kit||null;
 let sub=spec&&spec.sub||"",blocks=[];
 if(spec){window.__kpSkip=m.who&&m.who.__kp||null;if(spec.facts)blocks.push(kitFacts(spec.facts,{group:spec.group}));if(spec.rows)blocks.push(kitRows(spec.rows));
  (spec.sections||[]).forEach(s=>{if(!s)return;
   /* KIT §62.1: a SECTION headed «Ghi chú» is not drawn either — its rows go behind a «!» on the heading of the section above it (owner 21/11 ~04:30Z) */
   if(s.h&&/^\s*ghi chú\s*$/i.test(String(s.h))&&blocks.length&&(s.rows||s.html||s.facts)){const nt=(s.facts?kitFacts(s.facts,{group:false}):"")+(s.rows?kitRows(s.rows):"")+(s.html||"");const last=blocks.length-1,bg=kitNoteBang(nt);
    blocks[last]=/<\/h4>/.test(blocks[last])?blocks[last].replace(/<\/h4>/,bg+"</h4>"):blocks[last].replace(/<\/div>\s*$/,bg+"</div>");return}
   blocks.push(`<div class="kpsec">${s.h?`<h4 class="kpst">${s.h}</h4>`:""}${s.facts?kitFacts(s.facts,{group:false}):""}${s.rows?kitRows(s.rows):""}${s.tiers?kitTiers(s.tiers,s):""}${s.chips?kitChips(s.chips):""}${s.html||""}</div>`)});
  if(spec.html)blocks.push(spec.html);window.__kpSkip=null}
 else{window.__kpSkip=m.who&&m.who.__kp||null;try{const c=kpConvert(src,m);sub=c.sub;blocks=c.blocks}finally{window.__kpSkip=null}}
 const showSubj=!!m.who&&!faces;
 const head=kpHeader(kind,m.t,sub);
 const body=document.createElement("div");body.className="kpb"+(showSubj?" kphas":"");
 if(showSubj)body.insertAdjacentHTML("beforeend",kpSubject(m.who,m));
 const main=document.createElement("div");main.className="kpmain";
 if(faces){faces.classList.add("kpfaces");main.appendChild(faces)}
 for(const b of blocks){if(typeof b==="string")main.insertAdjacentHTML("beforeend",b);else main.appendChild(b)}
 body.appendChild(main);mb.innerHTML="";mb.appendChild(body);
 try{kitRowsAlign(main)}catch(e){}
 /* KIT §8.1 SHORT NOTICE (kit keeper): only facts (≤ 3), ≤ 220 characters, no sections / rows / opts / subject → .kpshort, centred in the frame (CSS below) */
 try{if(!showSubj&&!opts&&!faces&&!main.querySelector(".kpsec,.kpkb,.kpfaces,.kmlist,table")&&main.querySelectorAll(".kfacts>*").length<=3&&main.textContent.trim().length<=220)body.classList.add("kpshort")}catch(e){}
 if(opts){opts.classList.add("kpopts");mb.appendChild(opts)}
 let ph=dlg.querySelector(":scope > .kph");if(ph)ph.remove();mt.hidden=true;dlg.insertAdjacentHTML("afterbegin",head);
 const mr=$("mr");const cb=mr&&mr.querySelector("#mclose");if(cb){cb.classList.add("kbtn");if(/^\s*(Đã rõ|OK|Xong)\s*$/.test(cb.textContent))cb.textContent="Đã hiểu"}}
(function(){const s0=showModal;showModal=function(){const r=s0.apply(this,arguments);try{const M=$("modal");if(M&&!M.hidden&&Q[0]){const d=M.querySelector(".dlg");d.classList.remove("kpanel","kp-person");delete d.dataset.kind;const ph=d.querySelector(":scope > .kph");if(ph)ph.remove();kpBuild(M,Q[0])}}catch(e){console.error("kpBuild",e)}return r}})();

/* ---------- Cần row (j63 supplies it as .kr-why with ✓/✗ items): drawn as kit status chips here ---------- */
/* standing chances and side risks read on the chance scale (chanceLvl / chanceW, j1); the 7-step ladder is for the act's own odds only */
/* ---------- the look ---------- */
(function(){const st=document.createElement("style");st.id="kp-css";st.textContent=`
:root{--k-hair:#e6d3ac;--k-lab:#8a7350;--k-card:#fffaf0;--k-card2:#f6ead6;--k-seal:#9a2c1c;--k-rad:8px}
/* panel frame */
.dlg.kpanel{padding:0;max-width:560px;background:var(--k-card);border:1px solid var(--gold);box-shadow:0 0 0 3px #f6ead6,0 0 0 4px #c9a46a,0 14px 40px #2a1a1260;overflow:auto}
.dlg.kpanel::before{display:none}
/* ONE FRAME SIZE (owner 15/11 "kích thước khung khác nhau", KIT §8.1): every pop-up has the same width and the same height at a given viewport; only the
   seal word and the content differ. The header and the button stay fixed; the text / option area scrolls inside (rule L191). */
:root{--kpw:min(var(--kszW-L),calc(100vw - 28px));--kph:min(calc(100dvh - 32px),max(420px,calc(70*var(--kvh,1dvh))),720px)}

html body #modal:not(.pcm) .dlg.kpanel{box-sizing:border-box;width:var(--kpw)!important;min-width:0!important;max-width:var(--kpw)!important;height:var(--kph)!important;min-height:var(--kph)!important;max-height:var(--kph)!important;display:flex!important;flex-direction:column;overflow:hidden!important}
html body #modal:not(.pcm) .dlg.kpanel>.kph{position:relative;flex:0 0 auto}
html body #modal:not(.pcm) .dlg.kpanel>#mb{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain}
html body #modal:not(.pcm) .dlg.kpanel>#mr{flex:0 0 auto}
/* KIT §8.1 short notice: centred in the one-size frame (margin:auto 0 centres when it fits, top-aligned + scroll when it does not — nothing is clipped) */
html body #modal:not(.pcm) .dlg.kpanel>#mb{display:flex;flex-direction:column}
html body #modal:not(.pcm) .dlg.kpanel>#mb>*{flex:0 0 auto}
/* KIT §8.1 SCROLL CHAIN (owner 16/11 "Không vuốt được"): only the panel's own scroller (#mb, the dawn .kpb, the person card .pc) holds the
   swipe. A nested scroller (.kshg grid, .opts list, .pcl ...) hands the swipe on when it has nothing (more) to scroll: with
   overscroll-behavior:contain the browser latches the finger to it and #mb never moves (the 10-piece Học Cầm grid was unreachable by touch). */
html body #modal .dlg>#mb *,html body #modal .pc *,.dawn .dbox.kpanel>.kpb *{overscroll-behavior:auto}
html body #modal:not(.pcm) .dlg.kpanel .kpb.kpshort{margin:auto 0;text-align:center;align-items:center}
html body #modal:not(.pcm) .dlg.kpanel .kpb.kpshort .kpmain{align-items:center}
.dlg.kpanel .kph{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;padding:10px 14px 9px;background:linear-gradient(#f6ead6e6,#fffaf0f0),url(img/kit/bg-default.webp) center/240px repeat;border-bottom:1px solid var(--line);box-shadow:inset 0 -2px 0 #fffaf0,0 1px 0 #e6d3ac}
.kpseal{flex:0 0 auto;font-family:var(--display);font-size:.7rem;letter-spacing:.06em;color:#fff8e6;background:var(--k-seal);border:1px solid #6e1d12;border-radius:5px;padding:4px 6px;line-height:1;box-shadow:inset 0 0 0 1px #ffffff30;white-space:nowrap}
.kpseal.kp-news,.kpseal.kp-intel{background:#7a5a1e;border-color:#4d3810}.kpseal.kp-rule,.kpseal.kp-info{background:#3f5f6e;border-color:#253c47}
.kpseal.kp-result{background:var(--good);border-color:#1d5236}.kpseal.kp-threat{background:#b8321f}.kpseal.kp-evidence{background:#5a4a7a;border-color:#3a2e52}
.kpseal.kp-end{background:#3a2a22;border-color:#1c120d}.kpseal.kp-night{background:#4a2a20}.kpseal.kp-reward{background:#a8781c;border-color:#6e4d0e}
.kpht{display:flex;flex-direction:column;min-width:0}.kptitle{font-family:var(--display);color:var(--gold);font-size:1.12rem;font-weight:700;line-height:1.2;overflow-wrap:anywhere}
.kpsub{font-size:.74rem;color:var(--dim)}
.dlg.kpanel #mb{padding:10px 14px 4px}.dlg.kpanel #mr{padding:4px 14px 12px;margin:0}.dlg.kpanel #mr:empty{display:none}
.kpb{display:block}.kpb.kphas{display:grid;grid-template-columns:clamp(84px,24%,128px) minmax(0,1fr);gap:12px;align-items:start}
.kpsubj{display:flex;flex-direction:column;gap:4px;align-items:center;text-align:center}.kpsubj .pfr,.kpsubj .pfwrap{width:100%!important;max-width:none;margin:0!important;float:none!important}.kpsn{font-size:.78rem;line-height:1.25}.kpsubj .pfrw{display:none}
.kpmain{display:flex;flex-direction:column;gap:8px;min-width:0;line-height:1.4}
.kpsec{display:flex;flex-direction:column;gap:4px}
.kpst{margin:2px 0 0;font-family:var(--display);font-size:.78rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--k-lab);border-bottom:1px solid var(--k-hair);padding-bottom:2px}
.kpnote{font-size:.78rem;color:var(--dim);border-left:3px solid var(--k-hair);padding:2px 0 2px 8px}
/* names, faces, chips */
.kname{color:var(--rc,var(--ink));color:color-mix(in srgb,var(--rc,#2a1a12) 62%,#2a1a12);color:var(--rtn,color-mix(in srgb,var(--rc,#2a1a12) 62%,#2a1a12));font-weight:700}.kname .kti{font-weight:600;font-size:.92em}
.kname.kme{color:var(--ink)}
.kchips{display:inline-flex;flex-wrap:wrap;gap:4px}
.kchip{display:inline-flex;flex-wrap:nowrap;align-items:baseline;gap:3px;font-size:.76rem;line-height:1.25;padding:1px 7px;border-radius:10px;border:1px solid var(--line);background:#fff;color:var(--dim);white-space:normal;overflow-wrap:anywhere;margin:1px 2px;vertical-align:baseline}
.kchip b{font-weight:700;white-space:nowrap;flex:0 0 auto}.kchip.g{color:var(--good);border-color:#8fbf9f;background:#eef7f0}.kchip.r{color:var(--bad);border-color:#e3a497;background:#fcefeb}.kchip.n{color:var(--ink)}.kchip.w{color:var(--gold);border-color:var(--trim);background:#fbf3df}/* .w = the amber warning tone */
.kpl{display:flex;align-items:center;gap:8px}.kplt{display:flex;flex-direction:column;min-width:0}.kplt small{color:var(--dim);font-size:.74rem}
/* facts */
.kfacts{display:flex;flex-direction:column}
.kfact{display:grid;grid-template-columns:34px minmax(0,1fr);gap:8px;align-items:start;padding:5px 0;border-bottom:1px dotted var(--k-hair)}
.kfact:last-child{border-bottom:0}
.kfact>.md{width:34px!important;height:34px!important;margin:0!important;position:static!important}
.kfdot{width:34px;height:34px;border-radius:50%;background:radial-gradient(circle,#c9a46a 0 4px,transparent 5px),url(img/kit/bg-default.webp) center/80px;border:1px solid var(--line);box-sizing:border-box}
/* KIT §51 (owner 11/15 17:27Z): a fact with no person shows NO blank dot (an empty round icon means nothing); the text takes the row.
   The week book keeps its small diamond bullet (j87 .kbk-pg .kfdot). */
.kfact>.kfdot{display:none}.kfact:has(>.kfdot){grid-template-columns:minmax(0,1fr)}.kbk-pg .kfact>.kfdot{display:block}
.kft{font-size:.88rem;color:var(--ink);overflow-wrap:anywhere;align-self:center}.kft p{margin:0}
.kfwhen{display:block;color:var(--dim);font-size:.7rem}.kfwhy{display:block;color:var(--dim);font-size:.74rem}
.kintel{display:flex;flex-direction:column}.kint{display:grid;grid-template-columns:34px minmax(0,1fr);gap:8px;padding:5px 0;border-bottom:1px dotted var(--k-hair)}.kint>.md{width:34px!important;height:34px!important;margin:0!important}
.kisrc{display:block;color:var(--dim);font-size:.72rem}
/* rows inside panels: same grid as the act card. KIT §51 KIT TABLE (owner 11/15 17:27Z): every label|value list is ONE kitRows grid;
   the label column is fixed per table = its longest label, capped at --kt-lab (34% of the table, never under 7rem so a label is never
   one word per line); labels wrap inside that column, every value starts at the same x. */
.kpkb{font-size:.84rem;grid-template-columns:fit-content(var(--kt-lab,max(34%,7rem))) minmax(0,1fr)}
.kpkb .krl{padding-top:.18rem;white-space:normal;overflow-wrap:normal;word-break:normal;hyphens:none;line-height:1.25}
/* a person label: small face, name beside it (wraps beside the face) */
.kpkb .krl:has(>.md){display:flex;align-items:center;gap:5px}.kpkb .krl>.md{flex:none;margin:0}
/* tiers */
.ktiers{display:flex;flex-direction:column;gap:4px}
.ktier{display:grid;grid-template-columns:5.2rem minmax(0,1fr) auto;gap:8px;align-items:center;padding:5px 8px;border:1px solid var(--k-hair);border-radius:var(--k-rad);background:linear-gradient(90deg,rgba(194,59,34,calc(var(--lv)*.16)),transparent 70%),var(--k-card)}
.ktiers.kstk .ktier{grid-template-columns:minmax(0,1fr) auto;row-gap:2px}.ktiers.kstk .ktk{white-space:normal;grid-column:1;grid-row:1}.ktiers.kstk .ktier>.kchip{grid-column:2;grid-row:1}.ktiers.kstk .ktb{grid-column:1/-1;grid-row:2}
.ktier.on{border-color:var(--gold);box-shadow:0 0 0 1px var(--gold)}
.ktk{font-weight:700;font-size:.8rem;color:var(--ink);white-space:nowrap}.ktb{display:flex;flex-direction:column;min-width:0}.ktb b{font-size:.86rem}.ktb b.r{color:var(--bad)}.ktb b.g{color:var(--good)}.ktb small{font-size:.74rem;color:var(--dim);overflow-wrap:anywhere}
/* cards inside panels (evidence, threat) */
.kcardp{border:1px solid var(--line);border-radius:var(--k-rad);background:var(--k-card);padding:7px 9px;display:flex;flex-direction:column;gap:5px}
.kcph{display:flex;align-items:center;gap:8px;padding-bottom:4px;border-bottom:1px solid var(--k-hair)}.kcph>.md{width:34px!important;height:34px!important;margin:0!important}.kcpt{display:flex;flex-direction:column;flex:1;min-width:0}.kcpt small{color:var(--dim);font-size:.76rem}
.kth{border-color:#e3a497;background:linear-gradient(#fcefeb,var(--k-card) 40px)}
.kpacts{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));grid-auto-rows:1fr;gap:6px}
/* legacy blocks kept inside a panel get the kit look */
.kpmain .pcb.rows{border:1px solid var(--k-hair);border-radius:var(--k-rad);padding:2px 8px;background:#fffdf8}
.kpmain .pcrow{font-size:.82rem;padding:4px 0;border-bottom:1px dotted var(--k-hair)}.kpmain .pcrow:last-child{border-bottom:0}
.kpmain table{border-collapse:collapse;width:100%;font-size:.82rem}.kpmain td,.kpmain th{border-bottom:1px dotted var(--k-hair);padding:3px 4px;text-align:left}
.kpmain ul{margin:0;padding-left:18px}.kpmain li{padding:2px 0}
.kpfaces{margin:0 0 4px}
/* options + the ONE button */
.dlg.kpanel .kpopts{margin:8px 0 6px}
.dlg.kpanel #mr{display:flex;justify-content:flex-end;gap:8px}
.kbtn,.dlg.kpanel #mr .main{font-family:var(--display);font-weight:700;letter-spacing:.02em;color:#fff8e6;background:linear-gradient(#b0402c,#8a2a1e);border:1px solid #6e1d12;box-shadow:inset 0 0 0 1px #f0d07066,0 1px 0 #d9c49a;border-radius:8px;min-height:42px;padding:8px 22px;cursor:pointer;white-space:normal}
.kbtn:hover{filter:brightness(1.06)}
/* RULE (owner 17/11, every button in the game): a word never breaks inside a button; a button that is too narrow grows or wraps to a new row, it never breaks letters */
html body .kbtn,html body .kbtn *{word-break:normal!important;overflow-wrap:normal!important;hyphens:none!important}
.kbtn.alt{background:var(--k-card);color:var(--ink);border-color:var(--line);box-shadow:none}
/* night: same light paper panel as every pop-up (owner s8 "Tại sao khung này màu tối"); the night feel comes from the backdrop + seal */
.modal.end .dlg.kpanel{text-align:left}
/* odds meter */
.kodm{display:inline-flex;align-items:center;gap:5px;cursor:pointer;vertical-align:middle;line-height:1;white-space:nowrap}
.kodm b{font-size:.72rem;font-weight:700;color:var(--oc)}
.kseg{display:inline-flex;gap:1.5px;padding:2px;border-radius:4px;background:#efe3cc;border:1px solid #d9c49a}
.kseg i{display:block;width:5px;height:9px;border-radius:1.5px;background:var(--k-card,#fffaf0);box-shadow:inset 0 0 0 1px #d9c49a}
.kodm.oc{background:none!important;border:0!important;padding:0!important;margin:0}
/* KIT §53.d (KK59; KIT_REQUESTS 27/11 DOOR-ONETAP, MAIN 178 ruling): the meter inside a DARK button (primary .kbtn, kdanger, the dialog's main) = LIGHT variant — the ladder word in the button's own light ink, the 7-step track keeps its light plate (filled steps stay the ladder colours); a light button (.alt, the green .kcol-act .kdone, the grey disabled kdanger; a .kdone elsewhere is a dark red .kbtn) keeps the ladder colour word. RV-175 FAIL-1 (KK60): a DISABLED dark .kbtn stays dark red (or a dark grey under the .kshc / .kri-acts grayscale filter) → it takes the light word too; only .kdanger:disabled turns light grey (#d8cdbd) and keeps the ladder colour */
.kbtn:not(.alt):not(.kcol-act .kdone):not(.kdanger:disabled) .kodm b,.dlg.kpanel #mr .main .kodm b{color:#fff8e6!important;text-shadow:0 1px 1px #0007}
button.ka .kodds .kodm{flex-direction:row}
.hc.khc{display:inline-flex;align-items:center;gap:4px}.hc.khc .kodm b{font-size:.68rem}
.kpop{position:fixed;z-index:9995;/* above the big emotion avatar (.kemo-big, 9990/9991) — rv kit-ghichu-sections: a kit popup is never covered by a picture */background:var(--k-card);border:1px solid var(--gold);border-radius:var(--k-rad);box-shadow:0 0 0 3px #f6ead6,0 10px 30px #2a1a1250;padding:8px 10px;font-size:.82rem;color:var(--ink);/* m-fix-2: a tip never covers its own dialog (robot s5d: a 40-line «Ghi chú» filled the Fold): at most half the screen, scrolls inside */max-height:calc(50*var(--kvh,1dvh) - 16px);overflow-y:auto;overscroll-behavior:contain;box-sizing:border-box}
.kpopt{font-family:var(--display);font-weight:700;color:var(--gold);border-bottom:1px solid var(--k-hair);padding-bottom:3px;margin-bottom:4px}
.kpopx{line-height:1.4}
.kpopx.kplow{margin-top:4px;padding-top:4px;border-top:1px dashed var(--k-hair)}
.kpopr{display:grid;grid-template-columns:auto auto minmax(0,1fr);gap:6px;align-items:center;padding:3px 4px;border-radius:5px}.kpopr.on{background:#f0d07055;box-shadow:inset 0 0 0 1px var(--gold)}.kpopr b{font-size:.78rem;white-space:nowrap}.kpopr small{color:var(--dim);font-size:.72rem}
.kgl{text-decoration:underline dotted #b9a27a;text-underline-offset:2px;cursor:help}.khap.kgnb{text-decoration:none;margin-left:.5em;vertical-align:middle;cursor:pointer;animation:none!important}.kfx{cursor:pointer}.kfxm{color:#8a7a62;font-size:.92em}
/* Cần row (act card, j63 .kr-why): status chips */
button.ka .kr-why .krv{display:flex;flex-wrap:wrap;gap:3px;align-items:flex-start}
button.ka .kr-why .kwhy{display:inline-block!important;font-size:.7rem;line-height:1.3;font-weight:600;padding:0 6px;border-radius:10px;border:1px solid #e3a497;background:#fcefeb;color:var(--bad)!important;white-space:normal;overflow-wrap:anywhere}
button.ka .kr-why .kwhy.kok{border-color:#8fbf9f;background:#eef7f0;color:var(--good)!important;font-weight:600}
button.ka .kr-why .ksep{display:none}
/* kv: dropped @media (max-width:599px) (one page = spread page, KIT §0) */
`;document.head.appendChild(st)})();

/* ---------- converted panels: the rule ladder (Thang nguy hiểm) as kit tiers ---------- */
(function(){if(typeof bandCard!=="function")return;bandCard=function(){const T=BANDS.map((b,i)=>({k:i<BANDS.length-1?`${b[0]}–${BANDS[i+1][0]-1}`:`${b[0]} trở lên`,n:i?`hại ${b[1]}`:"không ra tay",c:i?"r":"g",d:i?b[2].map(k=>ACT[k]?ACT[k].n:k).join(", "):""}));
 return `<div class="kpsec"><h4 class="kpst">Cách tính</h4>${kitRows([["Nguy hiểm",`${kitGloss("Ghen")}, ${kitGloss("Oán")} hoặc ghét: lấy số cao nhất`,"t"],["Cộng",[kitChip("Xảo quyệt",10,"r"),kitChip("Ân cần",-15,"g"),kitChip("Khiêm nhường",-10,"g")]],["Áp cho","mọi người, cùng một thang","n"]])}</div><div class="kpsec"><h4 class="kpst">Thang 4 mức</h4>${kitTiers(T)}</div><div class="kpsec"><h4 class="kpst">Ghi nhớ</h4><div class="kfacts">${["Trong mỗi mức, càng gần mức trên càng hay ra tay.","Ngươi hại ai thì Oán của người đó tăng; Oán đủ cao thì người đó lên mức trên."].map(t=>kpFactRow({text:t,kind:"world",auto:false},[])).join("")}</div></div>`}})();

/* ---------- week summary (dawn): same kit panel on the dawn sky; facts untruncated, deltas as chips ---------- */
KP_SEAL.week="TUẦN";
(function(){if(typeof dawn!=="function")return;dawn=function(){const sum=wkSummary();S.wkSnap=wkSnap();let w=$("dawn");if(!w){w=document.createElement("div");w.id="dawn";w.className="dawn";document.body.appendChild(w)}
 const dl=sum.D.filter(([,v])=>v).map(([k,v])=>kitChip(k,v));
 const secs=[];
 if(S.lot){const bad=LVB[S.lot.lv]<0||(S.lot.dom==="Hung"&&S.lot.lv>=3),good=LVB[S.lot.lv]>0;secs.push(`<div class="kpsec"><h4 class="kpst">${kitGloss("Quẻ tuần")}</h4>${kitRows([["Quẻ",`<span class="ef t">${LV[S.lot.lv]} · ${S.lot.dom}</span>`],["Lời quẻ",(LOTS[S.lot.i]||[])[2]||"","n"],["Tuần này",lotEffect(S.lot),bad?"r":good?"g":"n"]])}</div>`)}
 const me=[];if(sum.rank)me.push({text:`<b class="g">${sum.rank}</b>`,who:S});if(sum.kids>0)me.push({text:`Thêm ${sum.kids} con.`,who:S});
 secs.push(`<div class="kpsec"><h4 class="kpst">Tuần qua</h4>${dl.length?kitChips(dl):`<span class="kchip n">Không đổi gì</span>`}${me.length?kitFacts(me,{group:false}):""}</div>`);
 const G=sum.groups.filter(g=>g[1].length);for(const [h,L] of G)secs.push(`<div class="kpsec"><h4 class="kpst">${h}</h4>${kitFacts(L,{group:false})}</div>`);
 if(!G.length&&!me.length)secs.push(`<div class="kpsec">${kitFacts([{text:"Một tuần yên ả.",kind:"world",auto:false}])}</div>`);
 w.innerHTML=`<div class="dsky"><i class="lan l1"></i><i class="lan l2"></i><i class="lan l3"></i><i class="sun"></i></div><div class="dbox kpanel kpdawn">${kpHeader("week",kitDate(S.month,S.year,S.tuan),`${SEASON[S.month-1]}${S.wx?" · "+S.wx.n:""}`)}<div class="kpb"><div class="kpmain">${secs.join("")}</div></div><div class="kpfoot"><button class="kbtn" id="dawn-go">Vào ngày mới</button></div></div>`;
 w.hidden=false;w.classList.toggle("rm",reducedMotion());void w.offsetWidth;w.classList.add("on");setTimeout(bell,reducedMotion()?0:kitPace(1400));
 const close=()=>{w.classList.remove("on");setTimeout(()=>{w.hidden=true},reducedMotion()?0:350);w.onclick=null};w.onclick=e=>{if(e.target.closest("#dawn-go"))close()};/* KIT 81 (owner OD:L1261): only the button closes the week-change scene */const b=$("dawn-go");if(b)b.focus({preventScroll:true})}})();
/* ===== KIT §94b DAY TITLE CARD (owner OD 24/11 ~07:45Z; KIT_REQUESTS «DAY TITLE CARD») — `kitDayTitle(o)` =====
   The title card of the new day (shown by kitDayTitleShow over `#dawn` — the host of EVERY day-change scene: kitNewDay beats, the Tuần lục book j87 and this j79 panel as fallback): line 1 = «Ngày N — <day name>» for the opening days (N = 1..KIT_DAYT.opening, the
   name from the hook `window.kitDayName(n)`, SELSCENE-3), later days = the cổ trang date «<tuần> tháng <tên> · mùa <mùa>»; line 2 = «Chương N — <chapter name>» of her current main road
   (hook `window.kitChapterTitle()` → {n,name}, Foreman E; no chapter / hook returns null = no line 2). o = {n, name, date, chap:{n,name}} overrides (kit page sample); default = live state S. */
const KIT_DAYT={opening:3};
if(typeof window.kitDayName!=="function")window.kitDayName=function(n){return null};
if(typeof window.kitChapterTitle!=="function")window.kitChapterTitle=function(){return null};
function kitDayTitle(o){try{o=o||{};const N=o.n!=null?o.n:(typeof wk==="function"&&typeof S!=="undefined"&&S?wk()+1:1);
 const op=N>=1&&N<=KIT_DAYT.opening;let nm=o.name!==undefined?o.name:(op?window.kitDayName(N):null);
 const date=o.date||(typeof S!=="undefined"&&S?`${kitDate(S.month,S.year,S.tuan)} · mùa ${String(SEASON[S.month-1]||"").toLowerCase()}`:"");
 const l1=op?`Ngày ${N}${nm?" — "+nm:""}`:date.charAt(0).toUpperCase()+date.slice(1);
 const ch=o.chap!==undefined?o.chap:window.kitChapterTitle();const l2=ch&&ch.name?`Chương ${ch.n!=null?ch.n+" — ":"— "}${ch.name}`.replace("— —","—"):"";
 return `<div class="kdayt"><b class="kdt1">${l1}</b>${l2?`<span class="kdt2">${l2}</span>`:""}</div>`}catch(e){return""}}
window.kitDayTitle=kitDayTitle;
(function(){const st=document.createElement("style");st.id="kdayt-css";st.textContent=`
#kdaytc{position:fixed;inset:0;z-index:12000;display:flex;align-items:center;justify-content:center;pointer-events:auto;background:#1c14108c;opacity:0;transition:opacity .6s ease}
#kdaytc.on{opacity:1}#kdaytc.rm{transition:none}
#kdaytc>.kdayt{background:var(--k-card,#fffaf0);border:1px solid var(--gold,#b8901f);border-radius:14px;box-shadow:0 10px 36px #0006;padding:18px 28px 16px;margin:0;border-bottom:1px solid var(--gold,#b8901f);max-width:min(86vw,520px)}
.kdayt{display:flex;flex-direction:column;align-items:center;text-align:center;gap:2px;padding:10px 12px 8px;margin:0 0 6px;border-bottom:1px solid var(--gold,#b8901f)}
.kdayt .kdt1{font:700 1.15rem/1.25 var(--head,serif);color:var(--gold,#8f5f0c);letter-spacing:.02em}
.kdayt .kdt2{font-size:.9rem;line-height:1.3;color:var(--ink,#3a2a1c);opacity:.85}`;document.head.appendChild(st)})();
try{if(typeof KIT_SAMPLES!=="undefined")KIT_SAMPLES.push({id:"§94b",title:"kitDayTitle · thẻ tên ngày (Ngày N — tên ngày · ngày cổ trang + Chương N — tên chương)",where:"đầu bảng đổi ngày (.dawn .kpb), mọi màn mở ngày mới",html:()=>`<div style="max-width:420px"><button type="button" class="kbtn alt" onclick="kitDayTitleShow({n:1,name:'Nhập cung',chap:{n:1,name:'Bước qua cửa son'}})">Hiện thẻ ngày</button>${kitDayTitle({n:1,name:"Nhập cung",chap:{n:1,name:"Bước qua cửa son"}})}${kitDayTitle({n:8,date:"Thượng tuần tháng ba · mùa xuân",chap:{n:2,name:"Chén trà đầu tiên"}})}</div>`})}catch(e){}
/* the card: fades in over #dawn when a day change starts, holds KIT_DAYT.ms, tap = close; `dawn` is wrapped by the LAST module (jend.js) so it sees every earlier override */
KIT_DAYT.ms=2800;
function kitDayTitleShow(o){try{if(typeof document==="undefined"||(typeof S!=="undefined"&&S&&S.dead))return;let c=document.getElementById("kdaytc");if(c)c.remove();c=document.createElement("div");c.id="kdaytc";c.setAttribute("role","status");c.innerHTML=kitDayTitle(o);if(!c.firstChild||!c.querySelector(".kdt1"))return;
 const rm=typeof reducedMotion==="function"&&reducedMotion();c.classList.toggle("rm",rm);document.body.appendChild(c);void c.offsetWidth;c.classList.add("on");let t;const close=()=>{clearTimeout(t);c.classList.remove("on");setTimeout(()=>c.remove(),rm?0:600)};c.onclick=close;t=setTimeout(close,rm?KIT_DAYT.ms/2:KIT_DAYT.ms);return c}catch(e){console.error("kitDayTitleShow",e)}}
window.kitDayTitleShow=kitDayTitleShow;
(function(){const st=document.createElement("style");st.id="kp-dawn-css";st.textContent=`
.dawn .dbox.kpanel{position:relative;z-index:1;width:var(--kpw);max-width:var(--kpw);height:var(--kph);max-height:var(--kph);overflow:auto;background:var(--k-card);border:1px solid var(--gold);border-radius:10px;box-shadow:0 0 0 3px #f6ead6,0 0 0 4px #c9a46a,0 14px 40px #000a;padding:0;text-align:left;color:var(--ink)}
.dawn .dbox.kpanel .kph{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;padding:10px 14px 9px;background:linear-gradient(#f6ead6e6,#fffaf0f0),url(img/kit/bg-default.webp) center/240px repeat;border-bottom:1px solid var(--line)}
.dawn .dbox.kpanel .kpseal{background:#a8781c;border-color:#6e4d0e}
.dawn .dbox.kpanel{display:flex;flex-direction:column;overflow:hidden}.dawn .dbox.kpanel>.kph{position:relative;flex:0 0 auto}.dawn .dbox.kpanel>.kpb{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain}.dawn .dbox.kpanel>.kpfoot{flex:0 0 auto}
.dawn .dbox.kpanel .kpb{padding:10px 14px 4px}.dawn .kpfoot{display:flex;justify-content:flex-end;padding:6px 14px 12px}
/* kv3:.kv1 */:where(.kv1) .dawn .dbox.kpanel .kph{padding:8px 10px}:where(.kv1) .dawn .dbox.kpanel .kpb{padding:8px 10px 2px}:where(.kv1) .dawn .kpfoot{padding:6px 10px 10px}
`;document.head.appendChild(st)})();

/* KIT §0.3 BASE COLOUR SETS (review/kit-bgtone, owner OD 20/11 ~07:45Z "chỉnh cái màu nền ở trong game cho phù hợp với màu sắc" of the new rank-8 costume tone: powder-blue, mint, sage, peach, blush-pink, lilac + gold embroidery).
   ONE token file for the game's ground / paper / panel fills / label colour; every kit part already reads these tokens. KIT_BG picks the set: "a" = Ngọc sương (jade mist: sage-cream paper),
   "b" = Đào phấn (peach blush paper). One-line switch = change KIT_BG. Meaning colours (gold --gold/--trim, red --red/--bad/--k-seal, green --good, --ink, --dim, rank colours) are NOT touched. */
const KIT_BG="b";
(function(){try{document.documentElement.dataset.kbg=KIT_BG}catch(e){}const st=document.createElement("style");st.id="kbg-css";st.textContent=`
html[data-kbg="a"]{--bg:#e4ebdc;--panel:#f6faee;--panel2:#e3ecd6;--line:#c9bf8e;--k-hair:#d3dab8;--k-card:#f6faee;--k-card2:#e3ecd6;--k-lab:#5f6b45}
html[data-kbg="b"]{--bg:#f5e2dc;--panel:#fff4ef;--panel2:#f5dcd4;--line:#dcb7a0;--k-hair:#e8cbbd;--k-card:#fff4ef;--k-card2:#f5dcd4;--k-lab:#8a5f58}`;document.head.appendChild(st)})();
/* KIT §21.2 kitBranchMap (K-GE-1, review/kit-ge; owner OD:L1623 (1), design GRAND_ENDINGS §2.10): the «Sơ đồ nhánh» node chart of ONE branch, drawn from the data of geMap(branch) (jge.js):
   kitBranchMap(m, o) -> HTML; kitBranchMapMount(el, m) draws it into el and keeps m for the node cards (tap a node = the existing kit info card kitModal, kitBranchMapOpen).
   m = {n, spine[{id,at,n,seen,past,here}], rare[{at,id,n,seen}], ends[{i,n,st:"o"|"f"|"c",ch,slots[{sh:"t"|"a",ti}],fail{n},card{r1,r2,cw,lives}|{txt}}], count{g,t,k,txt}}.
   Spine (vertical, top -> bottom): Nhập cung · .4 … .11 · ch12 · ch13 · ch14 · Hồi kết nhánh; node = seen (its name) or unseen «?»; chapters behind her this life SOLID (rail + dot), ahead DOTTED;
   her face chip (kitFaceH) on the chapter she is in; the 2 kỳ ngộ hang off the .4 / .11 nodes. Below, the 4 Đại kết cục (2 columns on a phone / Fold, 4 on html.kv2), each with its state word
   this life (Còn mở lit · Chỉ còn đường thua cracked · Đã khép dim «Đã khép · chương n»), the 2 title slots (thiện / ác plates of K-GE-2, or «?») and its fail node. Kit tokens only. */
function kbmEsc(x){return String(x==null?"":x).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function kbmName(n,seen){return seen===false||n==="?"||n==null||n===""?`<i class="kbm-q">?</i>`:kbmEsc(n)}
function kitBranchMap(m,o){o=o||{};if(!m)return"";const sw=typeof geStateWord==="function"?geStateWord:((st,ch)=>st==="o"?"Còn mở":st==="f"?"Chỉ còn đường thua":`Đã khép${ch?" · chương "+ch:""}`);
 const face=(()=>{try{const f=typeof kitFace==="function"&&typeof S!=="undefined"?kitFace(S):null;if(!f)return"";return f.src?`<img src="${kbmEsc(f.src)}" alt="" draggable="false" onerror="this.remove()">`:`<b>${kbmEsc(f.ini||"")}</b>`}catch(e){return""}})();
 const rare=(m.rare||[]).filter(x=>x&&x.id!=null||x&&x.at!=null);
 const spine=(m.spine||[]).map((x,i,a)=>{const st=x.here?"here":x.past?"past":"ahead",un=x.seen===false||x.n==="?";const rr=x.at!=null?rare.filter(r=>r.at===x.at):[];
  return `<li class="kbm-n ${st}${un?" unk":""}" data-kbm="s:${kbmEsc(x.id)}"><i class="kbm-d" aria-hidden="true"></i><span class="kbm-t">${kbmName(x.n,!un)}</span>${x.here?`<span class="kbm-me" title="Ngươi đang ở đây">${face}</span>`:""}`+
   rr.map(r=>`<span class="kbm-r${r.seen?"":" unk"}" data-kbm="r:${kbmEsc(r.id)}"><i class="kbm-rd" aria-hidden="true"></i>${kbmName(r.n,r.seen)}<small>kỳ ngộ</small></span>`).join("")+`</li>`}).join("");
 const ends=(m.ends||[]).map(e=>{const un=e.n==="?",stc=e.st==="o"?"open":e.st==="f"?"crack":"shut";
  return `<button type="button" class="kbm-e ${stc}${un?" unk":""}" data-kbm="e:${e.i}"><span class="kbm-en">${kbmName(e.n,!un)}</span><span class="kbm-es">${kbmEsc(sw(e.st,e.ch))}</span>`+
   `<span class="kbm-sl">${(e.slots||[]).map(x=>x.ti==="?"||x.ti==null?`<span class="kbm-slq" data-sh="${x.sh}"><i class="kbm-q">?</i></span>`:(typeof kitTitlePlate==="function"?kitTitlePlate({id:"kbm_"+e.i+x.sh,name:x.ti,tier:8,sh:x.sh},{id:false}):kbmEsc(x.ti))).join("")}</span>`+
   `<span class="kbm-f${e.st==="f"?" lit":""}">${kbmName(e.fail&&e.fail.n,e.fail&&e.fail.n!=="?")}<small>thua</small></span></button>`}).join("");
 return `<div class="kbm" data-kbm-root="${kbmEsc(m.b||"")}">${o.noCount||!m.count?"":`<div class="kbm-c">${kbmEsc(m.count.txt)}</div>`}<ol class="kbm-sp">${spine}</ol><div class="kbm-eh">Bốn ngả kết cục</div><div class="kbm-es4">${ends}</div></div>`}
function kitBranchMapMount(el,m,o){if(!el)return;el.innerHTML=kitBranchMap(m,o);el.__kbm=m;return el}
function kitBranchMapOpen(m,key){try{if(!m||typeof kitModal!=="function")return;const k=String(key||"").split(":"),t=k[0],id=k.slice(1).join(":");
 const sw=typeof geStateWord==="function"?geStateWord:()=>"";
 if(t==="e"){const e=(m.ends||[]).find(x=>String(x.i)===id);if(!e)return;const c=e.card||{};
  if(e.n==="?"||!c.r1){kitModal({kind:"info",title:"?",sub:"Đại kết cục chưa ai biết",sections:[{h:"",rows:[["Ngả này",c.txt||"Chưa ai biết ngả này dẫn tới đâu."],["Kiếp này",sw(e.st,e.ch)]]}],btn:"Đã hiểu"});return}
  const pl=(e.slots||[]).map(x=>x.ti==="?"?`<i class="kbm-q">?</i>`:kitTitlePlate({id:"kbm_c"+e.i+x.sh,name:x.ti,tier:8,sh:x.sh},{id:false})).join(" ");
  kitModal({kind:"info",title:e.n,sub:"Đại kết cục",sections:[{h:"",rows:[["Hai ngả rẽ",`${kbmEsc(c.r1)} · ${kbmEsc(c.r2)}`],["Điều cần",kbmEsc(c.cw)],["Kiếp này",sw(e.st,e.ch)],["Danh hiệu",[pl]],(c.lives&&c.lives.length)?["Ngươi từng đạt","kiếp "+c.lives.join(", ")]:null].filter(Boolean)}],btn:"Đã hiểu"});return}
 const x=t==="s"?(m.spine||[]).find(v=>v.id===id):(m.rare||[]).find(v=>v.id===id);if(!x)return;
 kitModal({kind:"info",title:x.seen===false||x.n==="?"?"?":x.n,sub:t==="s"?"Chặng của nhánh":"Kỳ ngộ",sections:[{h:"",rows:[["Ngả này",x.seen===false||x.n==="?"?"Chưa ai biết ngả này dẫn tới đâu.":kbmEsc(x.n)],t==="s"?["Kiếp này",x.here?"ngươi đang ở đây":x.past?"đã đi qua":"chưa tới"]:null].filter(Boolean)}],btn:"Đã hiểu"})}catch(e){console.error("kbm",e)}}
document.addEventListener("click",e=>{const n=e.target&&e.target.closest&&e.target.closest(".kbm [data-kbm]");if(!n)return;const r=n.closest(".kbm");const host=r&&r.parentElement;const m=host&&host.__kbm;if(m)kitBranchMapOpen(m,n.dataset.kbm)});
window.kitBranchMap=kitBranchMap;window.kitBranchMapMount=kitBranchMapMount;window.kitBranchMapOpen=kitBranchMapOpen;
(function(){const st=document.createElement("style");st.id="kbm-css";st.textContent=`
.kbm{display:flex;flex-direction:column;gap:8px;color:var(--ink);font-size:.84rem}
.kbm-c{align-self:flex-start;padding:2px 10px;border:1px solid var(--line);border-radius:999px;background:var(--k-card2);color:var(--k-lab);font-weight:700;font-size:.76rem}
.kbm-sp{list-style:none;margin:0;padding:0 0 0 14px;position:relative}
.kbm .kbm-n{position:relative;display:flex;align-items:center;flex-wrap:wrap;gap:4px 10px;min-height:34px;padding:2px 0 2px 22px;cursor:pointer}/* specificity (0,2,0): the Sổ luân hồi mount (.kpmain li{padding:2px 0}, 0,1,1) zeroed the 22px room of the dot and the dot sat on the first letter (ge-map, GE03) */
.kbm-n::before{content:"";position:absolute;left:6px;top:0;bottom:0;border-left:2px solid var(--gold)}
.kbm-n:first-child::before{top:50%}.kbm-n:last-child::before{bottom:50%}
.kbm-n.ahead::before{border-left:2px dotted var(--line)}
.kbm-d{position:absolute;left:0;top:50%;width:14px;height:14px;margin-top:-7px;box-sizing:border-box;border-radius:50%;border:2px solid var(--gold);background:var(--gold)}
.kbm-n.ahead .kbm-d{background:var(--k-card);border-color:var(--line)}
.kbm-n.here .kbm-d{box-shadow:0 0 0 3px var(--k-sel,#fff3c4),0 0 0 4px var(--k-sel-ring,#a8740c)}
.kbm-n.here .kbm-t{font-weight:700}
.kbm-n.unk .kbm-d{border-style:dashed}
.kbm-t{min-width:0;overflow-wrap:anywhere}
.kbm-me{display:inline-flex;align-items:center;justify-content:center;flex:none;width:30px;height:30px;box-sizing:border-box;border-radius:50%;overflow:hidden;border:2px solid var(--gold);box-shadow:0 0 0 2px var(--k-sel,#fff3c4);background:var(--k-card2);font-weight:700;color:var(--gold)}
.kbm-me img{width:100%;height:100%;object-fit:cover;object-position:50% 14%;display:block}
.kbm-q{display:inline-block;min-width:1.4em;padding:0 .35em;border:1px dashed var(--line);border-radius:6px;background:var(--k-card2);color:var(--k-lab);font-style:normal;font-weight:700;text-align:center}
.kbm-r{display:inline-flex;align-items:center;gap:5px;margin-left:auto;padding:1px 8px 1px 6px;border:1px solid var(--line);border-radius:999px;background:var(--k-card2);font-size:.78rem}
.kbm-r small{color:var(--k-lab);font-size:.68rem}
.kbm-rd{width:7px;height:7px;transform:rotate(45deg);background:var(--trim);display:inline-block}
.kbm-r.unk .kbm-rd{background:transparent;border:1px solid var(--line)}
.kbm-eh{font-family:var(--display,"Noto Serif",Georgia,serif);font-weight:700;color:var(--gold);border-top:1px solid var(--k-hair);padding-top:6px}
.kbm-es4{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
html:where(.kv2) .kbm-es4{grid-template-columns:repeat(4,minmax(0,1fr))}
.kbm-e{all:unset;box-sizing:border-box;display:flex;flex-direction:column;gap:5px;padding:7px 8px;border:1px solid var(--line);border-radius:var(--k-rad,8px);background:var(--k-card);cursor:pointer;min-width:0}
.kbm-en{font-family:var(--display,"Noto Serif",Georgia,serif);font-weight:700;overflow-wrap:anywhere}
.kbm-es{font-size:.74rem;color:var(--k-lab);font-weight:700}
.kbm-e.open{border-color:var(--gold);box-shadow:0 0 0 2px var(--k-sel,#fff3c4)}
.kbm-e.open .kbm-es{color:var(--good)}
.kbm-e.crack{border-style:dashed;border-color:var(--bad);background:linear-gradient(135deg,var(--k-card) 60%,var(--k-card2))}
.kbm-e.crack .kbm-es{color:var(--bad)}
.kbm-e.shut{opacity:.62;background:var(--k-card2)}
.kbm-sl{display:flex;flex-direction:column;align-items:flex-start;gap:3px;min-width:0}
.kbm-sl .kdh{max-width:100%}
.kbm-slq{display:inline-flex}
.kbm-f{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 5px;font-size:.76rem;color:var(--dim);border-top:1px dashed var(--k-hair);padding-top:4px}
.kbm-f small{flex:none;font-size:.66rem;color:var(--k-lab)}
.kbm-f.lit{color:var(--bad);font-weight:700}
`;document.head.appendChild(st)})();

/* ---------- MINI-GAME FRAME (for j82 and the lesson games): header + how-to + score/timer + game box + result rows ---------- */
KP_SEAL.game="TÀI NGHỆ";
/* OWNER 17/11 (OD "Điểm trang … clutter"): the PHẦN / HỒI / CÒN chip row is NOT shown in ANY mini-game (it pushed the play area down and forced scrolling);
   the cells stay in the DOM, hidden, so every engine's env.hud / kitGameSet and the tests keep working. Round counts live in the "Cách chơi" line; a game with a real time limit shows the kit clock chip (kitGameClock) in the title line. */
/* KIT §13.6 QUICK BUTTON (review/mg-skip-all, owner 18/11 ~05:55Z "bất kỳ một cái mini game nào cũng có cái option đó"): the ONE quick / skip button of every
   mini-game, beside its start button, in the #mgskip look (.kbtn.alt). kitQuick({id, n, win, lose, sure, sub}) -> button HTML; kitQuickSub(o) -> its small line:
   the odds WORD of BAL.skip.od (word(od(...)), VANPHONG ladder, no %; none when sure) · "thành: <win>" · "hỏng: <lose>". sub = a game whose quick choice keeps
   its own rule (contests: the mark of a girl of her level; acts: the act's own odds) gives its line itself, still in this part. kitQuickRoll() = THE roll. */
function kitQuickSub(o){o=o||{};if(o.sub!=null)return o.sub;const w=o.sure?"":word(od(BAL.skip.od));return [w,o.win?`thành: ${o.win}`:"",!o.sure&&o.lose?`hỏng: ${o.lose}`:""].filter(Boolean).join(" · ")}
/* owner 24/11 (MAIN 128): ONE skip wording in every mini-game: «Bỏ qua» + what happens in plain words (numbers-as-text "5/10" become the mark word, jmgt mgWord) */
function kitQuickWords(t){return String(t||"").replace(/(?:tính\s+)?(\d+)\/10(\s+phần)?(?:\s*\(\+\d+\))?/g,(m,n)=>{try{return typeof mgWord==="function"?"kết quả "+String(mgWord(+n)).toLowerCase():"kết quả thường"}catch(e){return"kết quả thường"}})}
/* mg-trim (owner OD 26/11 ~05:10Z, newer than the 24/11 «Bỏ qua» wording): a LEARNING game (lessons, tứ đức, works-as-lesson) names its quick «Học nhanh» — the
   name she asked for; every other game keeps «Bỏ qua». ONE list: KIT_QUICK_NAMES */
const KIT_QUICK_NAMES=["Học nhanh","Chăm nhanh"];/* «Chăm nhanh»: pet care + plant care (owner OD 26/11 ~05:45Z «option chăm nhanh như học nhanh») */
function kitQuick(o){o=o||{};const sb=kitQuickWords(kitQuickSub(o))||"kết quả thường";const nm=KIT_QUICK_NAMES.includes(o.n)?o.n:"Bỏ qua";return `<button type="button" class="${typeof kg82Btn==="function"?kg82Btn(true):"kbtn alt"} kquick" id="${o.id||"kg82skip"}"${o.data?" "+o.data:""}>${nm}<small>${sb}</small></button>`}
function kitQuickRoll(){return roll(od(BAL.skip.od))}
/* m-fix-1: THE cap of every quick / skip / not-played mark (BAL.skip.cap): a quick result never beats a good own play (owner OD 18/11 ~05:55Z) */
function kitSkipCap(raw){const c=BAL.skip&&BAL.skip.cap!=null?BAL.skip.cap:5;raw=+raw;return isFinite(raw)?Math.max(0,Math.min(Math.round(raw),c)):c}
window.kitQuick=kitQuick;window.kitQuickSub=kitQuickSub;window.kitQuickRoll=kitQuickRoll;window.kitSkipCap=kitSkipCap;
(function(){const st=document.createElement("style");st.id="kquick-css";/* ONE look wherever the quick button sits (inside .kg82act, in the j5 #ov lesson panel, under the care frames) */
 st.textContent=`button.kquick{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
#ov button.kquick small,button.kquick small{display:block;font-weight:400;font-family:var(--body);font-size:.72rem;opacity:.9}`;document.head.appendChild(st)})();
/* seal: optional word for the header seal (default KP_SEAL.game "TÀI NGHỆ"; scheme games pass "MƯU") — one kit parameter for every caller
   kitGameFrame({art:"Cầm", title:"Tấu khúc", how:"Chạm đúng dây khi nốt chạm vạch đỏ.", hud:[["score","Điểm",0],["time","Thời gian","30 giây"]], id:"kgbox"})
   -> HTML of the frame; the game draws into #<id> (.kgbox). Update a HUD cell with kitGameSet("score", 12). */
function kitBoardBg(kind){try{if(!kind||typeof KG82_BOARDBG==="undefined"||!KG82_BOARDBG.has(kind))return"";let s=`img/kit/mg-${kind}-bg.webp`;if(typeof kitPhOnCdn==="function"&&!kitPhOnCdn(s))return"";
 /* KIT MG-SKIN: the live skin's board painting (img/mg/<kind>-<id>.webp) when the CDN index lists it (a DOM backdrop has no load fallback, so an unknown index = default art) */
 {const id=typeof KG82!=="undefined"&&KG82.skin&&KG82.skin.id;if(id&&typeof kg82SkinSrc==="function"&&typeof KIT_CDNHAVE!=="undefined"&&KIT_CDNHAVE)s=kg82SkinSrc(kind+"-bg",id)}
 return typeof IMG_U==="function"?IMG_U(s):s}catch(e){return""}}
window.kitBoardBg=kitBoardBg;
function kitGameFrame(g){g=g||{};const fg=g.fig?kitGameFig(g):"";const bgb=kitBoardBg(g.kind);return `<div class="kgame">${kpHeader("game",`${g.art?g.art+": ":""}${g.title||""}`,"",g.seal).replace(/<\/div>$/,'<span class="kgmk" hidden></span><span class="kgclk" hidden></span></div>')}`+
 `<div class="kgbody${fg?" kgfig-on":g.pic?" kgpic-on":""}">`+(fg||(g.pic?`<div class="kgpic"><img src="${g.pic}" alt="" draggable="false" onerror="this.parentNode.parentNode.classList.remove('kgpic-on');this.parentNode.remove()"></div>`:""))+`<div class="kginfo">`+
 (g.how?`<div class="kghow"><span class="krl">Cách chơi</span><span>${g.how}</span></div>`:"")+
 (g.hud&&g.hud.length?`<div class="kghud" hidden aria-hidden="true">${g.hud.map(([k,l,v])=>`<span class="kgc"><small>${l}</small><b data-kg="${k}">${v==null?"":v}</b></span>`).join("")}</div>`:"")+
 `<div class="kgbox${bgb?" kgbox-bg":""}" id="${g.id||"kgbox"}"${bgb?` data-mgbg="${g.kind}" style="--kgbg:url('${bgb}')"`:""}></div><div class="kgres" id="${(g.id||"kgbox")}-res" hidden></div></div></div></div>`}
/* KIT §N.1 kitGameFig (owner 16/11 ~21:30Z, mini-game layout): the LEFT column of every tài nghệ frame on a wide screen (html.kv2) = HER full figure in the
   outfit she wears NOW (kitStageFig: kit figure at the KIT_FIG ratio + the face layers, so makeup / scar / veil show live), the game's prop picture small in the
   corner (never a second big picture), a play animation while the game runs (.kg-idle off). html.kv1 (Fold portrait / one page): NO column, the game alone at full width.
   g.fig = true (her) | a person; g.pic = the prop picture. kitGameFigRefresh(p) redraws the figure in place after an outfit / makeup change. */
function kitGameFig(g){g=g||{};try{const p=g.fig&&g.fig!==true?g.fig:(typeof S!=="undefined"?S:null);if(!p||typeof kitStageFig!=="function")return"";const f=kitStageFig(p,{cap:false});if(!f)return"";
 const an=typeof OPT!=="undefined"&&OPT.fxon&&!(typeof RM!=="undefined"&&RM);
 const bgk=g.kind&&typeof KG82_MGBG!=="undefined"?KG82_MGBG[g.kind]:"",bgu=bgk?(typeof IMG_U==="function"?IMG_U(bgk):bgk):"";
 return `<div class="kgfig${an?" kgf-anim":""}${bgu?" kgf-bg":""}" data-kgf="${p===S?"me":"other"}"${bgu?` data-mgbg="${g.kind}" style="--mgbg:url('${bgu}')"`:""}>${f}${g.prop&&g.pic?`<img class="kgprop" src="${g.pic}" alt="" draggable="false" onerror="this.remove()">`:""}</div>`}catch(e){return""}}
function kitGameFigRefresh(p,o){try{const c=document.querySelector(".kgame .kgfig");if(!c||typeof kitStageFig!=="function")return;p=p||(c.dataset.kgf==="me"?S:null)||S;const f=kitStageFig(p,Object.assign({cap:false},o&&o.src?{src:o.src}:{}));/* kit-dress-picker: o.src = a preview figure (the dress she is trying on) */if(!f)return;
 /* E95: the old figure was named `o` here too — the block-scoped const shadowed the option `o` above (TDZ ReferenceError, swallowed by catch), so this refresh
    NEVER ran: the game frame's figure column kept the first picture (dress picker preview, any caller). Renamed; errors are logged, not swallowed. */
 const t=document.createElement("div");t.innerHTML=f;const n=t.firstElementChild,old=c.querySelector(".kesf");if(!n)return;if(old)old.replaceWith(n);else c.prepend(n)}catch(e){console.error("kitGameFigRefresh",e)}}
window.kitGameFig=kitGameFig;window.kitGameFigRefresh=kitGameFigRefresh;
function kitGameSet(k,v){document.querySelectorAll(`[data-kg="${k}"]`).forEach(e=>e.innerHTML=v);if(k==="score"){KG82.lastScore=v;kitGameMark(v)}if(k==="time"){kitGameClock(v);kitGameMark(KG82.lastScore)}}
/* KIT §13.9 kitGameMark (review/kit-mark, owner OD 20/11 ~07:15Z): the ONE small «n/10» chip in the title line beside the clock, in EVERY kind (all go through kg82Set -> here).
   The value is the HUD score itself: since review/mg-score-same every engine reports env.hud({score: mgLive(env,x)}) = the ALREADY GRADED mark in hand ("n/10", equals the result),
   so the chip only reads it — NEVER grades again (a second mgGrade double-graded: Cờ 8 -> 5). Number only, no words; rewritten only when it changes; a kit pop (.kgmk-pop) when it
   DROPS. "a/b" (Chải chuốt 2/3) is read as 10·a/b, "–/10" = 0. Hidden before «Sẵn sàng». The old PHẦN/HỒI/CÒN row stays hidden (owner 17/11). */
function kitGameMarkVal(v){const t=String(v==null?"":v).replace("−","-"),m=/^\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+)\s*$/.exec(t);
 if(!m){if(!/^\s*[–-]\s*\/\s*\d+\s*$/.test(t))return null;return 0}
 return Math.max(0,Math.min(10,Math.round(+m[2]===10?+m[1]:10*(+m[1])/Math.max(1,+m[2]))))}
function kitGameMark(v){const n=kitGameMarkVal(v);document.querySelectorAll(".kgame .kgmk").forEach(e=>{if(n==null){e.hidden=true;e.innerHTML="";delete e.dataset.v;return}
 const old=e.dataset.v;if(old!=null&&+old===n&&!e.hidden)return;e.dataset.v=n;e.innerHTML=kitChips([`<span class="kchip n kgmk-c"><b>${n}/10</b></span>`]);e.hidden=false;
 if(old!=null&&n<+old){e.classList.remove("kgmk-pop");void e.offsetWidth;e.classList.add("kgmk-pop")}})}
window.kitGameMark=kitGameMark;window.kitGameMarkVal=kitGameMarkVal;
/* owner 17/11 + main s29: a game with a REAL time limit shows the EXISTING kit clock chip (kitCoopClock, "Còn N giây", KIT §69.4) in the frame's title line;
   only the HUD value "<n> giây" is a time limit ("nhìn kỹ", "–", "5 tên", "đã hết", "không hạn" are not) -> the chip is hidden. No new part, no chip row. */
function kitGameClock(v){document.querySelectorAll(".kgame .kgclk").forEach(e=>{const m=/^\s*(\d+)\s*giây\s*$/.exec(String(v==null?"":v));
 if(!m||typeof kitCoopClock!=="function"){e.hidden=true;e.innerHTML="";return}const n=+m[1]*1000,len=Math.max(+e.dataset.len||0,n);e.dataset.len=len;/* amber = the full-marks window of the time part (jmgt mgFast, ONE CORE) is passed; a new round starts with left back at len -> normal again */
 const c=typeof KG82!=="undefined"?KG82.cur:null,fw=c&&c.kind&&typeof mgFast==="function"?mgFast(c,c.kind):null,amber=fw!=null&&fw>0&&(len-n)>fw*len;
 e.classList.toggle("kgclk-amber",!!amber);e.innerHTML=kitCoopClock({left:n,len,tone:amber?"w":"n"}).replace(/Còn\s*/,"").replace(/\s*giây/,"");e.hidden=false})}/* owner OD 20/11 ~05:10Z: in a game the clock chip is the kit clock ring + the number only, never «Còn … giây» */

window.kitGameClock=kitGameClock;
/* kitGameResult({raw, talent, prep, total, place:"Nhất", of:4, rivals:[{who:person, score}], gains:[["Sủng",3]], losses:[["Sức",-10]], note})
   -> result block: score rows (true numbers), standings with face + rank title, Được / Mất chips. */
function kitGameResult(r){r=r||{};const rows=[];
 (r.parts||[]).forEach(([l,v])=>{const n=parseFloat(String(v).replace("−","-"));rows.push([l,isNaN(n)?`<span class="ef t">${v}</span>`:`<span class="ef ${n>0?"g":n<0?"r":"t"}"><b>${String(v)}</b></span>`])});
 if(r.raw!=null)rows.push(["Phần chơi",`<span class="ef t">${r.raw}</span>`]);if(r.talent!=null)rows.push(["Tài nghệ",kitChip("cộng",r.talent,"g")]);if(r.prep!=null)rows.push(["Chuẩn bị",kitChip("cộng",r.prep,"g")]);
 if(r.total!=null)rows.push(["Tổng",`<span class="ef t"><b>${r.total}</b></span>`]);if(r.place)rows.push(["Hạng",`<span class="ef t">${r.place}${r.of?` / ${r.of}`:""}</span>`]);
 const st=(r.rivals||[]).slice().sort((a,b)=>b.score-a.score);
 return `<div class="kgr">${kitRows(rows)}`+(st.length?`<h4 class="kpst">Bảng định thứ</h4><div class="kfacts kgrv">${st.map((x,i)=>`<div class="kfact${x.who===S?" kfme":""}">${kitFaceH(x.who,"sm")}<span class="kft kgrow"><span><b class="kgpl">${i+1}.</b> ${kitName(x.who,{cap:true})}${x.sub?`<small class="kfwhy">${x.sub}</small>`:""}</span><b>${x.score}</b></span></div>`).join("")}</div>`:"")+
 ((r.gains||[]).length||(r.losses||[]).length?`<h4 class="kpst">Kết quả</h4>`+kitRows([["Được",(r.gains||[]).map(x=>kitChip(x[0],x[1],"g"))],["Mất",(r.losses||[]).map(x=>kitChip(x[0],x[1],"r"))]]):"")+
 (r.extra||"")+(r.note?`<div class="kpnote">${r.note}</div>`:"")+`</div>`}
(function(){const st=document.createElement("style");st.id="kgfig-css";st.textContent=`
.kgame .kgbody.kgfig-on{display:grid;grid-template-columns:minmax(150px,30%) minmax(0,1fr);grid-template-rows:minmax(0,1fr);gap:0;overflow:hidden}
.kgfig{position:relative;margin:10px 0 10px 14px;min-height:240px;border:1px solid var(--line);border-radius:var(--k-rad);overflow:hidden;background:linear-gradient(#f8efdc,#ecdcbc);box-shadow:0 0 0 2px #fffaf0 inset}
.kgfig.kgf-bg{background:var(--mgbg) center/cover no-repeat,linear-gradient(#f8efdc,#ecdcbc)}/* per-subject tall backdrop (KG82_MGBG); no file yet = the gradient */
.kgfig>.kesf{position:absolute;inset:8px 6px 0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;min-width:0;flex:none}
.kgfig .kesfi{position:relative;display:flex;height:calc(100%*var(--kfr,1));max-width:100%;justify-content:center}
.kgfig .kesfi>.kesimg{display:block;height:100%;width:auto;max-width:100%;max-height:none;object-fit:contain;object-position:50% 100%}
.kgfig .kesfi>.kesfx{position:absolute;inset:0;pointer-events:none}
.kgprop{position:absolute;right:6px;bottom:6px;width:32%;max-width:92px;aspect-ratio:1;object-fit:cover;border-radius:8px;border:1px solid var(--line);box-shadow:0 0 0 2px #fffaf0 inset,0 2px 6px #3a20104d;background:#f1e6d2}
.kgf-anim .kesfi{transform-origin:50% 100%}
.kgame:not(.kg-idle) .kgf-anim .kesfi{animation:kgfBreath 3.2s ease-in-out infinite}
.kgame:not(.kg-idle) .kgf-anim .kgprop{animation:kgfProp 1.6s ease-in-out infinite}
@keyframes kgfBreath{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-1.2%) rotate(.5deg)}}
@keyframes kgfProp{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
/* kv3:.kv1 */:where(.kv1) .kgame .kgbody.kgfig-on{display:block;overflow:visible}:where(.kv1) .kgfig{display:none}
`;document.head.appendChild(st)})();
/* the lesson overlay (#ov .mg) wears the same frame */
(function(){if(typeof openMG!=="function")return;const o0=openMG;openMG=function(k,lv,cb){const r=o0.apply(this,arguments);try{const mg=document.querySelector("#ov .mg");mg.classList.add("kpanel","kgame");
  let h=mg.querySelector(":scope > .kph");if(h)h.remove();const t=$("mgt").textContent;const [art,ti]=t.split(":");mg.insertAdjacentHTML("afterbegin",kpHeader("game",t,""));$("mgt").hidden=true;
  const sub=$("mgh");sub.classList.add("kghow");sub.innerHTML=`<span class="krl">Cách chơi</span><span>${sub.textContent}</span>`;
  const sk=$("mgskip");if(sk)sk.classList.add("kbtn","alt")}catch(e){}return r}})();
(function(){const st=document.createElement("style");st.id="kp-game-css";st.textContent=`
.kgame .kghow{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:8px;align-items:baseline;font-size:.84rem;color:var(--ink);padding:8px 14px 0;margin:0}
.kgame .kghow .krl{font-size:.64rem;font-weight:700;color:var(--k-lab);text-transform:uppercase}
.kghud[hidden]{display:none!important}.kgmk{margin-left:auto;flex:0 0 auto}.kgmk[hidden]{display:none}.kgmk .kchips{flex-wrap:nowrap}.kgmk .kchip{white-space:nowrap}.kgmk-pop .kchip{animation:kgmkPop .38s ease-out}@keyframes kgmkPop{0%{transform:scale(1)}35%{transform:scale(1.22)}100%{transform:scale(1)}}@media(prefers-reduced-motion:reduce){.kgmk-pop .kchip{animation:none}}.kgclk{margin-left:auto;flex:0 0 auto}.kgmk:not([hidden])~.kgclk{margin-left:6px}.kgclk[hidden]{display:none}.kgclk .kchips{flex-wrap:nowrap}.kgclk .kchip{white-space:nowrap}.kghud{display:flex;gap:6px;padding:6px 14px 0;flex-wrap:wrap}.kgc{flex:1 1 0;min-width:80px;display:flex;flex-direction:column;align-items:center;border:1px solid var(--k-hair);border-radius:var(--k-rad);background:#fffdf8;padding:3px 6px}
.kgc small{font-size:.66rem;color:var(--k-lab);text-transform:uppercase;font-weight:700}.kgc b{font-family:var(--display);font-size:1.05rem;color:var(--ink)}
.kgbox{margin:8px 14px;min-height:120px}
/* KIT BOARD BACKDROP SLOT (KIT-MGBG): a DOM mini-game board whose kind is in KG82_BOARDBG (j82) gets the painted mg-<kind>-bg picture cover-fitted behind the play area under a soft cream veil (same look as the canvas boards' kg82Bg), set by kitGameFrame({kind}) alone */
.kgbox.kgbox-bg{position:relative;border-radius:var(--k-rad);background:linear-gradient(rgba(255,250,240,.32),rgba(255,250,240,.32)),var(--kgbg) center/cover no-repeat,var(--k-card)}
/* KIT-MGBG r2 (review FAIL): on a painted board every progress/state part sits on a CREAM PLATE and has a darker ring, so empty pips and buttons never vanish on the picture (one place, all four boards) */
.kgbox.kgbox-bg .nwb-pool{background:rgba(255,250,240,.88);border:1px solid var(--k-hair,#b59a6a);border-radius:999px;padding:5px 12px;width:max-content;max-width:100%;margin:6px auto;box-sizing:border-box}
.kgbox.kgbox-bg .nwb-pip{border-color:#6b4f1d;border-width:2px;background:rgba(255,250,240,.6)}.kgbox.kgbox-bg .nwb-pip.on{background:var(--gold,#d99a1e);border-color:#7a4f0a}.kgbox.kgbox-bg .nwb-pip.band{border-color:#1f6b38}
.kgbox.kgbox-bg .btn,.kgbox.kgbox-bg .kgbtn{background:rgba(255,250,240,.94);border:2px solid #6b4f1d;box-shadow:0 1px 4px #2a1a1255}
/* KIT MG-SKIN BUTTON PALETTES (KIT.md §MG-SKIN; owner OD 23/11 ~23:05Z real): the open mini-game frame carries data-mgpal (kg82SkinOn) = ONE of 5 palettes, built ONLY from kit
   tokens (theme §1.1 + the seal lacquer of .kbtn; the lower stop is the same token shaded toward --ink): son (default = today's lacquer, unchanged) · ngoc (--good) · kim (--gold) ·
   mac (--dim/--ink) · dao (--peony, dark ink text). Main buttons (.kbtn) take the ground; the cream buttons (.kgbtn, .btn, .kbtn.alt, quick buttons .kquick) keep the cream card and take the
   palette rim. Canvas engines read the same colours with kitMgPal(). Contrast is tested (dev/test/kit-mgskin.js: text ≥ 4.5:1 on both stops, rim ≥ 3:1 on the card). */
#kg82[data-mgpal]{--mgp-a:#b0402c;--mgp-b:#8a2a1e;--mgp-ink:#fff8e6;--mgp-rim:#6e1d12}
#kg82[data-mgpal="ngoc"]{--mgp-a:var(--good,#2d7a52);--mgp-b:color-mix(in srgb,var(--good,#2d7a52) 72%,var(--ink,#2a1a12));--mgp-ink:#fff8e6;--mgp-rim:color-mix(in srgb,var(--good,#2d7a52) 60%,var(--ink,#2a1a12))}
#kg82[data-mgpal="kim"]{--mgp-a:var(--gold,#8f5f0c);--mgp-b:color-mix(in srgb,var(--gold,#8f5f0c) 72%,var(--ink,#2a1a12));--mgp-ink:#fff8e6;--mgp-rim:color-mix(in srgb,var(--gold,#8f5f0c) 60%,var(--ink,#2a1a12))}
#kg82[data-mgpal="mac"]{--mgp-a:var(--dim,#6b5643);--mgp-b:var(--ink,#2a1a12);--mgp-ink:#fff8e6;--mgp-rim:var(--ink,#2a1a12)}
#kg82[data-mgpal="dao"]{--mgp-a:var(--peony,#e48aa4);--mgp-b:color-mix(in srgb,var(--peony,#e48aa4) 82%,var(--k-seal,#9a2c1c));--mgp-ink:var(--ink,#2a1a12);--mgp-rim:var(--k-seal,#9a2c1c)}
#kg82[data-mgpal]:not([data-mgpal="son"]) .kbtn:not(.alt):not(.kdanger):not(.kquick){background:var(--mgp-a);background:linear-gradient(var(--mgp-a),var(--mgp-b));color:var(--mgp-ink);border-color:var(--mgp-rim)}
#kg82[data-mgpal]:not([data-mgpal="son"]) .kbtn.alt,#kg82[data-mgpal]:not([data-mgpal="son"]) button.kquick,#kg82[data-mgpal]:not([data-mgpal="son"]) .kgbtn,#kg82[data-mgpal]:not([data-mgpal="son"]) .kgbox .btn{border-color:var(--mgp-rim)}.kgres{padding:0 14px 10px}
.kgrow{display:flex;justify-content:space-between;gap:8px;align-items:center}.kgrow>b{flex:none;white-space:nowrap}.kgr .kpkb .krl{white-space:normal;max-width:9rem}
/* K-GE-3 (review/kit-ge): a row whose LABEL is a title plate (.kdh, a wide nowrap pill) puts the plate on its own line above the value, at every width (same rule as the kt3 plate block of the title popups) */
.kpkb .kr:has(>.krl>.kdh)>.krl{grid-column:1/-1;max-width:none;padding:.3rem 0 0;text-transform:none;letter-spacing:normal}
.kpkb .kr:has(>.krl>.kdh)>.krv{grid-column:1/-1;min-width:0}
.kgbox .btn,.kgbtn{font-family:inherit;font-weight:600;background:var(--k-card);color:var(--ink);border:1px solid var(--line);border-radius:var(--k-rad);min-height:40px;padding:6px 12px;cursor:pointer}.kgbox .btn:hover,.kgbtn:hover{border-color:var(--gold)}.kgbtn.on,.kgbox .btn.on{background:#f0d07055;border-color:var(--gold)}.kgpl{color:var(--k-lab)}
#ov .mg.kpanel{padding:0;max-width:560px;background:var(--k-card);box-shadow:0 0 0 3px #f6ead6,0 0 0 4px #c9a46a,0 14px 40px #2a1a1260}
#ov .mg.kpanel .kph{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:10px;padding:10px 14px 9px;background:linear-gradient(#f6ead6e6,#fffaf0f0),url(img/kit/bg-default.webp) center/240px repeat;border-bottom:1px solid var(--line)}
#ov .mg.kpanel .kpseal{background:#5a4a7a;border-color:#3a2e52}
#ov .mg.kpanel #mgb{padding:8px 14px}#ov .mg.kpanel>div:last-child{padding:0 14px 12px}
.kpseal.kp-game{background:#5a4a7a;border-color:#3a2e52}
/* kv3:.kv1 */:where(.kv1) .kgame .kghow,:where(.kv1) .kghud{padding-left:10px;padding-right:10px}:where(.kv1) .kgbox{margin:8px 10px}
`;document.head.appendChild(st)})();

/* a "; " inside a price line joins two different values (a gain and a risk): split them so each lands in its own row and colour */
(function(){if(typeof kitParse!=="function")return;const k0=kitParse;kitParse=function(str){let s=String(str==null?"":str);if(typeof kitNoUnk==="function")s=kitNoUnk(s);if(!/class="kb/.test(s))s=s.split(/(<[^>]+>)/).map(x=>x&&x[0]==="<"?x:x.replace(/;\s+/g," · ")).join("");return k0.call(this,s)}})();
/* words that read as a gain / a risk for her even without a number */
(function(){if(typeof kcls!=="function")return;const k0=kcls;kcls=function(t){const s=String(t==null?"":t).replace(/<[^>]+>/g,"").trim();
 if(/(có thể |dễ )?(bị )?(lật tẩy|phát giác|bị lộ|bị bắt|bị phạt|bị nghi)/i.test(s)&&!/\+\s?\d/.test(s))return"r";if(/^(dễ được|được (thăm|ban|thưởng|sủng|để ý|gặp|mời))/i.test(s))return"g";return k0.apply(this,arguments)}})();

/* ---------- SCENE PANEL (identity card, opening story, title screen): compact, translucent, to one side (landscape) or the lower part (portrait),
   fits ONE screen with no scrolling, background art stays visible, each fact once, buttons always visible ---------- */
/* kitTiles: a grid of kit stat cells, tile size (kitStatCell, jk4 KIT 32) */
function kitTiles(list){return `<div class="kstgrid">${list.map(([l,v,c])=>kitStatCell(null,kitGloss(l),v,{cls:"kst-tile",vcls:c,nobar:true})).join("")}</div>`}
/* review/newgame-ui: the opening "Nhập cung" card that names its stage (j2: stage + headArt) is an EVENT panel (KIT 32.2 frame), not a scene panel */
function kpIsScene(m){return !!(m&&(m.nl||/\bnlcard\b/.test(m.cls||"")||(/^Nhập cung/.test(String(m.t||""))&&!m.stage)||(m.kit&&m.kit.scene)))}
function kpIdentity(M,m){const dlg=M.querySelector(".dlg"),mb=$("mb");const o=S.origin,srv=typeof isSrv==="function"&&isSrv();
 const pos=srv||o.k==="cnv"?"Cung nữ":meRankN();const pts=typeof pdGet==="function"?pdGet():0;
 const opts=mb.querySelector(".nlopts");if(opts)opts.remove();
 const name=`<b class="kname kmy" style="--rc:${srv?kitServCol("maid",1):RCOL[cl(S.rank||0,0,7)]}"><span class="kti" style="--rt:${kitRtOf(pos)}">${pos}</span> ${S.name}</b>`;
 const tiles=[["Tài",S.tai],["Sắc",S.sac],["Tâm cơ",S.tamco],["Đức",S.duc],["Danh",S.danh],["Thái hậu ưa",S.th],["Bạc",S.bac],["Hoàng thượng",`${S.emp.era} · ${S.emp.age} tuổi`]];
 mb.innerHTML=`<div class="kpb kphas kpid"><div class="kpsubj">${pframe(pMe())}</div><div class="kpmain"><div class="kpidn">${name}<small>${o.n} · ${S.age} tuổi</small></div><div class="kpidt">${o.t||""}</div></div></div>${kitTiles(tiles)}<div class="kpnote">Thân phận đã định: nạp lại sổ, đổi sổ hay bắt đầu kiếp mới vẫn ra đúng thân phận này.</div>`;
 if(opts){opts.classList.add("kpopts","kpscopts");mb.appendChild(opts)}
 dlg.querySelector(":scope > .kph").outerHTML=kpHeader("end","Thân phận kiếp này",`${kitGloss("Phúc duyên")} đang có: ${pts}`)}
KIT_GLOSS["Phúc duyên"]="Điểm tích qua các kiếp. Dùng để đổi thân phận khi bắt đầu kiếp mới.";
(function(){const b0=kpBuild;kpBuild=function(M,m){b0.apply(this,arguments);try{const sc=kpIsScene(m);M.classList.toggle("kpscene",sc);if(!sc)return;
 M.querySelector(".dlg").classList.add("kpsc");if(m.nl&&typeof S!=="undefined"&&S&&S.origin)kpIdentity(M,m)}catch(e){console.error("kpScene",e)}}})();
(function(){const st=document.createElement("style");st.id="kp-scene-css";st.textContent=`
.modal.kpscene{align-items:flex-end;justify-content:center;padding:8px}
/* kv3:.kv2 */:where(.kv2) .modal.kpscene{align-items:center;justify-content:flex-end;padding:12px 16px}
.modal.kpscene .dlg.kpsc{max-width:min(var(--kszW-L),100%);width:100%;max-height:calc(100dvh - 16px);background:rgba(255,250,240,.90);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);animation:none}
/* kv3:.kv2 */:where(.kv2) .modal.kpscene .dlg.kpsc{max-width:min(440px,44vw)}
.modal.kpscene .dlg.kpsc .kph{background:linear-gradient(#f6ead6d8,#fffaf0d8);padding:7px 12px}
.modal.kpscene .dlg.kpsc #mb{padding:8px 12px 2px}
.dlg.kpsc .kpb.kphas{grid-template-columns:clamp(72px,22%,104px) minmax(0,1fr);gap:10px}
.dlg.kpsc .kpmain{gap:4px}.dlg.kpsc .kft{font-size:.82rem}.dlg.kpsc .kfact{padding:3px 0}
.kpidn{display:flex;flex-direction:column;font-size:1rem}.kpidn small{color:var(--dim);font-size:.78rem}.kpidt{font-size:.82rem;color:var(--ink);line-height:1.35}
.kstgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin:8px 0 6px}
.kst-tile{display:flex;flex-direction:column;align-items:flex-start;padding:3px 7px;border:1px solid var(--k-hair);border-radius:6px;background:#fffdf8d0;min-width:0}
.kst-tile>.kstl{font-size:.62rem;font-weight:700;color:var(--k-lab);text-transform:uppercase;letter-spacing:.02em}.kst-tile>.kstv{font-size:.86rem;color:var(--ink);overflow-wrap:anywhere;line-height:1.2}
.kst-tile:last-child:nth-child(4n+1),.kst-tile:nth-child(8){grid-column:span 1}
.dlg.kpsc .kpnote{font-size:.72rem;margin:0 0 4px}
.dlg.kpsc .kpscopts{display:grid!important;grid-template-columns:1fr 1fr!important;grid-auto-rows:1fr;gap:6px;margin:4px 0 8px}
.dlg.kpsc .kpfaces{display:flex;gap:6px;justify-content:flex-start}.dlg.kpsc .kpfaces figure{flex:0 1 92px;margin:0;max-width:92px}/* kv3:.kv1 */:where(.kv1) .dlg.kpsc .kpfaces figure{max-width:66px}.dlg.kpsc .kpfaces figcaption{font-size:.7rem;text-align:center}
.dlg.kpsc .kpfaces figcaption small{display:block;color:var(--dim)}
/* kv3:.kv1 */:where(.kv1) .kstgrid{grid-template-columns:repeat(4,minmax(0,1fr))}:where(.kv1) .kst-tile{padding:2px 5px}:where(.kv1) .kst-tile>.kstv{font-size:.8rem}:where(.kv1) .dlg.kpsc .kpb.kphas{grid-template-columns:70px minmax(0,1fr)}
`;document.head.appendChild(st)})();
(function(){const st=document.createElement("style");st.id="kp-title-css";st.textContent=`
.title{align-items:flex-end!important;justify-content:center!important;padding:10px!important}
/* kv3:.kv2 */:where(.kv2) .title{align-items:center!important;justify-content:flex-end!important;padding:16px 4vw!important}
/* kv3:unwrap */.title .tbox{padding:12px 14px!important}.title .tbox img{width:56px!important;height:56px!important;border-radius:12px!important}.title .tbox h1{font-size:1.4rem!important;margin:4px 0 0!important}.title .tbox .sub{font-size:.76rem!important;margin:0 0 6px!important}.title .slot{padding:5px 8px!important;margin:0 0 5px!important;gap:3px!important}.title .slot .main,.title .slot .btn{min-height:36px!important;padding:5px 10px!important}.title .past{font-size:.74rem!important}
.title .tbox{max-width:min(440px,100%)!important;width:100%;max-height:calc(100dvh - 20px);overflow:auto;border:1px solid var(--gold)!important;border-radius:10px!important;box-shadow:0 0 0 3px #f6ead6cc,0 0 0 4px #c9a46a,0 10px 40px rgba(60,25,10,.35)!important;background:rgba(255,250,240,.90)!important}
`;document.head.appendChild(st)})();
/* "có thể chết" on scheme buttons -> the real death chance on the ONE ladder (same formulas as ACT.poison / kpoison / pond, j8) */
function kpDeathWord(p,who){return p<=0?`${who} không chết (có thuốc giải)`:`${who} chết: ${chanceW(Math.max(1,Math.round(p*100)))}`}
function kpDeathP(k,v){try{const inv=x=>(x.inv||[]).some(e=>e.k===x.__k&&!e.h);const has=(p,key)=>(p.inv||[]).some(e=>e.k===key&&!e.h);
 /* CONC-UP4 (law 4 + law 11): the three death chances read the act's own BAL hit (j8 ACT.poison BAL.rl.j8.hit, ACT.kpoison BAL.eff.j8.kpHit, ACT.pond
    BAL.eff.j8.pondDrown); were typed copies (35+i/30, 50+i/40 and /2, .45) */
 if(k==="poison"){if(has(v,"giaidoc"))return 0;const H=BAL.rl.j8.hit;if(has(S,"hacdinh"))return v.suc<=H.strong?1:0;let n=0;for(let i=0;i<H.r;i++)if(H.lo+i>=v.suc)n++;return n/H.r}
 if(k==="kpoison"){const kid=tKid(v);if(!kid)return null;const H=BAL.eff.j8.kpHit;let n=0;for(let i=0;i<H.r;i++){const d=H.lo+i;if((v.doctor?Math.round(d/H.doc):d)>=kid.hp)n++}return n/H.r}
 if(k==="pond")return BAL.eff.j8.pondDrown/100}catch(e){}return null}
(function(){if(typeof rvGroups!=="function")return;const g0=rvGroups;rvGroups=function(v){const G=g0.apply(this,arguments);try{for(const g of G)g[1]=g[1].map(h=>{const m=String(h).match(/data-a="(\w+)"/);if(!m)return h;const p=kpDeathP(m[1],v);if(p==null)return h;
  return String(h).replace(/,\s*có thể chết( đuối)?/g,(x,d)=>` · ${kpDeathWord(p,m[1]==="poison"?"nàng":"con nàng")}`)})}catch(e){}return G}})();
/* Cần: the Sức rule follows the live game rule (j80 SUC_FLOOR; one source, never a hard-coded 20) */
if(typeof kaTimeNeeds==="function"){kaTimeNeeds=function(c,bacCost,sucCost){const L=[];const left=BAL.time.khac-used;L.push(j76need(c,window.__cbCard));
 const fl=BAL.time.sucMin;if(c>1)L.push({t:`Sức ≥${fl} (có ${S.suc})`,ok:S.suc>=fl});if(bacCost>0)L.push({t:`Bạc ${bacCost} (có ${S.bac})`,ok:S.bac>=bacCost});return L}}
/* "có thể gặp người" (Lĩnh đồ, j42 srvMeet: 25 % bị bắt nạt Sức -5, else quen một người mới if anyone is left) -> real ladder words */
(function(){if(typeof srvCards!=="function")return;const c0=srvCards;srvCards=function(){const D=c0.apply(this,arguments);try{for(const a of D||[]){if(!a||!/có thể gặp người/.test(a.x||""))continue;
 let left=0;try{const m=srvM();left=allServ().filter(s=>ownerOf(s)!==m&&!S.srv.met.includes(s.sid)).length}catch(e){}
 a.x=a.x.replace(/có thể gặp người/,left?`quen một người mới: ${chanceW(100-SRVA.nvp.bully)}`:"không còn ai mới để quen")+` · kèm: bị bắt nạt, Sức ${balSg(BAL.rl.j42.sucSrvMeet)}: ${chanceW(SRVA.nvp.bully)}`}}catch(e){}return D}})();

/* ---------- ACT ART SLOT (kit 6.1): square illustration left of every act card, rows right ----------
   Manifest img/ACTS.json {acts:{"<card title>|<slug>":"<key>"}, have:["act-cat-hoc-tap", ...]} -> img/act-<key>.webp;
   no specific picture -> img/act-cat-<category>.webp; no file yet -> the neutral brocade tile with the category word. */
const KIT_ACT_CATS=[["hai-nguoi",/hạ độc|đẩy|vu |vu oan|trù ẻo|ngáng|hại|bỏ xạ|xạ hương|cài đồ|tráo|phá |chặn ngự giá|tố |bóc chuyện|ly gián|rút thẻ|mua chuộc/i],
 ["muu-ke",/dò la|mưu|tai mắt|tung tin|giấu|hối lộ|đút lót|lẻn|nghe lén|theo dõi|kế /i],["hoc-tap",/học|luyện|đọc|thêu|đàn|thơ|vẽ|họa|múa|cờ|sách|chữ/i],
 ["hau-ha",/hầu|dâng|chăm|phục dịch|quét|lau|lĩnh đồ|theo hầu|việc chủ|canh|nấu|pha trà/i],["nghi-ngoi",/nghỉ|ngủ|tắm|dưỡng|chải chuốt|giả bệnh|tĩnh dưỡng/i],
 ["buon-ban",/bán|mua|buôn|chợ|đổi|bạc/i],["le-nghi",/vấn an|thỉnh an|lễ|cầu|chùa|phật|xin xăm|cúng|bái/i],["giao-thiep",/thăm|tặng|kết|trò chuyện|mời|gặp|tâm sự|làm thân|nói/i],["di-lai",/đi |dạo|sang|ra |vào |đến /i]];
let KIT_ACTS={acts:{},have:[]};try{fetch("img/ACTS.json",{cache:"no-cache"}).then(r=>r.ok?r.json():null).then(j=>{if(j){KIT_ACTS=j;try{document.querySelectorAll("button.ka.kcard[data-kart]").forEach(b=>{b.removeAttribute("data-kart");kpActArt(b)})}catch(e){}}}).catch(()=>{})}catch(e){}
/* memoised (pure; hot in act-card lookups) */
const KPSLUG_C=new Map();lifeStore("KPSLUG_C slug memo (keys = names of that life)",()=>KPSLUG_C.clear());const kpSlug=s=>{const k=String(s||"");let v=KPSLUG_C.get(k);if(v===undefined){v=kpSlug0(k);if(KPSLUG_C.size>8000)KPSLUG_C.clear();KPSLUG_C.set(k,v)}return v};
const kpSlug0=s=>String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
function kitActCat(name){for(const [c,re] of KIT_ACT_CATS)if(re.test(name))return c;return"giao-thiep"}
function kitActArt(name){const A=KIT_ACTS.acts||{};const key=A[name]||A[kpSlug(name)];const cat=kitActCat(name);const have=KIT_ACTS.have||[];
 return{src:key?`img/act-${key}.webp`:have.includes("act-cat-"+cat)?`img/act-cat-${cat}.webp`:"",cat,label:(KIT_ACTS.cats||{})[cat]||{"hau-ha":"Hầu hạ","hoc-tap":"Học tập","giao-thiep":"Giao thiệp","muu-ke":"Mưu kế","hai-nguoi":"Hại người","nghi-ngoi":"Nghỉ ngơi","buon-ban":"Buôn bán","le-nghi":"Lễ nghi","di-lai":"Đi lại"}[cat]}}
function kpActArt(b){if(b.dataset.kart)return;const kan=b.querySelector(":scope > .kat > .kan");if(!kan)return;const name=kpPlain(kan.textContent);const a=kitActArt(name);b.dataset.kart=a.cat;
 let body=b.querySelector(":scope > .kabody");if(!body){body=document.createElement("span");body.className="kabody";[...b.childNodes].forEach(n=>{if(!(n.nodeType===1&&n.classList.contains("kaart")))body.appendChild(n)});b.appendChild(body)}
 let art=b.querySelector(":scope > .kaart");if(!art){art=document.createElement("span");art.className="kaart";b.prepend(art)}
 art.innerHTML=`<span class="kaph">${a.label}</span>`+(a.src?`<img src="${a.src}" alt="" loading="lazy" onerror="this.remove()">`:"");b.classList.add("kart")}
(function(){if(typeof kaNorm1!=="function")return;const n0=kaNorm1;kaNorm1=function(b){n0.apply(this,arguments);try{if(b.classList.contains("ka")&&b.classList.contains("kcard"))kpActArt(b)}catch(e){}}})();
(function(){const st=document.createElement("style");st.id="kp-art-css";st.textContent=`
:root{--kas:88px}/* kv:(max-width:1199px) */:root{--kas:76px}/* kv: dropped @media (max-width:599px) (one page = spread page, KIT §0) */
button.ka.kcard.kart{flex-direction:row!important;align-items:flex-start;gap:9px}
button.ka.kcard.kart>.kabody{display:flex;flex-direction:column;gap:3px;flex:1 1 auto;min-width:0}
.kaart{position:relative;flex:0 0 var(--kas);width:var(--kas);height:var(--kas);border-radius:6px;overflow:hidden;background:url(img/kit/bg-default.webp) center/cover;box-shadow:0 0 0 1px #8a6a32,0 0 0 3px #e9d29a,0 0 0 4px #b08a4a,inset 0 0 12px #5a3a1a40;margin:4px}
.kaart img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.kaph{position:absolute;inset:0;display:grid;place-items:center;text-align:center;font-family:var(--display);font-size:.7rem;font-weight:700;color:#7a5a2a;padding:4px;line-height:1.15}
button.ka.kdis .kaart{filter:grayscale(.7);opacity:.8}
/* ONE SET = ONE SIZE (owner OD 27/11 ~07:20Z, repeats OD L1354 (4) + L1867; canon overwrite of «equal height per ROW»): every act card / choice button of ONE container is the SAME width AND the SAME height across ALL rows — the tallest card sets the height, content top-aligned, long content scrolls inside */
.cards:has(> button.ka),.pcb:has(> button.ka),.opts:has(> button.ka),.rbtn:has(> button.ka),.kpacts,.kskills.ktn-grid{grid-auto-rows:1fr!important;align-items:stretch!important}
/* columns follow the space the grid really has (the panel is half the screen in landscape): at most 3, each at least 280px */
.cards:has(> button.ka){grid-template-columns:repeat(auto-fill,minmax(max(280px,31%),1fr))!important}
/* kv: dropped @media (max-width:599px) (one page = spread page, KIT §0) */
`;document.head.appendChild(st)})();

/* ================= STAGE OVERLAYS (owner 11/14): nothing on the stage covers a figure =================
   - the status chips (#hud2) leave the stage: they become a slim second row of the header; expanding it grows the header (the stage shrinks), never overlays
   - the date shows once, in the header line, in plain words ("Tháng 3 · Năm 1 · Thượng tuần · Buổi sáng"); the duplicate date chip is gone
   - the place title on the stage is the name only (the description line is dropped for every place); a visit message stays as a short line
   - "T3/1" anywhere in the UI (logs, news, intel, summaries, old saves) reads "Tháng 3 · Năm 1" */
const KP_MON=["giêng","hai","ba","tư","năm","sáu","bảy","tám","chín","mười","mười một","chạp"];
const KP_NUM=["nhất","hai","ba","tư","năm","sáu","bảy","tám","chín","mười"];
const kpYear=y=>`năm thứ ${y>=1&&y<=10?KP_NUM[y-1]:y}`;
/* life number in words for the top-left header chip (hdr-kiep, owner 23/11): "Kiếp thứ nhất / hai / ba…", digits only beyond ten; the count = geK.lifeNo (jge geLifeNo, the one source) */
const kpLife=n=>`Kiếp thứ ${n>=1&&n<=10?KP_NUM[n-1]:n}`;
window.kpLife=kpLife;
/* dates in the wording guide (dev/kit/VANPHONG.md): full "Tháng ba, năm thứ nhất, thượng tuần, buổi chiều"; short "Tháng ba · thượng tuần · năm thứ nhất" */
function kitDate(m,y,t,b,full){if(window.VP&&typeof VP.date==="function"){try{return VP.date(m,y,t,b)}catch(e){}}const mo=`Tháng ${KP_MON[(m-1)%12]||m}`,tu=t!=null?TUAN[t]:null,bu=b!=null?String(BUOI[b]).toLowerCase():null;
 return full?[mo,kpYear(y),tu,bu].filter(Boolean).join(", "):[mo,tu,kpYear(y)].filter(Boolean).join(" · ")}
const KP_TDATE=/\bT(\d{1,2})\/(\d{1,3})\b(\s*·?\s*(thượng|trung|hạ) tuần)?/g;
function kpDateText(s){return s.replace(KP_TDATE,(m,mo,y,x,tu)=>`Tháng ${KP_MON[(+mo-1)%12]||mo}`+(tu?` · ${tu} tuần`:"")+` · ${kpYear(+y)}`)}
function kpDateFix(root){try{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const L=[];while((n=w.nextNode()))if(/\bT\d{1,2}\/\d/.test(n.nodeValue))L.push(n);L.forEach(n=>{n.nodeValue=kpDateText(n.nodeValue)})}catch(e){}}
(function(){let q=false;const mo=new MutationObserver(ms=>{if(q)return;q=true;queueMicrotask(()=>{q=false;for(const m of ms){m.addedNodes.forEach(x=>{if(x.nodeType===1)kpDateFix(x);else if(x.nodeType===3&&/\bT\d{1,2}\/\d/.test(x.nodeValue))x.nodeValue=kpDateText(x.nodeValue)});if(m.type==="characterData"&&/\bT\d{1,2}\/\d/.test(m.target.nodeValue))m.target.nodeValue=kpDateText(m.target.nodeValue)}})});
 mo.observe(document.documentElement,{childList:true,subtree:true,characterData:true})})();
/* move the status chips into the header (once) */
function kpHudMove(){const h=$("hud2"),hd=document.querySelector("header.hud");if(h&&hd&&h.parentElement!==hd){hd.appendChild(h);h.classList.add("khud")}}
(function(){if(typeof renderHud2!=="function")return;const r0=renderHud2;renderHud2=function(){kpHudMove();return r0.apply(this,arguments)}})();
/* place title: the name only */
(function(){if(typeof renderStage!=="function")return;const r0=renderStage;renderStage=function(){const r=r0.apply(this,arguments);try{const t=$("sc-t");const m=t&&t.querySelector(".rmsg");if(m){const vm=S&&S.visit&&S.visit.msg;if(!vm)m.remove()}}catch(e){}return r}})();
(function(){const st=document.createElement("style");st.id="kp-stage-css";st.textContent=`
header.hud{flex-wrap:wrap}
header.hud>.hud2.khud{order:9;flex:1 0 100%;position:static!important;max-width:none!important;width:auto!important;max-height:none!important;box-shadow:none!important;background:transparent!important;border:0!important;border-top:1px solid var(--k-hair)!important;border-radius:0!important;padding:3px 30px 0 0!important;margin:0;display:flex!important;flex-direction:row!important;flex-wrap:wrap!important;gap:3px!important;overflow:visible!important;backdrop-filter:none!important}
header.hud>.hud2.khud .hc{white-space:nowrap!important;font-size:.68rem}
header.hud>.hud2.khud .hc[data-hx="date"]{display:none!important}
header.hud>.hud2.khud .h2t{top:3px;right:0}
.stop .scene-t{flex:0 1 auto!important;max-width:60%}
.stop .scene-t .rmsg{font-size:.7rem}
/* KIT 15.1 (review/small-bugs-3): the place subtitle ("· Ở đây còn 1 người.") never shrinks under its longest word (390x844 showed one letter per
   line); when the title row is too narrow it drops under the place name */
.stop .scene-t{flex-wrap:wrap}.stop .scene-t .rmsg{min-width:min-content;flex:1 1 auto}
/* no truncation anywhere: names, date line, stage tags wrap */
.me b,#me-d,.dt,.emp b,.pface span,.tok .tag,.stop .scene-t .rmsg{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;-webkit-line-clamp:unset!important;display:block}
.tok .tag{max-width:140px}
`;document.head.appendChild(st)})();
/* the real condition text of every scheme whose ok() had no words (j63 Cần row reads LACK[k](v); "" = met) */
if(typeof LACK==="object"){const bac=n=>S.bac<n?`Bạc ${n} (có ${S.bac})`:"";const P=()=>{try{return(PLACES&&PLACES[whereOf(S)]||{}).n||whereOf(S)}catch(e){return whereOf(S)}};Object.assign(LACK,{
 spy:t=>bac(15),ally:t=>bac(30),bribe:t=>bac(40),lygian:t=>bac(20)||(rkOf(t)<1?"nàng từ Thường tại trở lên":""),slowpoison:t=>bac(40),
 accuse:t=>{return !chOK(S,t)?chNeedTxt(S,t):rkOf(t)>=7&&rkOf(S)<3?"ngươi từ Tần trở lên mới tố được Hoàng hậu":""},
 ksab:t=>tKid(t)?"":"nàng có con từ 3 tuổi",kpoison:t=>tKid(t)?"":"nàng có con từ 3 tuổi",pond:t=>kidsOf(t).some(k=>k.age>=2)?"":"nàng có con từ 2 tuổi",
 kframe:t=>sonsOf(t).some(k=>k.age>=6)?"":"nàng có con trai từ 6 tuổi",
 takeaway:t=>rkOf(S)<=rkOf(t)?"phẩm ngươi cao hơn nàng":rkOf(t)>=4?"nàng dưới bậc Phi":!kidsOf(t).some(k=>k.age<6)?"nàng có con dưới 6 tuổi":"",
 steal:t=>tonightOf()===t?"":"tối nay nàng được lật thẻ",road:t=>tonightOf()===t?"":"tối nay nàng được lật thẻ",
 tocao:t=>!realCrime(t)?"nàng có tội thật (ngươi biết)":evG(S,t)<1?`1 chứng cứ về nàng (có ${evG(S,t)})`:"",
 expose:t=>!hasScandal(t)?"nàng có chuyện tư tình (ngươi biết)":!chOK(S,t,"tt")?chNeedTxt(S,t,"tt"):"",
 xinhh:t=>{const q=queenP();return bac(30)||(!q||q===S?"có Hoàng hậu (không phải ngươi)":q===t?"nàng không phải Hoàng hậu":aff(q,S)<netTh(q,"than")?`Hoàng hậu quý ngươi ≥40 (có ${aff(q,S)})`:rkOf(t)<1?"nàng từ Thường tại trở lên":"")},
 pushp:t=>whereOf(S)!=="vuon"?"ngươi đang ở Ngự hoa viên":!together(S,t)?"nàng ở cùng chỗ với ngươi":"",trip:t=>together(S,t)?"":"nàng ở cùng chỗ với ngươi"})}

/* ================= wiring j78 (intel + evidence data) to the kit ================= */
if(typeof j78when==="function"){j78when=function(){return kitDate(S.month,S.year,S.tuan)}}
function kitEvidencePanel(v){if(!v||typeof evidenceOf!=="function")return;const E=evidenceOf(v);if(!E)return;
 const items=E.items.length?E.items.map(e=>kitEvidence({what:e.proves,proves:e.pool?`Mức ${chName(e.pool)} · cộng vào chứng cứ ${chTW(e.pool)}`:"",how:e.how,when:e.when}))/* OD L2934: the tier word on every evidence row */.join(""):`<div class="kpnote">Ngươi chưa giữ chứng cứ nào về nàng.</div>`;
 const btn=(k,n,line,why)=>`<button class="opt" data-kev="${v.id}" data-kevact="${k}"${why?" disabled":""}>${n}<small>${why?`<span class="kwhy">${why}</span> `:""}${kitParse(line||"")}</small></button>`;
 /* D-EVID-DOOR (OD 30/11 ~07:20Z / ~08:05Z, law 2): the panel shows the ONE door «Chứng cứ» — Giao dịch · nhẹ (→ Mua · Bán · Đổi) · Uy hiếp · vừa · Tố giác · nặng;
    the other evidence roads (Xử tội, Trình Thái hậu, Đòi lại …) stay below as they were */
 let acts="";if(typeof EVDOOR==="object"&&EVDOOR.panelRows){const P=EVDOOR.panelRows(v,E.acts||[]);EVDOOR.cur={v:v.id,rows:P.rows};
  acts=P.rows.map((r,j)=>btn(`__ev${j}`,r.n,r.x,r.off&&r.off.why)).join("")+P.rest.map(m=>btn(m.id.slice(2),m.n,m.x,m.why)).join("")}
 else acts=(E.acts||[]).map(a=>btn(a.k,a.n||(ACT[a.k]?ACT[a.k].n:a.k),a.line,a.why)).join("");
 const m=kitPanel({kind:"evidence",look:1,title:`Chứng cứ về ${kpPlain(kitName(v))}`,sub:`Đang giữ: ${E.count}`,subject:v,sections:[typeof chRows==="function"&&chRows(S,v).length?{h:"Chứng cứ theo mức (cùng mức Nhẹ · Vừa · Nặng thì cộng chung, đủ là tố)",rows:[chSumRow(S,v)].concat(chRows(S,v))}:null,{h:`Chứng cứ đang giữ (${E.count})`,html:`<div class="kevs">${items}</div>`},E.rumours?{h:`Tin đồn (${E.rumours})`,html:`<div class="kevs">${kitEvidence({what:`${E.rumours} tin đồn chưa ai chứng thực`,proves:"Không có việc thật nào đứng sau: không dùng để tố được",how:"Nghe từ trước khi sổ chứng cứ đối chiếu việc thật"})}</div>`}:null,acts?{h:"Dùng chứng cứ",html:`<div class="opts">${acts}</div>`}:null]},true);m.evd=1;kitModalSafe(m)}
function kitIntelPanel(v){if(!v)return;const L=typeof intelOf==="function"?intelOf(v):[];const old=(S.notes&&S.notes[v.id])||[];
 const list=L.map(x=>({about:null,fact:x.fact+(x.current===false?` <span class="kchip n">nay đã khác</span>`:""),src:x.by?(typeof x.by==="object"?x.by:String(x.by)):"tai mắt",week:[x.how,x.when].filter(Boolean).join(" · ")}));
 old.forEach(t=>{if(!L.some(x=>kpPlain(x.fact).includes(kpPlain(t))))list.push({fact:t,src:"nghe được",week:""})});
 const m=kitPanel({kind:"intel",look:1,title:`Đã biết về ${kpPlain(kitName(v))}`,sub:`${list.length} tin`,subject:v,sections:[{html:kitIntel(list,{empty:"Ngươi chưa biết gì thêm về nàng. Dò la để biết."})}]},true);kitModalSafe(m)}
/* person card: the evidence chip and the "Đã biết" line open the kit panels */
(function(){if(typeof rvCard!=="function")return;const r0=rvCard;rvCard=function(v,i){let h=r0.apply(this,arguments);try{
  h=h.replace(/<span class="chip hot">((?:<img[^>]*>)?Chứng cứ \d+)<\/span>/,`<button class="chip hot kchipb" data-kev="${v.id}" title="Xem chứng cứ">$1 ›</button>`);
  h=h.replace(/<span class="past">Đã biết: [\s\S]*?<\/span>/,"");
  const n=(typeof intelOf==="function"?intelOf(v).length:0)||((S.notes&&S.notes[v.id])||[]).length;
  if(n)h=h.replace('<div class="pcinfo">',`<div class="pcinfo"><button class="chip kchipb" data-kintel="${v.id}">Đã biết: ${n} tin ›</button>`)}catch(e){}return h}})();
document.addEventListener("click",e=>{const a=e.target.closest("[data-kevact]");if(a){e.stopPropagation();if(a.disabled)return;evidenceDo(+a.dataset.kev||a.dataset.kev,a.dataset.kevact);return}
 const c=e.target.closest(".kchipb[data-kev]");if(c){e.stopPropagation();const v=RV(+c.dataset.kev||c.dataset.kev);if(v){if(Q.length&&/pcm/.test(Q[0].cls||""))Q.shift();kitEvidencePanel(v)}return}
 const t=e.target.closest(".kchipb[data-kintel]");if(t){e.stopPropagation();const v=RV(+t.dataset.kintel||t.dataset.kintel);if(v){if(Q.length&&/pcm/.test(Q[0].cls||""))Q.shift();kitIntelPanel(v)}}},true);
(function(){const st=document.createElement("style");st.id="kp-ev-css";st.textContent=`.kchipb{cursor:pointer;font-family:inherit;background:#fff;font-size:.75rem}.kchipb:hover{border-color:var(--gold)}.kevs{display:flex;flex-direction:column;gap:6px}`;document.head.appendChild(st)})();

/* when(): the full date in the wording guide's words, season kept */
if(typeof when==="function"){when=function(){return `${kitDate(S.month,S.year,S.tuan,null,true)} (${SEASON[S.month-1]})`}}
(function(){const st=document.createElement("style");st.id="kp-kat-css";st.textContent=`button.ka .kat{flex-wrap:wrap}button.ka .kat>.kan{flex:1 1 0;min-width:min(9em,100%)}button.ka .kat>.kodds{margin-left:auto}`;document.head.appendChild(st)})();
/* KIT §6.2b-1 TITLE ROOM BESIDE THE ODDS METER (review/kit-opt-title-wrap, MAIN 94 21/11; owner OD 18/11 ~09:02Z «title never squeezed by the odds chip» + OD 21/11 ~04:00Z #49a
   «the odds sit ON THE TITLE ROW»). ONE rule for EVERY button.ka whose title row (.kat) carries the meter (.kodds): dialog option cards (.kopt), act cards (.kart), compact pane cards.
   The choice reads the TITLE ROOM (title row width − meter − gap), never the card width: when the title does not fit on one line beside the meter in a row (bar + word) AND that room is
   under KIT_ODFIT.room em, (23/11 review/kit-odds-row: the stacked form kodstk is REMOVED — bar + word are ONE row, KIT §5) the title keeps the rest of the row
   and the odds stay on the title row; only a title row too narrow even for that (< stacked meter + KIT_ODFIT.min em, e.g. a person card pane on a 390 px phone) puts the meter under the title (.kodrow). Measured with the fonts (canvas), so the result does not depend on the current state; ResizeObserver (on the title row) re-runs it when the row changes width, web fonts arriving re-run every card, and every fit is VERIFIED on the real layout (a meter still under the title → stack, then .kodrow),
   kaNorm when its title / odds change. The title is flex 1 1 0 (kp-kat-css): the meter drops under it only when even 9 em + meter do not fit (was: whenever the title did not fit on ONE line, #49a). (Was: kitOptTier stacked under a 430 px CARD and only in dialogs, and the stack never showed: `.oc` (inline-block) won over `.kodm` (inline-flex).) */
const KIT_ODFIT={room:12,word:5.4,gap:5,min:5.5,pad:4,bare:9};window.KIT_ODFIT=KIT_ODFIT;
let kitOdCv=null;function kitOdTextW(el,t){try{kitOdCv=kitOdCv||document.createElement("canvas").getContext("2d");const c=getComputedStyle(el);kitOdCv.font=c.fontStyle+" "+c.fontWeight+" "+c.fontSize+" "+c.fontFamily;return kitOdCv.measureText(t).width}catch(e){return 0}}
function kitOdFit1(b){try{const od=b.querySelector(".kat>.kodds");if(!od||!b.isConnected)return;if(!b.classList.contains("kodw"))b.classList.add("kodw");/* carries a meter: its title may shrink to KIT_ODFIT.min em before the whole meter goes under it */const kat=od.parentElement,kan=kat.querySelector(":scope>.kan");const m=od.querySelector(".kodm");
 if(!kan||!m||!od.textContent.trim()){b.classList.remove("kodstk");return}const cw=kat.clientWidth;if(!cw)return;const kc=getComputedStyle(kat);const cbw=cw-parseFloat(kc.paddingLeft)-parseFloat(kc.paddingRight);kat.__kodW=Math.round(cbw);/* the width this choice was made for (= the observer's contentRect): a fit made inside kitOptTier's trial layouts is redone when the row ends at another width (rv round 1: kodrow stuck from a 180 px trial on a 204 px row) */const room0=cbw-(parseFloat(kc.columnGap)||6);
 const seg=m.querySelector(".kseg"),w=m.querySelector("b");const segW=seg?seg.offsetWidth:0,wordW=w?kitOdTextW(w,w.textContent.trim()):0;
 let rest=0;for(const c of od.children)if(c!==m&&c.getClientRects().length)rest+=c.offsetWidth+4;/* a note beside the meter («· 2 khắc») */
 const rowW=segW+(w?KIT_ODFIT.gap+wordW:0)+rest;const fs=parseFloat(getComputedStyle(kan).fontSize)||13;const natW=kitOdTextW(kan,kan.textContent.replace(/\s+/g," ").trim());
 const room=room0-rowW;/* ONE ROW (owner 23/11 ~20:30Z, review/kit-odds-row): the meter is ALWAYS bar + word on one line — never stacked (kodstk is gone). The title takes the rest and may wrap to two lines; only a title row that leaves the title less than min(its one-line width, KIT_ODFIT.min em) puts the whole meter (still bar + word on one row) under the title at the right (.kodrow). */
 let row=room<Math.min(natW+KIT_ODFIT.pad,KIT_ODFIT.min*fs);
 {/* kitOptTier reads the room the OLD stacked meter left the title (so no dialog changes its column count / tier because the word moved up beside the bar — owner 23/11: layout stays as approved) */const wfs=w?parseFloat(getComputedStyle(w).fontSize)||11:11;const sroom=room0-Math.max(segW,Math.min(wordW,KIT_ODFIT.word*wfs))-rest;const lstk=room<natW+KIT_ODFIT.pad&&room<KIT_ODFIT.room*fs;b.__kodRoom=(lstk?sroom:room)/fs}/* the title's room in em beside the meter (a kodrow card: the title has the whole row)  (kitOptTier: a layout whose title room < KIT_ODFIT.min does not fit) */b.__kodTxt=kan.textContent+"|"+od.textContent;
 if(b.classList.contains("kodstk"))b.classList.remove("kodstk");if(b.classList.contains("kodrow")!==row)b.classList.toggle("kodrow",row);
 /* VERIFY against the real layout: a meter that still drops under the title without .kodrow (a title min-width, a font that differs from the canvas) → under the title on purpose */
 const own=()=>{const K=kan.getBoundingClientRect(),O=od.getBoundingClientRect();return O.height>0&&(O.top>=K.bottom-2||O.bottom<=K.top+2)};
 if(!row&&own()){row=true;b.classList.add("kodrow");
  /* the layout seen may be a passing one (kitOptTier trying 2 columns, a picture not in yet): fit again from scratch a moment later, so a step taken for a passing layout never sticks */
  if((b.__kodN=(b.__kodN||0)+1)<=3)setTimeout(()=>kitOdFit1(b),120)}else b.__kodN=0
 if(window.__kotwDbg)(b.__kodHist=b.__kodHist||[]).push(Math.round(performance.now())+":cw"+cw+" r"+Math.round(room)+" n"+Math.round(natW)+(row?" R":"")+" N"+b.__kodN+" "+(b.className.includes("kart")?"kart":"-"))}catch(e){console.error("kitOdFit1",e)}}
let kitOdRO=null,kitOdQ=new Set(),kitOdRaf=0;
/* no layout read on the kaNorm path (it runs on every DOM change): a new card is only observed (the ResizeObserver's first call fits it); a card whose title / odds TEXT changed is fitted in the next frame */
function kitOdFlush(){kitOdRaf=0;const q=[...kitOdQ];kitOdQ.clear();for(const b of q)kitOdFit1(b)}
function kitOdFit(root){try{const r=root&&root.querySelectorAll?root:document;if(!kitOdRO&&typeof ResizeObserver==="function")kitOdRO=new ResizeObserver(es=>{for(const e of es){const k=e.target,b=k.closest("button.ka");if(!b)continue;const w=Math.round(e.contentRect.width);if(k.__kodW!==w){k.__kodW=w;kitOdFit1(b)}}});/* observes the TITLE ROW (.kat): its width is what the choice reads (a picture box or a card that changes size moves it) */
 const bs=[...r.querySelectorAll(".kat>.kodds")].map(o=>o.closest("button.ka")).filter(Boolean);if(r.matches&&r.matches("button.ka")&&r.querySelector(".kat>.kodds"))bs.push(r);
 for(const b of bs){const kat=b.querySelector(".kat");if(kat&&!kat.__kodObs&&kitOdRO){kat.__kodObs=1;kitOdRO.observe(kat);continue}const k=kat?(kat.querySelector(":scope>.kan")||{}).textContent+"|"+(kat.querySelector(":scope>.kodds")||{}).textContent:"";if(b.__kodTxt!==k)kitOdQ.add(b)}
 if(kitOdQ.size&&!kitOdRaf)kitOdRaf=requestAnimationFrame(kitOdFlush)}catch(e){console.error("kitOdFit",e)}}
window.kitOdFit=kitOdFit;window.kitOdFit1=kitOdFit1;
/* the web fonts arrive after the first fit: fit every card again (canvas widths change with the font) */
/* re-fit cards after a layout pass that tried other widths (kitOptTier): the observer stays silent when the row ends at the width it last reported, so the caller asks for it — next frame and once more after the late changes */
function kitOdRefit(bs){try{bs.forEach(b=>kitOdQ.add(b));if(kitOdQ.size&&!kitOdRaf)kitOdRaf=requestAnimationFrame(kitOdFlush);setTimeout(()=>bs.forEach(b=>{if(b.isConnected)kitOdFit1(b)}),200)}catch(e){}}
window.kitOdRefit=kitOdRefit;
function kitOdAll(){document.querySelectorAll(".kat>.kodds").forEach(o=>{const b=o.closest("button.ka");if(b)kitOdQ.add(b)});if(kitOdQ.size&&!kitOdRaf)kitOdRaf=requestAnimationFrame(kitOdFlush)}
try{if(document.fonts){document.fonts.ready.then(kitOdAll);if(document.fonts.addEventListener)document.fonts.addEventListener("loadingdone",kitOdAll)}}catch(e){}
(function(){if(typeof kaNorm!=="function")return;const k0=kaNorm;kaNorm=function(root){const r=k0.apply(this,arguments);kitOdFit(root);return r};window.kaNorm=kaNorm})();
(function(){const st=document.createElement("style");st.id="kit-odfit";st.textContent=`
.kodm.oc.oc{display:inline-flex}/* the meter is a flex box (bar + word, gap) — .oc (inline-block, p1) made it a plain box, so the stack below never applied */
/* LINE BREAKS AT THE RIGHT PLACE (KIT §5, owner 23/11): bar and word are ONE row, in every host (card, popover, person card, hud) — nothing may wrap them */
.kodm.kodm,.kodm.kodm>b,.kodm.kodm>.kseg{white-space:nowrap!important;flex-wrap:nowrap!important;flex-direction:row!important}.kodm.kodm>b{flex:none}
/* id-weighted :is() (3 ids, matches the same elements) so the fallback beats the dialog card's own nowrap (kitOptFinal, 2 ids) and the compact card rules */
button.ka.kodw .kat>.kan:is(#kodw1,.kan):is(#kodw2,.kan){min-width:min(${KIT_ODFIT.min}em,100%)!important}
button.ka.kodrow .kat:is(#kodrow1,.kat):is(#kodrow2,.kat):is(#kodrow3,.kat){flex-wrap:wrap!important}
button.ka.kodrow .kat>.kan:is(#kodrow1,.kan):is(#kodrow2,.kan):is(#kodrow3,.kan){flex:1 0 100%!important}
button.ka.kodrow .kat>.kodds.kodds{margin-left:auto!important}`;document.head.appendChild(st)})();
/* Tranh sủng / Chặn ngự giá: no ranges, no "có thể" — the night's floor (nightFx: Sủng +3, Ân tình +2 at least) and the reward chance on the ladder (roll 10+4s, s≤3) */
if(typeof stealX==="function"){stealX=function(v,road){let c=0;try{c=conceiveCh(S)}catch(e){}const md=road?"road":"feign";const M=(BAL.steal.m||{})[md]||{};const W0={};for(const k in (M.win||{}))if(Math.round(M.win[k]||0))W0[k]=Math.round(M.win[k]);/* E2-N2-NIGHT-2 law 3: a 0 prize is no prize («thêm Sủng 0» gone) */const wf=Object.keys(W0).length?fmt(W0):"";const w=wf?` · thêm ${wf}`:"";const NG=nightGain(0),BN=BAL.night;/* each choice shows its OWN prize and its own trace (night-final: Chặn ngự giá showed Tranh sủng's numbers) */
 return `thị tẩm đêm nay: ${sgStat(NG.sung)}, Ân tình +${NG.an} trở lên${w}${S.preg?"":` · có thai: ${chanceW(c)}`} · ban thưởng: ${chanceW(BN.bestow+BN.bestowS*BN.stealS)} · kèm: ${stealKem(v,md)}`}}
/* wording guide fixes in merged copies */
(function(){const fix=root=>{try{root.querySelectorAll&&root.querySelectorAll(".kalog").forEach(e=>{if(/Nhật ký/.test(e.textContent))e.textContent="Xem đủ trong Sổ ghi"})}catch(e){}};new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(n=>{if(n.nodeType===1){if(n.classList&&n.classList.contains("kalog"))fix(n.parentNode);else fix(n)}})}).observe(document.documentElement,{childList:true,subtree:true})})();
/* Tài nghệ rows "Bậc 3: Mở «…»": wrap, never cut */
(function(){const st=document.createElement("style");st.id="kp-art-wrap";st.textContent=`.art .pcb button,.art .ams,.art .ams span,.art .lv,.art .pcrow span,.art .pcrow b{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;-webkit-line-clamp:unset!important}`;document.head.appendChild(st)})();

/* =====================================================================================================================
   KIT 2 (kit owner #2, owner feedback 11/14 on the Fold 755x1000@2):
   1. ONE frame: act art and info-panel art sit in the SAME rectangular portrait frame and size as the consort card (pcPort .pcp.kit).
   2. Info / rule / help panels: a representative image (img/info-<key>.webp, manifest img/INFO.json {have:[keys]}; fallback act-category art,
      then brocade + topic word) in that frame beside the structured body.
   3. Identity card: one well-composed larger panel (portrait large, tiles beside it, choices under), no scroll, background visible.
   4. Status: grouped by purpose into columns (Tư chất · Nhân tâm · Ân sủng · Thời gian); while collapsed, a Tư chất block sits on the stage
      top-left only when it covers no figure (measured every render).
   5. No round avatars: mdH draws the small rectangular kit frame (the consort frame cropped to its body) everywhere.
   ===================================================================================================================== */
/* ---- 5. small rectangular frame for every mdH avatar ---- */
(function(){if(typeof mdH!=="function"||typeof kitDecor!=="function")return;const m0=mdH;mdH=function(p,cls){let h=m0.apply(this,arguments);try{p=p||{};const d=kitDecor(p);
 h=h.replace('class="md',`class="md kmini`).replace(/style="/,`style="--kfr:url(${d.frame});`);
 const i=h.indexOf(">");return h.slice(0,i+1)+`<i class="kmb" aria-hidden="true"></i>`+h.slice(i+1).replace(/<\/span>\s*$/,`<i class="kmf" aria-hidden="true"></i></span>`)}catch(e){return h}}})();
/* ---- 1. the ONE portrait frame for pictures that are not people (act art, info art): same markup/classes as pcPort, her rank frame ---- */
/* act categories: one colour each (tinted brocade + ring + ribbon with the category name); legend in KIT.md 6.1 */
const KIT_CAT={"giao-thiep":["Giao thiệp","#c4607a"],"hau-ha":["Hầu hạ","#3f8f8c"],"le-nghi":["Lễ nghi","#b8901c"],"hoc-tap":["Học tập · Tài nghệ","#3f62a8"],
 "ban-thuong":["Ban thưởng","#d98a1c"],"trung-phat":["Trừng phạt","#5a3a2a"],"muu-ke":["Mưu kế","#5a3f8f"],"hai-nguoi":["Hại người","#7a0f14"],"nghi-ngoi":["Nghỉ ngơi","#5f9a5f"],
 "buon-ban":["Buôn bán","#a8692a"],"di-lai":["Đi lại","#7d8456"],"cham-con":["Chăm con","#e08a6a"],"trieu-chinh":["Triều chính","#22405f"]};
try{KIT_ACT_CATS.splice(1,0,["trung-phat",/phạt|trách phạt|quở|đánh đòn|quỳ|tịch thu|giáng|cấm túc|đuổi|đổi người/i],["ban-thuong",/thưởng|ban cho|ban ơn|ân thưởng/i],
 ["cham-con",/(^|\s)con(\s|$)|hoàng tử|công chúa|bế |dạy dỗ|nuôi/i],["trieu-chinh",/triều|tấu|sớ|quan |nhà ngoại|tham ô|thế lực|phe/i])}catch(e){}
(function(){const k0=kitActArt;kitActArt=function(name){const r=k0.apply(this,arguments);if(KIT_CAT[r.cat])r.label=KIT_CAT[r.cat][0];r.col=(KIT_CAT[r.cat]||[])[1]||"";return r}})();
/* kitArtFrame = kitSceneArt (jk2b, KIT 31.10): ONE simple picture frame for every non-person picture, no tassel */
function kitArtFrame(src,label,cls,col){return kitSceneArt(src,label,{shape:"tall",cls:"kartf2"+(cls?" "+cls:""),col:col||"",cap:!!col})}
kpActArt=function(b){if(b.dataset.kart)return;const kan=b.querySelector(":scope > .kat > .kan");if(!kan)return;const name=kpPlain(kan.textContent);const a=kitActArt(name);b.dataset.kart=a.cat;
 let body=b.querySelector(":scope > .kabody");if(!body){body=document.createElement("span");body.className="kabody";[...b.childNodes].forEach(n=>{if(!(n.nodeType===1&&n.classList.contains("kaart")))body.appendChild(n)});b.appendChild(body)}
 let art=b.querySelector(":scope > .kaart");if(!art){art=document.createElement("span");art.className="kaart";b.prepend(art)}
 art.innerHTML=kitArtFrame(a.src,a.label,"kcat-"+a.cat,a.col);art.title=a.label;if(a.col)b.style.setProperty("--kcc0",a.col);b.classList.add("kart")};
/* act art lookup fix (owner 11/14: every act with its own picture shows it). The card title (.kan) can hold the target's mini portrait
   (its name text was glued to the act name: "Hoàng hậuThỉnh an Hoàng hậu") or run-time words after the act name ("Thỉnh an Hoàng hậu", "Phô tài: Đàn").
   Name = .kan text without portraits; key = exact, slug, ACTS.json "prefix", names with "*", then the longest act name the title starts with.
   Re-run after ACTS.json arrives: the title then sits inside .kabody (was missed, the card kept its first, pre-manifest picture).
   New category sung-ai "Tranh sủng" (Chặn ngự giá, Tranh sủng, lật thẻ…): winning the Emperor's night is not "Hại người". */
try{KIT_CAT["sung-ai"]=["Tranh sủng","#b03a7a"];KIT_ACT_CATS.unshift(["sung-ai",/chặn ngự giá|tranh sủng|lật thẻ|rút thẻ|giữ thẻ|liếc mắt đưa tình/i])}catch(e){}
/* KP06 (review/kit-modal-spin, KIT_REQUESTS 16/11 suc-khoe-fix): act group «Y dược» for medicine / pregnancy / physician acts (art img/act-cat-y-duoc.webp is on the CDN). Serving the Emperor medicine ("Hầu thuốc …") or carrying it
   ("Mang … thuốc men") stays Hầu hạ. First in the list so «Uống thuốc phá thai» is not «Hại người», «Mua thuốc bổ» not «Buôn bán», «Chữa bệnh cho con» not «Chăm con». */
try{KIT_CAT["y-duoc"]=["Y dược","#5d8a3c"];KIT_ACT_CATS.unshift(["y-duoc",/^(?!hầu |mang )(?=.*(thuốc|an thai|bào chế|thụ thai|mang thai|có thai|thúc sinh|thái y|chữa bệnh|khám bệnh|bồi bổ|bổ dưỡng|bắt mạch))/i])}catch(e){}
/* review/placeholder-pics3 (LUẬT SỬA CẢ NHÓM): the Tài nghệ / Tứ đức buttons say only "Tự rèn" / "Tự học" — the course sits in the button's data-vlearn / data-learn.
   Without it "Tự rèn" resolved to the FIRST key of its prefix (Công's embroidery for Dung, Ngôn, Hạnh) and "Tự học" to the generic book for every art.
   The act name used for the picture now carries the course: "Tự rèn Dung", "Theo ma ma giáo tập học Ngôn", "Tự học Cầm" (the keys ACTS.json already has). */
function kpActCtx(kan,n){try{const b=kan.closest&&kan.closest("button[data-vlearn],button[data-learn]");if(!b)return n;const md=b.dataset.mode;
  if(b.dataset.vlearn&&typeof VIR!=="undefined"){const V=VIR.find(x=>x.k===b.dataset.vlearn);if(V){if(md==="self"&&(n==="Tự rèn"||n==="Tự học"))return"Tự rèn "+V.n;if(md==="master"&&(n==="Theo ma ma giáo tập"||n==="Học với ma ma"))return"Theo ma ma giáo tập học "+V.n}}
  if(b.dataset.learn&&typeof ARTS!=="undefined"){const a=ARTS.find(x=>x.k===b.dataset.learn);if(a&&md==="self"&&n==="Tự học")return"Tự học "+a.n}}catch(e){}
  /* merge-train-4: act-text-r1 renamed the labels (one word "Tự học", "Học với Thái hậu"); the pictures keep their ACTS.json keys */
  if(n==="Học với Thái hậu")return"Xin Thái hậu cho học cùng";if(n==="Tự học, làm tác phẩm")return"Tự luyện, làm tác phẩm";return n}
function kpActName(kan){const c=kan.cloneNode(true);c.querySelectorAll(".md,.kit,.pcp,.kodds,img,svg").forEach(e=>e.remove());return kpActCtx(kan,kpPlain(c.textContent))}
const kpReEsc=s=>s.replace(/[.+?^$|()[\]{}\\]/g,"\\$&");
/* lag-play (owner 16/11 15:05Z, lag = first priority): kitActKey is pure in (name, KIT_ACTS) but walked every act table entry
   (kpSlug of each) and was called for every act card on every DOM change (kaNorm MutationObserver + kpActArt wrappers): ~300 ms per
   buổi on a 4x-slow phone. Memoised per KIT_ACTS object (a new ACTS.json load starts a fresh cache). */
var KAK_SRC=null,KAK_C=new Map();
function kitActKey(name){if(KAK_SRC!==KIT_ACTS){KAK_SRC=KIT_ACTS;KAK_C=new Map()}const k=typeof name==="string"?name:String(name==null?"":name);let v=KAK_C.get(k);
 if(v===undefined){v=kitActKey0(name);if(KAK_C.size>5000)KAK_C.clear();KAK_C.set(k,v)}return v}
function kitActKey0(name){const A=KIT_ACTS.acts||{},P=KIT_ACTS.prefix||{};name=kpPlain(name);if(!name)return"";if(A[name])return A[name]==="-"?"":A[name];const sl=kpSlug(name);if(A[sl])return A[sl]==="-"?"":A[sl];/* review/act-pic-match: manifest value "-" = this act has NO picture of its own: stop here (no prefix / longer-name / log-rule borrow), the kit placeholder shows */
 let best="",key="";const take=(n,k)=>{if(n.length>best.length){best=n;key=k}};
 for(const p in P)if(name.startsWith(p))take(p,P[p]);
 for(const n in A){if(n.includes("*")){if(new RegExp("^"+n.split("*").map(kpReEsc).join(".+")+"$").test(name))take(n,A[n])}
  else if(n!==kpSlug(n)&&(name.startsWith(n+" ")||name.startsWith(n+":")||name.startsWith(n+",")))take(n,A[n])}
 if(key)return key;
 if(name.length>=6)for(const n in A)if(!n.includes("*")&&n.startsWith(name+" "))return A[n];
 try{if(typeof kbkRules==="function")for(const [re,k] of kbkRules())if(re.test(name)||re.test(name+".")){if(k&&k!=="-"&&!k.includes(":"))return k;break}}catch(e){}
 return""}
(function(){const k0=kitActArt;kitActArt=function(name){const r=k0.apply(this,arguments);try{const key=kitActKey(name);if(key)r.src=`img/act-${key}.webp`}catch(e){}return r}})();
kpActArt=function(b){if(b.dataset.kart)return;const kan=b.querySelector(":scope > .kat > .kan, :scope > .kabody > .kat > .kan");if(!kan)return;const name=kpActName(kan);const a=kitActArt(name);b.dataset.kart=a.cat;
 let body=b.querySelector(":scope > .kabody");if(!body){body=document.createElement("span");body.className="kabody";[...b.childNodes].forEach(n=>{if(!(n.nodeType===1&&n.classList.contains("kaart")))body.appendChild(n)});b.appendChild(body)}
 let art=b.querySelector(":scope > .kaart");if(!art){art=document.createElement("span");art.className="kaart";b.prepend(art)}
 art.innerHTML=kitArtFrame(a.src,a.label,"kcat-"+a.cat,a.col);art.title=a.label;if(a.col)b.style.setProperty("--kcc0",a.col);b.classList.add("kart")};
/* ---- 2. info art: title -> key; manifest img/INFO.json {have:[...]} ---- */
const KIT_INFO=[["nguy-hiem",/nguy hiểm/i],["ra-vao",/ra vào/i],["que",/^qu[eẻ]|gieo quẻ/i],["bong-loc",/bổng lộc/i],["an-thuong",/ân thưởng|ban thưởng/i],
 ["sac",/^sắc\b/i],["tai",/^tài\b(?! nghệ)/i],["tam-co",/tâm cơ/i],["duc",/^đức\b/i],["tai-mat",/tai mắt/i],["thai-hau",/thái hậu/i],["hoang-hau",/hoàng hậu|mẫu nghi/i],
 ["long",/lòng|chủ tin/i],["an-tinh",/ân tình/i],["khac",/khắc|^(sáng|chiều|tối)\b|buổi/i],["lich",/tháng|tuần/i],["thai",/thai/i],["lat-the",/lật thẻ|kính sự phòng/i],
 ["lanh-cung",/lãnh cung/i],["cam-tuc",/cấm túc/i],["tranh-ghe",/tranh ghế/i],["tuyen-tu",/tuyển tú/i],["noi-vu",/nội vụ/i],["tan-gia-kho",/tân giả/i],["phe-phai",/phe/i],
 ["chung-cu",/chứng cứ/i],["suc",/^sức\b/i],["bac",/^bạc\b/i],["phuc-duyen",/phúc duyên|thân phận/i],["tin",/^tin |tin trong cung/i]];
const KIT_INFO_CAT={"nguy-hiem":"hai-nguoi","tai-mat":"muu-ke","chung-cu":"muu-ke","que":"le-nghi","an-thuong":"le-nghi","thai-hau":"le-nghi","hoang-hau":"le-nghi","sac":"nghi-ngoi","tai":"hoc-tap","tam-co":"muu-ke","duc":"le-nghi","bac":"buon-ban","bong-loc":"buon-ban","long":"hau-ha","an-tinh":"hau-ha","lat-the":"hau-ha","ra-vao":"di-lai"};
let KIT_INFOM={have:[]};try{fetch("img/INFO.json",{cache:"no-cache"}).then(r=>r.ok?r.json():null).then(j=>{if(j)KIT_INFOM=j}).catch(()=>{})}catch(e){}
function kitInfoKey(title){const t=kpPlain(String(title||"")).trim();for(const [k,re] of KIT_INFO)if(re.test(t))return k;return""}
function kitInfoArt(title){const k=kitInfoKey(title);const have=KIT_INFOM.have||[];const cat=KIT_INFO_CAT[k]||kitActCat(kpPlain(String(title||"")));const ah=(KIT_ACTS.have||[]);
 const src=k&&have.includes(k)?`img/info-${k}.webp`:ah.includes("act-cat-"+cat)?`img/act-cat-${cat}.webp`:"";return{key:k,src,label:kpPlain(String(title||"")).replace(/\s*[·:].*$/,"")}}
(function(){const b0=kpBuild;kpBuild=function(M,m){b0.apply(this,arguments);try{const dlg=M.querySelector(".dlg");if(!dlg||!/^(rule|info)$/.test(dlg.dataset.kind||""))return;
 const body=M.querySelector("#mb > .kpb");if(!body||body.querySelector(":scope > .kpsubj"))return;const a=kitInfoArt(m.t);
 body.classList.add("kphas","kpinfo");body.insertAdjacentHTML("afterbegin",`<div class="kpsubj kpiart" data-info="${a.key}">${kitArtFrame(a.src,a.label)}</div>`)}catch(e){console.error("kpInfo",e)}}})();
/* the HUD help panels use the same structured layout as the rule panel: what it is · what you have now.
   HXNOW[key]() → kitRows rows for "Ngươi đang có" when the live value needs more than the status chip (Sức: N, tối đa M, Sức khỏe — jkh) */
const HXNOW={};
(function(){const s0=showModal;showModal=function(){try{const m=Q[0];if(m&&!m.kit&&!m.opts&&typeof m.h==="string"&&/^<p>[^<]*<\/p>$/.test(m.h)&&typeof HX==="object"){
  const txt=m.h.replace(/<\/?p>/g,"");const k=Object.keys(HX).find(x=>HX[x]===txt);if(k){const lab=kpPlain(m.t);const gl=txt.replace(/^[^:]{1,24}:\s*/,"");const cur=(m.t.match(/(-?\d+)\s*$/)||[])[1];
   const now=document.querySelector(`#hud2 .hc[data-hx="${k}"] b, #hud2 .hc[data-hx="${k}"] .kodm`);const nr=typeof HXNOW==="object"&&HXNOW[k]?HXNOW[k]():null;const lw=typeof KIT_HXMAP==="object"&&kitLowerRow(KIT_HXMAP[k]);m.kit={kind:"rule",title:lab,sections:[{h:"Là gì",rows:[[lab.replace(/\s*\d+$/,""),gl.charAt(0).toUpperCase()+gl.slice(1),"t"]].concat(lw?[[lw[0],lw[1],"t"]]:[])}].concat(nr&&nr.length?[{h:"Ngươi đang có",rows:nr}]:now?[{h:"Ngươi đang có",html:`<div class="kpnow">${now.outerHTML}</div>`}]:[])};m.t=lab.replace(/\s*-?\d+$/,"")}}}catch(e){}return s0.apply(this,arguments)}})();
/* ---- 3. identity card: larger, balanced; tiles beside the portrait; no stale result toast over the buttons ---- */
(function(){const k0=kpIdentity;kpIdentity=function(M,m){k0.apply(this,arguments);try{const mb=$("mb");const id=mb.querySelector(".kpid"),tl=mb.querySelector(":scope > .kstgrid"),main=id&&id.querySelector(".kpmain");if(main&&tl)main.appendChild(tl);
  const t=$("rtoast");if(t){t.classList.remove("on");t.hidden=true;setTimeout(()=>{t.hidden=false},50)}}catch(e){}try{kpIdFig(M)}catch(e){console.error("kpIdFig",e)}}})();
/* identity: her FULL-BODY figure stands on the origin background, the panel beside her (landscape and wide portrait) or under her (narrow portrait);
   the figure follows her current look, so a face picked in the panel (j86) shows on the standing figure at the next build */
function kpIdFig(M,tries){let src="";try{src=typeof figFor==="function"?figFor(S):""}catch(e){}let im=M.querySelector(":scope > img.kidfig2");
 /* review/stage-fig-size (owner 15/11: the identity card showed NO figure): the figure list (FIGURES.json, CDN) can arrive seconds after the
    card opens. The kit's unknown-lady silhouette stands in her place while it loads, retried every 400 ms for up to 30 s; a picture that
    fails to load is retried once. review/newgame-ui: the silhouette STAYS after 30 s (the card never loses its layout / kpfig class). */
 const ph=(typeof KIT_DIR==="string"?KIT_DIR:"img/kit/")+"unknown-fig-f.webp";
 if(!src){src=ph;if((tries||0)<75)setTimeout(()=>{if(!M.hidden&&M.classList.contains("kpscene")&&$("mb").querySelector(".kpid"))kpIdFig(M,(tries||0)+1)},400)}
 if(!im){im=document.createElement("img");im.className="kidfig2";im.alt="";im.decoding="async";M.prepend(im)}
 if(!im.dataset.kerr){im.dataset.kerr=1;im.addEventListener("error",()=>{const s0=im.getAttribute("src")||"";if(/\/tn\//.test(s0))return;if(im.dataset.kerr==="1"){im.dataset.kerr="2";setTimeout(()=>{if(im.isConnected)im.src=s0+(s0.includes("?")?"&":"?")+"r=1"},600)}})}
 im.classList.toggle("kphsil",src===ph);/* KK45: the stand-in keeps the silhouette's LAYOUT only; it paints as the §59.1 neutral ground (jph img.kphsil), never as the stranger lady */
 M.classList.add("kpfig");const id=$("mb").querySelector(".kpid");if(id)id.classList.add("kpidf");
 /* review/newgame-ui (owner 15/11 "mỗi người 1 chiều cao … che cả nhân vật … 1 lúc sau mới thấy hình"):
    1) ONE standard figure tier: every face is drawn with the same BODY height (head top → feet, kitFigBody, as KIT 33.6) on the same floor
       line, whatever the picture's margins or width (was object-fit:contain in a fixed box: wide robes came out shorter);
    2) a FIXED column left of the panel, the panel a fixed width per viewport (kpIdLay); KIT 56.4 (owner 18/11 ~07:50Z): a robe / sleeve wider than the column
       spreads under the panel (drawn on top, transparent figure), nothing is cut or faded;
    3) the low-res copy (kitTn, ~4 KB, prefetched with the page of faces) shows at once, the crisp figure swaps in once decoded. */
 const lo=kitTn(src);const crisp=src;M.__kidWant=crisp;
 const show=s1=>{if(M.__kidWant!==crisp)return;if(im.getAttribute("src")!==s1){im.src=s1}im.classList.toggle("kidlo",s1!==crisp);kpIdLay(M)};
 if(KPID_OK[crisp]||!lo)show(crisp);
 else{show(lo);const pre=new Image();pre.decoding="async";pre.src=crisp;const fin=()=>{KPID_OK[crisp]=1;show(crisp)};(pre.decode?pre.decode().then(fin,()=>{pre.complete&&pre.naturalWidth?fin():0}):(pre.onload=fin))}
 if(!M.__kidRes){M.__kidRes=1;addEventListener("resize",()=>{clearTimeout(M.__kidT);M.__kidT=setTimeout(()=>{if(M.classList.contains("kpfig"))kpIdLay(M)},60)})}}
const KPID_OK={};const KPID_WR=.5;const KPID_PANEL=.66;/* KIT 56.11: share of the usable width the info frame keeps on the one-page figure-left card *//* widest painted width / body height over all faces (side layout cap, kpIdLay) */
/* the geometry (screen px, from the modal box — the design canvas): phone portrait keeps the figure-on-top layout (CSS, --kidh) */
function kpIdLay(M){try{const im=M.querySelector(":scope > img.kidfig2"),d=M.querySelector(".dlg");if(!im||!d)return;const W=M.clientWidth||innerWidth,H=M.clientHeight||innerHeight;
 /* KIT 32.2b EQUAL GAPS (owner 16/11 s21 + s22 "whole group"): her full figure stands between the two frame lines of the card scene —
    one page (html.kv1, portrait): the screen top and the panel's top edge (figure ABOVE the panel); spread: the screen top and bottom
    (figure in the column left of the panel). Gap above the painted head = gap under the feet, each ≥ KIT_DP_GAP (5 % of that height,
    ≥ 14 px); a figure the column width keeps shorter is centred between the lines (equal larger gaps), never left on the floor. */
 /* KIT 56.7 (owner 18/11 ~09:30Z "Trả về cái màn hình luân hồi cũ"): the OLD approved phone layout = her figure LEFT, ONE long vertical panel RIGHT. One page (html.kv1) takes it whenever the screen leaves the panel its kit minimum next to the smallest figure column
    (the same test as the narrow centre pop-ups: KIT_SIZE.v3.narrow.minRight + KIT_SIZE.fig3.M.cw); a narrower one-page screen (390 / 412 px portrait phone) keeps figure ABOVE the panel. No pixel breakpoint. */
 const p1=typeof kitView==="function"?kitView().pages===1:(W<600&&H>W);
 const KZ=typeof KIT_SIZE==="object"?KIT_SIZE:null,side=p1&&(W-16-12-(KZ?KZ.fig3.M.cw:140)>=(KZ?KZ.v3.narrow.minRight:274)),one=p1&&!side;
 M.classList.toggle("kpside",side);
 /* KIT 56.9 (owner 18/11 ~20:25Z, Fold «Thân phận kiếp này»): in the figure-left layout her figure is BIG again, about the full height of the info frame (kit rule 32.2b: screen height minus the equal gaps, room for the tallest Hoàng hậu crown BAL.bookFrame.cRef), whole figure beside the panel, never over it: the figure column = body x KPID_WR, the panel takes the rest (at least the kit minimum KIT_SIZE.v3.narrow.minRight, at most 560); a body that would leave the panel less than its minimum is lowered to fit. --kpw is set here, before the panel is measured. */
 if(side){const A0=H,G0=typeof KIT_DP_GAP!=="undefined"?Math.max(KIT_DP_GAP.min,KIT_DP_GAP.pct*A0):Math.max(14,A0*.05),cR=(typeof BAL==="object"&&BAL.bookFrame&&BAL.bookFrame.cRef)||.131;
  let Hb=Math.min((A0-2*G0)/(1+cR),H*.80,BAL.bookFigBody?BAL.bookFigBody.kv1:1e9);/* KIT 56.11 (owner 18/11 ~21:25Z): SKELETON = the Sổ tuần lục page: the figure is the SAME body as in the book (BAL.bookFigBody: Fold 641, iPad 534), so the info frame gets the width the book gives it */const minR=KZ?KZ.v3.narrow.minRight:274,avail=W-16-12-((KZ&&KZ.edge)||12);const WR=(typeof BAL==="object"&&BAL.figWideRef)||KPID_WR;let cw=Math.round(Hb*WR*.98);if(avail-cw<minR){cw=avail-minR}
  /* KIT 56.11 Fold frame width (OB-KIEP, MAIN 148 on owner bug 25/11 ~22:40Z, law 12): on the Fold the figure column (body x figWideRef .65) left the info frame ~300 px, every
     gain wrapped 3–4 words a line and «Nhận / Đổi thân phận» were squeezed. The frame takes at least KPID_PANEL of the usable width (≤ 560); the ONE figure
     body of the screen is lowered to the column that is left (still whole beside the frame, KIT 56.7), never the frame narrowed for the figure. */
  {const pMin=Math.min(560,Math.round(avail*KPID_PANEL));if(avail-cw<pMin)cw=Math.max(0,avail-pMin)}
  M.__kidBody=cw/(WR*.98);M.style.setProperty("--kpw",Math.min(560,avail-cw)+"px")}else{M.__kidBody=0;M.style.removeProperty("--kpw")}
 d.style.removeProperty("width");d.style.removeProperty("max-width");
 /* the panel is the ONE frame size (KIT 8.1 tokens --kpw/--kph, never set here; merge review/newgame-ui-r1); the figure column is the space
    left of it (its left edge minus 8 px), so a tab with more cells can never widen it over her */
 const KZ0=typeof KIT_SIZE==="object"?KIT_SIZE:null;const port=H>W;const mr=M.getBoundingClientRect(),dr=d.getBoundingClientRect();
 const colR=one?W:Math.round(dr.left-mr.left)-8,colL=Math.max((KZ0&&KZ0.edge)||12,one||port?0:Math.round(W*.01));const colW=colR-colL;
 const lt=0,lb=one?Math.max(120,Math.round(dr.top-mr.top)):H;M.style.setProperty("--kidh",Math.max(120,Math.round(dr.top-mr.top-10))+"px");
 const want=M.__kidWant||im.getAttribute("src")||"";const s1=kitTn(want)||want;/* measured on the small copy (same fractions, tiny canvas) */
 const fb0=kitFigBody(s1,()=>{if((M.__kidWant||"")===want)kpIdLay(M)});
 /* not measured yet: the whole picture stands in (no hidden flash), re-laid when the measure arrives */
 const fb=fb0||{t:0,b:1,ht:0,l:0,r:1,ar:(im.naturalWidth&&im.naturalHeight)?im.naturalWidth/im.naturalHeight:.33};if(!fb0&&!im.naturalWidth)im.addEventListener("load",()=>kpIdLay(M),{once:true});
 const A=lb-lt,G=typeof KIT_DP_GAP!=="undefined"?Math.max(KIT_DP_GAP.min,KIT_DP_GAP.pct*A):Math.max(14,A*.05);
 const ar=fb.ar||.35,bf=Math.max(.3,fb.b-kitFigTop(fb)),pf=Math.max(bf,fb.b-fb.t);/* body = head top → feet (28.11a); painted = top of the crown / hairpin → feet (the gap is measured on it) */
 const cRef=(typeof BAL==="object"&&BAL.bookFrame&&BAL.bookFrame.cRef)||.131;let Hs=Math.min((A-2*G)/(1+cRef),H*(port?.80:.84));/* KIT 56.4: body = the room of the tallest Hoàng hậu crown, never this face's own crown *//* the standard body height: same for every face on this screen */
 /* ONE body for every face on this screen (KIT 28.11a, 56.4): head top → feet; no per-face shrink and no cap for the widest robe */
 /* KIT 56.4 (owner 18/11 ~07:50Z, step 2 of 56.3): the old per-screen cap that shrank EVERY face for the widest robe (KPID_WR) is gone — never shrink the whole set for outliers; a wide robe / sleeve spreads under the panel, which is drawn on top (z-index 1), and nothing is cut */
 /* KIT 56.7 side layout (the old approved phone card): the column is narrow BY CONSTRUCTION, so the ONE body of this screen is capped so the widest painted figure (KPID_WR = widest painted width / body height, measured .496 over the 420 faces) stands in it whole — the same body for every face, her whole figure beside the panel, never under it */
 if(side)Hs=Math.min(Hs,colW*.98/((typeof BAL==="object"&&BAL.figWideRef)||KPID_WR),M.__kidBody||1e9);
 /* KIT 56.8 (owner 18/11 ~18:30Z): iPad landscape card: the left figure is the SAME size as the figure of the Luan hoi book (BAL.bookFigBody.kv2), not bigger */
 if(!one&&!port&&!side&&BAL.bookFigBody)Hs=Math.min(Hs,BAL.bookFigBody.kv2);
 Hs=Math.max(40,Hs);let ih=Hs/bf,iw=ih*ar;
 const floor=lb-(A-Hs*(1+cRef))/2;/* 32.2b: the painted figure centred between the two lines → gap above the crown = gap under the feet */
 let left=Math.round(colL+kitFullFigX(fb,iw,colW,side?0:colL,colW));const top=Math.round(floor-fb.b*ih);
 /* K-KID-TOPBAR (keeper 26, MAIN-AUDIT-1 B): img.kidfig2 is position:fixed (screen px) but the lines above are in #modal px; since KIT §107 the top bar stays and #modal starts at --ktb (161 px), so the figure stood 161 px too high — on iPad her head under the top bar. Add the modal box offset. */
 left+=Math.round(mr.left);const topS=top+Math.round(mr.top);
 Object.assign(im.style,{left:left+"px",top:topS+"px",bottom:"auto",width:Math.round(iw)+"px",height:Math.round(ih)+"px",objectFit:"fill"});
 im.style.removeProperty("-webkit-mask-image");im.style.removeProperty("mask-image");
 /* review/fig-cutout-code: the HD twin is picked from `sizes` (jfighd kitFigHD); refresh it to the width just set, or a stale smaller
    width left from an earlier layout keeps the 900 px file and the browser upscales her face */
 try{if(typeof kitFigHD==="function")kitFigHD(im)}catch(e){}
 M.dataset.kidcol=colL+","+colR}catch(e){console.error("kpIdLay",e)}}
/* review/newgame-ui (perf budget 22:35Z "one shared Pixi layer, paused when hidden"): while a full-screen scene panel (identity card,
   opening story, title — .modal.kpscene with its painted backdrop) or the Luân hồi deck covers the stage, the stage Pixi layer stops
   (its 60 fps WebGL redraw competed with the face picker's decodes: one page turn waited ~470 ms on the GPU read-back); it restarts when
   the stage shows again. */
function kitStageCovered(){try{const M=$("modal");if($("kroul"))return true;if(!M||M.hidden||!M.classList.contains("kpscene"))return false;const bg=getComputedStyle(M).backgroundImage;return !!bg&&bg!=="none"}catch(e){return false}}
function kitStagePause(){try{if(typeof PX==="undefined"||!PX.app)throw 0;const st0=$("stage");const cov=kitStageCovered()||!!(st0&&!st0.clientHeight)/* lag-play: a 0-px (hidden) stage draws nothing visible */;const t=PX.app.ticker;const soft=!cov&&!!(window.kitUnderCover&&kitUnderCover(st0))/* KIT §106 (review/veil-freeze): any other veil over the stage: the layer HOLDS its last frame (canvas stays visible, nothing redraws under the veil) */;if(cov&&t.started){t.stop();PX.app.canvas.style.visibility="hidden"}else if(soft){if(t.started)t.stop();if(PX.app.canvas.style.visibility)PX.app.canvas.style.visibility=""}else if(!cov&&!t.started&&!document.hidden){PX.app.canvas.style.visibility="";t.start()}}catch(e){}
 try{if(typeof KFX!=="undefined"&&KFX.app){const t=KFX.app.ticker;if(kitStageCovered()){if(t.started){t.stop();KFX.__kpause=1}}else if(KFX.__kpause){KFX.__kpause=0;if(typeof kfWake==="function")kfWake()}}}catch(e){}}
(function(){let q=0;const kick=()=>{if(!q)q=requestAnimationFrame(()=>{q=0;kitStagePause()})};const go=()=>{const M=$("modal");if(!M||!document.body)return setTimeout(go,300);
 new MutationObserver(kick).observe(M,{attributes:true,attributeFilter:["class","hidden"]});new MutationObserver(kick).observe(document.body,{childList:true});setInterval(kitStagePause,1500)};go()})();
(function(){const c0=closeModal;if(typeof c0!=="function")return;closeModal=function(){const r=c0.apply(this,arguments);try{const M=$("modal");if(M&&!M.classList.contains("kpscene")){const im=M.querySelector(":scope > img.kidfig2");if(im)im.remove();M.classList.remove("kpfig");const d=M.querySelector(".dlg");if(d&&!(Q[0]&&Q[0].nl)){d.style.removeProperty("width");d.style.removeProperty("max-width")}}}catch(e){}return r}})();
(function(){const b0=kpBuild;kpBuild=function(M,m){try{if(!(m&&m.nl)){const d=M.querySelector(".dlg");if(d){d.style.removeProperty("width");d.style.removeProperty("max-width")}M.__kidWant="";/* menu-panel (owner 21/11): the identity card sets --kpw inline on #modal (kpIdLay); no later panel may inherit that narrow width */M.style.removeProperty("--kpw");M.classList.remove("kpside")}}catch(e){}b0.apply(this,arguments);try{if(!(m&&m.nl)){const im=M.querySelector(":scope > img.kidfig2");if(im)im.remove();M.classList.remove("kpfig")}}catch(e){}}})();
(function(){const b0=kpBuild;kpBuild=function(M,m){b0.apply(this,arguments);try{if(kpIsScene(m)){const t=$("rtoast");if(t)t.classList.remove("on")}}catch(e){}}})();
/* ---- 4. status grouped by purpose ---- */
const KH_GRP=[["Tư chất",["sac","tai","tamco","duc","mat","srk","merit"]],["Nhân tâm",["th","hh","maid","tin","chu"]],["Ân sủng",["con","dem","an","aw","nt"]],["Thời gian",["buoi","lot","bl","wage","date"]]];
function khGroup(el){const hcs=[...el.querySelectorAll(":scope > .hc")];if(!hcs.length)return;const used=new Set();const cols=[];
 for(const [h,keys] of KH_GRP){const L=hcs.filter(b=>keys.includes(b.dataset.hx));L.forEach(b=>used.add(b));if(L.length)cols.push([h,L])}
 const rest=hcs.filter(b=>!used.has(b));if(rest.length)cols.push(["Tình trạng",rest]);
 const wrap=document.createElement("div");wrap.className="khg";for(const [h,L] of cols){const c=document.createElement("div");c.className="khc";c.innerHTML=`<b class="khh">${h}</b>`;L.forEach(b=>c.appendChild(b));wrap.appendChild(c)}
 const pulse=el.querySelector(":scope > .h2pulse");el.insertBefore(wrap,pulse||null)}
function khStage(){try{let o=document.getElementById("kstat");const st=$("stage"),el=$("hud2");if(!st||!el)return;const col=el.classList.contains("col");
 if(!col||!S||S.dead||(typeof isSrv==="function"&&isSrv())){if(o)o.remove();return}
 const keys=[["sac","Sắc",(window.sacShow?sacShow(S):S.sac)],["tai","Tài",S.tai],["tamco","Tâm cơ",S.tamco],["duc","Đức",S.duc],["mat","Tai mắt",S.mat]];
 if(!o){o=document.createElement("div");o.id="kstat";o.className="kstat";st.appendChild(o)}
 o.innerHTML=`<b class="khh">Tư chất</b>`+keys.map(([k,l,v])=>`<button class="kst" data-hx="${k}">${kitGloss?kitGloss(l):l}<b>${v}</b></button>`).join("");
 o.onclick=e=>{const b=e.target.closest(".kst");if(!b)return;e.stopPropagation();const hb=el.querySelector(`.hc[data-hx="${b.dataset.hx}"]`);if(hb){el.classList.remove("col");hb.click();el.classList.add("col")}};
 o.style.visibility="hidden";o.classList.remove("kright");try{const t=st.querySelector(".stop");const tr=t&&t.getBoundingClientRect(),sr=st.getBoundingClientRect();o.style.setProperty("--kstt",Math.max(8,Math.round((tr?tr.bottom:sr.top+44)-sr.top+6))+"px")}catch(e){}
 requestAnimationFrame(()=>{try{const figs=kitFigRects();const fits=()=>{const r=o.getBoundingClientRect(),s=st.getBoundingClientRect();if(r.bottom>s.bottom-8||r.right>s.right)return false;return !figs.some(f=>Math.min(f.right,r.right)-Math.max(f.left,r.left)>0&&Math.min(f.bottom,r.bottom)-Math.max(f.top,r.top)>0)};
  if(fits()){o.style.visibility="";return}o.classList.add("kright");if(fits()){o.style.visibility="";return}o.style.visibility="hidden";o.classList.remove("kright")}catch(e){}})}catch(e){}}
/* the visible body of every figure on the stage (opaque box of fig art when known by j59, else the element box) */
function kitFigRects(){const st=$("stage");if(!st)return[];const out=[];st.querySelectorAll("#mefig, #tokens .tok img.figimg, #tokens .tok:not(.fig) .md").forEach(e=>{if(!e.offsetParent&&e.id!=="mefig")return;const r=e.getBoundingClientRect();if(r.width<8||r.height<8)return;
  let bb=null;try{bb=window.J59BB&&J59BB[e.currentSrc||e.src]}catch(x){}out.push(bb?{left:r.left+r.width*bb.l,right:r.left+r.width*bb.r,top:r.top+r.height*bb.t,bottom:r.top+r.height*bb.b}:{left:r.left,right:r.right,top:r.top,bottom:r.bottom})});return out}
/* expanded status = a SHEET over the lower panel (never over the stage, never shrinking it) */
function khSheet(){try{const el=$("hud2"),g=el&&el.querySelector(".khg");if(!g)return;const P=$("panel")||document.querySelector(".panel");const st=$("stage");if(!P)return;const r=P.getBoundingClientRect(),s=st?st.getBoundingClientRect():{bottom:0};
 const top=Math.max(r.top,s.bottom+4);g.style.setProperty("--shL",Math.round(r.left)+"px");g.style.setProperty("--shT",Math.round(top)+"px");g.style.setProperty("--shW",Math.round(r.width)+"px");g.style.setProperty("--shH",Math.max(140,Math.round(r.bottom-top))+"px")}catch(e){}}
addEventListener("resize",()=>{clearTimeout(window.__khS);window.__khS=setTimeout(khSheet,100)});
(function(){const r0=renderHud2;renderHud2=function(){const r=r0.apply(this,arguments);try{const el=$("hud2");if(el&&!el.classList.contains("col")){khGroup(el);const g=el.querySelector(".khg");if(g){g.insertAdjacentHTML("afterbegin",`<div class="khsh"><b>Tư chất · trạng thái</b><button class="khx h2t" data-h2t="1" aria-label="Thu lại">Thu lại</button></div>`);requestAnimationFrame(khSheet)}}el&&el.classList.toggle("kgrp",!el.classList.contains("col"))}catch(e){}try{khStage()}catch(e){}return r}})();
(function(){if(typeof renderStage!=="function")return;const r0=renderStage;renderStage=function(){const r=r0.apply(this,arguments);try{setTimeout(khStage,60)}catch(e){}return r}})();
addEventListener("resize",()=>{clearTimeout(window.__khT);window.__khT=setTimeout(khStage,120)});
(function(){const st=document.createElement("style");st.id="kit2-css";st.textContent=`
/* selection outline (any picked item: face picker, chosen option): gold ring + pale-gold halo, readable on the cream panel */
:root{--k-sel:#fff3c4;--k-sel-ring:#a8740c}
.ksel,[aria-pressed="true"].kselable{outline:3px solid var(--k-sel-ring)!important;outline-offset:1px;box-shadow:0 0 0 7px var(--k-sel),0 0 14px 4px #a8740c66!important;border-radius:6px}
/* 5 · small rectangular kit frame (consort frame cropped to its body: canvas x 37–513, y 140–770) */
span.md.kmini.kmini{border:0!important;border-radius:2px!important;box-shadow:none!important;background:none!important;overflow:visible!important;position:relative!important;aspect-ratio:476/630;height:auto!important;max-height:none!important;display:inline-grid;place-items:center;animation:none!important;transform:none!important;flex:0 0 auto}
span.md.kmini.kmini.xs{width:22px!important}span.md.kmini.kmini.sm{width:32px!important}
span.md.kmini.kmini>.kmb{position:absolute;left:9.66%;top:11.75%;width:80.67%;height:80.3%;background:var(--kbg,#5a1e16) center/cover;border-radius:1px}
span.md.kmini.kmini>img{position:absolute!important;inset:auto!important;left:9.66%!important;top:18.5%!important;width:80.67%!important;height:73.9%!important;object-fit:cover!important;object-position:50% 0!important;border-radius:0!important}
span.md.kmini.kmini>img[src*="face-"]{top:11.75%!important;height:80.3%!important}
span.md.kmini.kmini>.kmf{position:absolute;inset:0;background:var(--kfr) 50% 34.4%/115.55% 164.6% no-repeat;pointer-events:none;z-index:1}
/* 1 · act art in the consort-card frame, same size as the Phi tần card portrait */
:root{--kaw:150px;--kah:226px}/* kv: dropped @media (max-width:599px) (one page = spread page, KIT §0) */
.kaart{flex:0 0 var(--kaw)!important;width:var(--kaw)!important;height:var(--kah)!important;border-radius:0!important;overflow:visible!important;background:none!important;box-shadow:none!important;margin:0!important}
.cards:has(> button.ka.kart){grid-template-columns:repeat(auto-fill,minmax(min(100%,max(440px,31%)),1fr))!important}
/* kv: dropped @media (max-width:599px) (one page = spread page, KIT §0) */
button.ka.kcard.kart{gap:10px!important;min-height:calc(var(--kah) + 12px)}
button.ka.kcard.kart{border-left:4px solid var(--kcc0,var(--line))!important}
/* 2 · info art beside the body */
.dlg.kpanel .kpb.kpinfo{grid-template-columns:var(--kaw) minmax(0,1fr)!important}
.kpiart{height:var(--kah);align-self:start}
/* kv: dropped @media (max-width:599px) (one page = spread page, KIT §0) */
.kpnow{display:flex;gap:6px;align-items:center;font-size:1rem}.kpnow .kodm{font-size:.9rem}
/* 3 · identity card */
.dlg.kpsc .kpb.kpid{grid-template-columns:clamp(104px,22%,156px) minmax(0,1fr)!important;gap:16px!important;align-items:center}
.dlg.kpsc .kpid .kpsubj .pcp{width:100%!important;max-height:none!important}
.dlg.kpsc .kpid .kpidn{font-size:1.2rem}.dlg.kpsc .kpid .kpidn small{font-size:.86rem}.dlg.kpsc .kpid .kpidt{font-size:.92rem;margin:2px 0 4px}
.dlg.kpsc .kpid .kstgrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin:4px 0 0}
.dlg.kpsc .kpid .kst-tile{flex-direction:row;justify-content:space-between;align-items:baseline;gap:6px;padding:4px 9px}.dlg.kpsc .kpid .kst-tile>.kstv{font-size:.95rem;text-align:right}
.dlg.kpsc .kpid .kst-tile:nth-child(8){grid-column:auto}
/* kv3:.kv1 */:where(.kv1) .modal.kpscene{align-items:flex-end!important;padding:12px 4vw 16px!important}:where(.kv1) .modal.kpscene .dlg.kpsc{max-width:min(var(--kszW-L),100%)!important}
/* kv3:.kv1 */:where(.kv1) .dlg.kpsc .kpb.kpid{grid-template-columns:104px minmax(0,1fr)!important;gap:10px!important}:where(.kv1) .dlg.kpsc .kpid .kpidn{font-size:1.02rem}:where(.kv1) .dlg.kpsc .kpid .kpidt{font-size:.84rem}:where(.kv1) .dlg.kpsc .kpid .kstgrid{grid-template-columns:1fr 1fr}:where(.kv1) .dlg.kpsc .kpid .kst-tile{padding:2px 6px}:where(.kv1) .dlg.kpsc .kpid .kst-tile>.kstv{font-size:.84rem}
/* 3b · identity with her standing figure */
.modal.kpscene.kpfig>img.kidfig2{position:fixed;z-index:0;pointer-events:none;object-fit:contain;object-position:50% 100%;bottom:0;left:2vw;width:42vw;height:calc(94*var(--kvh,1dvh));filter:url(#kfa) drop-shadow(0 6px 18px #0006)}
.modal.kpscene.kpfig>.dlg{position:relative;z-index:1}
.modal.kpscene.kpfig{justify-content:flex-end!important;align-items:center!important;padding:12px 2.5vw!important}
.modal.kpscene.kpfig .dlg.kpsc{max-width:min(560px,54vw)!important}
.dlg.kpsc .kpid.kpidf{grid-template-columns:1fr!important}.dlg.kpsc .kpid.kpidf>.kpsubj{display:none}

/* kv3:.kv1 */:where(.kv1) .modal.kpscene.kpfig{justify-content:center!important;align-items:flex-end!important;padding:8px!important}:where(.kv1) .modal.kpscene.kpfig .dlg.kpsc{max-width:100%!important}
 :where(.kv1) .modal.kpscene.kpfig>img.kidfig2{top:6px;bottom:auto;left:0;width:100vw;height:var(--kidh,calc(40*var(--kvh,1dvh)))}
/* KIT 56.7: one page wide enough for a column + a panel (Fold 755x1000): figure LEFT, one long vertical panel RIGHT (the old approved phone layout, owner 18/11) */
.modal.kpscene.kpfig.kpside{--kpw:min(560px,calc(100% - 16px - 12px - 140px));--kph:calc(100% - 16px);justify-content:flex-end!important;align-items:center!important;padding:8px!important}
.modal.kpscene.kpfig.kpside .dlg.kpsc{max-width:var(--kpw)!important}
/* KIT 56.10 (owner 18/11 ~20:55Z via MAIN, LAW 10): the card's panel takes the free height — spread: the whole screen height (not 70 %), so the stats fit without «Kéo xuống»; narrow side panel: the stat tiles are LONG ROWS (label left, value right, one per row), never wrapped in a 4-column grid */
:where(.kv2) .modal.kpscene.kpfig{--kph:calc(100% - 24px)}
.modal.kpscene.kpfig.kpside .dlg.kpsc .kpid.kpidf .kstgrid{grid-template-columns:minmax(0,1fr)}.modal.kpscene.kpfig.kpside .dlg.kpsc .kpid.kpidf .kst-tile{flex-direction:row;align-items:baseline;justify-content:space-between;gap:8px}.modal.kpscene.kpfig.kpside .dlg.kpsc .kpid.kpidf .kst-tile>.kstv{text-align:right}
 :where(.kv1) .dlg.kpsc .kpid.kpidf .kstgrid{grid-template-columns:repeat(4,minmax(0,1fr))}:where(.kv1) .dlg.kpsc .kpid.kpidf .kst-tile{flex-direction:column;align-items:flex-start;justify-content:flex-start;gap:0}:where(.kv1) .dlg.kpsc .kpid.kpidf .kst-tile>.kstv{text-align:left}
/* 4 · status grouped by purpose */
#hud2.kgrp{flex-wrap:wrap}
#hud2 .khg{position:fixed;z-index:40;left:var(--shL,8px);top:var(--shT,calc(40*var(--kvh,1vh)));width:var(--shW,calc(100vw - 16px));max-height:var(--shH,calc(50*var(--kvh,1vh)));overflow:auto;box-sizing:border-box;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));align-content:start;gap:6px 10px;padding:8px;background:var(--k-card,#fffaf0);border:1px solid var(--gold);border-radius:10px;box-shadow:0 8px 28px #3a201055}
#hud2 .khsh{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;font-family:var(--display);color:var(--gold);border-bottom:1px solid var(--k-hair);padding-bottom:4px}
#hud2 .khsh .khx{min-height:32px;padding:2px 12px;border:1px solid var(--line);border-radius:6px;background:var(--k-card,#fffaf0);font:inherit;font-size:.8rem;color:var(--ink);cursor:pointer}
#hud2 .khc{display:flex;flex-direction:column;gap:2px;min-width:0;padding:4px 6px;border:1px solid var(--k-hair);border-radius:8px;background:#fffdf8}
#hud2 .khc .hc[data-hx="date"]{display:none!important}
#hud2 .khc .hc{display:grid!important;grid-template-columns:auto minmax(0,1fr) auto;justify-items:start;align-items:center;column-gap:5px;border:0!important;background:none!important;padding:1px 0!important;min-height:var(--k3rowh,44px)!important;border-radius:0!important;text-align:left;white-space:normal;font-size:.76rem}/* KIT 56.28: same kit row height as .ksh .k3r */
#hud2 .khc .hc+.hc{border-top:1px dotted var(--k-hair)!important}
#hud2 .khc .hc>b,#hud2 .khc .hc>.kodm{grid-column:3;justify-self:end;text-align:right;white-space:normal}
.stop .scene-t,.stop .scene-t *{white-space:normal!important;overflow-wrap:anywhere}#hud2 .khc .hc>img{grid-column:1}
/* stage name tags: one line, never cut, never three lines over a child figure (reviewer 11/14) */
#tokens .tok .tag{white-space:nowrap!important;text-overflow:clip!important;max-width:none!important;width:max-content!important;overflow:visible!important}
/* kv: dropped @media (max-width:599px) (one page = spread page, KIT §0) */
.khh{font-family:var(--display);font-size:.72rem;color:var(--k-lab);letter-spacing:.04em;text-transform:uppercase;padding-bottom:2px;border-bottom:1px solid var(--k-hair)}
/* kv: dropped @media (max-width:899px) (one page = spread page, KIT §0) *//* kv: dropped @media (max-width:599px) (one page = spread page, KIT §0) */
/* Tư chất block on the stage (only where it covers no figure) */
.kstat{position:absolute;left:8px;top:calc(var(--kstt,52px));z-index:3;display:flex;flex-direction:column;gap:1px;padding:5px 8px;min-width:118px;border-radius:8px;background:rgba(255,250,240,.86);border:1px solid var(--k-hair);box-shadow:0 2px 8px #5a3a2030;backdrop-filter:blur(2px)}
.kstat.kright{left:auto;right:8px}
.kstat .kst{display:flex;justify-content:space-between;gap:10px;border:0;background:none;padding:1px 0;font:inherit;font-size:.76rem;color:var(--ink);cursor:pointer;text-align:left}
.kstat .kst b{font-weight:700}
/* kv: dropped @media (max-width:599px) (one page = spread page, KIT §0) */
`;document.head.appendChild(st)})();
/* ---- true outcome words for harm acts (AOUT): death / miscarriage / heir loss computed for the card's target (J78.cardV, or the person being talked to) ---- */
function kitTgt(){try{if(typeof J78==="object"&&J78.cardV)return J78.cardV}catch(e){}try{if(typeof popIdx!=="undefined"&&popIdx!=null){const p=curPeople()[popIdx];return p&&(p.ref||null)}}catch(e){}return null}
(function(){if(typeof AOUT!=="object")return;const base={};const D=(k,f)=>{base[k]=AOUT[k];try{Object.defineProperty(AOUT,k,{configurable:true,enumerable:true,get(){try{const v=kitTgt();const r=f(v);if(r)return r}catch(e){}return base[k]}})}catch(e){}};
 const fail=k=>(base[k]||["",""])[1];
 D("poison",v=>v?[`nàng trúng độc · ${kpDeathWord(kpDeathP("poison",v),"nàng")}`,fail("poison")]:null);
 D("kpoison",v=>{const p=v&&kpDeathP("kpoison",v);return p==null?null:[`con nàng trúng độc · ${kpDeathWord(p,"con nàng")}`,fail("kpoison")]});
 D("pond",v=>v?[`con nàng rơi xuống hồ · ${kpDeathWord(kpDeathP("pond",v),"con nàng")}`,fail("pond")]:null);
 D("kframe",v=>{if(!v||typeof sonsOf!=="function")return null;const k=sonsOf(v).filter(k=>k.age>=BAL.eff.j8.kframeAge).sort((x,y)=>(+y.heir)-(+x.heir))[0];if(!k)return null;
  return[`Hoàng thượng thương ${k.name} ${balSg(-BAL.eff.j8.fondF)}, Danh nàng ${balSg(BAL.eff.j8.kframeDanh)}, nàng bị phạt${k.heir?`, ${k.name} bị phế ngôi Thái tử (Danh nàng thêm ${balSg(-BAL.kid.heirDanh)})`:""}`,fail("kframe")]});
 D("trip",v=>[`nàng vấp ngã: Danh nàng -3${v&&v.preg&&!v.hidden?` · nàng động thai: ${chanceW(BAL.gthai.trip[typeof gtOn==="function"?gtOn(v):0])/* F-ODDS-TYPED: the j9 trip roll (was typed 25) */}`:""}`,fail("trip")]);
 D("pushp",v=>[`nàng rơi xuống hồ sen: Sức nàng -25${v&&v.preg&&!v.hidden?` · nàng sảy thai: ${chanceW(BAL.gthai.pond[typeof gtOn==="function"?gtOn(v):0])/* F-ODDS-TYPED: the j9 pond roll (was typed 60) */}`:""}`,fail("pushp")]);
 if(typeof actLineRaw==="function"){const a0=actLineRaw;actLineRaw=function(k,w,c){let r=a0.apply(this,arguments);try{const CW=typeof caughtW==="function"?caughtW():null;if(CW&&String(r).includes(CW)){/* previews: caught */const v=kitTgt();const t=v&&kaCaughtTxt(v,k);r=String(r).split(CW).join(t||`kèm: bị người của nàng phát giác, nàng nắm ${balAb(BAL.eff.j8.evCaught)} chứng cứ`)}}catch(e){}return r}}})();
/* ---- TAB GROUPS (owner 11/14: 8 bottom tabs): Hậu cung = Phi tần · Giao tình · Phe phái; Mệnh truyện = Mệnh truyện · Việc nhờ · Sổ ghi.
   The game's own tab keys stay (rv, rel, fac, story, nho/quest, log), so every "open the Sổ ghi" link keeps working; the bar shows one button per
   group and the panel gets the kit SUB-TABS (segmented control .ksub); the last sub-tab of each group is remembered. Servant mode keeps its tabs. */
const KG={hc:{keys:["rv","rel","fac"],l:"Hậu cung",s:"Hậu cung"},mt:{keys:["story","nho","quest","req","log"],l:"Mệnh truyện",s:"Mệnh truyện"}};
function kgOf(t){for(const g in KG)if(KG[g].keys.includes(t))return g;return null}
/* maid-8tabs (owner 21/11 ~03:15Z mark #32): every road (cung nữ, tiểu thư ngoài cung) has the SAME groups / sub-tabs as the consort; only death turns them off */
function kgOn(){try{return !(S&&S.dead)}catch(e){return true}}
function kgLast(g){let v=null;try{v=localStorage.getItem("hclh-kg-"+g)}catch(e){}const ks=kgKeys(g);return ks.includes(v)?v:ks[0]}
function kgKeys(g){return KG[g].keys.filter(k=>document.querySelector(`#tabs [data-tab="${k}"]`)&&!(typeof road8Hide==="function"&&road8Hide(k)))}/* jroad8 ROAD8: a key that is not a sub-tab on her road */
function kgLabel(k){const r8=typeof road8Label==="function"?road8Label(k):"";if(r8)return r8;/* jroad8 ROAD8: her road's sub-tab label */const b=document.querySelector(`#tabs [data-tab="${k}"]`);if(!b)return k;return (b.dataset.kl0||b.dataset.l0||b.textContent).trim()}
function kgBar(){const T=$("tabs");if(!T)return;const on=kgOn();
 for(const g in KG){const vis=kgKeys(g);/* every member button of the group: the first one shown on her road is the head, the rest (and keys her road leaves out, jroad8) hide */
  KG[g].keys.forEach(k=>{const i=vis.indexOf(k);const b=T.querySelector(`[data-tab="${k}"]`);if(!b)return;
  if(!on){if(b.dataset.kg){b.textContent=b.dataset.kl0;b.dataset.s=b.dataset.ks0;delete b.dataset.kg}b.classList.remove("kghide");return}
  if(i===0){if(!b.dataset.kg){b.dataset.kl0=b.textContent;b.dataset.ks0=b.dataset.s||"";}b.dataset.kg=g;b.classList.remove("kghide");/* a group head is always shown (a key that was a member of another group before KG changed keeps no stale kghide — review 11/15: Giao tình vanished) */if(b.textContent!==KG[g].l)b.textContent=KG[g].l;if(b.dataset.s!==KG[g].s)b.dataset.s=KG[g].s;const sel=String(kgOf(tab)===g);if(b.getAttribute("aria-selected")!==sel)b.setAttribute("aria-selected",sel);b.classList.toggle("kgon",kgOf(tab)===g)}
  else{b.classList.add("kghide");/* maid-8tabs #34: a member that was a group head before (KG rebuilt by jhc: rv headed Hậu cung) drops its stale head mark — else a tap on it
   (kitCourtOpen: Hoàng hậu / her chủ → rv) ran the head click and opened the group's LAST sub-tab (Cung nhân / Đồng liêu) instead of rv */if(b.dataset.kg){if(b.dataset.kl0!=null)b.textContent=b.dataset.kl0;if(b.dataset.ks0!=null)b.dataset.s=b.dataset.ks0;delete b.dataset.kg}}})}}
function kgSub(){const P=$("panel");if(!P)return;const g=kgOf(tab);let nav=P.querySelector(":scope > .ksub:not(.kpgsub), :scope > .kpbar > .ksub:not(.kpgsub)");if(!g||!kgOn()){if(nav)nav.remove();return}
 try{localStorage.setItem("hclh-kg-"+g,tab)}catch(e){}
 if(kgKeys(g).length<2){if(nav)nav.remove();return}/* one sub-tab only (a road with one member in this group, jroad8): no sub-tab row */
 const html=kgKeys(g).map(k=>`<button class="ksubb${k===tab?" on":""}" role="tab" aria-selected="${k===tab}" data-ksub="${k}">${kgLabel(k)}</button>`).join("");
 if(!nav){nav=document.createElement("nav");nav.className="ksub";nav.setAttribute("role","tablist");P.prepend(nav)}nav.innerHTML=html}
document.addEventListener("click",e=>{const s=e.target.closest&&e.target.closest("[data-ksub]");if(s){e.preventDefault();e.stopPropagation();tab=s.dataset.ksub;render();return}
 const b=e.target.closest&&e.target.closest("#tabs [data-kg]");if(b&&kgOn()){e.preventDefault();e.stopPropagation();const g=b.dataset.kg;tab=kgOf(tab)===g?tab:kgLast(g);try{feedback("page")}catch(x){}render()}},true);
(function(){const r0=renderPanel;renderPanel=function(){const r=r0.apply(this,arguments);try{kgSub()}catch(e){}return r}})();
(function(){const r0=render;render=function(){const r=r0.apply(this,arguments);try{kgBar();kgSub();if(typeof tabsFitR==="function")tabsFitR()/* oi-render: at the end of the render */}catch(e){}return r}})();
(function(){const st=document.createElement("style");st.id="kit2-tabs";st.textContent=`
html body #tabs.tabs button.kghide{display:none!important}
/* SUB-TABS: the ONE segmented control (same look everywhere a tab has sub-tabs) */
.ksub{display:flex;gap:0;margin:0 0 8px;border:1px solid var(--line);border-radius:9px;overflow:hidden;background:var(--k-card2,#f6ead6);position:sticky;top:0;z-index:5;flex:0 0 auto}
.ksubb{flex:1 1 0;min-height:38px;border:0;border-right:1px solid var(--line);background:transparent;font:inherit;font-size:.86rem;font-weight:600;color:var(--dim);padding:6px 8px;cursor:pointer;white-space:nowrap}
.ksubb:last-child{border-right:0}.ksubb.on{background:var(--k-card,#fffaf0);color:var(--gold);box-shadow:inset 0 -3px 0 var(--gold)}
/* kv: dropped @media (max-width:599px) (one page = spread page, KIT §0) */
`;document.head.appendChild(st)})();
/* ---- KIT §21 · SKILL CARD = THE ONE HEAD CARD (owner 11/14; one form since tabs-kit r7, owner 11/15 "tab như trang chữ"):
   every art (Cầm, Kỳ, Thi, Họa, Vũ, Y, Thêu, Nấu…), every Tứ đức course, every Tác phẩm line, the Mệnh truyện chapter / Sắc phong head and
   an empty state are ONE card: small painted picture LEFT (kitSceneArt size "thumb", §28.19), RIGHT: kicker, name + kitSteps (segments + "Bậc l/max";
   tap = the levels when stepsAttr is given), one desc line, tiến bộ bar (or the top name artNm(5)), "Bậc n mở" chip + what it gives; act cards BELOW in a
   grid of act cells, each cell a kpanec (§43 compact acts under 640 px). levels:[text per level] still works: the next level's text becomes the "Bậc n mở" line.
   kitSkillCard({kind, k, name, kicker, level, max, word:"Bậc", prog:[cur,need] | prog:cur+need:n, bar:false, desc, next, levels, acts:[pbtn…], img, stepsAttr, can}) */
function kitSkillArt(kind,k,name){const key=`${kind}-${k}`;const have=(KIT_INFOM.have||[]);const ah=(KIT_ACTS.have||[]);
 /* R11: the môn painting (art-<k> / vir-<k>.webp, on the CDN) is used when the offline set (assets.json) or the CDN index lists it — INFO.json never listed them, so every môn showed the generic «học tập» book (whole family: every kitSkillArt caller). The lookup key is built in parts: the build's cdn() rewrites every literal image path. */
 const rel=["img",key+".webp"].join("/");const own=have.includes(key)||(typeof kitAssetHas==="function"&&kitAssetHas(rel)===true)||(typeof KIT_CDNHAVE!=="undefined"&&KIT_CDNHAVE&&KIT_CDNHAVE.has(rel));
 return own?`img/${key}.webp`:ah.includes("act-cat-hoc-tap")?"img/act-cat-hoc-tap.webp":""}
function kitSteps(l,max,attr,word){max=max||5;word=word||"Bậc";const seg=Array.from({length:max},(_,i)=>`<i class="${i<l?"on":""}"></i>`).join("");
 return `<${attr?"button type=\"button\"":"span"} class="ksteps" ${attr||""} aria-label="${word} ${l} trên ${max}"><span class="kstepd">${seg}</span><b>${word} ${l}/${max}</b></${attr?"button":"span"}>`}
function kitBar(label,cur,need){return `<div class="kskp"><span>${label}</span><span class="kskb"><u style="width:${need?Math.min(100,Math.round(cur/need*100)):0}%"></u></span><b>${kitNeed(cur,need)}</b></div>`}
/* tainghe-info (owner OD 25/11 ~23:48Z «Bấm vào dung nghi thì không ra gì hết … không biết bấm vô cái gì mở ra cái khung này»): the card's info
   opens from ONE visible labelled target = the NAME, drawn as the kit info link (ⓘ + dotted underline, the §kitInfo look of «ⓘ Cách học»).
   o.info (or the old o.stepsAttr) = the attribute that opens it (e.g. data-v85tab="cam"). The «Bậc l/max» steps are never a hidden button. */
function kitSkillName(o){const a=o.info||o.stepsAttr||"";const n=o.name||"";if(!a||!n)return `<b>${n}</b>`;
 return `<button type="button" class="kskn" ${a} aria-label="Xem luật ${kpPlain?kpPlain(n):n}"><i class="kskni" aria-hidden="true">ⓘ</i><b>${n}</b></button>`}
/* kit-need (s3e-display-fix, robot «Công lao 11/10»): ONE rule for every «have/need» text — the have shown never passes its need (a met need reads need/need) */
function kitNeed(cur,need){cur=Math.floor(+cur||0);need=+need||0;return `${need>0?Math.min(cur,need):cur}/${need}`}
/* kitHitGrow(root): see the CSS note «tainghe-info r4». Run debounced on DOM changes + resize. */
function kitHitGrow(root){try{const MIN=44,T=".kgl,.kskn,button.ladi,.khap:not([role=img])";
 const vis=r=>r.width>0&&r.height>0&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth;
 const tg=[...(root||document).querySelectorAll(T)].filter(e=>e.getClientRects().length===1&&vis(e.getBoundingClientRect()));if(!tg.length)return;
 const CT=[...document.querySelectorAll("button,a[href],[role=button],[onclick],input,select,textarea,.pc,.tok,"+T)].map(e=>({e,r:e.getBoundingClientRect()})).filter(o=>vis(o.r));
 for(const e of tg){const r=e.getBoundingClientRect();const ex=Math.max(0,(MIN-r.width)/2),ey=Math.max(0,(MIN-r.height)/2);let t=ey,b=ey,l=ex,rr=ex;
  /* a box it may not leave: the nearest sticky / fixed bar or clip box */
  let lim={l:-1e9,t:-1e9,r:1e9,b:1e9};for(let a=e.parentElement;a&&a!==document.body;a=a.parentElement){const cs=getComputedStyle(a);if(/sticky|fixed/.test(cs.position)||/(hidden|clip|auto|scroll)/.test(cs.overflowX+cs.overflowY)){const q=a.getBoundingClientRect();lim={l:Math.max(lim.l,q.left),t:Math.max(lim.t,q.top),r:Math.min(lim.r,q.right),b:Math.min(lim.b,q.bottom)};if(/sticky|fixed/.test(cs.position))break}}
  /* and the largest box around it that holds NO other tap control (its row, its card head …): growing past it could reach a control later (scroll, re-draw) */
  {const CSEL="button,a[href],[role=button],[onclick],input,select,textarea,.pc,.tok,"+T;let box=null;
   for(let a=e.parentElement;a&&a!==document.body&&a!==document.documentElement;a=a.parentElement){if(a.matches(CSEL)){box=box||{l:r.left,t:r.top,r:r.right,b:r.bottom};break}
    if([...a.querySelectorAll(CSEL)].some(c=>c!==e&&!e.contains(c)&&c.getClientRects().length))break;const q=a.getBoundingClientRect();box={l:q.left,t:q.top,r:q.right,b:q.bottom}}
   if(box)lim={l:Math.max(lim.l,box.l),t:Math.max(lim.t,box.t),r:Math.min(lim.r,box.r),b:Math.min(lim.b,box.b)};else lim={l:r.left,t:r.top,r:r.right,b:r.bottom}}
  t=Math.max(0,Math.min(t,r.top-lim.t));b=Math.max(0,Math.min(b,lim.b-r.bottom));l=Math.max(0,Math.min(l,r.left-lim.l));rr=Math.max(0,Math.min(rr,lim.r-r.right));
  let SB=null;for(let a=e.parentElement;a&&a!==document.body;a=a.parentElement)if(/sticky|fixed/.test(getComputedStyle(a).position)){SB=a;break}/* in a sticky / fixed bar: content passing under the bar is not a neighbour (the bar covers it); growth stays inside the bar (lim) */
  for(const o of CT){if(o.e===e||e.contains(o.e))continue;if(SB&&!SB.contains(o.e)&&!o.e.contains(SB))continue;const q=o.r;
   if(o.e.contains(e)){/* inside a control (a «!» on a card, «ⓘ» in an act button): its whole area is that control */t=b=l=rr=0;break}
   const hx=q.right>r.left-l&&q.left<r.right+rr,vy=q.bottom>r.top-t&&q.top<r.bottom+b;
   if(hx&&q.bottom<=r.top+.5)t=Math.min(t,Math.max(0,r.top-q.bottom-1));if(hx&&q.top>=r.bottom-.5)b=Math.min(b,Math.max(0,q.top-r.bottom-1));
   if(vy&&q.right<=r.left+.5)l=Math.min(l,Math.max(0,r.left-q.right-1));if(vy&&q.left>=r.right-.5)rr=Math.min(rr,Math.max(0,q.left-r.right-1));
   if(!(q.right<=r.left+.5||q.left>=r.right-.5||q.bottom<=r.top+.5||q.top>=r.bottom-.5)){t=b=l=rr=0;break}}
  /* corners: a control diagonal to it that the grown box would reach → pull back the smaller side */
  for(const o of CT){if(o.e===e||e.contains(o.e)||o.e.contains(e))continue;if(SB&&!SB.contains(o.e))continue;const q=o.r;const g={l:r.left-l,t:r.top-t,r:r.right+rr,b:r.bottom+b};
   if(q.right<=g.l||q.left>=g.r||q.bottom<=g.t||q.top>=g.b)continue;
   const dv=q.bottom<=r.top+.5?["t",r.top-q.bottom]:q.top>=r.bottom-.5?["b",q.top-r.bottom]:null,dh=q.right<=r.left+.5?["l",r.left-q.right]:q.left>=r.right-.5?["r",q.left-r.right]:null;
   const cut=dv&&dh?(dv[1]>=dh[1]?dv:dh):dv||dh;if(!cut)continue;const v=Math.max(0,cut[1]-1);/* r5 (KK37): 1 px gap to a neighbour — exact-edge clamps touched it after sub-pixel rounding (LC19 hit-overlap: header «!» took 1 point of the mood bar) */if(cut[0]==="t")t=Math.min(t,v);else if(cut[0]==="b")b=Math.min(b,v);else if(cut[0]==="l")l=Math.min(l,v);else rr=Math.min(rr,v)}
  const f=x=>Math.max(0,Math.floor(x))+"px";const sig=[t,b,l,rr].map(f).join(" ");/* no room at all → the part stays exactly as before (static, no hit layer) */if(sig==="0px 0px 0px 0px"){if(e.dataset.khg!=null){delete e.dataset.khg;["--kht","--khb","--khl","--khr"].forEach(k=>e.style.removeProperty(k))}continue}if(e.dataset.khg===sig)continue;e.dataset.khg=sig;
  e.style.setProperty("--kht",f(t));e.style.setProperty("--khb",f(b));e.style.setProperty("--khl",f(l));e.style.setProperty("--khr",f(rr))}}catch(x){console.error("kitHitGrow",x)}}
window.kitHitGrow=kitHitGrow;
(function(){let tm=0;/* throttle, not debounce: a steady stream of DOM changes (timers, chips) must not starve it */const go=()=>{if(tm)return;tm=setTimeout(()=>{tm=0;kitHitGrow(document)},120)};
 try{new MutationObserver(m=>{const only=x=>x.nodeType===1&&x.classList&&x.classList.contains("kgnb");/* kitInfoOneLine re-draws its row «!» every pass: that alone moves nothing */if(m.some(x=>x.attributeName==="hidden"||(x.type==="childList"&&![...x.addedNodes,...x.removedNodes].every(only))))go()}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden"]})}catch(e){}
 addEventListener("resize",go);addEventListener("scroll",go,true);addEventListener("load",go)})();
function kitSkillCard(o){o=o||{};const l=o.level||0,max=o.max!=null?o.max:((o.levels||[]).length||5);
 const pr=Array.isArray(o.prog)?o.prog:[o.prog||0,o.need||0];const [cur,need]=pr;
 const img=o.img!=null?o.img:(o.k?kitSkillArt(o.kind||"art",o.k,o.name):"");
 const next=o.next!=null?o.next:((o.levels||[])[l]||"");
 const bar=o.bar===false||!max?"":l<max?(need?kitBar(o.barLabel||"Tiến bộ",cur,need):""):`<span class="kchip g">${artNm(5)}</span>`;
 const acts=(o.acts||[]).filter(Boolean);
 /* chapter-card (owner 21/11 marks #26/#27): o.big = the BIG card of the Mệnh truyện sub-tabs: the picture at the big Hành sự act-card size (3:4, --kbw),
   title/steps/o.body (kit rows) in the column right of it. No big picture = the small one, as before. */
 return `<div class="kskill${o.can===false?" kdone":""}${o.big?" kbig":""}" data-skill="${o.kind||"art"}-${o.k||""}"><div class="kskh2">${img?kitSceneArt(img,o.name||"",o.big?{shape:"tall",cap:false,cls:"kbigart"}:{shape:"tall",size:"thumb",cap:false}):""}`+
  `<div class="kskinfo">${o.kicker?`<small class="kskk">${o.kicker}</small>`:""}<div class="kskh">${kitSkillName(o)}${max?kitSteps(l,max,"",o.word):""}</div>${o.desc?`<div class="kskdo">${o.desc}</div>`:""}${bar}`+
  `${max&&l<max&&next?`<span class="kskx"><span class="kchip n">${o.word||"Bậc"} ${l+1} mở</span> ${next}</span>`:""}${o.body||""}</div></div>`+
  `${acts.length?`<div class="kskacts pcb">${acts.map(a=>`<div class="kpanec">${a}</div>`).join("")}</div>`:""}${o.note?`<div class="kpnote">${o.note}</div>`:""}</div>`}
/* KIT §21e kitSkillCell (owner 27/11 ~06:33Z, verbatim in KIT.md §21e; reuses KK24 kit-tntile §21e): ONE square cell per môn = the môn picture + name + bậc
   (kicker word + kitSteps dots «Bậc l/5»); NOTHING else on the tab (no Học / Các lối rows, no bar, no desc). o = a kitSkillCard object; key = data-tnmon.
   The cells sit in a `.kskills.ktn-grid` (law 10: 2 columns on every device; one cell side for the whole Tài nghệ tab = --ktnc, set by the caller from the room
   the tab has so the tallest sub-tab (3 rows) fits without scrolling). Tap → the caller opens ONE kit frame for that môn (kitSkillCard with its acts). */
function kitSkillCell(o,key){o=o||{};const l=o.level||0,max=o.max!=null?o.max:5;const pr=Array.isArray(o.prog)?o.prog:[o.prog||0,o.need||0];const [cur,need]=pr;const img=o.img!=null?o.img:(o.k?kitSkillArt(o.kind||"art",o.k,o.name):"");
 return `<button type="button" class="ktn-cell${o.can===false?" kdone":""}" data-tnmon="${key}" aria-label="${String(o.name||"").replace(/"/g,"&quot;")}">`+
  `${kitSceneArt(img,o.name||"",{shape:"wide",cap:false,cls:"ktnc-art"})}<span class="ktnc-t"><b class="ktnc-n">${o.name||""}</b>`+
  `${max?kitSteps(l,max,"",o.word):""}${max&&l<max&&need?kitBar("Tiến độ",cur,need):""}</span></button>`}/* owner 27/11 ~07:10Z: no rank word (it repeats the bậc); «Bậc n/5» dots + the «Tiến độ» bar with its points */
window.kitSkillCell=kitSkillCell;
/* kitEmpty(title,lines,o) = THE empty state (owner 21/11 "Nhìn cái trang cho nó đỡ trống"; the form of «Ta chưa có con»): the topic's painted picture LEFT
   (o.art = an img path, else kitInfoArt(o.topic||title), else the kit's neutral tile), the title «Ta chưa có …» / «Chưa có …», 2–3 short hint bullets
   (how to get it; `lines` = string | array), optional act cards o.acts (HTML of pbtn). Every tab / sub-tab / panel that can be empty uses it; no other empty frame. */
function kitEmpty(title,lines,o){o=o||{};const ls=(Array.isArray(lines)?lines:[lines]).filter(Boolean);
 const a=o.art!=null?{src:o.art}:(typeof kitInfoArt==="function"?kitInfoArt(o.topic||title):{src:""});
 return `<div class="kempty-w"><div class="kempty${o.noart?" kempty-noart":""}" data-empty="${String(o.topic||title).replace(/[^\wÀ-ỹ ]/g,"").slice(0,40)}">${o.noart?"":`<div class="kempty-art">${kitArtFrame(a&&a.src||"","")}</div>`}<div class="kempty-b"><b class="kempty-t">${title}</b>${ls.length?`<ul class="kempty-l">${ls.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}${o.acts?`<div class="pcb">${o.acts}</div>`:""}</div></div></div>`}
/* kitEmptyTab(title,lines,o,actsHtml) = THE empty-tab layout (owner 21/11 #30): the big kitEmpty card ON TOP, the tab's act card(s) BELOW it (like Thú cưng «Nhờ thái giám…») */
function kitEmptyTab(title,lines,o,acts){return kitEmpty(title,lines,o)+(acts?`<div class="pcb ktacts"><div class="kpanec">${acts}</div></div>`:"")}
(function(){const st=document.createElement("style");st.id="kit2-empty";st.textContent=`
.kempty{display:grid;grid-template-columns:minmax(110px,170px) minmax(0,1fr);gap:12px 16px;align-items:center;padding:12px;margin:4px 0 8px;border:1px solid var(--k-hair,#e6d3ac);border-radius:var(--k-rad,8px);background:var(--k-card,#fffaf0)}
.kempty-art{min-width:0}.kempty-b{min-width:0;display:flex;flex-direction:column;gap:6px}.kempty-t{font-size:1rem;color:var(--k-seal,#9a2c1c)}
.kempty-l{margin:0;padding:0 0 0 1.05em;display:flex;flex-direction:column;gap:4px;font-size:.86rem}.kempty-l li{line-height:1.35}
/* the card is its OWN size host (RV-172 FAIL-1, law 10): .kempty-w is the container, so the narrow switch fires in EVERY host (queue dialog ~312 px, panels, pop-ups), not only where an ancestor happened to be a container */
.kempty-w{container-type:inline-size;display:block;min-width:0}
@container (max-width:420px){.kempty{grid-template-columns:1fr;justify-items:center}.kempty-art{width:min(170px,60%)}.kempty-b{width:100%}}
/* o.noart: the host already shows the topic picture (e.g. the queue dialog's left slot) — text only, one column */
.kempty-noart{grid-template-columns:1fr!important;justify-items:stretch!important}
`;document.head.appendChild(st)})();
(function(){const st=document.createElement("style");st.id="kit2-skill";st.textContent=`
.kskills{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,460px),1fr));gap:10px}
.kskill{display:flex;flex-direction:column;gap:8px;padding:10px;margin:0 0 8px;border:1px solid var(--line);border-radius:var(--k-rad,8px);background:var(--k-card,#fffaf0)}
.kskills>.kskill{margin:0}.kskill.kdone{opacity:.92}
/* chapter-card: the BIG card (kitSkillCard o.big): one picture size for every Mệnh truyện sub-tab = the big Hành sự act-card picture (170 x 227, 3:4) */
:root{--kbw:170px}
.kskill.kbig .kskh2{grid-template-columns:var(--kbw) minmax(0,1fr);gap:12px;align-items:stretch}.kskill.kbig .kskh2:not(:has(>.ksart)){grid-template-columns:minmax(0,1fr)}
.kskill.kbig .ksart.kbigart{width:var(--kbw);height:auto;aspect-ratio:3/4;align-self:start}
.kskill.kbig .kskinfo{gap:6px}.kskill.kbig .kskh b{font-size:1.2rem}.kskill.kbig .kskinfo>.kb{margin:0}
.kskh2{display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px;align-items:start}.kskh2:not(:has(>.ksart)){grid-template-columns:minmax(0,1fr)}
.kskinfo{display:flex;flex-direction:column;gap:5px;min-width:0}.kskk{color:var(--dim);font-size:.78rem}
.kskh{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px 10px}.kskh:has(>b:empty){justify-content:flex-end}.kskh b{font-family:var(--display);font-size:1.05rem;color:var(--gold)}
.kskdo{font-size:.82rem;color:var(--dim);line-height:1.35}.kskx{display:flex;flex-wrap:wrap;align-items:center;gap:4px;font-size:.8rem}
.kskp{display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center;font-size:.78rem;color:var(--k-lab)}.kskp b{color:var(--ink)}
.kskb{height:8px;border-radius:5px;background:#eadfca;overflow:hidden}.kskb u{display:block;height:100%;background:linear-gradient(90deg,#c9a24a,#8f5f0c)}
/* tainghe-info r4 (LC18 tap-size note + LC19/MAIN 150 overlap FAIL of r3): every kit info target (.kgl dotted word / «ⓘ» link, .khap «!», .kskn skill
   name, .ladi link) keeps its look; its HIT area grows toward 44 x 44 px ONLY INTO EMPTY SPACE: kitHitGrow (JS, below) measures the free room on each side
   (never over another tap control, never out of its sticky bar / clip box / the control it sits in) and sets --kht/--khb/--khl/--khr on an invisible ::after.
   :where() = no specificity, so a part already positioned keeps its position. Tests: info-tap-audit.js (hit ≥ 44 or stops at a neighbour/clip),
   hit-overlap-lc19.js (0 overlap, 0 steal). */
:where(.kgl,.kskn,button.ladi,.khap)[data-khg]{position:relative}html.khg-off :where(.kgl,.kskn,button.ladi,.khap)[data-khg]::after{display:none}/* test hook: hit layers off (hit-overlap compares with/without) */
:where(.kgl,.kskn,button.ladi,.khap)[data-khg]::after{content:"";position:absolute;top:calc(-1*var(--kht,0px));bottom:calc(-1*var(--khb,0px));left:calc(-1*var(--khl,0px));right:calc(-1*var(--khr,0px));background:transparent;z-index:1}
.kskn{display:inline-flex;align-items:baseline;gap:.3em;border:0;background:none;padding:2px 0;margin:0;font:inherit;color:var(--gold);cursor:pointer;text-align:left;min-height:32px}.kskn>b{border-bottom:1px dotted currentColor}.kskni{font-style:normal;font-size:.9rem;font-weight:600}
.ksteps{display:inline-flex;align-items:center;gap:6px;border:0;background:none;padding:0;font:inherit;color:inherit;cursor:default}button.ksteps{cursor:pointer}
.kstepd{display:inline-flex;gap:3px}.kstepd i{width:14px;height:8px;border-radius:4px;background:var(--k-hair,#e6d3ac);box-shadow:inset 0 0 0 1px #5a3a2018}.kstepd i.on{background:var(--gold,#b8862b)}
.ksteps b{font-size:.78rem;color:var(--dim);font-weight:600;white-space:nowrap}
.kskacts.pcb{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:8px}.kskacts.pcb{grid-auto-rows:1fr!important}html body .pcb:has(> button.ka){display:grid!important;grid-template-columns:minmax(0,1fr)!important;grid-auto-rows:1fr!important}/* a person panel list that was a flex column: same one-column grid, equal rows */.kskacts.pcb>.kpanec{display:flex;flex-direction:column;min-height:0}.kskacts.pcb>.kpanec>button{flex:1 1 auto}/* KIT §6.3g: one act card per line (was an auto-fit 2-column grid: cards of different heights, tiny pictures) */
/* KIT §21e kitSkillCell: square cells, 2 columns, one side --ktnc (caller), picture fills the top, name + bậc under it; the môn frame (.ktn-pop) = the full skill card + its acts */
.kskills.ktn-grid{display:grid;grid-template-columns:repeat(2,var(--ktnc,minmax(0,1fr)));grid-auto-rows:var(--ktnc,auto);gap:var(--ktng,10px);justify-content:center;align-content:start}
.ktn-cell{all:unset;box-sizing:border-box;display:flex;flex-direction:column;min-width:0;min-height:0;aspect-ratio:1/1;width:100%;cursor:pointer;overflow:hidden;border-radius:var(--k-r,12px);background:var(--k-card,#fffaf0);border:1px solid var(--k-line,#d9c08f);box-shadow:var(--k-sh,0 2px 6px #5a3a2026)}
.ktn-cell:focus-visible{outline:3px solid var(--gold,#b8862b);outline-offset:2px}.ktn-cell:active{filter:brightness(.97)}
.ktn-cell>.ksart.ktnc-art{flex:1 1 auto;min-height:0;width:100%;height:auto;margin:0;border-radius:0;aspect-ratio:auto}.ktn-cell>.ksart.ktnc-art img{width:100%;height:100%;object-fit:cover}
.ktn-cell>.ktnc-t{flex:0 0 auto;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 6px 8px;text-align:center;min-width:0}
.ktnc-n{font-size:1rem;line-height:1.2;color:var(--ink,#3a2614);overflow-wrap:anywhere}.ktnc-k{font-size:.8rem;color:var(--dim)}.ktn-cell .ksteps{justify-content:center}.ktn-cell .kskp{width:100%;box-sizing:border-box;font-size:.8rem;margin:0}
.ktn-cell.kdone{opacity:.85}
.ktn-pop .kskk{display:none}
.dlg:has(.ktn-pop) .k3body>.k3main,.dlg:has(.ktn-pop) .k3body>.kpsubj,.dlg .kpb:has(.ktn-pop)>.kpsubj{display:none!important}.dlg:has(.ktn-pop) .k3right{flex:1 1 100%;width:100%}.dlg .kpb.kphas:has(.ktn-pop){grid-template-columns:minmax(0,1fr)!important}
html body #modal:has(.ktn-pop){--kph:min(calc(100dvh - 24px),920px)}html.kv2 body #modal:has(.ktn-pop){--kpw:min(900px,calc(100vw - 28px))}
.ktn-pop{container-type:inline-size}.ktn-pop .kskacts>.kpanec{min-width:0}.ktn-pop .kskacts>.kpanec>button.ka{width:100%;height:auto;margin:0}/* equal width + height of every act card = KIT §6.2n ONE SET = ONE SIZE (KK56 rule above; R11 one-line interim rule removed) */@container (min-width:600px){.ktn-pop .kskacts.pcb{grid-template-columns:repeat(2,minmax(0,1fr))!important}}/* iPad: 2 columns (MAIN 174 LOOK B PASS), Fold: 1 column */
`;document.head.appendChild(st)})();
/* ---- PERSON STATS (owner 11/14): every consort shows the SAME stat set as the player, as kit tiles: Sủng · Đức · Danh · Sắc · Tài · Tâm cơ.
   A value shows only once known, else "chưa rõ". Hook for the reveal stages (j61/j85 Đức, tai mắt/intel): window.kitStatKnown(v, key) -> true|false.
   Defaults: Sủng = the Kính sự phòng book (S.kf, with when); Danh = known to the whole court; Sắc = seen once met; Đức = ducKnown(v) when present;
   Tài / Tâm cơ / Đức otherwise from S.kstat[v.id][key] (set by any reveal: kitStatReveal(v,key)). */
function kitStatReveal(v,key){try{S.kstat=S.kstat||{};const o=S.kstat[v.id]=S.kstat[v.id]||{};o[key]=wk()}catch(e){}}
function kitStatKnown0(v,key){try{if(window.kitStatKnown&&window.kitStatKnown!==kitStatKnown0){const r=window.kitStatKnown(v,key);if(r!=null)return r}}catch(e){}
 if(key==="danh")return true;if(key==="sac")return typeof kitIsKnown==="function"?kitIsKnown(v):true;if(key==="sung"){try{kn();return !!S.kf[v.id]}catch(e){return false}}
 if(key==="duc"&&typeof ducKnown==="function"){try{if(ducKnown(v))return true}catch(e){}}return !!(S.kstat&&S.kstat[v.id]&&S.kstat[v.id][key]!=null)}
function kitPersonStats(v){const val=k=>{if(!kitStatKnown0(v,k))return["chưa rõ","kunk"];if(k==="sung"){try{const f=S.kf[v.id];return[`${f.s}`,""]}catch(e){}}const n=v[k];if(k==="sac"&&n!=null&&window.sacShow)return[sacShow(v),""];/* KK87 law 1: her and their Sắc read the same way */return[n==null?"chưa rõ":Math.round(n),n==null?"kunk":""]};
 const L=[["Sủng","sung"],["Đức","duc"],["Danh","danh"],["Sắc","sac"],["Tài","tai"],["Tâm cơ","tamco"]].map(([l,k])=>{const [x,c]=val(k);return[l,x,c]});
 return `<div class="kpstats">${kitTiles(L)}</div>`}
(function(){if(typeof rvCard!=="function")return;const r0=rvCard;rvCard=function(v,i){let h=r0.apply(this,arguments);try{if(v&&v.alive)h=h.replace('<div class="pcinfo">',`<div class="pcinfo">${kitPersonStats(v)}`)}catch(e){}return h}})();
(function(){const st=document.createElement("style");st.id="kit2-pstats";st.textContent=`
.kpstats .kstgrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:3px;margin:2px 0 4px}.kpstats .kst-tile{flex-direction:column;align-items:flex-start;gap:0;padding:2px 6px}
.kpstats .kst-tile>.kstv{font-size:.84rem}.kpstats .kst-tile>.kstv.kunk{font-weight:500;font-size:.72rem;color:#9a8a78}
`;document.head.appendChild(st)})();
/* ---- PORTRAIT PICKER (kit component; owner/reviewer 11/14): choose one of N portraits.
   kitPicker({id, title, items:[{k, face, label}], cur, filters:[[key,label]], filter, rows:2, note, onPick(k), onFilter(key)}) -> html.
   Small rectangular kit frames (mdH .kmini: no tassels), whole rows only, pages with ‹ › and "trang 1/4" (no half-cut row, no inner scroll),
   selection = gold ring + check badge (.ksel), radio semantics, arrow keys move, Enter/Space picks. Filter tabs use the sub-tab look (.ksub). */
const KIT_PICK={};
function kitPicker(o){o=o||{};KIT_PICK[o.id]=o;const items=o.items||[];
 const flt=o.filters&&o.filters.length>1?`<nav class="ksub kpkf" role="tablist">${o.filters.map(([k,l])=>`<button type="button" class="ksubb${k===o.filter?" on":""}" data-pkf="${k}" role="tab" aria-selected="${k===o.filter}">${l}</button>`).join("")}</nav>`:"";
 const it=items.map(x=>{const on=x.k===o.cur;return `<button type="button" class="kpki${on?" on ksel":""}" role="radio" aria-checked="${on}" tabindex="${on?0:-1}" data-pk="${x.k}" aria-label="${x.label||x.k}">${mdH(x.face||{},"")}</button>`}).join("");
 return `<div class="kpsec kpick" data-pick="${o.id}" data-rows="${o.rows||2}">${o.title?`<h4 class="kpst">${o.title}</h4>`:""}${flt}<div class="kpkwrap"><button type="button" class="kpkpg" data-pkpg="-1" aria-label="Trang trước">‹</button><div class="kpkgrid" role="radiogroup" aria-label="${o.title||"Chọn"}">${it}</div><button type="button" class="kpkpg" data-pkpg="1" aria-label="Trang sau">›</button></div><div class="kpkpn"></div>${o.note?`<div class="kpnote">${o.note}</div>`:""}</div>`}
function kitPickerLayout(root,keepPage){try{const g=root.querySelector(".kpkgrid");const B=[...g.querySelectorAll(".kpki")];if(!B.length)return;B.forEach(b=>b.hidden=false);
 const cs=getComputedStyle(g);const gap=parseFloat(cs.columnGap)||6;const iw=B[0].getBoundingClientRect().width||58;const cols=Math.max(3,Math.floor((g.clientWidth+gap)/(iw+gap)));const rows=+root.dataset.rows||2;const per=cols*rows;
 const pages=Math.max(1,Math.ceil(B.length/per));let pg=keepPage&&root.dataset.pg!=null?+root.dataset.pg:Math.floor(Math.max(0,B.findIndex(b=>b.classList.contains("on")))/per);pg=Math.min(Math.max(0,pg),pages-1);root.dataset.pg=pg;
 g.style.setProperty("--kpcols",cols);root.__kpc={cols,per,pages,B};kitPickerShow(root,pg)}catch(e){}}
/* review/newgame-ui (owner 15/11 "bấm nút trái phải … lag cực kỳ"): paging never measures the layout again (cols/per kept from the last
   kitPickerLayout); the next page's pictures are decoded BEFORE the swap (≤ 80 ms wait, then swap anyway), and the pages either side are
   decoded in idle time, so a page turn is one class toggle on already-decoded thumbnails (small WebP, kitTn). */
function kitPickerShow(root,pg){const c=root.__kpc;if(!c)return;const {per,pages,B}=c;pg=Math.min(Math.max(0,pg),pages-1);root.dataset.pg=pg;
 B.forEach((b,i)=>{const on=i>=pg*per&&i<(pg+1)*per;if(b.hidden===on)b.hidden=!on});
 const [pv,nx]=root.querySelectorAll(".kpkpg");pv.disabled=pg<=0;nx.disabled=pg>=pages-1;pv.hidden=nx.hidden=pages<2;root.querySelector(".kpkpn").textContent=pages>1?`trang ${pg+1}/${pages}`:"";
 const idle=window.requestIdleCallback||(f=>setTimeout(f,60));idle(()=>{[pg+1,pg-1].forEach(q=>kitPickerDecode(root,q))});try{const o=KIT_PICK[root.dataset.pick];o&&o.onPage&&o.onPage(kitPickerPage(root,pg))}catch(e){}}
function kitPickerPage(root,pg){const c=root.__kpc;if(!c||pg<0||pg>=c.pages)return[];return c.B.slice(pg*c.per,(pg+1)*c.per)}
function kitPickerDecode(root,pg){return Promise.all(kitPickerPage(root,pg).flatMap(b=>[...b.querySelectorAll("img")]).map(im=>im.decode?im.decode().catch(()=>0):0))}
function kitPickerGo(root,pg){const c=root.__kpc;if(!c){root.dataset.pg=pg;kitPickerLayout(root,true);return}pg=Math.min(Math.max(0,pg),c.pages-1);if(pg===+root.dataset.pg)return;
 root.dataset.want=pg;let done=false;const go=()=>{if(done||+root.dataset.want!==pg)return;done=true;kitPickerShow(root,pg)};kitPickerDecode(root,pg).then(go);setTimeout(go,80)}
/* KIT 28.11a kitTn(src): the small pre-sized copy of a face picture (img/tn/<por|fig>-….webp, dev/art/tn_make.py) when img/TN.json lists it,
   else "" — pickers show the thumbnail, the identity card shows the low-res figure at once and swaps in the crisp one when decoded */
let KIT_TN=null;try{fetch("img/TN.json").then(r=>r.ok?r.json():null).then(j=>{if(j&&j.have){KIT_TN=new Set(j.have);try{window.dispatchEvent(new Event("kittn"))}catch(e){}}}).catch(()=>{})}catch(e){}
function kitTn(src){try{if(!KIT_TN||!src)return"";const m=/^(.*\/)(por|fig)-([^/]+)\.webp$/.exec(src);if(!m||!KIT_TN.has(m[3]))return"";return m[1]+"tn/"+m[2]+"-"+m[3]+".webp"}catch(e){return""}}
window.kitTn=kitTn;
function kitPickerInit(scope){(scope||document).querySelectorAll(".kpick").forEach(r=>kitPickerLayout(r,false))}
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest(".kpick [data-pk],.kpick [data-pkpg],.kpick [data-pkf]");if(!t)return;const root=t.closest(".kpick");const o=KIT_PICK[root.dataset.pick]||{};e.preventDefault();e.stopPropagation();
 if(t.dataset.pkpg){kitPickerGo(root,(+root.dataset.pg||0)+(+t.dataset.pkpg));return}
 if(t.dataset.pkf){if(o.onFilter)o.onFilter(t.dataset.pkf);return}
 if(t.dataset.pk&&o.onPick)o.onPick(t.dataset.pk)},true);
document.addEventListener("keydown",e=>{const b=e.target.closest&&e.target.closest(".kpick .kpki");if(!b)return;const V=[...b.parentNode.querySelectorAll(".kpki:not([hidden])")];const i=V.indexOf(b);const cols=+getComputedStyle(b.parentNode).getPropertyValue("--kpcols")||4;
 const d={ArrowRight:1,ArrowLeft:-1,ArrowDown:cols,ArrowUp:-cols}[e.key];if(d==null)return;e.preventDefault();const n=V[Math.min(V.length-1,Math.max(0,i+d))];if(n){V.forEach(x=>x.tabIndex=-1);n.tabIndex=0;n.focus()}});
addEventListener("resize",()=>{clearTimeout(window.__kpkT);window.__kpkT=setTimeout(()=>kitPickerInit(),120)});
(function(){const st=document.createElement("style");st.id="kit2-pick";st.textContent=`
.kpick{display:flex;flex-direction:column;gap:4px;margin:4px 0}
.kpick .kpkf{margin:0 0 2px}
.kpkwrap{display:grid;grid-template-columns:28px minmax(0,1fr) 28px;align-items:center;gap:4px}
.kpkgrid{display:grid;grid-template-columns:repeat(var(--kpcols,6),58px);justify-content:center;gap:6px;padding:6px 2px;border:1px solid var(--k-hair);border-radius:var(--k-rad,8px);background:#fffdf8c8;min-width:0}
.kpki{all:unset;box-sizing:border-box;position:relative;width:58px;display:grid;place-items:center;padding:3px;border-radius:6px;cursor:pointer;-webkit-tap-highlight-color:transparent}
.kpki[hidden]{display:none!important}
.kpki span.md.kmini.kmini{width:52px!important}
.kpki:hover{background:var(--k-card2,#f6ead6)}
.kpki:focus-visible{outline:2px dashed var(--gold);outline-offset:1px}
.kpki.on{background:#fff3c4}
.kpki .kpkck{position:absolute;right:-3px;top:-3px;width:20px;height:20px;border-radius:50%;display:none;place-items:center;font-style:normal;font-size:.8rem;font-weight:800;color:#fff;background:var(--k-sel-ring,#a8740c);box-shadow:0 0 0 2px #fff,0 1px 3px #0006;z-index:3}
.kpki.on .kpkck{display:grid}
.kpkpg{min-height:44px;border:1px solid var(--line);border-radius:6px;background:var(--k-card,#fffaf0);font-size:1.2rem;color:var(--gold);cursor:pointer;padding:0}
.kpkpg:disabled{opacity:.35;cursor:default}.kpkpg[hidden]{visibility:hidden;display:block}
.kpkpn{font-size:.72rem;color:var(--k-lab);text-align:center;min-height:1em}
/* kv: dropped @media (max-width:599px) (one page = spread page, KIT §0) */
`;document.head.appendChild(st)})();
/* ---- compact header on phones (owner 11/14: the stage must keep room): menu · her · Hoàng thượng on one row, the four bars under, status row last ---- */
(function(){const st=document.createElement("style");st.id="kit2-phonehud";st.textContent=`
/* kv3:.kv1 */
 :where(.kv1) header.hud{display:grid!important;grid-template-columns:auto minmax(0,1fr) auto!important;grid-template-areas:"menu me emp" "stats stats stats" "h2 h2 h2"!important;gap:3px 6px!important;padding:5px 6px!important;align-items:center}
 :where(.kv1) header.hud>#menu{grid-area:menu;min-height:34px!important;min-width:34px!important;padding:0 6px!important}
 :where(.kv1) header.hud>.me{grid-area:me;min-width:0}:where(.kv1) header.hud>.me .mi b{font-size:1rem!important}:where(.kv1) header.hud>.me .dt{font-size:.7rem!important;line-height:1.25}
 :where(.kv1) header.hud>.emp{grid-area:emp;padding:2px 6px!important;min-height:0!important;gap:4px!important;max-width:42vw}:where(.kv1) header.hud>.emp b{font-size:.8rem!important}:where(.kv1) header.hud>.emp span#emp-m{font-size:.68rem!important}
 :where(.kv1) header.hud>.emp span.md.kmini.kmini{width:26px!important}
 
 :where(.kv1) header.hud>.hud2{grid-area:h2;margin:0!important;flex-wrap:nowrap!important;overflow-x:auto;gap:4px!important}:where(.kv1) header.hud>.hud2 .hc{font-size:.68rem!important;min-height:26px!important;padding:1px 6px!important;white-space:nowrap}
 :where(.kv1) header.hud>.hud2>.h2t{min-height:26px!important;padding:0 8px!important;font-size:.72rem!important}
 :where(.kv1) .game{grid-template-rows:auto minmax(0,1fr) minmax(0,40%) auto!important}
`;document.head.appendChild(st)})();
/* ---- face strip (pager): only WHOLE faces, never a name cut at the edge; the window follows the chosen person; group labels wrap ---- */
function kitStripFit(){document.querySelectorAll(".pstrip .pfaces").forEach(P=>{try{const F=[...P.querySelectorAll(".pface")];if(!F.length)return;const ST=P.closest(".pstrip");
  /* KIT 49.2c (owner 15/11, review/rel-picker): the ‹ › pager and the N/M count appear ONLY when the faces do not all fit: first measure with them hidden (.kpall), keep that when every face is whole, else show them and measure again */
  const fit=()=>{F.forEach(f=>f.classList.remove("kpfh"));P.querySelectorAll(".pgrp").forEach(g=>g.classList.remove("kpfh"));
  P.scrollLeft=0;const W=P.clientWidth;const w=F.map(f=>f.getBoundingClientRect().width+8);let on=F.findIndex(f=>f.classList.contains("on"));if(on<0)on=0;
  let s=on,e=on,sum=w[on];let turn=0;while(true){const canL=s>0&&sum+w[s-1]<=W,canR=e<F.length-1&&sum+w[e+1]<=W;if(!canL&&!canR)break;if((turn++%2===0&&canR)||!canL){e++;sum+=w[e]}else{s--;sum+=w[s]}}
  F.forEach((f,i)=>{if(i<s||i>e)f.classList.add("kpfh")});const gh=()=>P.querySelectorAll(".pgrp").forEach(g=>g.classList.toggle("kpfh",!g.querySelector(".pface:not(.kpfh)")));gh();
  /* group labels ("Thừa Minh cung") can be wider than their faces: drop the face farthest from the chosen one until nothing is cut (review fold-layout FAIL 3) */
  for(let k=0;k<F.length&&P.scrollWidth>P.clientWidth+1&&e>s;k++){if(e-on>=on-s){F[e].classList.add("kpfh");e--}else{F[s].classList.add("kpfh");s++}gh()}};
  if(ST)ST.classList.add("kpall");fit();if(ST&&F.some(f=>f.classList.contains("kpfh"))){ST.classList.remove("kpall");fit()}}catch(x){}})}
(function(){const r0=renderPanel;renderPanel=function(){const r=r0.apply(this,arguments);try{requestAnimationFrame(kitStripFit)}catch(e){}return r}})();
addEventListener("resize",()=>{clearTimeout(window.__ksfT);window.__ksfT=setTimeout(kitStripFit,120)});
(function(){const st=document.createElement("style");st.id="kit2-strip";st.textContent=`
.pstrip .pfaces{overflow:hidden!important}.pstrip .kpfh{display:none!important}
.pstrip .psep{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;max-width:100%;display:block;line-height:1.15}
.pstrip .pface span{white-space:nowrap!important;overflow:visible!important;text-overflow:clip!important;max-width:none!important}
.pstrip .pgrp{min-width:0}
.pstrip.kpall>.parr,.pstrip.kpall>.pcount{display:none!important}
`;document.head.appendChild(st)})();
/* ---- dilemma options without risk data: the rows come from the option's own outcome branches (go/fail source): every `roll(N)`-guarded
   apply/ap/die becomes "<effect>: <ladder word>" (gain → Được, loss → Kèm), unguarded apply → certain; never an unknown word or "xem ở bước sau" ---- */
function kitBranchFx(src){const out={sure:[],gain:[],risk:[]};const fxOf=t=>{const o={};String(t).replace(/(\w+):(-?\d+)/g,(m,k,v)=>{o[k]=+v;return m});return fmt(o)};
 const re=/if\s*\(\s*roll\(\s*(\d+)\s*\)\s*\)\s*\{?\s*([^;{}]*?)(apply\(\{([^}]*)\}\)|ap\(S,\{([^}]*)\}\)|die\()/g;let m;const seen=new Set();
 while((m=re.exec(src))){const n=+m[1];if(m[3]==="die("){out.risk.push(`chết: ${chanceW(n)}`);continue}const t=fxOf(m[4]||m[5]);if(!t||seen.has(t+n))continue;seen.add(t+n);
  (/-\d/.test(t)&&!/\+\d/.test(t)?out.risk:out.gain).push(`${t}: ${chanceW(n)}`)}
 const flat=src.replace(re,"");String(flat).replace(/(?:^|[;{}]\s*)apply\(\{([^}]*)\}\)/g,(x,b)=>{const t=fxOf(b);if(t)out.sure.push(t);return x});return out}
(function(){const d0=dilLine;dilLine=function(c){try{const x=c.x||"";const src=typeof dilSrc==="function"?dilSrc(c):String(c.go||"")+String(c.fail||"");if(!ODDW.test(x)&&!CHW.test(x)&&/roll\(/.test(src)){const B=kitBranchFx(src);
  if(!B.gain.length&&!B.risk.length&&!B.sure.length){const m=src.match(/roll\(((?:[^()]|\((?:[^()]|\([^()]*\))*\))*)\)/);if(m){let n=null;try{n=Function("return ("+m[1]+")")()}catch(e){n=null}
   if(typeof n==="number"&&isFinite(n))return d0.call(this,Object.assign({},c,{x:`${word(oddsCl(Math.round(n)))}${x?" · thành: "+x:""}`}))}}
  if(B.gain.length||B.risk.length||B.sure.length){const fx=fmt(c.fx||{});return kitParse(["",fx?"tốn: "+fx:"",[x,...B.sure,...B.gain].filter(Boolean).length?"thành: "+[x,...B.sure,...B.gain].filter(Boolean).join(", "):"",B.risk.length?"kèm: "+B.risk.join(", "):""].filter(Boolean).join(" · "))}}}catch(e){}return d0.apply(this,arguments)}})();
/* ---- VEIL (j70 scars): a person whose scarOf(p).veil is set wears the veil over the face in EVERY portrait (tall frame, small frame) and on
   the stage figure. Assets KIT_VEIL.por (covers the portrait image box) and KIT_VEIL.fig
   (placed at the head of the figure's opaque box from j59: top 4–15 % of the visible body height). Missing asset -> nothing drawn. ---- */
/* asset names: set when review/wardrobe lands its pearl-string veil (the old img/veil*.png was rejected by the owner); empty = nothing drawn */
window.KIT_VEIL=window.KIT_VEIL||{por:"",fig:""};
function kitVeiled(p){if(!(window.KIT_VEIL&&(KIT_VEIL.por||KIT_VEIL.fig)))return false;try{if(!p||typeof scarOf!=="function")return false;const s=scarOf(p);return !!(s&&s.veil)}catch(e){return false}}
(function(){if(typeof renderStage!=="function")return;const r0=renderStage;renderStage=function(){const r=r0.apply(this,arguments);try{const ppl=curPeople();document.querySelectorAll("#tokens .tok").forEach(b=>{const p=ppl[+b.dataset.p];const who=p&&(p.ref||null);const old=b.querySelector(".kveilf");
  if(!who||!kitVeiled(who)){if(old)old.remove();return}const fi=b.querySelector("img.figimg");if(!fi||old||!KIT_VEIL.fig)return;const v=document.createElement("img");v.className="kveilf";v.alt="";v.src=KIT_VEIL.fig;v.onerror=()=>v.remove();b.appendChild(v);
  const place=()=>{try{const bb=(window.J59BB&&J59BB[fi.currentSrc||fi.src])||{t:0,b:1,l:0,r:1};const R=fi.getBoundingClientRect(),B=b.getBoundingClientRect();const H=R.height*(bb.b-bb.t),W=R.width*(bb.r-bb.l);
   v.style.cssText=`position:absolute;pointer-events:none;z-index:2;left:${R.left-B.left+R.width*bb.l+W*.3}px;width:${W*.4}px;top:${R.top-B.top+R.height*bb.t+H*.04}px;height:${H*.11}px;object-fit:contain`}catch(e){}};
  if(fi.complete)place();else fi.addEventListener("load",place,{once:true})})}catch(e){}return r}})();
/* ================= KIT 48.3 · kitRankPaint — rank title + name in RANK COLOUR everywhere (owner 15/11, session 8: "Phẩm bậc trong mấy ô
   chọn này chưa theo màu phẩm, màu phẩm xuất hiện mới nơi có tên và phẩm của người.") ==========
   ONE rule: wherever a person's rank / role title stands right before that person's name ("Quý phi Tần Kiều Nguyệt", "Cung nữ thân tín
   Ngọc Lan", "Thường tại <her name>"), the pair is drawn as kitName (§28 / 48.1): title in its rank tone (`kitRankTone`, plain text in framed
   UI, lightened on .modal.night), the name in the person's colour (hers black, .kmy). New code writes `kitName(p)`; text already written as
   plain words by ANY builder (picker rows of every act, cards, dialogs, lists, logs, toasts, popups, co-op) is painted here by one
   MutationObserver pass, the same way kitRelPaint (§11.2) paints relation labels. The words are never changed (textContent stays equal):
   only the matched "title name" run is wrapped. Skipped: anything already a kit name block (.kname .knr .krt .krn .kpsn .pcrk .pcname,
   stage tags .j59t/.j59n, podium plates), [data-vp-skip], [data-norank], form fields, script/style. */
const KIT_RP_TITLES="Hoàng quý phi|Hoàng hậu|Quý phi|Quý nhân|Thường tại|Đáp ứng|Phế phi|Phi|Tần|Thái tử|Hoàng tử|Công chúa|Thái y|Thị vệ|Ma ma|Chưởng sự cô cô|Cô cô|[Cc]ung nữ thân tín|[Cc]ung nữ thô sử|[Cc]ung nữ (?:tam|nhị|nhất) đẳng|[Đđ]ại cung nữ|[Cc]ung nữ|[Tt]iểu thái giám|[Tt]ổng quản thái giám|[Tt]ổng quản|[Tt]hái giám|[Nn]ữ quan|[Nn]hũ mẫu|[Nn]hạc sư|[Hh]ọa sư|[Tt]ể tướng|[Tt]hượng thư|[Tt]hị lang|[Tt]ướng quân|[Cc]ông tử";
const KIT_RP_SKIP=".kname,.knr,.krt,.krn,.kpsn,.pcrk,.pcname,.j59t,.j59n,.kpod-plq,.kbk-pname,[data-vp-skip],[data-norank],[contenteditable]";
let kitRpKey="",kitRpRe=null,kitRpMap=null,kitRpHasKnown=false;lifeStore("kitRpMap name -> person",()=>{kitRpKey="";kitRpRe=null;kitRpMap=null});
function kitRpRx(){const L=typeof kpPeople==="function"?kpPeople():[];const key=L.map(x=>x[0]).join("|");kitRpMap=new Map(L);if(key!==kitRpKey||!kitRpRe){kitRpKey=key;
  const N=L.map(x=>x[0].replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|");
  /* "title name" (m[1], m[2]) or "name (title, …)" (m[3], m[4]: lists such as "Mạnh Bích Dao (Tần, chủ vị)").
     KIT §48.3 (owner 21/11 ~04:33Z, #61): a person NOT in the people list (a story NPC: «Tể tướng Trịnh Thừa Chí») is still ONE unit — "title Capitalised Name (3–4 words: family + 2 given, e.g. Trịnh Thừa Chí; a 2-word «name» is a PLACE: Ma ma Đức Thọ, Thái giám Càn Thanh, Công chúa Cao Ly)" (m[5], m[6]) in the title's colour;
     a court post alone («nhà Tể tướng», Thượng thư, Thị lang, Tướng quân; m[7]) carries its colour too. Known people win (the alternatives are tried in order). */
  const known=L.length?`(?:(${KIT_RP_TITLES}) (${N})|(${N}) \\((${KIT_RP_TITLES})(?=[,;)·])|`:"(?:";
  kitRpRe=kRx(`(?<![\\p{L}])${known}(${KIT_RP_TITLES}) (\\p{Lu}\\p{Ll}+(?: \\p{Lu}\\p{Ll}+){2,3})(?! (?:cung|điện|khố|viện|quốc|phủ|các|lâu|môn|hiên|quán|sảnh)(?![\\p{L}]))|([Tt]ể tướng|[Tt]hượng thư|[Tt]hị lang|[Tt]ướng quân))(?![\\p{L}])`,"gu");
  kitRpHasKnown=!!L.length}
 return kitRpRe}
/* the kit markup for one "title name" pair (= kitName with the text's own title) */
function kitRankNameH(p,title,name){const col=typeof kitPersonCol==="function"?kitPersonCol(p):"#8a7350";const me=typeof S!=="undefined"&&p===S;
 const rt=typeof kitRankTone==="function"?kitRankTone(title,col):"";const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 return `<b class="kname${me?" kmy":""}" style="--rc:${col}"><span class="kti" style="--rt:${rt}">${esc(title)}</span> ${esc(name)}</b>`}
window.kitRankNameH=kitRankNameH;
/* one match → kit html: "title name" = kitRankNameH; "name (title" = the name block + " (" + the title in its tone */
/* palace / country names that can look like a 3-word name (never a person) */
const KIT_RP_PLACES=/(?:Càn Thanh|Càn Ninh|Khôn Ninh|Dưỡng Tâm|Đức Thọ|Tân Giả|Đại Hy|Cao Ly|Ba Tư|Bắc Địch|Thần Vũ|Nội Vụ|Từ Ninh|Thọ Khang|Cảnh Phúc|Chung Túy|Hàm An|Diên Khánh)/;
function kitRpOne(t,n,n2,t2,u,un,ct){if(n){const p=kitRpMap&&kitRpMap.get(n);return p?kitRankNameH(p,t,n):""}if(n2){const p=kitRpMap&&kitRpMap.get(n2);if(!p)return"";
 const col=typeof kitPersonCol==="function"?kitPersonCol(p):"#8a7350";const me=typeof S!=="undefined"&&p===S;
 return `<b class="kname${me?" kmy":""}" style="--rc:${col}">${n2}</b> (<b class="kname" style="--rc:${col}"><span class="kti" style="--rt:${typeof kitRankTone==="function"?kitRankTone(t2,col):""}">${t2}</span></b>`}
 const esc=x=>String(x).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 if(u&&un){if(KIT_RP_PLACES.test(un))return"";const tone=typeof kitRankTone==="function"?kitRankTone(u,"#8a7350"):"";return `<b class="kname" style="--rc:${tone||"#8a7350"}"><span class="kti" style="--rt:${tone}">${esc(u)}</span> ${esc(un)}</b>`}
 if(ct){const tone=typeof kitRankTone==="function"?kitRankTone(ct,"#8a7350"):"";return tone?`<b class="kname" style="--rc:${tone}"><span class="kti" style="--rt:${tone}">${esc(ct)}</span></b>`:""}return""}
/* regex groups -> kitRpOne arguments (the known-people alternatives exist only when the people list is not empty) */
function kitRpArgs(m){return kitRpHasKnown?[m[1],m[2],m[3],m[4],m[5],m[6],m[7]]:[undefined,undefined,undefined,undefined,m[1],m[2],m[3]]}
/* the same on an HTML string (text segments only): every later mention too, BEFORE kpChipify, so a delta chip never eats the end of a name
   ("(Thường tại Bạch Thục Nghi thiện cảm +8)" made the chip "Thục Nghi thiện cảm +8" and left the title plain) */
function kitRankText(h){try{const re=kitRpRx();if(!re||!h)return h;let inK=0;return String(h).split(/(<[^>]+>)/).map(x=>{if(!x)return x;if(x[0]==="<"){if(/^<b class="kname/.test(x))inK=1;else if(inK&&x==="</b>")inK=0;return x}return inK?x:x.replace(re,(...m)=>kitRpOne(...kitRpArgs(m))||m[0])}).join("")}catch(e){return h}}/* text inside an existing unit (.kname) is never wrapped again */
window.kitRankText=kitRankText;
function kitRankPaint(root){try{if(!root||typeof S==="undefined"||!S)return 0;const re=kitRpRx();if(!re)return 0;
 if(root.nodeType===3)root=root.parentElement;if(!root||root.nodeType!==1||!root.isConnected)return 0;if(root.closest(KIT_RP_SKIP))return 0;
 const W=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{/* review/lag-play-2: the cheap name test first; the ancestor walk (closest) only for the few text nodes that hold a name */
  re.lastIndex=0;if(!re.test(n.nodeValue))return NodeFilter.FILTER_REJECT;const p=n.parentElement;
  return !p||/^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION|SELECT|TITLE)$/.test(p.tagName)||p.closest(KIT_RP_SKIP)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});
 const L=[];while(W.nextNode())L.push(W.currentNode);let k=0;
 for(const n of L){const v=n.nodeValue;re.lastIndex=0;let m,last=0;const f=document.createDocumentFragment();
  while((m=re.exec(v))){const h=kitRpOne(...kitRpArgs(m));if(!h)continue;if(m.index>last)f.appendChild(document.createTextNode(v.slice(last,m.index)));
   const t=document.createElement("template");t.innerHTML=h;f.appendChild(t.content);last=m.index+m[0].length;k++}
  if(!last)continue;if(last<v.length)f.appendChild(document.createTextNode(v.slice(last)));n.parentNode.replaceChild(f,n)}
 return k}catch(e){return 0}}
window.kitRankPaint=kitRankPaint;
/* ================= KIT 54.2 · THE INK-BRUSH MARK ✓ / ✗ (owner 11/16 15:00Z 4.5: "no circles around ✗ / ✓; the ✓ used in the game earlier looked nicer, mút mực") =====
   ONE mark everywhere: a bare brush-stroke tick (green) / cross (red) drawn from an SVG mask in the colour of its text (no circle, no box, no chip behind it).
   `kitMark(ok)` → `<span class="kmk y|n"><b>✓|✗</b></span>` (the glyph stays inside, hidden, so textContent / searches / screen readers read the same);
   `kitMarkPaint(root)` (same MutationObserver pass as kitRankPaint) wraps every ✓ / ✗ / ✔ / ✘ character an older builder typed into text.
   Colour: the mark inherits the colour of its row (met = --good, unmet = --bad); inside a neutral line .y / .n force green / red. */
function kitMark(ok){return ok?'<span class="kmk y"><b>✓</b></span>':'<span class="kmk n"><b>✗</b></span>'}
window.kitMark=kitMark;
function kitMarkPaint(root){try{if(!root)return;if(root.nodeType===3)root=root.parentElement;if(!root||root.nodeType!==1||!root.isConnected)return;if(root.closest&&root.closest(".kmk,script,style,textarea,input,option,select,[data-nomark]"))return;
 if(!/[✓✔✗✘]/.test(root.textContent))return;/* play-time budget: most panels carry no mark at all, skip the walk */
 const W=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;return p&&/[✓✔✗✘]/.test(n.nodeValue)&&!p.closest(".kmk,script,style,textarea,input,option,select,title,[data-nomark]")?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
 const L=[];while(W.nextNode())L.push(W.currentNode);
 for(const n of L){const v=n.nodeValue,f=document.createDocumentFragment();let last=0;v.replace(/[✓✔✗✘]/g,(m,i)=>{if(i>last)f.appendChild(document.createTextNode(v.slice(last,i)));const t=document.createElement("template");t.innerHTML=kitMark(m==="✓"||m==="✔");f.appendChild(t.content);last=i+1;return m});
  if(last<v.length)f.appendChild(document.createTextNode(v.slice(last)));n.parentNode.replaceChild(f,n)}}catch(e){}}
window.kitMarkPaint=kitMarkPaint;
(function(){const T="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M1.8 13.4c1.4-1.2 3.6-.8 5 1.2.3.4.6.9.8 1.3C10.4 11.2 15.4 5.4 22.4 2.4c-5.3 4.5-9.3 10.9-11.4 18.5-.4 1.4-2 1.7-2.9.5C6.5 18.2 4 15.7 1.8 13.4z'/%3E%3C/svg%3E\")",X="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M3 3.3c2.7.8 6.2 4.2 9.2 7.9 2.4 3 5.4 7.2 8.8 9.6-3.4-.4-7-3.6-9.8-7C8.3 10.7 5.3 6.6 3 3.3zM21 3.1c-2.8 2.9-5.6 5.8-8.1 9.3-2.4 3.3-5.3 6.2-9.4 8.3 2.5-3.5 4.7-6.7 7-10 2.4-3.4 5.4-6 10.5-7.6z'/%3E%3C/svg%3E\")";const st=document.createElement("style");st.id="kit-mark";
 st.textContent=`.kmk{display:inline-block;width:1.05em;height:1.05em;vertical-align:-.2em;margin:0 .12em 0 0;background:currentColor;-webkit-mask:${T} center/contain no-repeat;mask:${T} center/contain no-repeat;font-style:normal;line-height:1}
.kmk.n{-webkit-mask-image:${X};mask-image:${X}}.kmk>b{display:none}
.kmk.y{color:var(--good,#2d7a52)}.kmk.n{color:var(--bad,#c23b22)}
.g .kmk.y,.ok .kmk.y,.kok .kmk.y,.y .kmk.y{color:inherit}.r .kmk.n,.no .kmk.n,.n .kmk.n{color:inherit}`;document.head.appendChild(st)})();
/* KIT 48.3b (owner 11/16 15:00Z 2.6): inside a TEXT LINE the name wears the SAME rank tone as its title (not a second shade): copy the title's --rt to --rtn on the name block;
   `.kname{color:var(--rtn,…)}`. Her own name (.kmy) and "ngươi" (.kme) keep their ink. Painting captions keep their stage rule (higher-specificity CSS in jk4). */
function kitNameTone(root){try{if(!root||root.nodeType!==1)return;const L=root.matches&&root.matches(".kname")?[root]:[];root.querySelectorAll&&L.push(...root.querySelectorAll(".kname"));
 for(const n of L){if(n.style.getPropertyValue("--rtn")||n.classList.contains("kmy")||n.classList.contains("kme"))continue;const t=n.querySelector(":scope>.kti");const v=t&&t.style.getPropertyValue("--rt");if(v)n.style.setProperty("--rtn",v)}}catch(e){}}
window.kitNameTone=kitNameTone;
(function(){let q=0;const R=new Set();const run=()=>{q=0;const L=[...R].filter(n=>n&&n.isConnected);R.clear();/* review/lag-play-2: a root inside another queued root is walked once */for(const r of L)if(!L.some(m=>m!==r&&m.contains(r))){kitRankPaint(r);kitNameTone(r);kitMarkPaint(r)}};
 const mo=new MutationObserver(ms=>{for(const m of ms){if(m.type==="characterData")R.add(m.target.parentElement);else m.addedNodes.forEach(x=>R.add(x.nodeType===3?x.parentElement:x))}
  if(!q&&R.size)q=requestAnimationFrame(run)});
 const go=()=>{try{mo.observe(document.body,{childList:true,subtree:true,characterData:true})}catch(e){}kitRankPaint(document.body);kitNameTone(document.body);kitMarkPaint(document.body)};
 if(document.body)go();else document.addEventListener("DOMContentLoaded",go)})();
