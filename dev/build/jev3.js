/* ================= jev3: EV-CHOICE3 — every event / dialogue card = ONE flat set of at most 3 (Foreman D, brief dev/handover/briefs/ev-choice3.md) =================
   Laws: START_CORE ★ law 2 (ONE MATTER = ONE FLAT SET ≤3, one button per tier NHẸ · VỪA · NẶNG, never 2–3 buttons inside one tier, look-alikes with the same
   result kind merge, keep every FEATURE) + OD L2897 (owner 30/11 ~02:35Z/~02:40Z: the merged buttons' OUTCOME DETAILS stay as REAL variants of that tier; after the tap
   the game AUTO-PICKS the variant MOST USEFUL TO HER at that moment, never heavier than the tier; the result names the variant; NPCs pick what is best for THEM) + law 3 + law 4.
   Two kinds of card had more than 3 choices (scan dev/test/ev-choice3-scan.js, report dev/handover/reports/ev-choice3.md):
   (A) THE BẠC TWIN «…, không dùng bạc» / «Nhờ người quen lo liệu, không dùng bạc» (jstory twin6 / altOf67 / ALT67: the non-bạc road of THAT tier) sat as a 2nd
       button of the same tier (3 ways + 3 twins = 6 on j7c / j68c / j71c / jworldc / jky / j67 hồi). It is the SAME act with the same result, paid as Sức instead of
       Bạc → it folds into its way's ONE button: the button shows the road that runs for her NOW (bạc or Sức, her own name / cost / odds), the other stays its real
       variant. Pick (ev3Best): the road she can pay; both payable → the better odds, then the lighter cost for her purse (share of her Bạc vs share of her Sức).
       Nothing is deleted: twin6 / altOf67 / twinNpc build exactly as before (index i = stance i for saved cards, bots, co-op; NPCs keep twinNpc, law 1).
       The fold runs where every card is drawn (j3 showModal → ev3Fold), so every family (and every later wrapper that rebuilds m.opts) gets it.
   (B) THE j70 PLOT CARDS (her own life: «Mưu hại» seen / warn, the aftermath «Tra xét», the threat warning j70thr) had 4–9 hand ways. Each becomes ONE flat set
       NHẸ · VỪA · NẶNG (ev3Tier): the button carries the tier's act name, its face = the variant that runs now (its own cost / odds / gain / loss, its name first),
       the result log names the variant. Every way stays as a variant; «Ra lệnh phòng bị» (a door to a 2nd card = a multi-step chain, law 2) leaves these cards
       and stays on the servant row «Phòng bị» (j70 staffHTML) and the threat card's NHẸ variant list is unchanged otherwise.
   BAL.ev3.on = the switch (mutant MUT=ev3off in the scan must FAIL). No number is typed here (law 4): costs / odds are the ways' own. */
/* EV-CHOICE3-2 (RV-D-2 FAIL 1–3): purseCap = the share of her purse above which the auto-pick never takes a bạc road while a non-bạc road of the same
   tier is payable (FOREMAN D ruling under OD L2897 «most useful to her»: usefulness = odds weighed against the share of her purse, not odds alone; law 4) */
BAL.ev3={on:true,max:3,purseCap:.5};
function ev3On(){return !!(BAL.ev3&&BAL.ev3.on)}
const ev3Pl=n=>String(n==null?"":n).replace(/<[^>]*>/g,"").trim();
const EV3_TW=", không dùng bạc",EV3_ALT="Nhờ người quen lo liệu, không dùng bạc";
function ev3IsTwin(c){if(!c||c.__ev3r)return false;const n=ev3Pl(c.n);return !!(c.twin||c.alt67||n===EV3_ALT||n.endsWith(EV3_TW)||ev3IsLater(c))}
/* the «later» roads of a bạc way (jstory (2)): «<way>: nhận lời, lo liệu trong N» (pledge, pl67) and, once pledged, «Để sau, còn lo liệu» — the same way, paid later */
const EV3_PL=/: nhận lời, lo liệu trong /,EV3_LATER="Để sau, còn lo liệu";
function ev3IsLater(c){if(!c)return false;const n=ev3Pl(c.n);return !!(c.pl67||c.ev3later||EV3_PL.test(n)||n===EV3_LATER)}
/* can she pay this road now (its own cost, its own lock) */
/* the Bạc a road takes: its fx, or a price its own go charges (ev3bac: e.g. «Dò la» pays actBac inside runAct) */
function ev3BacOf(c){const f=(c&&c.fx)||{};return Math.max(f.bac<0?-f.bac:0,(c&&c.ev3bac)||0)}
function ev3Can(c){if(!c||c.off||!S)return false;const f=c.fx||{};if(ev3BacOf(c)>(S.bac||0))return false;if(f.suc&&(S.suc||0)+f.suc<0)return false;if(typeof optWeak==="function"&&optWeak(c))return false/* EV-FACE-NUM-4 (RV-D-18 restack): a variant whose sure cost is above a stat she holds (j3 cost gate, law 3) is not payable: the fold shows its payable twin */;return true}
function ev3Od(c){const v=c&&(c.od!=null?c.od:c.p);return typeof v==="number"?v:100}
/* the share of her own purse a road takes (Bạc road vs Sức road): lighter = better for her */
function ev3Load(c){const f=(c&&c.fx)||{};let x=0;const b=ev3BacOf(c);if(b>0)x+=b/Math.max(1,S.bac||0);if(f.suc<0)x+=-f.suc/Math.max(1,S.suc||0);return x}
/* a bạc road that takes more than BAL.ev3.purseCap of her purse, while a payable road without bạc stands in the same tier: never auto-picked */
function ev3Heavy(c,L){const b=ev3BacOf(c);return b>0&&b>(BAL.ev3.purseCap!=null?BAL.ev3.purseCap:1)*Math.max(0,S.bac||0)&&L.some(x=>x!==c&&ev3Can(x)&&!ev3BacOf(x))}
function ev3Ok(c,L){return ev3Can(c)&&!ev3Heavy(c,L)}
function ev3Best(L){const ok=L.filter(c=>ev3Ok(c,L)),P=ok.length?ok:L.filter(ev3Can).length?L.filter(ev3Can):L;let b=P[0];for(const c of P.slice(1)){const d=ev3Od(c)-ev3Od(b);if(d>0||(d===0&&ev3Load(c)<ev3Load(b)))b=c}return b}
/* LAW 2 «a bạc road always has another road of matching tier» (RV-D-2 #1): a tier whose every variant costs Bạc gets the jstory twin of each —
   «…, không dùng bạc»: the SAME act and result, the Bạc paid as Sức by the ONE bạc→Sức rule of THAT tier (twinC / twinSuc: BAL.bacTuan + BAL.altK.sucMax[t]),
   built the way twin6 builds a composed card's twin (the same c6 spec, only the cost changes). A road whose own go charges the Bạc (ev3bac: «Dò la» → runAct spy)
   keeps its act: the Sức is paid instead and the act's own charge is covered, so no Bạc moves (the same as twinNpc does for an NPC). */
function ev3IsBac(c){return ev3BacOf(c)>0}
function ev3Twin(v,t){try{if(!v||!ev3IsBac(v)||typeof twinN!=="function"||typeof twinSuc!=="function")return null;const b=ev3BacOf(v),sc=twinSuc(-b,null,t==null?null:t),nm=ev3Pl(v.n),sp=v.__s;
 let o;if(sp&&typeof ch70==="function"&&!v.ev3bac&&v.go===sp.go0){const x=Object.assign({},sp.s,{c:twinC(sp.s.c||{},null,t==null?null:t)});o=ch70(twinN(nm),x)}
 else{const g0=v.go,fb=v.fx&&v.fx.bac<0?-v.fx.bac:0,cb=v.ev3bac||0;const fx=Object.assign({},v.fx||{});delete fx.bac;fx.suc=(fx.suc||0)-sc;
  o=Object.assign({},v,{n:twinN(nm),fx,ev3bac:0,x:ev3Strip(v.x),
   go:function(){const b0=S.bac||0;if(cb)S.bac=b0+cb;let r;try{r=ev3Mute(cb,()=>g0?g0.apply(this,arguments):undefined)}finally{if(cb&&(S.bac||0)>=b0+cb)S.bac=(S.bac||0)-cb}return r}})}
 o.ev3tw=1;if(t!=null)o.tier=t;return o}catch(e){console.error("ev3Twin",e);return null}}
function ev3Tw(L,t){if(!L.length||!L.every(ev3IsBac))return L;return L.concat(L.map(v=>ev3Twin(v,t)).filter(Boolean))}
/* (re-pick at DRAW, RV-D-2 #2): every tier / fold button keeps its variant list + pick on itself (__ev3r, not saved, not copied); j3 showModal → ev3Fold re-runs the pick
   from her state at the moment the card is drawn — a held card never shows a locked bạc road while a payable one sits in the same button */
function ev3Keep(o,r){try{Object.defineProperty(o,"__ev3r",{value:r,configurable:true,writable:true,enumerable:false})}catch(e){}return o}
function ev3Rebuild(r){try{return r.fold?ev3FoldOut(r.L):ev3Tier(r.name,r.tier,r.L,r.pick,true)}catch(e){console.error("ev3Rebuild",e);return null}}
function ev3Repick(m){if(!m||!Array.isArray(m.opts)||!m.opts.some(o=>o&&o.__ev3r))return false;m.opts=m.opts.map(o=>{if(!o||!o.__ev3r)return o;const n=ev3Rebuild(o.__ev3r);return n||o});return true}
/* the variant that ran is named in the result (OD L2897) */
/* LAW 3 (RV-D-7 #1): a road whose own go charges the Bạc (ev3bac, e.g. «Dò la» → runAct spy) shows that Bạc on its face like an fx.bac road: the button carries
   fx.bac = −ev3bac (the kit's Tốn row and the poor-lock read it; the SAME actBac number, law 4), the «kèm: Bạc -n» line leaves x (never shown twice), and its go
   hands the fx back before the act charges its own price, so she pays exactly once and exactly the n on the face. */
/* LAW 3 after the tap (RV-D-10 #1): the price jev3 COVERS (the ev3Name refund of the fx, the ev3Twin Sức cover) is charged again by the act itself (runAct spy → ap → popNum):
   that charge must not fly a second «Bạc −n» (rich: the fx label already flew) nor a phantom one (twin: Bạc moves 0). ev3Mute lets the act run and swallows ONLY
   its Bạc labels up to the covered n, once; every other label of the act (thiện cảm, Tâm cơ …) flies as before. */
let EV3_MUTE=0;
function ev3Mute(n,fn){if(!(n>0))return fn();const sv=EV3_MUTE;EV3_MUTE=n;try{return fn()}finally{EV3_MUTE=sv}}
(function(){if(typeof popNum!=="function")return;const p0=popNum;popNum=function(k,v,i){if(EV3_MUTE>0&&k==="bac"&&v<0&&-v<=EV3_MUTE){EV3_MUTE-=-v;return}return p0.apply(this,arguments)}})();
function ev3Strip(x){return String(x||"").replace(/(<span class="r">)?Bạc -\d+(<\/span>)?(, )?/g,"").replace(/,? ?<span class="r"><\/span>/g,"").replace(/ · kèm: (?=( · |$))/g,"").replace(/ · $/,"")}
function ev3Name(o,v,tier,vars){const g0=v.go,nm=ev3Pl(v.n).replace(/ · (nhẹ|vừa|nặng)(?: \(mệt\))?$/,"")/* F-LAW2-CURE: the road, not its tier word */;o.ev3={tier:tier==null?null:tier,pick:nm,vars:vars.map(x=>ev3Pl(x.n))};
 const cb=v.fx&&v.fx.bac<0?0:(v.ev3bac||0);if(cb>0){o.fx=Object.assign({},o.fx||{},{bac:-cb});o.x=ev3Strip(o.x);if(o.ev3bac!=null)o.ev3bac=0;o.ev3pay=cb}
 o.go=function(){if(cb>0)S.bac=(S.bac||0)+cb;/* the fx took it: the act takes its own price now */try{if(vars.length>1)log(`<span class="past">Ngươi liệu theo cách: ${nm}.</span>`)}catch(e){}return ev3Mute(cb,()=>g0?g0.apply(this,arguments):undefined)};return o}
/* (A) fold every bạc twin into its way's button (in place: the way's index is kept, the twins after it leave the list) */
function ev3Fold(m){try{if(!ev3On()||!m||!Array.isArray(m.opts))return m;const rp=ev3Repick(m);if(rp&&!m.opts.some(ev3IsTwin)){m.__ev3o=m.opts;return m}if(!rp&&m.__ev3o===m.opts)return m;const O=m.opts;if(!O.some(ev3IsTwin)){let R=O;try{R=ev3Hand(m,O)}catch(e){console.error("ev3Hand",e)}if(R!==O){m.opts=R;m.__ev3n=O.length;try{Object.defineProperty(m,"__ev3src",{value:O,configurable:true,writable:true,enumerable:false})}catch(e){}}m.__ev3o=m.opts;return m}
 const base=O.map(()=>null),twinOf=O.map(()=>[]);const byName={};O.forEach((c,i)=>{if(!ev3IsTwin(c))byName[ev3Pl(c.n)]=i});
 const loose=[];O.forEach((c,i)=>{if(!ev3IsTwin(c))return;let b=c.ev3b!=null&&O[c.ev3b]&&!ev3IsTwin(O[c.ev3b])?c.ev3b:null;const n=ev3Pl(c.n);if(b==null&&n.endsWith(EV3_TW)&&byName[n.slice(0,-EV3_TW.length)]!=null)b=byName[n.slice(0,-EV3_TW.length)];
  if(b==null&&EV3_PL.test(n)){const k=n.split(EV3_PL)[0];if(byName[k]!=null)b=byName[k]}if(b==null&&n===EV3_LATER){try{const P=typeof pl67==="function"?pl67():null;if(P&&P.i!=null&&O[P.i]&&!ev3IsTwin(O[P.i]))b=P.i}catch(e){}}if(b==null){loose.push(i);return}base[i]=b;twinOf[b].push(i)});
 /* an unnamed twin («Nhờ người quen lo liệu…»): the bạc ways in order that have no twin yet */
 const free=O.map((c,i)=>i).filter(i=>!ev3IsTwin(O[i])&&O[i].fx&&O[i].fx.bac<0&&!twinOf[i].some(j=>!ev3IsLater(O[j])));/* a way that has only its pledge still takes its Sức road */loose.forEach((i,k)=>{const b=free[k];if(b!=null){base[i]=b;twinOf[b].push(i)}});
 const out=[];O.forEach((c,i)=>{if(ev3IsTwin(c)&&base[i]!=null)return;if(ev3IsTwin(c)){out.push(c);return}const L=[c].concat(twinOf[i].map(j=>O[j]));if(L.length<2){out.push(c);return}
  /* now-roads first (the way, its Sức twin): the one she can pay, best for her; a «later» road (pledge / để sau) only when no now-road is payable */
  out.push(ev3FoldOut(L))});
 let R=out;try{R=ev3Hand(m,out)}catch(e){console.error("ev3Hand",e)}m.opts=R;m.__ev3o=R;m.__ev3n=O.length;try{Object.defineProperty(m,"__ev3src",{value:O,configurable:true,writable:true,enumerable:false})}catch(e){}}catch(e){console.error("ev3Fold",e)}return m}
function ev3FoldOut(L){const now=L.filter(x=>!ev3IsLater(x)),lat=L.filter(ev3IsLater);const v=now.some(ev3Can)||!lat.length?ev3Best(now.length?now:L):lat[0];return ev3Keep(ev3Name(Object.assign({},v,{twin:0,alt67:0}),v,null,L),{fold:1,L})}
/* (B) one tier button from its real variants: name = the tier's act, face = the variant that runs now */
function ev3Tier(name,tier,vars,pick,kept){let L=(vars||[]).filter(Boolean);if(!L.length)return null;if(!kept)L=ev3Tw(L,tier);let v=null;try{v=pick?pick(L):null}catch(e){v=null}
 /* the hand pick names the best road by the matter; it never hands her a road she cannot pay, nor a heavy bạc road while a payable non-bạc one stands (purseCap) */
 if(!v||!L.includes(v)||!ev3Ok(v,L)){const tw=v&&typeof twinN==="function"&&L.find(x=>x.ev3tw&&ev3Pl(x.n)===ev3Pl(twinN(ev3Pl(v.n))));v=tw&&ev3Ok(tw,L)?tw:ev3Best(L)}
 /* name null = a SPOKEN line (selection answers): the button keeps the line she says (the variant), the tier rides on o.tier */
 const o=name==null?Object.assign({},v,{tier}):Object.assign({},v,{n:name,tier,x:ev3Pl(v.n)===name?v.x:[ev3Pl(v.n),v.x||""].filter(Boolean).join(" · ")});
 /* the kit draws a j67 line (story / PEND cards) before x: the variant's name leads its «thành» there too, so the face names the road that will run (law 3) */
 if(name!=null&&v.j67&&ev3Pl(v.n)!==name){const j=String(v.j67);o.j67=/thành: /.test(j)?j.replace(/thành: /,`thành: ${ev3Pl(v.n)}, `):j+` · thành: ${ev3Pl(v.n)}`}
 /* a hidden-outcome card (KIT 28.6: Tốn + ONE hint row, e.g. Kỳ nguyệt sự cyrep) shows o.hint as its «Thành» row, not x / j67: the variant's name leads the hint too (law 3, OD L2897) */
 if(name!=null&&v.hint&&ev3Pl(v.n)!==name){const h=v.hint,nm=ev3Pl(v.n);o.hint=typeof h==="function"?(lv=>nm+": "+h(lv)):nm+": "+String(h)}return ev3Keep(ev3Name(o,v,tier,L),{name,tier,L,pick})}
/* j70: numeric odds on every way (pick by odds), read from its own p (law 4: the way's own number) */
(function(){if(typeof ch70!=="function")return;const c0=ch70;ch70=function(n,s){const o=c0.apply(this,arguments);try{if(o&&s&&s.p!=null)o.p=oddsCl(Math.round(s.p));/* its spec, for its law-2 twin (ev3Twin) */if(o&&typeof o==="object")Object.defineProperty(o,"__s",{value:{s:s||{},go0:o.go},configurable:true,writable:true,enumerable:false})}catch(e){}return o}})();
(function(){if(typeof optsSeen70!=="function")return;const o0=optsSeen70;optsSeen70=function(p){const O=o0.apply(this,arguments);try{if(!ev3On()||!Array.isArray(O)||(O.length<=BAL.ev3.max&&!O.some(ev3IsBac)))return O;
 const f=re=>O.find(c=>re.test(ev3Pl(c.n)));const de=f(/^Đề phòng:/),th=f(/^Xin Thái hậu che chở/),mk=f(/^Mặc kệ/),dt=f(/^Cho người dò tiếp/),ch=f(/^Chặn từ gốc:/),tg=f(/^Tố giác/),tr=f(/^Lấy kế trả kế/),xk=f(/^Xui khiến/);
 const mine=()=>{try{return j70().pl.filter(x=>x.t==="me"&&!x.end).length}catch(e){return 1}};
 /* NHẸ «Giữ mình»: guard this plot (Đề phòng) · many plots on her → the Thái hậu's shield (3 tuần, every plotter) · nothing she can pay → wait and rest (Sức +) */
 const nhe=ev3Tier("Giữ mình",0,[de,th,mk],L=>mine()>=2&&th&&ev3Can(th)?th:de&&ev3Can(de)?de:th&&ev3Can(th)?th:mk||L[0]);
 /* VỪA «Cho người chặn mưu»: cut it at the root when she can pay and it stands as well as the digging; else dig first (proof + its way) */
 const vua=ev3Tier("Cho người chặn mưu",1,[ch,dt],L=>ch&&ev3Can(ch)&&(!dt||ev3Od(ch)>=ev3Od(dt))?ch:dt&&ev3Can(dt)?dt:ch||dt);
 /* NẶNG «Phản đòn»: accuse now when the proof is enough · tired (no Sức for the trap) and rich → turn her onto another · else the trap */
 const acc=()=>{try{return typeof accOK==="function"&&accOK(S,pa70(p))}catch(e){return false}};
 const nang=ev3Tier("Phản đòn",2,[tg,tr,xk],L=>tg&&acc()&&ev3Od(tg)>=ev3Od(tr||tg)?tg:tr&&!ev3Can(tr)&&xk&&ev3Can(xk)?xk:tr||xk||tg);
 const R=[nhe,vua,nang].filter(Boolean);return R.length?R:O}catch(e){console.error("ev3 seen70",e);return O}}})();
(function(){if(typeof optsAft70!=="function")return;const o0=optsAft70;optsAft70=function(p){const O=o0.apply(this,arguments);try{if(!ev3On()||!Array.isArray(O)||(O.length<=BAL.ev3.max&&!O.some(ev3IsBac)))return O;
 const f=re=>O.find(c=>re.test(ev3Pl(c.n)));const nu=f(/^Nuốt giận/),tx=f(/^Tra xét/),gi=f(/^Giao /),tg=f(/^Tố giác/);
 /* VỪA «Truy kẻ chủ mưu»: the traitor in her palace is known (traced) → hand her over; else trace on */
 const R=[ev3Tier("Nuốt giận, đợi thời",0,[nu]),ev3Tier("Truy kẻ chủ mưu",1,[tx,gi],L=>gi&&p&&p.dig?gi:tx||gi),ev3Tier(tg?ev3Pl(tg.n):"Tố giác",2,[tg])].filter(Boolean);return R.length?R:O}catch(e){console.error("ev3 aft70",e);return O}}})();
(function(){if(typeof thrOpts70!=="function")return;const o0=thrOpts70;thrOpts70=function(v){const O=o0.apply(this,arguments);try{if(!ev3On()||!Array.isArray(O)||(O.length<=BAL.ev3.max&&!O.some(ev3IsBac)))return O;
 /* (the seen card's splice, j70 «the 'seen' dialog also offers…», reads «Xin Thái hậu…» by name from here: the VỪA button keeps that name, so it still finds it) */
 const f=re=>O.find(c=>re.test(ev3Pl(c.n)));const tm=f(/^Tránh mặt/),nh=f(/^Nhờ .* để ý/),th=f(/^Xin Thái hậu che chở/),dl=f(/^Dò la/),tg=f(/^Tố giác/);
 /* «Dò la» pays its Bạc inside runAct spy (actBac, jecon): its price is a Bạc cost for the pick and for law 2 *//* a live price: read again at every re-pick (ev3Repick at draw) */try{if(dl&&typeof actBac==="function")Object.defineProperty(dl,"ev3bac",{get:()=>{try{return actBac("spy",S,v)}catch(e){return 0}},set:()=>{},enumerable:true,configurable:true})}catch(e){}
 /* NHẸ «Giữ mình»: a friend who watches for her (when she has one) · else keep away from her · VỪA «Xin Thái hậu che chở» · NẶNG «Ra đòn trước»: accuse (proof enough) else spy for proof */
 const R=[ev3Tier("Giữ mình",0,[nh,tm],L=>nh||tm),ev3Tier("Xin Thái hậu che chở",1,[th]),ev3Tier("Ra đòn trước",2,[tg,dl],L=>tg&&ev3Can(tg)?tg:dl)].filter(Boolean);return R.length?R:O}catch(e){console.error("ev3 thr70",e);return O}}})();
/* j67 hồi: the card's ways carry the twin flag and their way's index (opts67 appends ALT67 / altOf67 after the hồi's ways; the hand ALT67 routes have their own names) */
(function(){if(typeof PEND==="undefined"||!PEND.j67)return;const p0=PEND.j67;PEND.j67=function(p){const d=p0.apply(this,arguments);try{if(!d||!Array.isArray(d.o)||typeof opts67!=="function")return d;const A=th67(p.t);if(!A)return d;const b=beatDef67(A,p.b);if(!b)return d;const O=opts67(A,b);if(O.length!==d.o.length)return d;
 const silver=O.map((o,i)=>i).filter(i=>!O[i].alt67&&O[i].c&&O[i].c.bac<0),alt=O.map((o,i)=>i).filter(i=>O[i].alt67);
 alt.forEach((i,k)=>{d.o[i].alt67=1;const nm=ev3Pl(d.o[i].n);const bn=nm.endsWith(EV3_TW)?silver.find(j=>ev3Pl(d.o[j].n)===nm.slice(0,-EV3_TW.length)):null;d.o[i].ev3b=bn!=null?bn:silver[k]!=null?silver[k]:null});
 d.o.forEach((c,i)=>{if(p.o&&p.o[i]!=null)c.od=p.o[i]})}catch(e){console.error("ev3 j67",e)}return d}})();
/* Kỳ nguyệt sự (jcycle PEND.cyrep, 4 roads): NHẸ Báo đúng ngày · VỪA Báo lùi vài hôm · NẶNG «keep the tablet on the tray» = Báo sớm, nói đã sạch kỳ + Giấu, không báo
   (the same result kind: the lie keeps her tablet; giấu also spreads a «tin vui»). Pick: a pregnancy nobody knows yet (S.pregUnk) → giấu (the rumour comes true); else báo sớm (the better odds). */
(function(){if(typeof PEND==="undefined"||!PEND.cyrep)return;const p0=PEND.cyrep;PEND.cyrep=function(){const d=p0.apply(this,arguments);try{if(!ev3On()||!d||!Array.isArray(d.o)||d.o.length<=BAL.ev3.max)return d;
 const f=re=>d.o.find(c=>re.test(ev3Pl(c.n)));const du=f(/^Báo đúng ngày/),lu=f(/^Báo lùi/),so=f(/^Báo sớm/),gi=f(/^Giấu/);
 const R=[ev3Tier(du?ev3Pl(du.n):"",0,[du]),ev3Tier(lu?ev3Pl(lu.n):"",1,[lu]),ev3Tier("Giữ thẻ bài trên khay",2,[so,gi],L=>gi&&S&&S.preg>0&&S.pregUnk?gi:so||gi)].filter(Boolean);if(R.length)d.o=R}catch(e){console.error("ev3 cyrep",e)}return d}})();
/* Lời đồn hậu sự (jttw PEND.ttw, 4 roads + the ✕ «Để sau»): NHẸ the light road (thỉnh an / chép kinh) ·
   VỪA the bạc road and the Sức road of the same weight (BAL.mort.ttw.road.bac / .sl: same pz / rel / odds) = one button, the lighter for her purse · NẶNG Cáo bệnh */
(function(){if(typeof PEND==="undefined"||!PEND.ttw)return;const p0=PEND.ttw;PEND.ttw=function(){const d=p0.apply(this,arguments);try{if(!ev3On()||!d||!Array.isArray(d.o)||d.o.length<=BAL.ev3.max)return d;
 /* «Để sau» stays the card's ✕ (kitCancelIx: a no-effect close is never a button) */
 const o=d.o.slice();if(o[2]&&o[1])Object.assign(o[2],{twin:1,ev3b:1});const m={opts:o};ev3Fold(m);d.o=m.opts}catch(e){console.error("ev3 ttw",e)}return d}})();
/* TUYỂN TÚ (jselxday): the yard / dorm drama (4 stances benh · hua · hoagiai · ngoai) and the đối đáp / hành xử tests (4 answers) = 3 per card.
   Drama, she looks on: NHẸ Đứng ngoài (ngoai) · VỪA Hòa giải (hoagiai) · NẶNG Lên tiếng = take a side (benh: for the victim · hua: with the bully — the same result kind:
   one side quý her, the other ghét her); the side whose person already likes her more (tie: the victim, Đức). She is the victim: NHẸ Cho qua (cười xòa / nhịn: the bully
   hates her → nhịn) · VỪA Xin ma ma phân xử · NẶNG Đáp thẳng. Tests (answers she SAYS: the button keeps her line): đối đáp NHẸ khiêm / dịu (the one the asker likes more) ·
   VỪA thật · NẶNG mạnh; hành xử NHẸ giữ yên · VỪA nhân / tự xử (the one the asker likes more) · NẶNG cầu người. The asker's liking = selxReactR (the same mark she gets). */
let EV3_SELX=null;
(function(){if(typeof selxCard!=="function")return;const c0=selxCard;selxCard=function(t,h,opts,who){try{const X=EV3_SELX;if(ev3On()&&X&&Array.isArray(opts)&&opts.length>BAL.ev3.max)opts=ev3Selx(X,opts)}catch(e){console.error("ev3 selx",e)}return c0.call(this,t,h,opts,who)}})();
function ev3Selx(X,O){const rk={"+":2,"":1,"−":0};
 if(X.k==="drama"){const [be,hu,ho,ng]=O;const c=X.c||{};const af=v=>{try{return v&&v!==S?aff(v,S):-999}catch(e){return 0}};
  if(X.her)return[ev3Tier(null,0,[ng,hu],()=>af(c.bully)<0?hu:ng),ev3Tier(null,1,[ho]),ev3Tier(null,2,[be])];
  return[ev3Tier(null,0,[ng]),ev3Tier(null,1,[ho]),ev3Tier(null,2,[be,hu],()=>af(c.bully)>af(c.victim)?hu:be)]}
 if(X.k==="test"){const E=X.e&&X.e.options||[];const st=i=>E[i]&&E[i].stance;const at=s=>{const i=E.findIndex(o=>o.stance===s);return i>=0?O[i]:null};
  const like=L=>{let b=L[0],bv=-1;for(const v of L){const i=O.indexOf(v);let r=1;try{r=rk[selxReactR(E[i],X.tok)]}catch(e){}if(r>bv){bv=r;b=v}}return b};
  if(E.some(o=>o.stance==="khiem"))return[ev3Tier(null,0,[at("khiem"),at("dido")],like),ev3Tier(null,1,[at("that")]),ev3Tier(null,2,[at("manh")])].filter(Boolean);
  if(E.some(o=>o.stance==="giuyen"))return[ev3Tier(null,0,[at("giuyen")]),ev3Tier(null,1,[at("nhan"),at("tuxu")],like),ev3Tier(null,2,[at("caunguoi")])].filter(Boolean)}
 return O}
(function(){if(typeof selxDrama==="function"){const d0=selxDrama;selxDrama=function(type,pool,then){const sv=EV3_SELX;const C0=typeof SELX_CUR!=="undefined"?SELX_CUR:null;
  /* the cast is set inside (SELX_CUR) before the card is made: read it lazily */EV3_SELX={k:"drama",get c(){try{return SELX_CUR&&SELX_CUR.c}catch(e){return null}},get her(){try{return !!(SELX_CUR&&SELX_CUR.her)}catch(e){return false}}};
  try{return d0.apply(this,arguments)}finally{EV3_SELX=sv}}}
 if(typeof selxTest==="function"){const t0=selxTest;selxTest=function(k,type,then){const sv=EV3_SELX;const p0=selxTestPick;let pk=null;selxTestPick=function(){const e=p0.apply(this,arguments);pk=e;return e};
  const RY=(()=>{try{return selxRoyals()}catch(e){return[]}})();const ry=RY.find(x=>x[0]===k)||RY[0]||[];EV3_SELX={k:"test",get e(){return pk},tok:ry[2]};
  try{return t0.apply(this,arguments)}finally{EV3_SELX=sv;selxTestPick=p0}}}})();
/* Tân quân lập uy (jreign PEND.rg, the first «Ngươi theo ai?»: three sides + «Đứng ngoài»): NHẸ Đứng ngoài, giữ mình · VỪA Theo Hoàng thượng ·
   NẶNG the side of a power behind the throne = Theo Thái hậu / Theo <Tể tướng> (the same result kind: a patron who shields / funds her, the others watch her):
   her family's side first (rgFam), else the Tể tướng when her purse holds less than his gift (his own w.bac), else the Thái hậu. The button keeps the side's own name. */
(function(){if(typeof PEND==="undefined"||!PEND.rg)return;const p0=PEND.rg;PEND.rg=function(pp){const d=p0.apply(this,arguments);try{if(!ev3On()||!d||!Array.isArray(d.o))return d;const m={opts:d.o};if(ev3Count(m)<=BAL.ev3.max)return d;
 const f=re=>d.o.find(c=>re.test(ev3Pl(c.n)));const ng=f(/^Đứng ngoài/),em=f(/^Theo Hoàng thượng/),th=f(/^Theo Thái hậu/),q=d.o.find(c=>/^Theo /.test(ev3Pl(c.n))&&c!==em&&c!==th);if(!ng||!em||!th||!q)return d;
 const fam0=()=>{try{return rgFam()}catch(e){return null}};const rest=d.o.filter(c=>![ng,em,th,q].includes(c));
 d.o=[ev3Tier(null,0,[ng]),ev3Tier(null,1,[em]),ev3Tier(null,2,[th,q],()=>{const fam=fam0();return fam==="th"?th:fam==="quyen"?q:(S.bac||0)<((q.w&&q.w.bac)||0)?q:th})].concat(rest)}catch(e){console.error("ev3 rg",e)}return d}})();
/* the buttons a card really shows: its options less the one the kit draws as the ✕ (j3 showModal: kitCancelIx) */
function ev3Count(m){if(!m||!Array.isArray(m.opts))return 0;let cx=-1;try{cx=typeof kitCancelIx==="function"?kitCancelIx(m):-1}catch(e){}return m.opts.length-(cx>=0?1:0)}
/* (C) HAND-WRITTEN j68 situations with 4 ways (scan: dev/test/ev-choice3-scan.js, whole EV6 family) — grouped by the same result kind, ONE button per group,
   the variant best for her runs (its own face), the result names it. pid «e68<id>». Each group: [tier, [name regexes], pick(L, m) → variant | null (= ev3Best)]. */
const EV3_HAND={
 /* a sick servant: NHẸ Bắt làm tiếp · VỪA Cho nghỉ, giảm việc · NẶNG chữa cho nàng = Mời thái y (bạc) / Tự sắc thuốc (Sức): the road she can pay, lighter for her purse */
 e68sickServant:[[0,[/^Bắt làm tiếp/]],[1,[/^Cho nghỉ/]],[2,[/^Mời thái y/,/^Tự sắc thuốc/]]],
 /* two maids quarrel: NHẸ Hòa giải · VỪA Phân xử nghiêng về <one> (the two sides = one button: the maid more loyal to her) · NẶNG Phạt cả hai, giữ phép */
 e68maidQuarrel:[[0,[/^Hòa giải/]],[1,[/^Phân xử nghiêng về/],L=>{const lo=c=>{try{const n=ev3Pl(c.n).replace(/^Phân xử nghiêng về /,"");const x=(S.staff||[]).find(z=>z&&z.name===n);return x?x.loyal||0:0}catch(e){return 0}};return L.slice().sort((a,b)=>lo(b)-lo(a))[0]}],[2,[/^Phạt cả hai/]]]};
/* a consort's visit with the tea road (jstip «Pha <trà> mời khách», appended when she holds a tea): the tea is the SAME act as the visit's welcoming way
   (the first way: she receives the guest) → one button; the tea road runs when it stands better (its own odds), else the plain way keeps the tea */
function ev3Hand(m,O){const pid=m&&m.pid;if(!pid||O.length-(ev3Cx(m,O)>=0?1:0)<=BAL.ev3.max)return O;
 const tea=O.findIndex(c=>/^Pha .+ mời khách$/.test(ev3Pl(c.n)));
 if(tea>0&&/^e68/.test(pid)){const a=O[0],b=O[tea];const R=O.slice();R[0]=ev3Tier(null,0,[a,b],L=>ev3Od(b)>ev3Od(a)&&ev3Can(b)?b:a);R.splice(tea,1);return R}
 const G=EV3_HAND[pid];if(!G)return O;const used=new Set(),R=[];
 for(const [t,res,pk] of G){const L=O.filter(c=>!used.has(c)&&res.some(r=>r.test(ev3Pl(c.n))));if(!L.length)continue;L.forEach(c=>used.add(c));R.push(ev3Tier(null,t,L,pk?(X=>pk(X,m)):null))}
 return R.concat(O.filter(c=>!used.has(c)))}
function ev3Cx(m,O){try{return typeof kitCancelIx==="function"?kitCancelIx({opts:O,mustChoose:m&&m.mustChoose}):-1}catch(e){return -1}}
/* ---------- F-LAW2-CURE (FOREMAN F, law 2 ONE FLAT SET, found by F-RV17): the cure family — «Trúng độc» (jface PEND.pzcard), «Chữa vết thương» (j70 PEND.j70scar,
   after jveil's veil road) and «Nổi mẩn» (jrash PEND.rashcard) had 2–3 buttons inside one tier (3 × «· nặng» / 2 × «· nhẹ» + 2 × «· vừa» + 2 × «· nặng» / 2 + 2).
   Each card becomes ONE flat set NHẸ · VỪA · NẶNG through ev3Tier (name null: the button keeps the NAME of the road that runs now, with its own Tốn / Được / Mất / odds,
   law 3; the result log names it «Ngươi liệu theo cách: …», OD L2897). Every road stays a real variant of its tier (keep every FEATURE); the road that runs is picked by
   the SAME function the NPC chooser uses (law 1): pzNang (jface), scarTrRoad / scarCureRoad (j70); rash NẶNG = the bạc thái y unless it is heavy (cureHeavy), else its Sức road.
   NHẸ: «Đeo <mạng>» runs when a veil lies in her chest unworn, else the wait-it-out road; «Tháo / Tìm mạng» stay on Tư trang's veil block (jveil vlInvHTML). Done at PEND
   level, so the Thái y viện page (jfcond FC.docOpts reads mkP(card).o) shows the same ONE button per tier. ---------- */
const EV3_TIER_RE=/ · (nhẹ|vừa|nặng)(?: \(mệt\))?$/;/* j68 evChoice adds « (mệt)» to a Sức road she can hardly pay */
function ev3TierOf(c){const m=ev3Pl(c&&c.n).match(EV3_TIER_RE);return m?({"nhẹ":0,"vừa":1,"nặng":2})[m[1]]:null}
function ev3CureFold(O,pickT){if(!ev3On()||!Array.isArray(O)||!O.length)return O;const T=[[],[],[]],rest=[];
 O.forEach(c=>{if(!c)return;const t=ev3TierOf(c);if(t==null)rest.push(c);else T[t].push(c)});
 const R=[];for(let t=0;t<3;t++){const L=T[t];if(!L.length)continue;if(L.length===1){R.push(L[0]);continue}const pk=pickT[t];R.push(ev3Tier(null,t,L,pk?(X=>pk(X)):null,true)||L[0])}
 return R.concat(rest)}
const ev3Find=(L,re)=>L.find(c=>re.test(ev3Pl(c.n)));
/* NHẸ of the face cards: the veil from her chest when one lies there unworn, else the wait road */
const ev3NheFace=L=>ev3Find(L,/^Đeo /)||ev3Find(L,/^(Để tự|Nằm nghỉ)/)||L[0];
(function(){if(typeof PEND==="undefined")return;
 const wrap=(pid,pickT,prep)=>{const p0=PEND[pid];if(!p0)return;PEND[pid]=function(){const d=p0.apply(this,arguments);try{if(d&&Array.isArray(d.o)){if(prep)prep(d.o);d.o=ev3CureFold(d.o,pickT)}}catch(e){console.error("ev3 cure "+pid,e)}return d}};
 /* jveil's veil road on the wound card has no tier word: it is the card's NHẸ */
 const veilNhe=O=>O.forEach(c=>{const n=ev3Pl(c.n);if(/^(Đeo|Tháo) |^Tìm mạng che mặt$/.test(n)&&ev3TierOf(c)==null)c.n=n+" · nhẹ"});
 wrap("pzcard",[ev3NheFace,null,L=>{const k=typeof pzNang==="function"?pzNang(S):null;return ev3Find(L,{doc:/^Mời thái y/,item:/^Uống thuốc giải/,xin:/^Sang Thái y viện/}[k]||/^Mời thái y/)||L[0]}]);
 wrap("j70scar",[ev3NheFace,L=>ev3Find(L,scarTrRoad(S)==="xin"?/^Sang Thái y viện/:/^Mời thái y/)||L[0],
  L=>ev3Find(L,{ndc:/^Thoa Ngọc dung cao/,buy:/^Mua Ngọc dung cao/,lotus:/^Xin Thái hậu/}[scarCureRoad(S)]||/^Mua Ngọc dung cao/)||L[0]],veilNhe);
 wrap("rashcard",[ev3NheFace,null,L=>ev3Find(L,rashNang(S)==="xin"?/^Sang Thái y viện/:/^Mời thái y/)||L[0]]);
 /* F-LAW2-FAM2: «Điềm gở» (sgAcc) / «Sắp kiệt sức» (kiet): VỪA = the bạc road + its matching road (sgVua, her = NPC); «Mạng che mặt» (vlget): NHẸ «Xin ban», NẶNG «Mua» */
 const sgPick=key=>L=>{const B=key==="kiet"?BAL.kiet.road:BAL.mort.sign.road;const id=sgVua(S,B);return L.find(c=>c.sgr===id)||L[0]};
 wrap("sgAcc",[null,sgPick("acc"),null]);wrap("kiet",[null,sgPick("kiet"),null]);
 wrap("vlget",[L=>L.find(c=>c.vlr===vlAskRoad(S))||L[0],null,L=>L.find(c=>c.vlr===vlBuyRoad(S))||L[0]])})();
