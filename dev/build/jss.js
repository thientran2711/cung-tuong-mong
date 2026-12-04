/* ================= jss: STORY SPINE — ONE MAIN-STORY MISSION A MONTH (worker STORY-SPINE-B, Foreman D; plan dev/handover/reports/story-spine.md
   §2 + Phụ lục B steps 2–6; owner OD 30/11 ~17:00Z «trung bình là phải đâu đó 1 tháng là phải có một cái nhiệm vụ chính truyện một lần»,
   ~17:10Z daily palace life feeds the main line, ~18:00Z/~18:20Z only a FEW key firsts + slow-burn enemies, ~21:15Z GO «build as written») ==========
   A NEW 14-chapter life (jst14) carries S.st.f14.ss. For it (and only for it — older saves keep BAL.arc.trig timing, nothing below runs):
   1 CADENCE  the running chapter's next hồi IS the month's mission «Việc tháng»: one hồi per month (BAL.arc.ss.gap); a chapter's deadline =
              its hồi count + BAL.arc.ss.dlPad months.
   2 MISSION  at month start the hồi opens as a two-person talk (Q item talk:1, kit §102.2): who comes to her, what the matter is, the deadline
              (end of this month) and the 2–3 daily-life WAYS that help. She acts ONCE in the month through the existing «Mệnh truyện» card:
              the hồi's options become ONE flat set Nhẹ · Vừa · Nặng (law 2): options sorted by cost + gain + risk, same-tier look-alikes merged
              into that tier's pool; when the card is dealt the game picks ONE real member of each pool (law 2 «one button, many real results»),
              so Tốn / Được / Mất + odds word are exact before the tap (law 3). A tier with a cost and no gain gets Lợi thế (BAL.arc.ss.coSc).
   3 WAYS     each hồi lists 2–3 daily kinds (night, toilette, arts, gift, spying, plots, friendship, debts owed to her, proof in her chest,
              pregnancy, a maid's service …). The first one she does in the month adds Lợi thế (BAL.arc.ss.waySc, once a month), every one
              done adds odds to this month's mission (BAL.arc.ss.wayOdd) — never a required step, never a chain.
   4 LỠ DỊP   a mission left to month end closes as «Lỡ dịp» (BAL.arc.ss.miss, the hồi's enemy gains missFoe); the story goes on.
   5 NIGHT    while a «xin cho gia tộc» mission is open, the night's «Xin ân · vừa» (j8 night2, E2's one flat set) IS that mission's Vừa member (no new button).
   6 ENEMY    from chapter BAL.arc.ss.emFrom one hồi per chapter is the enemy's move: the chapter's real foe frames her (PEND.vuoan, the one
              Minh oan defence — E2 review/d-evid-door-rv4-e2 makes it one button; LIVE still shows its older roads) and the defence's outcome
              resolves the hồi. The reason (jrtrig rtWhy) is said in the talk.
   7 CH 1–3   chapters 1–3 are three story months (ARC67.ss_m1..3, §2.4: first thỉnh an · first noticed by Hoàng thượng · first night); month 4
              opens the origin road with a family letter (a real «Thư nhà» in the chest). The jtq14 tutorial quests live on as those months' ways.
   HUD chip «Việc tháng» (KIT REQUEST to Foreman B, MAIN 218 21:15Z): this file only gives the data — ssChip() → {t, left, odds, detail};
   the chip is drawn by the kit part when B posts KIT READY (law 9). Numbers: BAL.arc.ss + BAL.arc.fx.ss_m* (jbalarc.js, law 4).
   Tags (step 7): SSK[arc][beat] = "kind:way,way,way" (+"!" = enemy-move candidate) in jssdat.js; untagged hồi are read by ssAuto.
   Co-op: every player's own life (S). Bots: same rules, cards skipped (card67 rule). Off switch for tests: window.SS_ON = false before start. */
(function(){try{
window.SS_ON=window.SS_ON!==false;
const SB=()=>BAL.arc.ss;
window.SSK=window.SSK||{};
function spineOn(){try{return !!(SB().on&&S&&S.st&&S.st.f14&&S.st.f14.ss&&typeof v267==="function"&&v267()&&!S.dead)}catch(e){return false}}
window.spineOn=spineOn;
function SSt(){return S.st.f14.ss}
const srvNow=()=>{try{if(S.origin&&S.origin.k==="cnv")return !(S.srv&&S.srv.risen);return typeof isSrv==="function"&&isSrv()}catch(e){return false}};
/* not yet living in the palace: the home road (jkc), the three selection days (jselxday S.selx2.days) or a selection card still waiting */
/* STORY-SPINE-C (RV-D-8 item 2): «before the palace» = the ONE CORE rankStage (j32): "home" (kc prelude) or "tunu" (a tú nữ whose selection is not
   settled: the 3 days, the one-card selection before its answer, ban hoa); plus the moment before the selection has even begun (it starts when she
   accepts the new life, jkc2 nlAccept → kc2Sel; every origin meets it, kc2SelOn) — so no «Việc tháng» opens before the selection result */
const preSel=()=>{try{return !S.selx&&!S.kc&&!(S.turn>0)&&typeof kc2SelOn==="function"&&kc2SelOn()}catch(e){return false}};
const home=()=>{try{if(typeof f14Home==="function"&&f14Home())return true;if(typeof rankStage==="function"){const st=rankStage(S);if(st==="home"||st==="tunu")return true}
 if(S.selx2&&S.selx2.days)return true;if(preSel())return true;return Q.some(m=>m&&/^(selx|kc2Sel)/.test(m.pid||""))}catch(e){return false}};
window.__ssHome=()=>home();
const plain=h=>String(h==null?"":h).replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
const TIERS=["nhẹ","vừa","nặng"];

/* ---------- the daily-life WAYS (one word list; every kind is a deed or a state the game already has) ---------- */
const WAY={
 dem:{t:"một đêm thị tẩm",tab:"Lật thẻ, thị tẩm"},
 sung:{t:()=>`Sủng từ ${SB().sungW} trở lên`,tab:"Tranh sủng"},
 trang:{t:"điểm trang, dưỡng nhan",tab:"Tranh sủng"},
 nghe:{t:"học hay hiến một môn tài nghệ",tab:"Tài nghệ"},
 qua:{t:"tặng quà đúng người",tab:"Hậu cung"},
 do:{t:"sai người dò la",tab:"Âm mưu"},
 muu:{t:"một mưu sự (vu oan, tố cáo, gài người)",tab:"Âm mưu"},
 giao:{t:"qua lại với một người trong cung",tab:"Hậu cung"},
 an:{t:"có người nợ ân ngươi",tab:"Giao tình"},
 chung:{t:"có chứng cứ thật trong rương",tab:"Chứng cứ"},
 thai:{t:"đang mang long thai",tab:"Có thai"},
 anle:{t:"thỉnh an bề trên",tab:"Thỉnh an"},
 di:{t:"đi một nơi trong cung",tab:"Dư đồ"},
 hau:{t:"làm tròn việc hầu chủ",tab:"Việc hầu"}};
window.SS_WAY=WAY;
const wayT=k=>{const w=WAY[k];return w?(typeof w.t==="function"?w.t():w.t):k};
/* the mission kinds and their default ways (plan §2.3: which daily act feeds which kind of mission) */
const KIND={
 gia:{t:"xin cho gia tộc",w:["dem","giao","thai"]},
 dich:{t:"hạ bệ kẻ thù",w:["muu","do","chung"]},
 do:{t:"dò la",w:["do","giao","qua"]},
 chong:{t:"chống đỡ",w:["chung","an","do"]},
 an:{t:"giữ ân sủng",w:["trang","nghe","dem"]},
 ket:{t:"kết giao",w:["qua","giao","an"]},
 thai:{t:"giữ con",w:["thai","do","giao"]},
 hau:{t:"phận kẻ hầu",w:["hau","giao","trang"]}};
window.SS_KIND=KIND;
/* auto-reading of an untagged hồi (step 7 replaces it family by family with SSK tags) */
function ssAuto(A,bid){const b=beatDef67(A,bid);if(!b)return{k:"an",w:KIND.an.w};let t="";try{t=[typeof b.h==="string"?b.h:"",typeof b.t==="string"?b.t:"",
  (Array.isArray(b.o)?b.o:[]).map(o=>o&&typeof o.n==="string"?o.n:"").join(" ")].join(" ")}catch(e){}
 const N=b.need||[];let k="an";
 if(srvNow())k="hau";
 if(/dò la|tai mắt|nội gián|đọc trộm|thư giả|do thám|dò ý|lén/i.test(t))k="do";
 else if(/hạ bệ|giáng|cấm túc|vạch|tố |tố cáo|vu |hãm|trả thù|báo thù|bẫy|chứng cứ|hại /i.test(t)||(/^(v|v2|foe)$/.test(b.w||"")||/\{v2?\}|\{foe/.test(t))&&!/kết giao|làm lành|giúp|kết nghĩa|nhờ/i.test(t))k="dich";
 else if(N.includes("kid")||N.includes("dau")||/long thai|có thai|hoàng tử|công chúa|đứa bé/i.test(t))k="thai";
 else if(/bên gối|gia tộc|phụ thân|\{dad\}|thư nhà|nhà ngươi|huynh trưởng|cha ngươi|phủ /i.test(t))k="gia";
 else if(/kết giao|đồng minh|nói giúp|nhờ |kết nghĩa|làm lành/i.test(t))k="ket";
 return{k,w:KIND[k].w}}
/* the tag of a hồi: "kind:way,way[!]" in SSK[arc][beat] (road chapters "<road>_<n>" fall back to SSK[road]["<n>.<beat>"]) */
function ssTag(A,bid){try{const a=ARC67[A.a];const T=SSK[A.a]||(a&&a.road&&SSK[a.road]?SSK[a.road]:null);let s=T?(T[bid]||(a&&a.rn?T[a.rn+"."+bid]:null)):null;
  if(typeof s==="string"){const em=/!$/.test(s);s=s.replace(/!$/,"");const[k,w]=s.split(":");if(KIND[k]){const W=(w?w.split(","):KIND[k].w).filter(x=>WAY[x]).slice(0,3);return{k,w:W.length>=2?W:KIND[k].w,em,tag:1}}}}catch(e){}
 const r=ssAuto(A,bid);return Object.assign(r,{em:false,tag:0})}
window.ssTag=ssTag;

/* ---------- tier mapping: the hồi's options → ONE flat Nhẹ · Vừa · Nặng set (law 2) ---------- */
/* weight of a stat delta for the tier order (BAL.arc.ss.mag: units of each stat that weigh one step; other stats BAL.arc.ss.mag._) */
function mag(o){const M=SB().mag;let s=0;for(const k in o||{}){const v=Math.abs(+o[k]||0);s+=v/(M[k]||M._)}return s}
function ssScore(A,o,b){const od0=typeof o.o==="number"?o.o:o.o!=null?50:100;return mag(o.c)+mag(o.w)+(o.sc||0)*2+(o.e?1:0)+(od0<100?(100-od0)/25:0)}
/* tiers of a list of options (indices into it): sorted by weight, cut into ≤3 buckets in order; same bucket = one pool */
function ssTiers(A,b,O){const L=O.map((o,i)=>({i,s:ssScore(A,o,b)})).sort((x,y)=>x.s-y.s||x.i-y.i);const n=L.length;if(!n)return{};
 if(n===1)return{"vừa":[L[0].i]};if(n===2)return{"nhẹ":[L[0].i],"nặng":[L[1].i]};
 const T={"nhẹ":[],"vừa":[],"nặng":[]};L.forEach((x,j)=>{T[TIERS[Math.min(2,Math.floor(j*3/n))]].push(x.i)});return T}
window.ssTiers=ssTiers;
/* the same tiers over the hồi's own ways only (jstory's Bạc twins alt67 left out), indices into the full opts67 list */
function ssTiersO(A,b,O){const base=O.map((o,i)=>o.alt67?-1:i).filter(i=>i>=0);const T=ssTiers(A,b,base.map(i=>O[i]));const R={};for(const t in T)R[t]=T[t].map(x=>base[x]);return R}
/* a cost-only option (law 3): a cost, and no gain of any kind */
function ssCostOnly(o){return !!(o&&mag(o.c)>0&&!mag(o.w)&&!(o.sc>0)&&!o.e&&!o.wx&&!o.go&&!o.f)}

/* ---------- mission state on the running chapter: A.ms = {t0, b, k, w:[ways], d:{done ways}, sc, em, vk} ---------- */
function curM(){try{const A=S.st.M;return A&&!A.done?A:null}catch(e){return null}}
function msOpen(){const A=curM();return A&&A.ms&&!A.ms.x?A:null}
/* tuần in a month = the ONE clock constant (BAL.selx.tuan, j8 wk() / jselxday) */
const TPM=()=>BAL.selx.tuan;
function wkLeft(){try{return TPM()-(S.tuan|0)}catch(e){return TPM()}}
function ssLog(r){try{const L=SSt().log=SSt().log||[];L.push(r);if(L.length>80)L.shift()}catch(e){}}
function foeOf(A){try{const v=rv67(A,"v")||rv67(A,"v2")||(typeof foe67==="function"?foe67():null);if(v&&rvOk67(v))return v}catch(e){}
 try{const f=SSt().foe;const v=f!=null&&typeof RV==="function"?RV(f):null;if(v&&rvOk67(v))return v}catch(e){}return null}
function nameOf(v){try{return v===S?"ngươi":(typeof npwNm==="function"?npwNm(v):v.name)}catch(e){return v&&v.name||"một phi tần"}}
/* the reason a foe moves (jrtrig rtWhy: grudge / debt / faction / own road / a recent deed); none → the chapter's own quarrel */
function whyOf(A,v){try{if(typeof rtWhy==="function"){const r=rtWhy(v);if(r&&r.r)return r.r}}catch(e){}
 try{const f=rv67(A,"v")||rv67(A,"v2");if(f!==v){/* another foe of the palace: her real motive (the j95 motive the actor gate judged) */const oa=oan(v,S),gh=v.ghen||0,af=-aff(v,S);
  const m=Math.max(oa,gh,af);return m===oa?`${nameOf(v)} ôm oán với ngươi`:m===gh?`${nameOf(v)} ghen với ân sủng của ngươi`:`${nameOf(v)} ghét ngươi ra mặt`}}catch(e){}
 return `${nameOf(v)} là kẻ đối đầu với ngươi trong «${ARC67[A.a].t}»`}
/* STORY-SPINE-C (RV-D-8 item 1, law 6b real people): the enemy move needs a REAL framer — the Minh oan card is built through the j95b actor gate
   (role «frame»: a motive of her own), which refused the chapter foe of a fresh life («động cơ yếu») so the card was null, the month had no defence and
   closed «Lỡ dịp». The framer is the chapter's foe when SHE has the motive, else the live consort who has the strongest one; nobody → no enemy move
   this hồi (a later hồi of the chapter may hold it). The card is made first and the move opens only when it exists. */
function emPick(A){const C=[];const f=foeOf(A);if(f)C.push(f);
 try{for(const v of liveRivals(false).slice().sort((x,y)=>(hostility(y,S)||0)-(hostility(x,S)||0)))if(!C.includes(v))C.push(v)}catch(e){}
 for(const v of C){try{if(!v||v===S||v.confined||v.out||v.alive===false||(typeof rvOk67==="function"&&!rvOk67(v)))continue;if(typeof motiveOK==="function"&&!motiveOK(v,S,"frame").ok)continue;
  const d=mkP("vuoan",{a:key(v),why:"bị vu dùng bùa ngải",ss:1});if(d)return{v,d}}catch(e){console.error(e)}}return null}

/* ---------- opening a mission (month start; or the first moment a due hồi can open) ---------- */
function canOpen(A){if(!A||A.done||A.cur||!A.nb||A.ms)return false;if(S.turn<(A.due|0))return false;if(home()||S.out)return false;
 try{if(Q.some(m=>m.pid==="j67"||m.pid==="ss1"))return false}catch(e){}return true}
function ssOpen(A){if(!canOpen(A))return false;const b=beatDef67(A,A.nb);if(!b)return false;
 const tg=ssTag(A,A.nb);const ms={t0:S.turn,b:A.nb,k:tg.k,w:tg.w.slice(),d:{},sc:0,tag:tg.tag};A.ms=ms;
 try{SSt().last=S.turn}catch(e){}
 /* enemy move: the chapter's chosen hồi (A.ssEm = slot index), a real live foe, and the Minh oan defence exists */
 let emD=null;if(A.ssEm!=null&&A.i>=A.ssEm&&!A.ssEmDone&&PEND.vuoan&&!srvNow()){const r=emPick(A);if(r){const v=r.v;emD=r.d;ms.em=1;ms.k="chong";ms.w=KIND.chong.w.slice();ms.vk=key(v);ms.why=whyOf(A,v);A.ssEmDone=1}}
 A.due=S.turn;if(srvNow()&&!ms.em)A.due=S.turn+1;
 A.dl=Math.max(A.dl|0,S.turn+(A.seq.length-A.i)*SB().gap+SB().dlPad);/* a late opening (selection days, home road) never eats the chapter's months *//* a maid has no «Mệnh truyện» card: her choice comes at month end (srvMonth below) */
 ssLog({t:S.turn,a:A.a,b:A.nb,k:ms.k,em:ms.em?1:0,o:"open"});
 try{ssWayCheck()}catch(e){}
 try{pushDil(mkP("ss1",{t:thKey67(A),a:A.a,b:A.nb}),"Việc tháng");const m=Q[Q.length-1];if(m&&m.pid==="ss1")m.talk=1}catch(e){console.error(e)}
 try{log(`<b>Việc tháng: ${fill67(b.h||"",A)}.</b> ${lab67(A)} «${ARC67[A.a].t}» · hạn hết tháng này.`)}catch(e){}
 if(ms.em&&emD){try{pushDil(emD,"Bị vu oan")}catch(e){console.error(e)}}
 return true}
window.ssOpen=ssOpen;
/* the opening talk (kit dialogue §102.2; speaker = the hồi's own speaker): the matter, the deadline, the ways */
PEND.ss1=p=>{if(!spineOn())return null;const A=th67(p.t);if(!A||A.a!==p.a||!A.ms||A.ms.b!==p.b||A.done)return null;const b=beatDef67(A,p.b);if(!b)return null;const ms=A.ms;
 const v=ms.em?byKey(ms.vk):null;
 const L=[`<p>${fill67(b.t,A,b.w)}</p>`];
 if(ms.em&&v)L.push(`<p class="past">Cớ sự: ${ms.why}. ${nameOf(v)} ra tay trước: người của Cung Chính ti đang tới lục tẩm cung.</p>`);
 L.push(`<p><b>Việc tháng này: ${fill67(b.h||"",A)}.</b> Hạn: hết tháng (còn ${wkLeft()} tuần). ${ms.em?"Đỡ được đòn này thì chương lợi thế, không đỡ được thì kẻ kia được lợi.":srvNow()?"Cuối tháng ngươi phải quyết.":"Ra tay một lần bằng thẻ «Mệnh truyện» ở mục Hành sự."}</p>`);
 L.push(`<p class="past">Đường đời thường giúp thêm cơ may: ${ms.w.map(wayT).join("; ")}.</p><p class="past">Mỗi đường làm được trong tháng thêm cơ may cho việc này; đường đầu tiên thêm Lợi thế +${SB().waySc}.</p>`);
 return{who:ms.em&&v?pv(v):who67(b.w,A),t:L.join(""),o:[{n:"Nhận việc",fx:{},x:`được: biết việc tháng này và hạn của nó${ms.em?" · kèm: đỡ đòn Minh oan ngay sau đây":""}`,go:()=>{}}]}};

/* ---------- the ways: deeds and states of her daily life ---------- */
function ssWay(k,why){if(!spineOn())return;const A=msOpen();if(!A)return;const ms=A.ms;if(!ms.w.includes(k)||ms.d[k])return;ms.d[k]=1;
 let sc=0;if(!ms.sc){ms.sc=1;sc=SB().waySc;A.sc=(A.sc||0)+sc}
 try{const C=SSt().way=SSt().way||{};C[k]=(C[k]||0)+1}catch(e){}
 try{log(`<span class="g">Việc tháng «${fill67(beatDef67(A,ms.b).h||"",A)}»: ${wayT(k)} — thêm cơ may${sc?`, Lợi thế +${sc}`:""}.</span>`)}catch(e){}}
window.ssWay=ssWay;
function ssWayCheck(){if(!spineOn())return;const A=msOpen();if(!A)return;const ms=A.ms;
 try{if(ms.w.includes("sung")&&(S.sung||0)>=SB().sungW)ssWay("sung")}catch(e){}
 try{if(ms.w.includes("thai")&&S.preg&&!S.fake)ssWay("thai")}catch(e){}
 try{if(ms.w.includes("chung")){if((typeof evG==="function"&&(typeof liveRivals==="function"?liveRivals(true):[]).some(x=>evG(S,x)>0))||(S.inv||[]).some(e=>e&&(e.k==="chungcu"||e.k==="hinhnhan")))ssWay("chung")}}catch(e){}
 try{if(ms.w.includes("an")&&typeof q72==="function"&&Object.values(q72().d||{}).some(n=>n>0))ssWay("an")}catch(e){}/* someone owes her (j72 nợ ân book) */}
window.ssWayCheck=ssWayCheck;
const W=(name,fn)=>{try{const o=window[name];if(typeof o==="function")window[name]=fn(o)}catch(e){console.error("jss hook",name,e)}};
const RX={trang:/^(Điểm trang|Dưỡng nhan|Chải chuốt)/,do:/^(Dò la|Sai .*dò|Thám thính|Nghe ngóng|Cài tai mắt)/,anle:/^Thỉnh an/,hau:/^(Quét sân|Dâng trà|Theo hầu chủ|Lĩnh đồ|Việc chủ sai|Hầu việc|Hầu chủ)/,giao:/^(Thăm |Trò chuyện|Hầu chuyện|Mời trà)/,nghe:/^(Hiến nghệ|Luyện|Học )/};
W("runOpt",o=>function(a){const r=o.apply(this,arguments);try{if(r!=null&&a&&spineOn()){const n=String(a.n||"");for(const k in RX)if(RX[k].test(n))ssWay(k);ssWayCheck()}}catch(e){}return r});
W("runAct",o=>function(a,t,k){const r=o.apply(this,arguments);try{if(spineOn()&&a===S&&t&&t!==S&&r&&!/không ai tin|bị bắt|bị lộ|phát giác|chặn kịp|từ chối|không thành/.test(String(r))){
  if(k==="gift")ssWay("qua");else if(k==="spy")ssWay("do");else if(typeof H95!=="undefined"&&H95.has(k))ssWay("muu");else ssWay("giao");ssWayCheck()}}catch(e){}return r});
W("nightFx",o=>function(){const r=o.apply(this,arguments);try{ssWay("dem");ssWayCheck()}catch(e){}return r});
W("addArt",o=>function(k,g){const r=o.apply(this,arguments);try{if(g>0)ssWay("nghe")}catch(e){}return r});
W("addVir",o=>function(p,k,g){const r=o.apply(this,arguments);try{if(p===S&&g>0)ssWay("nghe")}catch(e){}return r});
W("goTo",o=>function(k){const p0=S&&S.place;const r=o.apply(this,arguments);try{if(S&&S.place===k&&p0!==k&&k!=="home")ssWay("di")}catch(e){}return r});
W("srvStaffAct",o=>function(k){const r=o.apply(this,arguments);try{if(r!=null)ssWay("giao")}catch(e){}return r});
/* the one relation writer (j9 relAdd): her friendly deed to a person of the palace = «qua lại»; a gift's own effect (j8 giftKeepGo) = «tặng quà»;
   a new debt owed to her (j72 q72DebtAdd) = «có người nợ ân» */
W("relAdd",o=>function(x,y,n){const r=o.apply(this,arguments);try{if(spineOn()&&x===S&&y&&y!==S&&n>0)ssWay("giao")}catch(e){}return r});
W("giftKeepGo",o=>function(a,rr){const r=o.apply(this,arguments);try{if(spineOn()&&a===S&&rr&&rr!==S)ssWay("qua")}catch(e){}return r});
W("q72DebtAdd",o=>function(a,n){const r=o.apply(this,arguments);try{if(spineOn()&&n>0)ssWay("an")}catch(e){}return r});
W("lxSit",o=>function(p){const r=o.apply(this,arguments);try{if(p===S)ssWay("trang")}catch(e){}return r});

/* ---------- odds: every way done this month adds to this month's mission ---------- */
W("oOf67",o=>function(A,op,b){let x=o.apply(this,arguments);try{if(spineOn()&&A&&A.ms&&!A.ms.x&&op&&op.o!=null){const n=Object.keys(A.ms.d).length;if(n)x=od(x+n*SB().wayOdd)}}catch(e){}return x});

/* ---------- the hồi choice = ONE flat set Nhẹ · Vừa · Nặng ---------- */
/* STORY-SPINE-C (RV-D-8 item 3): the member of each tier is dealt ONCE per mission and kept on the mission (A.ms.sst), so the «Mệnh truyện» card and
   the night «Xin ân · vừa» show and play the SAME Vừa member; ssMember swaps in jstory's «…, không dùng bạc» twin when she cannot pay the Bạc */
function ssDeal(A,b,O){const ms=A.ms;if(ms.sst&&ms.sstb===ms.b)return ms.sst;const base=O.map((o,i)=>o.alt67?-1:i).filter(i=>i>=0);const T=ssTiers(A,b,base.map(i=>O[i]));const alt={};
 const sil=base.filter(i=>O[i].c&&O[i].c.bac<0);
 O.forEach((o,k)=>{if(!o.alt67)return;let j=base.find(i=>typeof O[i].n==="string"&&o.n===`${O[i].n}, không dùng bạc`);if(j==null)j=sil[0];if(j!=null&&alt[j]==null)alt[j]=k});
 const R={};for(const t of TIERS){const P=(T[t]||[]).map(x=>base[x]);if(P.length)R[t]=pk67(P)}ms.sst=R;ms.ssAlt=alt;ms.sstb=ms.b;return R}
function ssMember(A,O,t){const ms=A.ms;let i=ms.sst&&ms.sst[t];if(i==null)return null;const o=O[i];if(o&&o.c&&o.c.bac<0&&S.bac+o.c.bac<0&&ms.ssAlt&&ms.ssAlt[i]!=null)i=ms.ssAlt[i];return i}
window.ssDeal=ssDeal;window.ssMember=ssMember;
{const p0=PEND.j67;PEND.j67=function(p){const d=p0.apply(this,arguments);try{if(!d||!spineOn())return d;const A=th67(p.t);if(!A||A!==S.st.M||!A.ms||A.ms.b!==p.b)return d;
 const b=beatDef67(A,p.b);const O=opts67(A,b);if(d.o.length<O.length)return d;
 /* jstory adds the «…, không dùng bạc» twin of every Bạc way (alt67, law 2 «a bạc road always has a road of matching tier») and a pledge row:
    a twin is the SAME way of its Bạc original, so it sits in that tier's pool and is the member shown when she cannot pay the Bạc; the
    pledge row («nhận lời, lo liệu») is not a fourth button (the twin already covers an empty purse) */
 if(!p.sst){ssDeal(A,b,O);p.sst={};for(const t of TIERS){const i=ssMember(A,O,t);if(i!=null)p.sst[t]=i}}
 const out=[];for(const t of TIERS){const i=p.sst[t];if(i==null||!d.o[i])continue;const c=Object.assign({},d.o[i]);const o=O[i];
  c.n=`${c.n} · ${t}`;c.tsw=t;c.set="ss67";
  const line0=String(c.j67||"").replace(/tốn:[^·]*/,"");
  if(ssCostOnly(o)||(/tốn:/.test(String(c.j67||""))&&!/thành:|được:|Lợi thế|kết:|kèm:/.test(line0))){/* a way whose only gain is an unnamed effect reads cost-only on its face (law 3): it gets the named Lợi thế */const g=`Lợi thế +${SB().coSc}`;c.j67=String(c.j67||"").replace(/(thành: )/,`$1${g} · `);if(c.j67.indexOf(g)<0)c.j67+=` · được: ${g}`;c.x=String(c.x||"")+` · ${g}`;c.ssco=1}
  const g0=c.go;c.go=function(){try{A.ms.ti=t;if(c.ssco)A.sc=(A.sc||0)+SB().coSc}catch(e){}return g0.apply(this,arguments)};out.push(c)}
 if(out.length)d.o=out;
 const h=fill67(b.h||"",A);d.t=String(d.t).replace(/(<br>)/,`$1<span class="past">Việc tháng: ${h} · còn ${wkLeft()} tuần · đường đã làm: ${Object.keys(A.ms.d).map(wayT).join("; ")||"chưa"}.</span><br>`)}catch(e){console.error(e)}return d}}
/* the «Mệnh truyện» card: an enemy move is answered by Minh oan, not by the card; the card names the month */
W("storyActs67",o=>function(){const L=o.apply(this,arguments);try{if(!spineOn())return L;const A=S.st.M;if(A&&A.ms&&A.ms.em)return[];if(L&&L[0]&&A&&A.ms)L[0].t+=` Việc tháng · còn ${wkLeft()} tuần.`}catch(e){}return L});

/* ---------- after a hồi: the next falls due next month; chapter deadline ---------- */
function nextDue(){try{const l=SSt().last;return Math.max(S.turn,(l==null?S.turn-1:l)+SB().gap)}catch(e){return S.turn+1}}
W("res67",o=>function(tk,bid){const A=th67(tk);const ms=A&&A.ms;const live=!!(A&&A.cur===bid);const r=o.apply(this,arguments);try{if(spineOn()&&A&&ms&&live&&ms.b===bid){A.ms=null;
  ssLog({t:S.turn,a:A.a,b:ms.b,k:ms.k,ti:ms.ti||"",ways:Object.keys(ms.d),o:"done"});
  const M=S.st.M;if(M&&!M.done&&!M.ms){if(M===A)M.due=nextDue();if(S.turn>=M.due)setTimeout(()=>{try{if(spineOn()&&S.st.M===M)ssOpen(M)}catch(e){}},0)}}}catch(e){console.error(e)}return r});
/* the chapter-open card and line of j67 print the old timing: in a STORY-SPINE life they are said again here with the monthly timing (law 3) */
let noCard=0;W("card67",o=>function(){if(noCard)return;return o.apply(this,arguments)});
W("log",o=>function(t){if(noCard&&typeof t==="string"&&/^<b>Chương \d+: /.test(t))return;return o.apply(this,arguments)});
W("chStartArc67",o=>function(B,E){const on=spineOn();if(on)noCard=1;let r;try{r=o.apply(this,arguments)}finally{noCard=0}try{if(on&&B){if(ARC67[B.a]&&ARC67[B.a].o==="ss")B.seq=["s"];B.due=nextDue();B.dl=B.due+(B.seq.length*SB().gap)+SB().dlPad;
  if(B.a==="ss_m1"){const id=B.act&&B.act.v;if(id!=null){SSt().foe=id;const K=S.st.f14.act=S.st.f14.act||{};if(K.v==null)K.v=id}}
  ssChapCard(B,E);
  const c=S.st.ch;if(c&&c.n>=SB().emFrom){const ix=B.seq.findIndex((x,j)=>j>0&&x==="c");B.ssEm=ix>0?ix:B.seq.findIndex((x,j)=>j>0&&x==="t");if(B.ssEm<0)B.ssEm=null}
  /* month 4: the family letter that opens the origin road is a real thing in her chest (law 6c) */
  if(c&&c.n===SB().emFrom&&!SSt().letter&&typeof IT!=="undefined"&&IT[SB().letter]){SSt().letter=S.turn;try{invAdd(S,{k:SB().letter,from:"story"});log(`<i>Một lá ${IT[SB().letter].n.toLowerCase()} được đưa vào cung, ngươi cất trong Rương.</i>`)}catch(e){}}}}catch(e){console.error(e)}return r});

/* ---------- month start: Lỡ dịp for last month's mission, then open this month's ---------- */
function ssMiss(A){const ms=A.ms;const b=beatDef67(A,ms.b);A.ms=null;const B=SB();let t="";
 let gMs={};try{gMs=spGot(B.miss)}catch(e){}/* D-RESULT-MEASURE: her landed change */A.sc=Math.max(0,(A.sc||0)+B.missSc);
 const v=foeOf(A);if(v)try{const b0={};for(const k in B.missFoe)b0[k]=+v[k]||0;ap(v,B.missFoe);const d={};for(const k in b0)d[k]=Math.round((+v[k]||0)-b0[k]);/* D-FACE-PACE-5 (laws 1 + 3): the result names what really landed on HER rival (was fmt = her own printer, her title share) */const w=Object.keys(d).filter(k=>d[k]&&NAMES[k]).map(k=>statTxt(k,d[k])).join(" · ");t=` ${nameOf(v)} được lợi: ${lwOther(w)||"không đổi"}.`}catch(e){}
 try{A.hist.push(`${fill67(b&&(b.l||b.h)||"",A)}: lỡ dịp`)}catch(e){}A.used.push(ms.b);A.cur=null;A.i++;
 ssLog({t:S.turn,a:A.a,b:ms.b,k:ms.k,o:"miss"});
 try{log(`<b class="r">${lab67(A)} · Lỡ dịp «${fill67(b&&b.h||"",A)}».</b> Hết tháng mà ngươi chưa ra tay. ${spGotSay(gMs)}${B.missSc?` · Lợi thế ${B.missSc}`:""}.${t}`)}catch(e){}
 A.force=null;A.due=S.turn;if(!pickNext67(A))end67(A,scEnd67(A));syncMain67()}
window.ssMiss=ssMiss;
function ssTick(){if(!spineOn())return;const A=curM();if(!A)return;
 if(A.ms&&!A.ms.x&&A.ms.t0<S.turn&&!A.cur){ssMiss(A)}
 const B=curM();if(B)ssOpen(B)}
window.ssTick=ssTick;
W("a67Month",o=>function(){try{if(spineOn()){const A=curM();if(A&&A.ms&&A.ms.t0<S.turn&&!A.cur)ssMiss(A)}}catch(e){console.error(e)}
 const r=o.apply(this,arguments);try{if(spineOn()){const A=curM();if(A)ssOpen(A)}}catch(e){console.error(e)}return r});
/* a hồi due outside a month start (life start, a chapter that opens mid-month) opens the next time the deck is dealt */
W("deal",o=>function(){const r=o.apply(this,arguments);try{if(spineOn()){const A=curM();if(A&&!A.ms)ssOpen(A);ssWayCheck()}}catch(e){console.error(e)}return r});
/* a maid decides at the end of the month (her life has no «Mệnh truyện» card) */
W("srvMonth",o=>function(){try{if(spineOn()&&srvNow()){const A=curM();if(A&&A.ms&&!A.ms.em&&!A.cur&&A.nb===A.ms.b&&A.ms.t0===S.turn)fireBeat67(A)}}catch(e){console.error(e)}return o.apply(this,arguments)});

/* ---------- the night: «Xin ân · vừa» = the open «xin cho gia tộc» mission's Vừa member ---------- */
/* STORY-SPINE-G (RV-D-24 FAIL 1, law 2): E2-NIGHT-FLOW made the night ONE flat set Nhẹ «Tựa vai lắng nghe» · Vừa «Xin ân» · Nặng «Thì thầm bên gối»
   («Xin ân cho gia đình» merged into «Xin ân · vừa», OD 30/11 ~13:50Z (B)). The mission rides inside its OWN tier: the hồi's Vừa member takes the
   Vừa slot (matched by tier, never a Nặng on the «· vừa» button, never a 4th button). No Vừa member dealt (a 2-way hồi = Nhẹ · Nặng), or the Vừa
   slot is «Báo tin có thai» (hidden pregnancy) → the night keeps E2's set; the mission stays on the «Mệnh truyện» card. */
{const n0=PEND.night2;if(n0)PEND.night2=function(p){const d=n0.apply(this,arguments);try{if(!d||!spineOn()||p.pick)return d;const A=msOpen();if(!A||A.ms.k!=="gia"||A.cur)return d;
 const b=beatDef67(A,A.ms.b);const O=opts67(A,b);const D=ssDeal(A,b,O);const tn="vừa";if(D[tn]==null)return d;const i=ssMember(A,O,tn),o=O[i];if(!o)return d;
 /* she cannot pay this member's Bạc and it has no twin: the night keeps its own «Xin ân» (never a free Vừa, law 3 / law 6c) */if(o.c&&o.c.bac<0&&S.bac+o.c.bac<0)return d;const odd=oOf67(A,o,b);const cost=fmt(o.c||{});
 const ix=d.o.findIndex(x=>x&&x.tier===tn&&/^Xin ân · /.test(String(x.n||"")));if(ix<0)return d;const h=fill67(b.h||"",A);const s=p.s;
 const sure=odd>=100;
 d.o[ix]=Object.assign({},d.o[ix],{fx:Object.assign({},d.o[ix].fx||{},txt67(o.c)),ssn:1,x:`${sure?"":word(odd)+" · "}${cost?`tốn: ${cost} · `:""}xin cho: gia tộc · Việc tháng «${h}» (${tn}) · thành: ${[fmt(o.w||{}),o.sc>0?`Lợi thế +${o.sc}`:"",o.wx?fill67(o.wx,A):""].filter(Boolean).join(" · ")||"việc thành"}${sure?"":` · hỏng: ${[fmt(o.l||{}),o.lx?fill67(o.lx,A):""].filter(Boolean).join(" · ")||"không mất gì thêm"}`}`,
  go:()=>{try{nightFx(s)}catch(e){}try{A.ms.ti=tn;A.ms.night=1;A.cur=A.ms.b;res67(thKey67(A),A.ms.b,i,odd)}catch(e){console.error(e)}}})}catch(e){console.error(e)}return d}}

/* ---------- the enemy move: the Minh oan defence resolves the hồi ---------- */
/* STORY-SPINE-D (RV-D-11 item 1, law 2/3; OD L2936 one-button Minh oan): in the spine the enemy move's defence is ONE flat set Nhẹ · Vừa · Nặng,
   never jtruth's 5 look-alike roads. Nhẹ = «Nhận tội, xin khoan hồng»; Vừa = the FREE proving roads she really holds (sổ Kính sự phòng, her cung nữ
   witness) pooled; Nặng = the COSTLY roads she really holds (Thái y: Bạc; one chứng cứ about the framer) pooled, shown only when its odds word is better than
   the Vừa member's (cost and result rise together; a dearer road that proves less is not offered; none → 2 tiers, no invented cost). Each tier's member
   is dealt ONCE per mission (pp.st, kept with the card in Q) and dealt again only when it can no longer be taken (off / Bạc spent). One tap = that
   road's own go (the whole result). Faces print the real numbers (BAL.truth fDanh/fDuc, BAL.eff.j8 framedDanh/framedSung, BAL.eff.jtruth danhGuilty
   and the hồi's own win / loss through ssEmDone). The NPC / non-spine PEND.vuoan card is not changed here (Foreman D law-2 fold list). */
function ssEmHoi(A){const R={w:"",l:""};try{const b=beatDef67(A,A.ms.b);const O=opts67(A,b);const T=ssTiersO(A,b,O);const w=O[(T["nặng"]||T["vừa"]||T["nhẹ"]||[])[0]],l=O[(T["nhẹ"]||T["vừa"]||T["nặng"]||[])[0]];
 if(w)R.w=[fmt(w.w||{}),w.sc>0?`Lợi thế +${w.sc}`:""].filter(Boolean).join(" · ");if(l)R.l=fmt(l.l||{})}catch(e){}return R}
function ssEmFace(a,why){const T=BAL.truth,J=BAL.eff.j8,A=msOpen();const H=A?ssEmHoi(A):{w:"",l:""};const dg=Math.round(J.framedDanh*(typeof DG==="function"&&DG()?J.framedDG:1));
 const ch=String(why||"").replace(/^bị (vu )?/,"");
 return{win:`nàng ${nameOf(a)} bị lộ và bị phạt (Danh nàng -${T.fDanh} và Đức nàng -${T.fDuc})${H.w?` · Việc tháng thành: ${H.w}`:""}`,
  lose:`ngươi mang tội ${ch}: ${fmt({danh:-dg,sung:-J.framedSung})} · bị phạt${H.l?` · Việc tháng hỏng: ${H.l}`:""}`,hl:H.l}}
function ssEmSet(d,pp){const O=d.o;if(!O||O.length!==5)return null;const a=byKey(pp.a);if(!a)return null;
 const ok=i=>{const c=O[i];if(!c||c.off)return false;if(c.fx&&c.fx.bac<0&&S.bac+c.fx.bac<0)return false;return true};
 const cost=i=>{const c=O[i];return !!(c&&((c.fx&&Object.keys(c.fx).some(k=>c.fx[k]<0))||/chứng cứ/.test(String(c.j67||""))))};
 const free=[0,1].filter(i=>ok(i)&&!cost(i)),dear=[2,3].filter(i=>ok(i)&&cost(i));
 const st=pp.st=pp.st||{};if(st["vừa"]==null||!free.includes(st["vừa"]))st["vừa"]=free.length?pk67(free):null;
 const pv=st["vừa"]!=null?O[st["vừa"]].p:-1;const dear2=dear.filter(i=>O[i].p>pv&&(pv<0||oddsLv(O[i].p)>oddsLv(pv)));/* a dearer road must read a better odds word than the Vừa member (same word = a dominated road, law 2/3) */if(st["nặng"]==null||!dear2.includes(st["nặng"]))st["nặng"]=dear2.length?pk67(dear2):null;
 const F=ssEmFace(a,pp.why);const out=[];
 const nh=Object.assign({},O[4],{n:`${O[4].n} · nhẹ`,tsw:"nhẹ",set:"ssvo",risk:"an toàn",
  j67:`tốn: ${fmt({danh:BAL.eff.jtruth.danhGuilty})} · được: khỏi bị mang tội nặng, giữ được Sủng · kèm: kẻ vu oan chưa lộ${F.hl?` · Việc tháng hỏng: ${F.hl}`:""}`});
 nh.hint=undefined;/* the face and the detail read the j67 line (a hint would print as one «Thành» row) */out.push(nh);
 for(const t of ["vừa","nặng"]){const i=st[t];if(i==null)continue;const c=O[i];const ton=(String(c.j67||"").match(/tốn:[^·]*/)||["tốn: không tốn gì"])[0].trim();
  const x=Object.assign({},c,{n:`${c.n} · ${t}`,tsw:t,set:"ssvo",j67:`${ton} · thành: ${F.win} · hỏng: ${F.lose}`});x.hint=undefined;out.push(x)}
 try{const A=msOpen();if(A&&A.ms){A.ms.emO=st["vừa"]!=null?O[st["vừa"]].p:null}}catch(e){}
 return out}
{const v0=PEND.vuoan;if(v0)PEND.vuoan=function(pp){const d=v0.apply(this,arguments);try{if(!d||!pp||!pp.ss||!spineOn())return d;
 try{const L=ssEmSet(d,pp);if(L&&L.length)d.o=L}catch(e){console.error(e)}
 d.o=d.o.map(c=>{const g0=c.go;return Object.assign({},c,{go:function(){const c0=window.__framesMeClear||0;const r=g0?g0.apply(this,arguments):undefined;try{ssEmDone((window.__framesMeClear||0)>c0)}catch(e){console.error(e)}return r}})})}catch(e){console.error(e)}return d}}
window.ssEmSet=ssEmSet;
function ssEmDone(ok){const A=msOpen();if(!A||!A.ms.em)return;const b=beatDef67(A,A.ms.b);const O=opts67(A,b);if(!O.length){ssMiss(A);return}
 const T=ssTiersO(A,b,O);const P=ok?(T["nặng"]||T["vừa"]||T["nhẹ"]):(T["nhẹ"]||T["vừa"]||T["nặng"]);const i=P[0];A.ms.ti=ok?"minh oan: thành":"minh oan: hỏng";A.cur=A.ms.b;
 res67(thKey67(A),A.ms.b,i,ok?100:0)}
window.ssEmDone=ssEmDone;

function ssChapCard(B,E){const c=S.st.ch,ab=ARC67[B.a];const n=B.seq.length;
 try{log(`<b>Chương ${c.n}: ${ab.t}.</b> ${fill67(ab.g,B)} Mỗi tháng một Việc tháng · hạn ${B.dl-S.turn} tháng.`)}catch(e){}
 card67("info",`Chương ${c.n}: ${ab.t}`,[["Mục tiêu",fill67(ab.g,B)],["Số hồi",n>1?`${n} hồi, mỗi tháng một hồi là Việc tháng`:"một hồi, là Việc tháng của tháng này"],["Cách đi",srvNow()?"Đầu tháng có người tìm tới nói việc; cuối tháng ngươi quyết.":"Đầu tháng có người tìm tới nói việc; trong tháng ra tay một lần bằng thẻ «Mệnh truyện» ở mục Hành sự. Việc thường ngày đúng đường thì thêm cơ may."],["Hạn",`${B.dl-S.turn} tháng; tháng nào bỏ lỡ thì hồi ấy khép «Lỡ dịp»`],["Mang theo",B.sc?`Lợi thế +${B.sc} (chương trước thắng)`:""],["Phần thưởng","thắng: đồ quý theo truyện; vừa: đồ thường; thua: không"]],who67(ab.w,B),Q0n67())}
/* the two key firsts (owner ~18:20Z: a few, not a ladder): first noticed by Hoàng thượng, first night */
function ssFirst(k){try{const F=SSt().first=SSt().first||{};if(F[k]!=null)return"";F[k]=S.turn;return k==="noticed"?"Lần đầu Hoàng thượng để ý đến ngươi.":"Lần đầu ngươi được thị tẩm."}catch(e){return""}}
function ssNight(){try{if(S.tonight==="me")return"";S.tonight="me";pushDil(mkP("ksp"),"Kính sự phòng báo tin")}catch(e){console.error(e)}return ssFirst("night")}
window.ssFirst=ssFirst;
const SRV=()=>srvNow(),CON=()=>!srvNow();
const foeOan=(A,G)=>{const v=rv67(A,"v");if(v&&G&&G[0]){oanAdd(v,S,G[0]);return `${v.name} ghi hận ngươi.`}return""};
const SSE=(w,m,l)=>({win:{tag:w[0],t:w[1]},mid:{tag:m[0],t:m[1]},lose:{tag:l[0],t:l[1]}});/* tiers k + fx: BAL.arc.fx.ss_m*.E (arcFx) */
ARC67.ss_m1=arcFx("ss_m1",{o:"ss",t:"Buổi thỉnh an đầu tiên",w:"v",sj:"buổi thỉnh an đầu tiên",g:"Người mới vào cung, việc đầu tiên là ra mắt bề trên. Có kẻ chờ sẵn để làm khó ngươi.",
 cast(A){try{if(CON())castRv67(A,"v")}catch(e){}return true},p:[["m1c","m1s"],[],[],[]],B:{
 m1c:{h:"Buổi thỉnh an đầu tiên",l:"Thỉnh an",w:"v",if:CON,t:"Buổi thỉnh an đầu tiên ở cung Hoàng hậu. Ngươi vừa quỳ xuống, {v} đã đặt chén trà xuống thật mạnh: “Y phục của {goi} thêu chỉ vàng, e là vượt phẩm rồi.” Cả điện im phăng phắc, chờ xem ngươi đáp thế nào.",o:[
  {n:"Nhẫn nhịn tạ lỗi",wx:"Hoàng hậu thấy ngươi biết giữ lễ",e:"mid",rt:"Ngươi cúi đầu tạ lỗi. Hoàng hậu khẽ gật đầu, không nói gì thêm."},
  {n:"Khéo đáp, mượn lời Hoàng hậu",wx:"cả điện thấy ngươi biết ăn nói",lx:"lời đáp vụng, bị cười",e:["win","mid"],rt:"“Y phục này Nội vụ phủ theo lệ cấp, thần thiếp nào dám tự ý.” Hoàng hậu cười: “Phải đấy.”",rf:"Ngươi đáp lúng túng, mấy phi tần che miệng cười."},
  {n:"Đáp trả một câu",wx:"không ai dám coi thường ngươi nữa (nhưng {v} ghi hận ngươi)",lx:"bị chê hỗn hào trước mặt Hoàng hậu; {v} ghi hận ngươi",e:["win","lose"],go:(A,ok,G)=>foeOan(A,G),rt:"Một câu đáp của ngươi khiến {v} đỏ mặt, không nói lại được.",rf:"Hoàng hậu cau mày: “Mới vào cung đã lớn tiếng như vậy sao?”"}]},
 m1s:{h:"Chén vỡ ở trà phòng",l:"Chén vỡ",w:"mis",if:SRV,t:"Sáng sớm ở trà phòng, một chén sứ ngự dụng vỡ tan. Cung nữ lớn hơn ngươi đứng sau lưng, chỉ tay về phía ngươi: “Là nó làm vỡ.” Chủ nhân {mis} sai người gọi ngươi vào hỏi.",o:[
  {n:"Nhận lỗi, xin bồi",wx:"chủ nhân thấy ngươi thật thà",e:"mid",rt:"Ngươi xin bồi tiền chén. Chủ nhân phẩy tay cho lui."},
  {n:"Nhờ Quản sự ma ma phân xử",wx:"ma ma xét ra kẻ làm vỡ",lx:"ma ma không tin ngươi",e:["win","mid"],rt:"Ma ma hỏi mấy câu, kẻ kia đỏ mặt lắp bắp.",rf:"Ma ma phạt cả hai, ngươi chịu oan một nửa."},
  {n:"Chỉ ra kẻ làm vỡ",wx:"chủ nhân tin ngươi hơn",lx:"bị cho là đổ vấy",e:["win","lose"],rt:"Ngươi chỉ vết trà còn ướt trên tay áo nàng ta. Chủ nhân hiểu ngay.",rf:"Không ai làm chứng, chủ nhân mắng ngươi đổ vấy."}]}},
 E:SSE(["Đứng vững buổi đầu","Buổi đầu ngươi không để ai bắt nạt, cả cung đã biết mặt ngươi."],["Qua được buổi đầu","Buổi đầu qua đi êm, không được mà cũng không mất."],["Bẽ mặt buổi đầu","Buổi đầu ngươi bị bẽ mặt; người trong cung nhớ chuyện này."])});
ARC67.ss_m2=arcFx("ss_m2",{o:"ss",t:"Một khúc đàn ở Ngự hoa viên",w:"maid",sj:"lần đầu được Hoàng thượng để ý",g:"Từ ngày nhập cung, Hoàng thượng chưa từng nhìn tới ngươi. Phải tìm cách để ngài để ý.",
 p:[["m2c","m2s"],[],[],[]],B:{
 m2c:{h:"Một khúc đàn ở Ngự hoa viên",l:"Ngự hoa viên",w:"maid",if:CON,t:"{maid} hớt hải chạy vào: “Nô tỳ nghe thái giám Dưỡng Tâm điện nói, giờ Thân hôm nay Hoàng thượng dạo Ngự hoa viên.” Từ ngày nhập cung, ngài chưa từng nhìn tới ngươi.",o:[
  {n:"Cúi chào rồi lui",wx:"ngài nhớ có một người như ngươi",e:"mid",go:()=>ssFirst("noticed"),rt:"Ngài dừng bước, hỏi tên ngươi rồi đi tiếp."},
  {n:"Dâng một bài thơ",wx:"lần đầu được Hoàng thượng để ý",lx:"bài thơ vụng, ngài cười rồi đi",e:["win","mid"],go:(A,ok)=>ok?ssFirst("noticed"):"",rt:"Ngài đọc hai lần, khẽ gật đầu: “Thơ hay.”",rf:"Ngài cười, trả lại tờ thơ rồi đi."},
  {n:"Cất tiếng hát nơi ngài đi qua",wx:"lần đầu được Hoàng thượng để ý, ngài ngoái lại hỏi tên",lx:"có kẻ tung tin ngươi cố ý quyến rũ; {v} ghi hận ngươi",e:["win","lose"],go:(A,ok,G)=>ok?ssFirst("noticed"):foeOan(A,G),rt:"Tiếng hát vừa dứt, ngài đã đứng sau lưng ngươi.",rf:"Ngài không dừng bước. Hôm sau khắp cung đồn ngươi cố ý quyến rũ."}]},
 m2s:{h:"Ánh mắt nơi hành lang",l:"Hành lang",w:"mis",if:SRV,t:"Hoàng thượng tới cung của {mis}. Ngươi bưng khay trà đứng nơi hành lang; ngài đi ngang qua, chợt dừng lại.",o:[
  {n:"Cúi đầu bước tránh",wx:"ngài nhớ dáng ngươi",e:"mid",go:()=>ssFirst("noticed"),rt:"Ngươi lui sát vách. Ngài nhìn theo một thoáng."},
  {n:"Dâng chén trà đúng lúc",wx:"lần đầu được Hoàng thượng để ý",lx:"chủ nhân thấy ngươi lấn phận",e:["win","mid"],go:(A,ok)=>ok?ssFirst("noticed"):"",rt:"Ngài đón chén trà, hỏi: “Ngươi tên gì?”",rf:"Chủ nhân liếc ngươi một cái lạnh lẽo."},
  {n:"Ngẩng lên đáp lời ngài",wx:"lần đầu được Hoàng thượng để ý, ngài hỏi tên ngươi",lx:"chủ nhân nổi giận vì ngươi vượt phận",e:["win","lose"],go:(A,ok)=>ok?ssFirst("noticed"):"",rt:"Ngài bật cười vì câu đáp của ngươi.",rf:"Chủ nhân sai người kéo ngươi xuống trà phòng."}]}},
 E:SSE(["Được ngài để ý","Hoàng thượng đã nhớ tên ngươi."],["Ngài thoáng nhìn qua","Ngài đã thấy ngươi, dù chỉ một thoáng."],["Lỡ một ánh mắt","Ngài không nhìn lại; có kẻ lấy chuyện này làm trò cười."])});
ARC67.ss_m3=arcFx("ss_m3",{o:"ss",t:"Thẻ bài trên khay bạc",w:"eun",sj:"lần đầu thị tẩm",g:"Thẻ bài của ngươi nằm tận góc khay, chưa một lần được lật. Đêm đầu tiên phải tự tìm đường.",
 p:[["m3c","m3s"],[],[],[]],B:{
 m3c:{h:"Thẻ bài trên khay bạc",l:"Thẻ bài",w:"eun",if:CON,t:"Mỗi tối, thái giám Kính sự phòng bưng khay bạc đầy thẻ bài tới Dưỡng Tâm điện. Thẻ của ngươi nằm tận góc khay, chưa một lần được lật.",o:[
  {n:"Chờ",wx:"đêm ấy thẻ bài của ngươi được lật (cơ may theo Sủng)",lx:"thẻ vẫn nằm yên",e:["win","mid"],go:(A,ok)=>ok?ssNight():"",rt:"Đêm ấy, ngài lật thẻ của ngươi.",rf:"Khay bạc đi qua, thẻ của ngươi vẫn nằm yên."},
  {n:"Biếu thái giám Kính sự phòng",wx:"thẻ được đặt lên đầu khay, đêm ấy được lật",lx:"việc biếu xén bị lộ",e:["win","mid"],go:(A,ok)=>ok?ssNight():"",rt:"Tổng quản nhận bạc, thẻ của ngươi nằm trên cùng.",rf:"Có người thấy ngươi đưa bạc; cả cung bàn tán."},
  {n:"Nhờ Thái hậu tiến cử",wx:"Thái hậu nói một lời, đêm ấy ngươi được thị tẩm",lx:"Thái hậu chê ngươi nôn nóng",e:["win","lose"],go:(A,ok)=>ok?ssNight():"",rt:"Thái hậu nói với ngài một câu. Tối ấy thẻ của ngươi được lật.",rf:"Thái hậu lạnh nhạt: “Phận phi tần, phải biết chờ.”"}]},
 m3s:{h:"Chủ nhân thử lòng",l:"Thử lòng",w:"mis",if:SRV,t:"Một gói bạc nhỏ nằm trên bàn trang điểm của {mis}, như vô tình để quên. Quanh phòng không có ai.",o:[
  {n:"Không chạm tới",wx:"chủ nhân thấy ngươi ngay thẳng",e:"mid",rt:"Ngươi lau bàn, gói bạc vẫn nằm nguyên chỗ cũ."},
  {n:"Cất giữ, trình lại chủ",wx:"chủ nhân tin ngươi hơn",lx:"chủ nghi ngươi đã mở ra xem",e:["win","mid"],rt:"Chủ nhân đếm lại, đủ cả, gật đầu hài lòng.",rf:"Chủ nhân đếm đi đếm lại, mặt lạnh tanh."},
  {n:"Hỏi thẳng chủ nhân",wx:"chủ nhân mến cái gan của ngươi, nhắc tên ngươi với Hoàng thượng",lx:"chủ nhân giận ngươi hỗn",e:["win","lose"],rt:"Chủ nhân bật cười: “Gan lắm. Ta giữ ngươi bên cạnh.”",rf:"Chủ nhân đập bàn: “Ai cho ngươi hỏi?”"}]}},
 E:SSE(["Đêm đầu tiên","Thẻ bài của ngươi đã được lật; từ nay ngài nhớ đường tới cung ngươi."],["Còn phải chờ","Đêm đầu tiên chưa tới, nhưng ngươi đã biết đường đi."],["Bị gạt ra","Ngươi bị gạt ra khỏi khay thẻ một thời gian."])});
try{for(const id of ["ss_m1","ss_m2","ss_m3"])RTHEME67[id]="court"}catch(e){}
/* the jtq14 tutorial quests live on as the ways of these months (thỉnh an, đi một nơi, điểm trang, học tài nghệ, quà, qua lại; cung nữ: việc hầu) */
Object.assign(SSK,{ss_m1:{m1c:"an:anle,trang,di",m1s:"hau:hau,giao,di"},ss_m2:{m2c:"an:nghe,trang,di",m2s:"hau:trang,hau,nghe"},ss_m3:{m3c:"an:qua,giao,sung",m3s:"hau:hau,giao,qua"}});

/* ---------- the frame of a new life: STORY-SPINE flag + chapters 1–3 as the story months ---------- */
W("f14Plan",o=>function(k){const P=o.apply(this,arguments);try{if(window.SS_ON&&SB().on&&S&&S.st&&S.st.f14){S.st.f14.ss={v:1,log:[],way:{}};
  const R={"ms:nhap14":"st:ss_m1","ms:sung14":"st:ss_m2","ms:tap14":"st:ss_m3"};return P.map(x=>R[x]||x)}}catch(e){console.error(e)}return P});

/* jst14 f14Norm moves chapters other modules splice in (Thanh mai trúc mã) out of Phần đầu; it knows the old tutorial ids only, so the story
   months are shown to it under those ids for the call and put back after */
W("f14Norm",o=>function(){let P=null;const A={"st:ss_m1":"ms:nhap14","st:ss_m2":"ms:sung14","st:ss_m3":"ms:tap14"},B={"ms:nhap14":"st:ss_m1","ms:sung14":"st:ss_m2","ms:tap14":"st:ss_m3"};
 try{if(spineOn()&&S.st.ch){P=S.st.ch.plan;for(let i=0;i<P.length;i++)if(A[P[i]])P[i]=A[P[i]]}}catch(e){P=null}
 try{return o.apply(this,arguments)}finally{try{if(P){const Q2=S.st.ch.plan;for(let i=0;i<Q2.length;i++)if(B[Q2[i]])Q2[i]=B[Q2[i]]}}catch(e){}}});
/* ---------- HUD chip data «Việc tháng» (the chip itself = Foreman B's kit part, law 9) ---------- */
function ssChip(){if(!spineOn())return null;const A=msOpen();if(!A){const B=curM();if(!B||!B.nb)return null;const b=beatDef67(B,B.nb);return b?{t:`Việc tháng: chờ tháng sau`,left:"",odds:"",next:fill67(b.h||"",B),detail:"kitGoalDetail"}:null}
 const b=beatDef67(A,A.ms.b);let w="";if(A.ms.em){/* STORY-SPINE-D (RV-D-11 item 2, law 3): in an enemy month the hồi card is hidden; the odds = the Minh oan set's Vừa member, or none */const p=A.ms.emO;w=p!=null&&p<100?word(p):""}else try{const O=opts67(A,b);const T=ssTiersO(A,b,O);const P=T["vừa"]||T["nhẹ"]||T["nặng"];const o=O[P[0]];const x=oOf67(A,o,b);w=x>=100?"":word(x)}catch(e){}
 const hh=fill67(b.h||"",A);return{t:`Việc tháng: ${hh.charAt(0).toUpperCase()+hh.slice(1)}`,left:`còn ${wkLeft()} tuần`,odds:w,em:!!A.ms.em,ways:A.ms.w.map(k=>({k,t:wayT(k),done:!!A.ms.d[k]})),detail:"kitGoalDetail"}}
window.ssChip=ssChip;
/* STORY-SPINE-D (RV-D-11 item 2, law 3): kitGoalDetail «Kế tiếp» (hint67) in an enemy month must not send her to the hidden «Mệnh truyện» card:
   it names the move and where the defence is (the «Bị vu oan» card) */
W("hint67",o=>function(A){try{if(spineOn()&&A&&A===S.st.M&&A.ms&&A.ms.em&&!A.ms.x&&!A.cur){let v=null;try{v=byKey(A.ms.vk)}catch(e){}
 return `Kẻ thù ra tay: ${v?nameOf(v).replace(/^./,c=>c.toUpperCase())+" vu oan ngươi":"có kẻ vu oan ngươi"} · Minh oan ở thẻ «Bị vu oan» · còn ${wkLeft()} tuần`}}catch(e){console.error(e)}return o.apply(this,arguments)});
/* the chip itself = Foreman B's kit slot (KIT §32.1s2 kitHudSlotAdd, K-HUD-SLOT2 77e9d327; law 9: nothing drawn here): «Việc tháng» left of «Sắc phong»,
   value = the month's matter + weeks left, odds word through the kit oddsChip, tap = the chapter detail (jgoal kitGoalDetail). Old saves: no slot. */
let ssSamp=null;window.ssSamples=()=>ssSamples();
function ssSamples(){if(ssSamp)return ssSamp;const L=[];try{const A0={a:"",act:{},f:{},sc:0,used:[],hist:[]};for(const id in ARC67){const a=ARC67[id];if(!a||!a.B||!(a.o==="rd"||a.o==="ss"||/^(tt|dtq|muoi|cn|nc|td|ch|thd|cnv)$/.test(a.o)))continue;
  for(const bk in a.B){const h=a.B[bk]&&a.B[bk].h;if(typeof h!=="string")continue;A0.a=id;let t=h;try{t=plain(fill67(h,A0))}catch(e){}L.push(t.charAt(0).toUpperCase()+t.slice(1))}}}catch(e){}
 const W=[...new Set(L)].sort((x,y)=>y.length-x.length).slice(0,3);/* D-ODDS-JSS (laws 4/7): the slot-width sample odds = the LONGEST word of the kit ladder (KIT_ODDS, the 7 BAL.odds.cut bands), never a typed odds number */const OW=(typeof KIT_ODDS!=="undefined"&&KIT_ODDS.length?KIT_ODDS:[""]).reduce((a,b)=>String(b).length>String(a).length?b:a);ssSamp=(W.length?W:["Việc tháng"]).map(t=>["Việc tháng",`${t} · còn ${TPM()} tuần`,OW]);/* STORY-SPINE-D: an enemy month adds «kẻ thù ra tay» to the value (the slot width must hold it) */ssSamp.push(["Việc tháng",`${(W[0]||"Việc tháng")} · kẻ thù ra tay · còn ${TPM()} tuần`,OW,"kẻ thù ra tay"]);ssSamp.push(["Việc tháng","đã xong, chờ tháng sau"]);return ssSamp}
function ssSlot(){try{const c=ssChip();if(!c)return null;const tap=()=>{try{if(typeof kitGoalDetail==="function")kitGoalDetail()}catch(e){}};
 if(!c.left)return{l:"Việc tháng",v:"đã xong, chờ tháng sau",s:`Việc tháng: đã xong; tháng sau: ${c.next||""}`,tap};
 const v=`${c.t.replace(/^Việc tháng: /,"")}${c.em?" · kẻ thù ra tay":""} · ${c.left}`;/* STORY-SPINE-F (K-HUD-SLOT2-FOLD note «FOR FOREMAN D»): the SHORT value of an enemy month names the enemy, so on a tight row (Fold) it never reads like an open month; the weeks stay in the title + tap */return{l:"Việc tháng",v,vs:c.em?"kẻ thù ra tay":undefined,odds:c.odds||undefined,s:`${c.t} · ${c.left}${c.em?" · kẻ thù ra tay":""}${c.odds?" · "+c.odds:""}`,tap}}catch(e){return null}}
window.ssSlot=ssSlot;
/* STORY-SPINE-F (Foreman D LOOK order; law 3 + law 7): the chip's tap (kitGoalDetail §72, also the inline progress rows67 and the tabs — one data source, chapModel)
   names the month's FULL matter, «kẻ thù ra tay» in an enemy month, the weeks left and the odds word through the kit oddsChip (7 bands). Data row only, kit draws it. */
W("chapModel",o=>function(){const M=o.apply(this,arguments);try{if(M&&spineOn()){const c=ssChip();if(c&&c.left){const r=["Việc tháng",`${kitStatEsc(c.t.replace(/^Việc tháng: /,""))}${c.em?" · kẻ thù ra tay":""} · ${c.left}${c.odds&&typeof oddsChip==="function"?" "+oddsChip(c.odds):""}`,c.em?"r":""];M.risks=[r].concat((M.risks||[]).filter(x=>x&&x[0]!=="Việc tháng"))}}}catch(e){console.error("jss chapModel",e)}return M});
try{if(typeof kitHudSlotAdd==="function")kitHudSlotAdd("ss",{order:-1,hook:ssSlot,samples:ssSamples})}catch(e){console.error("jss slot",e)}window.__ssChip=()=>{const c=ssChip();return c?[c.t,c.em?"kẻ thù ra tay":"",c.left,c.odds].filter(Boolean).join(" · "):""};
}catch(e){console.error("jss",e)}})();
