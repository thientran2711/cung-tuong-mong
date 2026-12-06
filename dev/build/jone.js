/* ================= jone: EVERY act-merge door → a ONE-TAP act (worker DOOR-ONETAP, MAIN CHÍNH 168) =================
   Owner (OD 27/11): ~01:03Z/~01:05Z «one button, but she never loses odds control: the button shows ONE odds word before she taps; the game picks the
   BEST fit she has … never worse than her best old option; she controls risk with nhẹ/vừa/nặng tiers where the matter has them; the result tells the
   real topic/art/item» · ~01:07Z/~01:09Z «convert EVERY door … Ok sửa hết đi» · ~01:12Z «bấm vô hãm hại thì cái kết quả nó có thể là quẹt mực lên mặt
   này, có thể là tạt nước trà này … không có cái chuyện mà mình hãm hại nhẹ mà nó lại ra cái kết quả là rạch mặt» (the tier bounds the outcome; inside
   a tier, equal-weight REAL outcomes; no extra confirm after nặng) · ~01:14Z «npc và người chơi chung cũng giống vậy» (law 1: same acts for NPCs / co-op).
   Plan: dev/handover/reports/door-onetap.md. MODES per door row (ONE.M below; a row not listed = ONE):
     ONE  — tap = act. pick = among members that can run now: FAVOUR doors → highest odds (never worse than her best old way), tie → the row's pref, tie →
            the fixed seed; HARM doors → equal chance among them (seeded per target + buổi + door, so co-op host and guest pick the same).
            The button carries the picked member's odds (a.o → the kit word) and line.
     TIER — the standard choice card (PEND «door» / DOOR.card, KIT §7.1 tier in the title) with ≤ 3 rows nhẹ · vừa · nặng; each row runs one member OF
            THAT TIER picked by the ONE rule (harm: equal chance among that tier's real outcomes → never heavier than the tier).
     SPLIT — not one matter: the row is cut (ONE.fix) so its members stand as their own buttons / cards again.
   Members are NOT rewritten: a picked member runs its old road (doorPick → talk(-1-j) / DOOR.more go → doAct / empAct / deck act(i)) with its own price,
   lock, roll, result, co-op intent and log line. No number typed (law 4): odds, costs and gains are the members' own (BAL). ============================ */
(function(){if(typeof DOOR!=="object"||!DOOR||!DOOR.add)return;
const ONE={on:1};window.ONE=ONE;
/* E2-N1-RIVAL: the doors shown as ONE FLAT SET of tier buttons in a person pop-up (area (a): rival, Hoàng hậu, her chest) */
const FLAT=new Set(["P6","P7","P8","P9","P10","P13"]),FLATK=new Set(["rival","hh","chest"]);ONE.FLAT=FLAT;
/* r4 (RV-E2-19 FAIL 1): a flat harm / punish way's «thành» = what the TARGET loses = what SHE gets (law 3 «Được»). The kit parser sorts a «thành» piece by its
   colour (a «Sức −−» piece read red → Mất, «Không được gì thêm» on a locked card), so each target piece is marked as gain: the first «thành» piece (the deed
   itself) and every later one about her («nàng …») that is not her own cost (thiện cảm / oán); her own risks (hỏng / kèm / thiện cảm, oán) stay as they are */
function fGain(x){let ln=String(x==null?"":x);try{if(typeof kitLineOf==="function")ln=kitLineOf(ln);if(typeof kSplitTop!=="function")return ln;let lab="",first=false;
 return kSplitTop(ln,/ · /y).map(s0=>{const s=s0.trim();const ml=s.match(/^\s*(?:<[^>]+>)*\s*(tốn|thành|hỏng|bại|ngay|kèm)\s*:\s*/i);let pre="",b=s;
  if(ml){lab=ml[1].toLowerCase();pre=s.slice(0,ml[0].length);b=s.slice(ml[0].length);first=lab==="thành"}else if(lab==="tốn")lab="";
  if(lab!=="thành"||!b||/class="g"/.test(b))return s;const f0=first;first=false;const in0=b.replace(/^<span class="[rn]">([\s\S]*)<\/span>$/,"$1");if(/<span/.test(in0))return s;
  /* one piece may hold the deed AND her own cost («nàng vấp ngã: Danh nàng −−, thiện cảm −−, oán ta ++»): the target part is gain, thiện cảm / oán stay her loss */
  const Q=kSplitTop(in0,/, /y).map(x=>x.trim()).filter(Boolean),own=q=>/thiện cảm|oán/.test(q),tg=Q.filter(q=>!own(q)),ow=Q.filter(own);
  if(!tg.length||!(f0||tg.some(q=>/(^|[^\p{L}])nàng(?!\p{L})/u.test(q))))return s;
  return `${pre}<span class="g">${tg.join(", ")}</span>`+(ow.length?` · <span class="r">${ow.join(", ")}</span>`:"")}).join(" · ")}catch(e){return ln}}
/* a locked way's kit line is painted as a shut card (its deed filed under Mất, no «thành»): the face reads the way's line as if open — the lock and its why stay on the plaque */
function fLine(m,lk){try{if(lk&&m&&m.a&&typeof optLine==="function")return optLine(Object.assign({},m.a,{lock:false}))||m.x}catch(e){}return m.x}
ONE.gain=fGain;
const txt=h=>String(h==null?"":h).replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
const TI=["nhẹ","vừa","nặng"];
/* ---------- the table: mode, harm (equal chance) or favour (best odds), tiers by member id or name ---------- */
/* t: [[tier, RegExp on the member NAME | "<id>" , …], …] — read after the row's own tiers (jdoor J2 / jamove dl) */
const M={
 talk:{mode:"one",pref:"mend"},hc:{mode:"one",pref:"mend"},/* TALK-MERGE: the Hoàng hậu talk row (same topics, «Hầu chuyện») */                       /* MAIN 168 Q3: ONE auto topic; «Tạ lỗi» first while she bears a grudge (j9 offers it only then) */
 /* TALK-MERGE (OD 30/11 ~01:37Z/~01:41Z, MAIN 210): the talk side of a consort = ONE flat set NHẸ talk · VỪA «Giúp đỡ nàng» · NẶNG «Tặng quà»;
    the «Giao hảo» door (its own nhẹ/vừa/nặng beside the talk) is cut: Ghé chơi → talk, Mượn son phấn → the «Cầu xin» set (jtalkset), gift → «tq» */
 gh:{mode:"one",t:[["vừa",/^(Giúp đỡ nàng|Giúp chăm thú nuôi)/,"a:petcare"]]},
 tq:{mode:"one",t:[["nặng",/^Tặng quà/,"a:gift"]]},
 kg:{mode:"one"},                                     /* SPLIT from gh: «Kết giao» (alliance = another result) */
 /* the Emperor talk set: NHẸ «Hầu chuyện» (Tâng bốc · Nói thật lòng) · VỪA «Hiến nghệ» (Phô tài: her best art) · NẶNG «tk» (hầu cờ · đàn · dạo vườn · triều chính) */
 hau:{mode:"one",pref:"like"},
 pho:{mode:"one",pref:"art"},
 tk:{mode:"one"},
 dl:{mode:"tier"},                                    /* jamove tiers: nhẹ cành hoa · vừa quà trong rương */
 so:{mode:"one"},so2:{mode:"tier",t:[["nhẹ",/^Hầu chuyện, xem lén/],["vừa",/^Xem sổ nguyệt sự/]]},
 dola:{mode:"tier",t:[["nhẹ",/^Nghe ngóng chung/],["vừa",/^Sai đi dò la/]]},
 P5:{mode:"tier",harm:1,t:[["nhẹ",/^(Dò la|Nghe lén câu chuyện|Thử lòng)$/,"a:spy"],["vừa","a:bribe"],["nặng","a:bribel"]]},
 /* E2-N1-RIVAL (OD 30/11 ~01:41Z law 2, BTN-COUNT v2.1): the chest's plain look-alikes fold into their matter as variants of a tier (their own odds / cost /
    result kept, OD L2897): «Lấy trộm son phấn» → Lấy của nhẹ. (The «Chứng cứ» side — Dò la / Lục rương / Cài đồ / Vu oan / Tố cáo / Mặc cả — is owned by
    D-EVID-DOOR, FOREMAN E2 07:07Z: not touched here);
    «Ra uy» (P14: Tát · Phạt quỳ) folds into P6 = ONE matter «Làm nhục» (same result kind: she is shamed) */
 P6:{mode:"tier",harm:1},P7:{mode:"tier",harm:1},P8:{mode:"tier",harm:1},P9:{mode:"tier",harm:1},P10:{mode:"tier",harm:1,t:[["nhẹ",/^Lấy trộm son phấn$/]]},P14:{mode:"tier",harm:1},
 /* KEEP-CHOICE (MAIN 168 per owner ~01:12Z correction): she picks WHAT / WHOM herself (charge + listener, what to do with the proof) → the old card stays */
 P11:{mode:"keep"},P12:{mode:"keep"},
 wit:{mode:"keep"},
 sj:{mode:"keep"},                                    /* WORD-CLEAR-2 (law 11, same root as wit): «Thưởng phạt» (jhouse hsvDoorRow) was unlisted → ONE mode → one tap ran a picked reward / punishment / swap blind; now the card (each way with its own Tốn / Được / Mất) */                                   /* WORD-CLEAR (MAIN 210, owner 30/11 ~02:25Z): the witness door (jcover) — she picks the tier herself on its card (Tốn / Thành / Bại / Kèm + odds of all three first); before it was unlisted → ONE mode → one tap ran a picked tier (a blind kill) */
 P13:{mode:"tier",harm:1,t:[["nhẹ","e:cutpay"],["vừa","e:conf","a:takeaway"],["nặng","e:judge"]]},
 P13r:{mode:"one"},P13p:{mode:"one"},
 s_phan:{mode:"keep"},
 s_gh:{mode:"tier",t:[["nhẹ",/^Trò chuyện$/],["vừa",/^Biếu quà nhỏ$/]]},
 /* deck doors (DOOR.D k) */
 "hs-nghi":{mode:"tier",t:[["nhẹ",/^Nghỉ ngơi một lát$/],["vừa",/^Nghỉ ngơi dưỡng sức$/]]},
 /* ILLNESS-CURE (MAIN 182) + F-LAW2-FAM2/FAM3 (START_CORE law 2, canon 30/11): while she is ill the door is ONE matter, the cure: nhẹ rest / own medicine ·
    vừa thuốc from Thái y viện · nặng ONE button over thái y (bạc) / ngự y (cầu xin, Sủng) — the tier pick runs the way she can pay that stands best for her;
    the pulse-reading roads (no cure) stay off the tiers then. Well: the two pulse roads (Bạc + 1 khắc / 3 khắc + Sức) = ONE vừa button, the same pick.
    one:1 = a tier shows the ONE road that runs, with its own Tốn / odds (law 3). */
 "hs-thaiy":{mode:"tier",one:1/* F-LAW2-FAM2 law 3: a cure tier shows the ONE road that runs now (its own Tốn / odds), never the «Bạc 0 đến 40 · Sủng 0 đến 4» range */,get t(){let ill=false;try{ill=!!(S&&typeof illOf==="function"&&illOf(S))}catch(e){}
  return ill?[["nhẹ",/^(Tĩnh dưỡng|Tự bốc thuốc)$/],["vừa",/^Sang Thái y viện xin thuốc$/],["nặng",/^(Truyền thái y|Cầu xin ngự y)$/]]
   :[["nhẹ",/^(Tĩnh dưỡng|Tự bốc thuốc)$/],["vừa",/^(Sang Thái y viện xin bắt mạch|Xin bắt mạch|Mời thái y bắt mạch)$/],["nặng",/^Truyền thái y$/]]}},
 "hs-soksp":{mode:"tier",t:[["nhẹ",/^Xem sổ thị tẩm$/],["vừa",/^Hỏi sở thích Hoàng thượng$/],["nặng",/^(Xem sổ nguyệt sự|Xem lén sổ nguyệt sự)$/]]},/* E-N2-NIGHT: ONE flat set (law 2); the two nguyệt-sự ways = the nặng tier's variants (OD L2897) */
 "hs-docsach":{mode:"tier",t:[["nhẹ",/^Đọc sách giải khuây$/],["vừa",/^Đọc binh thư/]]},
 "hs-tainghe":{mode:"one",pref:"art"},
 "hs-taimat":{mode:"tier",t:[["nhẹ",/^Nghe ngóng chung$/],["vừa",/^Sai cung nữ đi dò la$/],["nặng",/^Cài tai mắt$/]]},
 "hs-roicung":{mode:"keep"},d_srv2:{mode:"keep"},d_cold4:{mode:"keep"},
 /* E-N4-SERV (law 2, owner 30/11 ~02:40Z): ONE flat set per matter, the merged ways = the tier's real variants, the row runs the best one for her now
    (favour pick: best odds word, never heavier than the tier); the result line names the way. Weights = the ways' own Tốn / risk (j42 SRVA, j14 BAL.ag.par3.cold). */
 d_srv0:{mode:"tier",t:[["nhẹ",/^(Quét sân, lau điện|Đốc thúc cung nữ quét dọn|Lui sau bình phong)$/],["vừa",/^(Dâng trà, hầu điểm tâm|Lĩnh đồ ở Nội vụ phủ|Quản sổ sách trong cung)$/],["nặng",/^Hầu trà khi ngự giá$/]]}/* RV-E2-5: «Việc chủ sai» (a sure walk to the errand place, o 100) left the door like «Theo hầu chủ»: inside nặng its sure odds always beat Hầu trà khi ngự giá (favour pick), so the ngự giá tea was never picked */,
 d_cold1:{mode:"tier",t:[["nhẹ",/^(Cầu xin|Nhờ .+ cầu xin|Gửi bài thơ cũ|Nhờ người bên ngoài)$/],["nặng",/^Nhờ .+ đưa thư kêu oan$/]]}/* RV-E2-5 (law 2: same result kind merges; Tốn/Được rise by tier): the 4 pleas all give «được tha» (free) and the old vừa was cheaper or weaker than nhẹ → ONE row, the game picks the best of the 4 for her; nặng = the kêu oan letter (minh oan + phục vị, his life at stake) */,
 d_srv1:{mode:"tier",t:[["nhẹ",/^(Nghe ngóng cho chủ|Canh chừng cung chủ)$/],["vừa",/^Tự đi dò la cho chủ$/]]},
 d_srv4:{mode:"tier",harm:0,t:[["nhẹ",/^Thêu khăn bán ra ngoài$/],["vừa",/^Lén giữ đồ/]]},
};
ONE.M=M;
ONE.mode=k=>(M[k]&&M[k].mode)||"one";
/* ---------- SPLIT: rows cut so their members stand alone (idempotent; jamove amRows may run later and re-add, so this runs before every use) ---------- */
function fix(){
 const gh=DOOR.byK("gh");if(gh){gh.n="Giúp đỡ nàng";gh.rep="Giúp đỡ nàng";gh.h="Giúp đỡ nàng.";gh.solo=1;gh.re=/^(Giúp đỡ nàng|Giúp chăm thú nuôi của nàng)/;if(gh.acts&&gh.acts.a)gh.acts.a=gh.acts.a.filter(k=>k==="petcare")}
 if(!DOOR.byK("tq"))DOOR.add({k:"tq",n:"Tặng quà",kinds:["rival","hh","chest","card"],rep:"Tặng quà",h:"Tặng quà cho nàng.",re:/^Tặng quà/,acts:{a:["gift"]},solo:1});
 if(!DOOR.byK("kg"))DOOR.add({k:"kg",n:"Kết giao",kinds:["rival","hh","chest","card"],rep:"Kết giao",h:"Kết giao với nàng.",re:/^Kết giao/,acts:{a:["ally"]},one1:1});
 const so=DOOR.byK("so");if(so)so.re=/^Xem sổ thị tẩm/;
 if(!DOOR.byK("so2"))DOOR.add({k:"so2",n:"Xem sổ nguyệt sự",kinds:["ksp"],rep:"Xem sổ nguyệt sự",h:"Xem sổ nguyệt sự: xem lén, hay lót tay.",re:/^(Xem sổ nguyệt sự|Hầu chuyện, xem lén sổ nguyệt sự)/});
 const p13=DOOR.byK("P13");if(p13){p13.n="Trừng phạt";p13.rep="Xử tội";p13.h="Chọn mức trừng phạt nàng.";p13.acts={e:["judge","conf","cutpay"],a:["takeaway"]}}
 if(!DOOR.byK("P13r"))DOOR.add({k:"P13r",n:"Ban thưởng",cat:"trung-phat",kinds:["rival","hh","chest","card"],rep:"Ban thưởng",h:"Ban thưởng cho nàng.",re:/^$/,acts:{e:["reward"]},one1:1});
 if(!DOOR.byK("P13p"))DOOR.add({k:"P13p",n:"Tha tội",cat:"trung-phat",kinds:["rival","hh","chest","card"],rep:"Tha tội",h:"Tha tội cho nàng.",re:/^$/,acts:{e:["pardon"]},one1:1});
 /* E2-N1-RIVAL: «Làm nhục» = P6 (Khoe quà ngự ban · Khiêu khích · Trút giận · Hạ nhục) + the P14 acts (Tát nhẹ · Phạt quỳ vừa, their own tiers); P14 keeps no member,
    so DOOR.ofId(a:tat) — hers and an NPC's (law 1) — reads «Làm nhục» */
 const p6=DOOR.byK("P6"),p14=DOOR.byK("P14");if(p6&&!p6.n1){p6.n1=1;p6.n="Làm nhục";p6.rep="Khiêu khích";p6.h="Làm nhục nàng.";
  const a6=((p6.acts||{}).a||[]),a14=(p14&&p14.acts&&p14.acts.a)||["tat","phatquy"];p6.acts=Object.assign({},p6.acts,{a:a6.concat(a14.filter(k=>!a6.includes(k)))});
  p6.tiers=Object.assign({},(p14&&p14.tiers)||{"a:tat":"nhẹ","a:phatquy":"vừa"},p6.tiers);if(!p6.kinds.includes("card"))p6.kinds.push("card")}
 if(p14){p14.acts={a:[]};p14.re=/^$/}
 /* a lone member of a flat matter (the chest's «Lục rương …» when no servant way is open, a lone «Tát» …) is still «<việc> · <tier>» (law 2: one face per matter) */
 for(const k of FLAT){const r=DOOR.byK(k);if(r)r.solo=1}
 const RX={P10:/^Lấy trộm son phấn$/};
 for(const k in RX){const r=DOOR.byK(k);if(!r||r.n1)continue;r.n1=1;r.re=new RegExp(`(?:${r.re.source})|(?:${RX[k].source})`);for(const x of ["rival","hh","chest"])if(!r.kinds.includes(x))r.kinds.push(x)}
 for(const k of ["s_xin"]){const i=DOOR.T.findIndex(r=>r.k===k);if(i>=0)DOOR.T.splice(i,1)}
 /* deck rows (Hành sự): cut the members that are another matter */
 for(const r of DOOR.D||[]){if(r.oneFx)continue;
  if(r.k==="hs-caobenh"||r.k==="hs-thinhan"||r.k==="hs-anthai"){r.roads=[];r.oneFx=1}
  else if(r.k==="hs-nghi"){r.re=/^(Nghỉ ngơi một lát|Nghỉ ngơi dưỡng sức)$/;r.oneFx=1}
  else if(r.k==="hs-tainghe"){r.re=/^(Múa trong yến tiệc|Kinh hồng vũ|Đánh cờ với Hoàng thượng|Đàn khúc Phượng cầu hoàng)$/;r.oneFx=1}
  else if(r.k==="hs-roicung"){r.re=/^(Nghĩ cách trốn khỏi cung|Dâng biểu xin xuất gia|Xin ban hôn cho |Xin về quê phụng dưỡng cha mẹ)/;r.oneFx=1}}
 DOOR.names=new Set(DOOR.T.map(r=>r.n))}
ONE.fix=fix;
(function(){const d0=DOOR.deck;DOOR.deck=function(r){const x=d0.apply(this,arguments);try{fix()}catch(e){}return x}})();
fix();
/* ---------- tiers + odds of a member ---------- */
function tierOf(r,m){const id=m.id||"";const T0=r.tiers||{};let t=null;try{t=T0[id]||null}catch(e){}if(t)return t;
 const L=(M[r.k]||{}).t||[];const n=txt(m.n);for(const row of L){for(let j=1;j<row.length;j++){const x=row[j];if(typeof x==="string"?x===id:x.test(n))return row[0]}}return null}
ONE.tierOf=tierOf;
/* two-way (law 1): an ACT key's tier from this table too (P5 Dò la, P12, P13 …), so NPC deeds sit in the same tier as her row */
(function(){const o0=DOOR.ofId;DOOR.ofId=function(id){const m=o0.apply(this,arguments);try{if(m&&!m.tier)m.tier=tierOf(m.r,{id,n:""})}catch(e){}return m}})();
function wordIx(x){const s=txt(x);for(let i=KIT_ODDS.length-1;i>=0;i--)if(new RegExp("(^|· )"+KIT_ODDS[i]+"( ·|$)").test(s))return i;return -1}
/* a sortable odds of a member: the option's own odds (oddsOf) when it is a talk/deck option; else the word printed in its line (ACT card buttons) */
function oddsM(m){if(m.a){try{return oddsOf(m.a)}catch(e){}}const i=wordIx(m.x);if(i<0)return 100;return Math.round((i+.5)*100/KIT_ODDS.length)}
ONE.odds=oddsM;
function hash(s){let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)}
/* the pref score of a favour member (ties only): his liked topic she knows · his favourite art / her strongest art */
function prefOf(r,m){const p=(M[r.k]||{}).pref;const n=txt(m.n);try{
 if(p==="like"){const E=S.emp||{};let s=0;for(const k in (E.likes||{}))if(E.known&&E.known[k]&&E.likes[k]&&n.toLowerCase().includes(String(E.likes[k]).toLowerCase()))s+=2;
  if(/triều chính/.test(n)&&E.traits&&E.traits.includes("chinh"))s+=1;return s}
 if(p==="mend")return /^(Tạ lỗi|Nhún nhường)$/.test(n)?2:0;
 if(p==="art"){const A=S.arts||{};const L={cam:/đàn|cầm/i,ky:/cờ|kỳ/i,thi:/thơ|thi/i,hoa:/vẽ|họa/i,vu:/múa|vũ/i,theu:/thêu/i};let s=0;
  for(const k in L)if(L[k].test(n))s=Math.max(s,(+A[k]||0)+((S.emp&&S.emp.known&&S.emp.known.art&&S.emp.likes&&S.emp.likes.art===k)?2:0));return s}}catch(e){}return 0}
/* ONE pick among members M (each {id, n, x, off, a?, cost?}); seed fixed per target + buổi + door (+ tier) → co-op host and guest agree */
function pick(r,L,seed){const ok=L.filter(m=>!m.off);if(!ok.length)return null;const h=hash(seed);
 /* E2-N1-RIVAL (OD L2897, owner 30/11 ~02:40Z «kết quả là do máy tự chọn theo cái nào tôi có lợi nhất lúc đó»): a HARM tier runs the variant MOST USEFUL TO HER
    now = the best odds word among the tier's open variants (never heavier than the tier: the caller passes that tier only), tie → seeded rotation (co-op agree) */
 /* START_CORE law 2 (repeated 30/11 ~07:00Z «ONE BUTTON, MANY REAL RESULTS … results read differently each time»): the pool = her best odds word and the
    word just below it (the pick favours her real state, never a far worse way), and the seed moves with every run of the door (seedOf: S.oneN, RV-E2-91), so the
    next tap of the same tier reads another real outcome; the face, painted with the same seed, names the one the tap runs */
 /* RV-E2-13: only the area-(a) flat doors (FLAT); «Dò la» P5 = the «Chứng cứ» side (D-EVID-DOOR) keeps its LIVE equal-chance pick */
 if((M[r.k]||{}).harm&&!FLAT.has(r.k))return hrw(ok,seed);
 if((M[r.k]||{}).harm){const B=pool(ok);return hrw(B,seed)}
 /* FAVOUR: the members whose odds WORD is the best word she has (never worse than her best old way, as she reads it), then the pref
    (his liked topic she knows / his favourite art · her strongest), then equal chance among the rest (seeded): variety of real outcomes, same word */
 /* a sure way and a «Rất vững» way read the same top word to her: one band */const lv=m=>{const o=oddsM(m);return o>=100?KIT_ODDS.length-1:(typeof oddsLv==="function"?oddsLv(o):Math.floor(o*KIT_ODDS.length/100))};
 const top=Math.max(...ok.map(lv));const C=ok.filter(m=>lv(m)===top);const pm=Math.max(...C.map(m=>prefOf(r,m)));const P=C.filter(m=>prefOf(r,m)===pm);
 return hrw(P,seed)}
/* RV-E2-91 (law 3, OD L2897 «the face names the one the tap runs»): the seeded choice = the member with the highest hash(seed:id) (rendezvous) — `list[h % n]` jumped to
   another way whenever ANY other member opened or closed between the face paint and the tap (a re-hung plaque showed «Quạt mực», the ✓ ran «Hắt nước»); now the
   pick moves only with the seed (law 2: each run of the door, S.oneN) or when the picked way itself closes */
function hrw(L,seed){let b=null,bh=-1;for(const m of L){const v=hash(seed+"|"+(m.id!=null?m.id:txt(m.n)));if(v>bh){bh=v;b=m}}return b}
ONE.lv=m=>{const o=oddsM(m);return o>=100?KIT_ODDS.length-1:(typeof oddsLv==="function"?oddsLv(o):Math.floor(o*KIT_ODDS.length/100))};
ONE.pick=pick;ONE.seedOf=(r,p,t)=>seedOf(r,who(p),t)/* E2-DCHAIN-2: the face / tap seed (turn:buổi:who:door:tier:door-run-count), read by tests — never a second rule */;
/* the pool a FLAT harm tier draws from (law 2 «many real results» + OD L2897 favour her): her best odds word and the word just below; the face lists exactly these (r3) */
function pool(ok){const lv=ONE.lv;if(!ok.length)return ok;const top=Math.max(...ok.map(lv));return ok.filter(m=>lv(m)>=top-1)}
ONE.pool=(r,L)=>{const ok=L.filter(m=>!m.off);return (M[r.k]||{}).harm&&FLAT.has(r.k)?pool(ok):ok};
function seedOf(r,who,tier){let t=0,b=0,q=0;try{t=S.turn||0;b=S.buoi||0;q=(M[r.k]||{}).harm&&FLAT.has(r.k)?((S.oneN||{})[r.k]||0):0}catch(e){}return [t,b,who==null?"":who,r.k,tier||"",q].join(":")}/* q: E2-N1-RIVAL law 2 «differently each time» (harm rows only). RV-E2-91 (law 3, OD L2897 «the face names the one the tap runs»): q = how many times THIS door has run (runM), never S.logSeq — any logged deed between the face paint and the tap (a walk, a day card, a re-open) moved the seed and the tap ran another way than the face («Quạt mực» shown, «Hắt trà» ran); the next run of the door still reads another outcome */
/* the why of a pick (~01:00Z: the result says what really happened and why it was the one) */
function whyOf(r,m,L){const ok=L.filter(x=>!x.off);if((M[r.k]||{}).harm)return"";
 const p=prefOf(r,m);const md=(M[r.k]||{}).pref;
 if(md==="like"&&p>=2)return"đúng chuyện ngài thích nghe";
 if(md==="mend"&&p>0)return"nàng đang giận ngươi";
 if(md==="art"&&p>0){let k="";try{const A=S.arts||{};k=Object.keys(A).sort((x,y)=>(+A[y]||0)-(+A[x]||0))[0]}catch(e){}return"môn ngươi giỏi nhất"+(S.emp&&S.emp.known&&S.emp.known.art?", lại hợp ý ngài":"")}
 return""}
/* ---------- members of a talk-side door (pop-up), same lists as the old card (jdoor PEND.door + DOOR.more) ---------- */
function members(pp,r){const out=[];let p=null;if(pp.kind!=null)pp.i=doorIdx(pp);p=curPeople()[pp.i];if(!p||!S.visit)return{p:null,L:out};let A=[];if(ONE.raw&&ONE.raw.p===p)A=ONE.raw.A;else try{A=doorRaw(p)}catch(e){return{p,L:out}}/* perf: inside one fold the raw list is the one the fold got */
 A.forEach((a,j)=>{if(!a||a.k61||a.door||DOOR.of(a.n,p.kind)!==r)return;const tc=talkK(a);const poor=!!(a.c&&a.c.bac&&S.bac+a.c.bac<0);
  const why=a.lock?txt(a.t)||"chưa làm được":poor?"không đủ bạc":!can(tc)?(txt(typeof whyTime==="function"?whyTime(tc):"")||"hết khắc buổi này"):"";
  let x="";try{x=optLine(a)}catch(e){}out.push({id:"t:"+txt(a.n),n:a.n,x,a,off:!!why,why,cost:tc,go:()=>doorPick(pp,j,a.n)})});
 if(typeof DOOR.more==="function"&&r.acts)try{for(const m of DOOR.more(p,r))if(!(r.hide||[]).includes(m.id)&&!out.some(o=>txt(o.n)===txt(m.n)))out.push(Object.assign({},m,{off:!!m.off,why:m.why||""}))}catch(e){console.error("one more",e)}
 return{p,L:out}}
ONE.members=members;
function who(p){try{const v=p&&p.ref;return v&&v.id!=null?v.id:(p&&p.kind)||""}catch(e){return""}}
/* run one member and say why it was the one (talk results: on the pop-up line; every result: Nhật ký) */
function runM(r,m,L,tier){try{S.oneN=S.oneN||{};S.oneN[r.k]=(S.oneN[r.k]||0)+1}catch(e){}/* RV-E2-91: the door run count (seedOf q) */const why=whyOf(r,m,L);const s0=typeof popMsg==="string"?popMsg:"";ONE.last={k:r.k,n:txt(m.n),id:m.id,tier:tier||null,why};
 (ONE.hist=ONE.hist||[]).push(ONE.last);if(ONE.hist.length>400)ONE.hist.shift();
 try{m.go()}finally{try{const head=`${r.n}${tier?" · "+tier:""}: ${txt(m.n)}${why?" — "+why:""}`;
  /* after the member's own result (the bubble shows the result first; the real member + why follow) */
  if(typeof popMsg==="string"&&popMsg!==s0&&!popMsg.includes(head)){popMsg=popMsg+` <span class="ef n">(${head})</span>`;try{render()}catch(e){}}
  if(typeof log==="function")log(head)}catch(e){}}}
ONE.runM=runM;
/* a ONE door tap / a TIER row tap */
function goOne(pp,r,tier){const {p,L}=members(pp,r);if(!p)return false;const T=tier?L.filter(m=>tierOf(r,m)===tier):L;const m=pick(r,T,seedOf(r,who(p),tier));if(!m)return false;runM(r,m,T,tier);return true}
ONE.go=goOne;
const wordOf=o=>o>=100?"":(typeof dfWord==="function"?dfWord(o):"");
/* TALK-MERGE r2 (RV-214 r1 item 1, law 3; MAIN 212 ruling «no cost may be hidden on the ONE face»): the face of a ONE door lists EVERY real cost of
   the ways it may run — the picked way's own (its option fields, as before) + each other open way's cost it does not share, named «<way>: <cost>»
   («Giúp đỡ nàng · vừa»: Bạc 20 when «Giúp đỡ nàng» runs; «Tặng quà · nặng»: one piece from her chest). Costs are read from the ways themselves
   (their c, their «chọn món trong rương» line) — no number typed (law 4); written as kit Tốn pieces («<stat> -n»), the kit act-card Tốn row shows them. */
const ITEM_RE=/chọn (một )?món[^·]*trong rương|chọn món trong rương/i,ITEM_COST="Món trong rương -1";
function costP(m){const c=(m.a?m.a.c:m.c)||{};const P=[];try{for(const k in c)if((c[k]||0)<0&&typeof NAMES==="object"&&NAMES[k])P.push(txt(fmt({[k]:c[k]})))}catch(e){}
 if(m.id==="a:gift"||ITEM_RE.test(txt(m.x)+" "+txt(m.a&&m.a.x)))P.push(ITEM_COST);return P}
function costX(m,F){const own=costP(m),out=[];const mine=new Set(m.a?Object.keys((m.a.c)||{}).filter(k=>(m.a.c[k]||0)<0).map(k=>txt(fmt({[k]:m.a.c[k]}))):[]);
 for(const q of own)if(!mine.has(q)&&!(!m.a&&q!==ITEM_COST)&&!out.includes(q))out.push(q);/* the picked way's own piece the option fields do not carry (the chest piece) */
 for(const o of F){if(!o||txt(o.n)===txt(m.n))continue;for(const q of costP(o))if(!own.includes(q)){const t=`${txt(o.n)}: ${q}`;if(!out.includes(t))out.push(t)}}return out}
ONE.costX=costX;
/* the face line: the extra Tốn pieces join the kit line as its own «tốn:» part (the same kit read — j25 optLine → kitParse — every path keeps its rows) */
(function(){if(typeof optLine!=="function")return;const o0=optLine;optLine=function(a){const X=a&&a.tonx;if(!Array.isArray(X)||!X.length||typeof kitParse!=="function")return o0.apply(this,arguments);
 /* the line's OWN last kit read is redone with the pieces added (inner reads by helpers stay untouched) */
 const k0=kitParse,add=" · tốn: "+X.join(", ");let last=null,lastR;kitParse=function(s){const r=k0.apply(this,arguments);last=String(s==null?"":s);lastR=r;return r};
 let r;try{r=o0.apply(this,arguments)}finally{kitParse=k0}return last!=null&&r===lastR?k0(last+add):r};window.optLine=optLine})();
/* E-GAIN3-LIVE law 3: a row that IS one member carries «Gợi ý» (jdoor doorHint, the J2 / talk door rows' own rule): base first (the E-GAIN3b-FIX rule) —
   the row's own line read by the kit; doorHint only when that says nothing gained. RV-183 (law 4 / 3, family): the kit read of the optLine HTML took a
   COST for a gain («Truyền thái y» Tốn Bạc 40 → «Thành: Bạc +»; Hối lộ Kính sự phòng, Dưỡng nhan, Sang Thái y viện xin thuốc «Sức +», Cầu xin ngự y «Sủng +»):
   a base read that only names one of the row's own costs as «+» is not a gain → the doorHint gate (DOOR.hintGain) answers instead. */
const HINT_ST={bac:"Bạc",suc:"Sức",sung:"Sủng",danh:"Danh",duc:"Đức",sac:"Sắc",tai:"Tài",tamco:"Tâm cơ"};
function costRead(b,c){const g=String(b||"").split(/[;,]/)[0].trim();if(!c)return false;for(const k in c)if((c[k]||0)<0&&HINT_ST[k]&&new RegExp("^"+HINT_ST[k]+" \\+").test(g))return true;return false}
function memberHint(m,n,x){const a=m.a||{n:m.n,x:m.x,c:m.c,o:m.o};const dh=typeof doorHint==="function"?doorHint(a,x):null,rn=n,rx=x,c=a.c;/* every row through the gate (E-GAIN3c-RV 6) */
 return dh?lv=>{let b="";try{b=kitHint({n:rn,x:rx},null,lv).hint}catch(e){}if(b&&!/^(chẳng được gì|không được mất gì)/.test(b)&&!costRead(b,c))return b;try{return dh(lv)}catch(e){return b}}:undefined}
function tierRows(r,L,wh){const rows=[];for(const t of TI){const T=L.filter(m=>tierOf(r,m)===t);if(!T.length)continue;
  const m=pick(r,T,seedOf(r,wh,t));
  const free=T.filter(x=>!x.off);const harm=(M[r.k]||{}).harm;
  let x="",n=`${r.n} · ${t}`;if(m){const ln=String(m.x||"");/* the member's own kit line (optLine HTML: odds · tốn · được · hỏng), unchanged */
   /* K-TIER-RANGE (kit keeper r2; OD L2896–L2897 «the face before the tap shows the tier's Tốn/Được/Mất range»; MAIN 211 03:17Z (1)): a tier that runs ONE of
      several kept ways shows the RANGE over its open ways (kit reader kitLineRange: Tốn per stat lowest–highest, Được / Mất / Kèm union, odds floor word +
      «khả năng từ X đến Y»), its ways named in the note; one open way = that way's own line and name, as before */
   const RL=typeof kitLineRange==="function"&&free.length>1&&!(M[r.k]||{}).one?free.map(y=>String(y.x||"")).filter(Boolean):[];
   if(RL.length>1)x=kitLineRange(RL,{note:`${harm?"ra một trong":"một trong"}: ${free.map(y=>txt(y.n)).join(", ")}`});
   else if(harm&&free.length>1&&!(M[r.k]||{}).one)x=`${ln} · ra một trong: ${free.map(y=>txt(y.n)).join(", ")}`;else{x=ln;n=`${txt(m.n)} · ${t}`}}
  const why0=(T[0]&&T[0].why)||"chưa làm được";
  /* KK79 (RV-196 FAIL-1 on K-HINT-KNOW, laws 3 + 4 + 11): a tier with NO free member read «Tốn: không · Được: Bạc +» — its line was only the lock
     words «chưa làm được: Thiếu bạc (cần 20)», and the kit hint read «(cần 20)» as a gain. A locked tier shows its first member's OWN kit line (its
     real Tốn / Được / Mất), locked with the why; the hint is the kit's reading of that line */
  const lm=!m&&T[0]&&String(T[0].x||"").trim()?T[0]:null;if(lm){x=String(lm.x);n=`${txt(lm.n)} · ${t}`}
  /* E-GAIN3-LIVE law 3: a row that IS one member carries that member's price + «Gợi ý» (jdoor doorHint, the J2 / talk door rows' own rule): the dialog
     kit reads its Được from the hint; with the line alone a deck row («Nghỉ ngơi một lát · nhẹ») read «chẳng được gì; nhưng Sức −» */
  let c,hint;const mm=m||lm;if(mm&&x===String(mm.x||"")&&x){c=mm.a?mm.a.c:mm.c;hint=memberHint(mm,n,x)}
  rows.push({t,m,T,n,x:x||(m?"chọn rồi xem kết quả ở bước sau":`chưa làm được: ${txt(why0)}`),c,hint,off:m?null:{why:why0},tonIt:mm&&mm.a&&mm.a.tonIt||undefined/* ITEM-USE (b) F-RV7 2: a member's chest pieces (kit tonIt) reach the tier row's Tốn */})}return rows}
ONE.tierRows=tierRows;
/* K-TIER-LEAD (kit keeper KK73 28/11, RV-190 follow-up; laws 2 / 11): a tier whose way is not open NOW (wrong buổi, not enough Sức, …) still
   names its road on the lead — «vừa: Nghỉ ngơi dưỡng sức (chưa làm được)» on the deck card, «vừa chưa làm được» on the dialog line — never a bare «—»
   that reads as «no dearer road» (the tier has one; its own row says why it is closed). «—» only when the tier really has no member. */
function tierOffTxt(x,named){const T=(x&&x.T)||[];if(!T.length)return "—";return named?`${txt(T[0].n)} (chưa làm được)`:"chưa làm được"}
/* perf: one paint asks the same person + door many times (render → dfActs → card); the members list is kept for that paint only (state stamp) */
const MC={c:new Map(),t:0};
function stamp(){try{return [S.turn||0,S.buoi||0,typeof used!=="undefined"?used:0,S.logSeq||0,S.bac|0,S.suc|0,S.place,Q.length,S.visit&&S.visit.talked,JSON.stringify(S.visit&&S.visit.tk||{}),JSON.stringify(S.arts||{}),(S.emp&&S.emp.known)?Object.keys(S.emp.known).length:0].join(":")}catch(e){return Math.random()}}
function memo(k,f){k=k+"#"+stamp();if(MC.c.has(k))return MC.c.get(k);const r=f();MC.c.set(k,r);if(!MC.t)MC.t=setTimeout(()=>{MC.c.clear();MC.t=0},0);return r}
/* ---------- (1) the pop-up: decorate the folded doors (button = the pick's odds word + line) ---------- */
(function(){const f0=doorFold;doorFold=function(p,A){try{fix()}catch(e){}const out=f0.apply(this,arguments);if(!ONE.on||!Array.isArray(out))return out;
 const raw0=ONE.raw;ONE.raw={p,A};try{const i=curPeople().indexOf(p);if(i<0)return out;const pp0=k=>doorPP(p,i,k);
  /* a split row with ONE member only (Kết giao act, Ban thưởng, Tha tội): its own one-tap button */
  for(const r of DOOR.T){if(!r.one1||out.some(d=>d&&d.door===r.k)||(r.kinds&&!r.kinds.includes(p.kind)))continue;const {L}=members(pp0(r.k),r);if(!L.length)continue;
   if(L.length===1&&L[0].id&&L[0].id[0]==="t")continue;/* a bare talk option already stands for it */
   if(L.every(m=>m.id&&m.id[0]==="a")&&typeof dfInPerson==="function"&&L.every(m=>dfInPerson(p).some(x=>"a:"+x.k===m.id)))continue;/* dfActs shows a lone ACT itself */
   out.push({n:r.n,door:r.k,o:100,fix:1,x:"",open:()=>doorOpen(p,r.k)})}
  const face=(d,r,L,sd)=>{
   const m1=pick(r,L,sd);
   /* TALK-MERGE r2 (RV-214 r1 item 2, law 3): a door with no way open NOW shows the way it WOULD run (its own line, locked with the why) — never the
      union of every member's gains (the NHẸ talk read «thiện cảm + · quý ++ · tin +++» from ways that are never the pick) */
   const m=m1||pick(r,L.map(x=>Object.assign({},x,{off:false})),sd);
   if(!m){d.lock=true;d.t=(L[0]&&L[0].why)||d.t||"chưa làm được";return false}
   if(m1){d.lock=false;delete d.t}else{d.lock=true;d.t=(L[0]&&L[0].why)||d.t||"chưa làm được"}const nm=txt(m.n);
   d.mx=String(m.x||"");d.pn=nm;/* RV-E2-91: the picked way's name — the ways face (ONE.face) always lists it with its own Tốn *//* D-FOCUS-GM (law 3): the picked member's OWN kit line, unflattened — the focus plaque reads its Được / Mất from it (jdf dfOneFace); the card keeps its ways face */
   if(m.a){/* the option fields the kit line reads (optLine: odds · tốn · được · hỏng) = the picked member's own */for(const f of ["o","oi","inner","c","w","l","lx","act","pk","k","tgt","tonIt"/* ITEM-USE (b) F-RV7 2: the chest pieces a member pays (kit tonIt) */]/* ACT-MOVE-6 law 3: k / tgt too — an act member (placeHarms k:spy …) keeps its AOUT result line */)if(m.a[f]!=null)d[f]=m.a[f];{const lx=String(m.a.x||"");d.x=/(^|·\s*)(thành|hỏng|kèm|được|bại)\s*:/i.test(lx.replace(/<[^>]+>/g,""))?`${lx} · (${nm})`/* ACT-MOVE-6 law 3: a labelled member line stays label-first (never «tên: thành: …» nested); the topic goes to Ghi chú */:[nm,lx].filter(Boolean).join(": ")}}
   else{d.o=oddsM(m);const ln=txt(m.x).replace(/^(Mong manh|Hiểm|Khó lường|Tùy duyên|Có cơ|Vững|Rất vững) · /,"");d.x=`${nm} · ${ln}`}
   {const F=L.filter(x=>!x.off);const X=costX(m,F.length?F:L);if(X.length)d.tonx=X}/* TALK-MERGE r2 (RV-214 r1 item 1, law 3, MAIN 212): no hidden cost on the ONE face */
   return true};
  for(const d of out.slice()){if(!d||!d.door)continue;const r=DOOR.byK(d.door);if(!r)continue;const {L}=memo(["m",p.kind,p.ref&&p.ref.id,p.name,r.k].join("|"),()=>members(pp0(r.k),r));if(!L.length)continue;
   const md=ONE.mode(r.k);if(md==="keep")continue;const tiers=TI.filter(t=>L.some(m=>tierOf(r,m)===t));
   /* E2-N1-RIVAL (law 2 «one matter = ONE FLAT SET ≤ 3, no door inside a button», OD 30/11 ~01:41Z; area (a) rival / HH / chest): a plot / punishment
      door no longer opens a tier card — it stands as up to 3 flat buttons «<việc> · nhẹ|vừa|nặng» side by side; each face = the variant it WILL run
      (best for her now, OD L2897) with that variant's own Tốn / Được / Mất + odds; the tap runs it (goOne with the tier) and the result names it */
   if(md==="tier"&&FLAT.has(r.k)&&FLATK.has(p.kind)&&tiers.length){const pos=out.indexOf(d);if(pos<0)continue;const B=[];
    for(const t of tiers){const T=L.filter(m=>tierOf(r,m)===t);const fd={n:r.n,door:r.k,o:100,fix:1,cat:d.cat,ftier:t,tsw:t,x:""};
     if(!face(fd,r,T,seedOf(r,who(p),t)))continue;fd.one="one";
     /* r3 (RV-E2-13 FAIL 1, law 3 + OD L2897 «the face before the tap shows the tier's Tốn/Được/Mất range»): a flat tier button's face = ITS OWN tier
        only — the kit tier range reader (kitLineRange §28.6r) over this tier's open variants: odds word (lowest, «khả năng từ X đến Y» when they differ),
        Tốn lowest–highest, Được / Mất / hỏng union, «ra một trong: …» naming the variants; one open variant = its own line (face above). Never the
        door's whole table (WORD-CLEAR-2 face skips `ftier`); the result names the variant that ran (ONE.runM log) */
     /* r4 (RV-E2-19 FAIL 1, law 3 + law 11): ONE reader for every flat tier face — open one way, open many ways AND locked (locked = the tier's own ways,
        its why stays on the lock) — always the labelled kit line (kitLineOf of each way's kit line, never the raw act text «<way>: <x>»), and the target's
        loss in «thành» is HER gain (fGain: green, the jaccr (4b) «<span class="g">» convention) so the kit files it under Được, her own risk stays Mất */
     {const Fv=fd.lock?T.filter(m=>String(m.x||"")):ONE.pool(r,T).filter(m=>String(m.x||""));if(Fv.length&&typeof kitLineRange==="function"){fd.kline=kitLineRange(Fv.map(m=>fGain(fLine(m,fd.lock))),{note:Fv.length>1?`${fd.lock?"gồm":"ra một trong"}: ${Fv.map(m=>txt(m.n)).join(", ")}`:txt(Fv[0].n)});fd.x=fd.kline;delete fd.tonx}}/* one way: its own line, its name in the note */fd.open=()=>{if(!goOne(doorPP(p,curPeople().indexOf(p),r.k),r,t))doorOpen(p,r.k)};
     Object.defineProperty(fd,"m",{value:T,enumerable:false});B.push(fd)}
    if(B.length)out.splice(pos,1,...B);continue}
   if(md==="tier"&&tiers.length>=2){const R=tierRows(r,L,who(p));
   /* K-TIER-RANGE / WORD-CLEAR-2 door face (law 3; btn-count-3011 §v2 ②.c: the door's «Được» held the tier odds «nhẹ Rất vững · vừa …», not the gain): the
      door's face = the RANGE over its open tiers (kitLineRange; sure — the door itself does not roll, its tiers do): Tốn lowest–highest, Được / Mất union,
      odds «khả năng từ X đến Y» in its own place (the note, read back by the plaque); a closed tier is named in the note */
   const OK=R.filter(x=>!x.off&&x.x),shut=R.filter(x=>x.off).map(x=>x.t);
   /* D-FOCUS-GM-6 (RV-D-21 F1, laws 3 + 11): a tier with >=2 open ways already holds a kitLineRange line («1 đến 2 khắc · Bạc 0 đến 15»); fed back into
      kitLineRange it read as a 0-cost variant and the door / plaque Tốn doubled («0 đến 2 khắc · Bạc 0 đến 40 · 1 đến 2 khắc · …»). The door range is taken
      over the MEMBER lines of every open way of every open tier (never a pre-merged range line); a one-way tier gives its own line, as before */
   const RL=[].concat(...(OK.length?OK:R.slice(0,1)).map(x=>{const F=(x.T||[]).filter(y=>!y.off&&String(y.x||"").trim());return F.length>1?F.map(y=>String(y.x)):[x.x]}));
   if(typeof kitLineRange==="function"){d.kline=kitLineRange(RL,{sure:1,note:shut.length?`${shut.join(", ")} chưa làm được`:""});d.x=d.kline}
   else d.x=R.map(x=>`${x.t} ${x.m&&!x.off?wordOf(oddsM(x.m))||txt(x.m.n):tierOffTxt(x,0)}`).join(" · ");d.one="tier";
   if(R.every(x=>x.off)){d.lock=true;d.t=R[0].off.why}continue}
   if(!face(d,r,L,seedOf(r,who(p))))continue;d.one="one";
   d.open=()=>{if(!goOne(doorPP(p,curPeople().indexOf(p),r.k),r))doorOpen(p,r.k)}}}
 catch(e){console.error("jone fold",e)}finally{ONE.raw=raw0}return out}})();
/* a door card opened from the focus view (her tap on «Hãm hại», a KEEP door …) was queued but never painted (seen on LIVE fa722503 too: Q 1, #modal hidden,
   no jdfv in-scene pick-up) — the card is painted at once through the normal showModal chain (jdfv takes it in-scene when her figure is up) */
(function(){const o0=doorOpen;doorOpen=function(){const n0=Q.length;const r=o0.apply(this,arguments);try{const m=Q[Q.length-1];const M=document.getElementById("modal");
 if(Q.length===n0+1&&Q.length===1&&m&&!m.dfSeen&&M){/* the focus view holds a centre card it cannot play in its scene: it steps back (✕, as her own close) and the card shows
   over the stage, like a door card from the pop-up card; then the normal showModal chain paints it (0 / 300 / 900 / 1500 ms, after the closing animation) */
  const paint=()=>{try{if(Q[0]!==m||m.dfSeen||!M.hidden)return;const F=typeof DF==="object"&&DF?DF.F:null;if(F&&F.open){try{F.close()}catch(e){}return}
   const dq=typeof DQ==="object"&&DQ?DQ:null;if(dq)dq.user=(dq.user||0)+1;try{showModal()}finally{if(dq)dq.user--}}catch(e){console.error("jone paint",e)}};
  [0,300,900,1500].forEach(t=>setTimeout(paint,t))}}catch(e){}return r};window.doorOpen=doorOpen})();
/* K-TIER-RANGE: an option that carries its whole kit line (`kline`, the ONE-door tier face above) is read as that line by every face (optLine) */
if(typeof optLine==="function"){const ol0=optLine;optLine=function(a){if(a&&typeof a.kline==="string"&&a.kline)return a.kline;return ol0.apply(this,arguments)};window.optLine=optLine}
/* ---------- (2) the TIER card (PEND «door»: saveable) — ≤ 3 rows nhẹ · vừa · nặng ---------- */
(function(){const P0=PEND.door;PEND.door=pp=>{try{fix()}catch(e){}const r=DOOR.byK(pp&&pp.k);if(!ONE.on||!r||pp.r!=null||ONE.mode(r.k)!=="tier")return P0(pp);
 const {p,L}=members(pp,r);if(!p||!L.length)return P0(pp);const R=tierRows(r,L,who(p));if(R.length<2)return P0(pp);
 const o=R.map(x=>{const row={n:x.n,x:x.x,c:x.c,hint:x.hint,go:()=>{const q=Object.assign({},pp);if(!goOne(q,r,x.t))return}};if(x.off)row.off=x.off;return row});o.push({n:"Thôi"});
 const nm=(typeof k61Named!=="function"||!p.ref||k61Named(p.ref))?(p.name||""):"";let wh=null;try{const w=doorWho(p);wh=w&&typeof WHO==="function"?WHO(w):null}catch(e){}
 return{t:`${r.h.replace(/^Chọn (mức và )?(cách|chuyện|lời|sổ|môn)[^.]*\./,"Chọn mức.")}${nm?` <b>${nm}</b>`:""}`,o,who:wh}}})();
/* ---------- (3) DECK doors (Hành sự / cung nữ / lãnh cung / khuê các): tap = one way, or the tier card ---------- */
function deckRow(b){const I=b.dataset.ddi.split(",").map(Number);const a=deck[I[0]];const road=DOOR.road();
 return (DOOR.D||[]).find(r=>r.roads.includes(road)&&(r.re?r.re.test(txt(a&&a.n)):(()=>{try{return r.key(a,deck)===b.dataset.ddoor}catch(e){return false}})()))||null}
function deckM(b){const I=b.dataset.ddi.split(",").map(Number),X=b.dataset.ddx.split(",").map(Number);
 return I.map((i,j)=>{const a=deck[i];if(!a)return null;let w="";if(!X[j]){try{w=txt(cardWhy(a))}catch(e){}w=w||txt(a.lock&&a.t)||"chưa làm được lúc này"}
  let c=1;try{c=cardCost(a)}catch(e){}let ln="";try{ln=optLine(a)}catch(e){}/* E-GAIN3-LIVE law 3: the member's own kit line (as the people doors' members, tierRows) — a.x alone dropped its w gains («Nghỉ ngơi một lát · nhẹ» showed no Sức +) */
  return{id:"d:"+txt(a.n),n:a.n,a,x:ln||a.x||"",off:!X[j],why:w,cost:c,go:()=>{setTimeout(()=>{try{act(i)}catch(e){console.error("jone deck way",e)}},0)}}}).filter(Boolean)}
ONE.deckM=deckM;ONE.deckRow=deckRow;
function deckRowR(b){const r=deckRow(b);return r?Object.assign({},r,{n:b.dataset.ddoor}):{k:"?",n:b.dataset.ddoor}}
function deckTap(b){if(!S||S.dead||Q.length)return true;const r=deckRowR(b);const L=deckM(b);const md=ONE.mode(r.k);
 if(md==="tier"){const tiers=TI.filter(t=>L.some(m=>tierOf(r,m)===t));if(tiers.length>=2){const R=tierRows(r,L,"me");
   const rows=R.map(x=>{const o={n:x.n,x:x.x,c:x.c,hint:x.hint,ddoor:1,tonIt:x.tonIt/* ITEM-USE (b) F-RV7 2: the chest pieces of the tier (kit tonIt) */,go:()=>{const m=pick(r,x.T,seedOf(r,"me",x.t));if(m)runM(r,m,x.T,x.t)}};if(x.off)o.off=x.off;return o});
   let wh=null;try{wh=typeof pMe==="function"?pMe():null}catch(e){}DOOR.card(b.dataset.ddoor,"Chọn mức.",rows,wh);return true}}
 const m=pick(r,L,seedOf(r,"me"));if(!m)return false;runM(r,m,L);return true}
ONE.deckTap=deckTap;
window.addEventListener("click",e=>{if(!ONE.on)return;const b=e.target.closest&&e.target.closest("#panel button[data-ddoor]");if(!b)return;try{const r=deckRow(b);if(r&&ONE.mode(r.k)==="keep")return}catch(x){}e.stopImmediatePropagation();e.preventDefault();if(b.disabled)return;
 try{deckTap(b)}catch(x){console.error("jone deck tap",x)}},true);
/* the deck door's small line: the pick (ONE) or the 3 tier words (TIER) */
function deckPaint(){const P=document.getElementById("panel");if(!P||!Array.isArray(deck))return;for(const b of P.querySelectorAll("button[data-ddoor]")){if(b.dataset.one)continue;b.dataset.one=1;
 try{const r=deckRowR(b);const md=ONE.mode(r.k);if(md==="keep")continue;const L=deckM(b);const p=b.querySelector("p");
  if(md==="tier"){const R=tierRows(r,L,"me");if(R.length>=2){if(p)p.textContent=R.map(x=>`${x.t}: ${x.m&&!x.off?txt(x.m.n):tierOffTxt(x,1)}`).join(" · ");continue}}
  const m=pick(r,L,seedOf(r,"me"));if(!m)continue;const i=deck.indexOf(m.a);if(p)p.textContent=txt(m.n);
  /* the pick's own odds chip + Tốn/Thành/Bại grid (the kit card of that way), so the word she sees is the way that will run */
  const tp=document.createElement("template");tp.innerHTML=String(cardH(m.a,i)).trim();const nb=tp.content.querySelector("button");if(!nb)continue;
  for(const sel of [".krow",".kgrid"]){const o=b.querySelector(sel),n=nb.querySelector(sel);if(o&&n)o.replaceWith(n)}}catch(e){console.error("jone deck paint",e)}}}
if(typeof renderPanel==="function"){const r0=renderPanel;renderPanel=function(){const r=r0.apply(this,arguments);try{deckPaint()}catch(e){}return r};window.renderPanel=renderPanel}
if(DOOR.refold){const f0=DOOR.refold;DOOR.refold=function(){const r=f0.apply(this,arguments);try{deckPaint()}catch(e){}return r}}
/* ---------- (4) NPCs (law 1, owner ~01:14Z): an NPC's harm deeds = the same door + tier, ONE real outcome by equal chance inside that tier ---------- */
if(typeof haOpts0==="function"){const h0=haOpts0;haOpts0=function(v){const O=h0.apply(this,arguments);if(!ONE.on||!Array.isArray(O))return O;
 try{const G=new Map(),out=[];for(const o of O){const d=o&&o.door;if(!d||!d.tier||!(M[d.k]||{}).harm){out.push(o);continue}const key=[d.k,d.tier,o.t&&o.t.id].join("|");
   if(!G.has(key)){G.set(key,[]);out.push(key)}G.get(key).push(o)}
  return out.map(x=>{if(typeof x!=="string")return x;const L=G.get(x);if(L.length===1)return L[0];const r=DOOR.byK(L[0].door.k)||{k:L[0].door.k};
   /* E2-N1-RIVAL (OD L2897 «NPCs pick the variant best for THEM», law 1 + law 2 «differently each time»): inside the door + tier the NPC runs one of her two most useful variants (u), seeded */
   const u=Math.max(...L.map(y=>y.u||0));const BU=L.slice().sort((x,y)=>(y.u||0)-(x.u||0)).slice(0,2)/* law 2 «differently each time»: her two most useful, the seed moves with each run of the door (S.oneN) */;const m=hrw(BU,seedOf(r,(v&&v.id)+">"+(L[0].t&&L[0].t.id),L[0].door.tier))/* RV-E2-91: rendezvous, not h % n */;
   ONE.npc=(ONE.npc||0)+1;return Object.assign({},m,{u,oneOf:L.map(y=>y.ak)})})}catch(e){console.error("jone npc",e);return O}}}
})();

/* ================= WORD-CLEAR-2 (RV-215 FAIL item 1 + MAIN ruling for (c), law 3 / 9 / 11): the DOOR FACE on the person card shows every way's real price
   and result BEFORE the tap. A KEEP / TIER door (the tap opens the choice card; nothing runs) showed only «Tốn <khắc>» + a merged «Được» (the witness door
   read «… nhận 15 lượng bạc» as her gain, hid Sức / Bạc / Đức / Danh; Giao hảo hid Bạc, Khiêu khích Danh, Hãm hại Bạc / Đức, Thưởng phạt Danh).
   Now the face is read from the SAME card the tap opens (PEND «door» rows, each row's own kit line — the line the card shows, no new number, law 4):
     Tốn     — one item per way «Nhẹ <việc>: 2 khắc, Sức 10» (exact amounts; a bạc paid only on success «Bạc 15 khi thành»)
     Được    — one item per way «Nhẹ <việc> (<odds word>): <its Được / Thành>»
     Ghi chú — one item per way «Mất (nhẹ <việc>): <its Kèm / Mất>; hỏng thì <its Bại>»
   Every item is one whole kit chip (kit act row kaRowH, list layout) — never fed to the hint parser, so no tier line is torn apart (RV-215 r2 SERV-ROAD
   lesson). A door whose ways cost only khắc and lose nothing keeps its old face. Interim until Foreman B's B-KIT-ROWS face (KIT READY → swap). ========== */
(function(){if(typeof DOOR!=="object"||!DOOR||typeof doorFold!=="function"||typeof ONE!=="object")return;
 const pl=h=>String(h==null?"":h).replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
 const OW=/^(Mong manh|Hiểm|Khó lường|Tùy duyên|Có cơ|Rất vững|Vững)(?![\p{L}])/u;
 const TIER={"nhẹ":"Nhẹ","vừa":"Vừa","nặng":"Nặng"};
 /* one way's kit line (the card row's x: kb / kr rows, or the older «kl» labels) → its parts, in the card's own words */
 function parts(h){h=String(h||"");/* a J2 act-door row carries its line as labelled words («Rất vững · tốn: 2 khắc, Đức 4 · thành: … · hỏng: …»): the kit reads it first (kitParse), as the card does */
  let rawTon=null;if(!/class="(kb|kl|kr)/.test(h)&&/(^|·\s*)(tốn|thành|hỏng|kèm|bại)\s*:/i.test(pl(h))&&typeof kitParse==="function"){
   /* its price is read from its own «tốn:» words (the exact amounts; the kit pass may move a Đức price to another row) */
   const mt=pl(h).match(/(?:^|·\s*)tốn:\s*([^·]+)/i);if(mt)rawTon=mt[1].split(",").map(x=>x.trim()).filter(x=>x&&x!=="không");try{h=kitParse(h)}catch(e){}}
  const R={odds:"",ton:[],gain:[],kem:[],fail:[],more:[]};const box=document.createElement("div");box.innerHTML=h;
  {const oc=box.querySelector(".kodds [title], .kodds b");const t=oc?pl(oc.getAttribute("title")||oc.textContent):"";const m=t.match(OW);if(m)R.odds=m[1]}
  const items=(v,cl)=>{if(!v)return[];const C=[...v.children].filter(e=>!e.classList.contains("ksep")&&(!cl||e.classList.contains(cl)===(cl!=="!r")));return (C.length||cl?C.map(e=>pl(e.textContent)):pl(v.textContent).split(" · ")).map(t=>t.replace(/^·\s*/,"")).filter(Boolean)};
  const rows=[...box.querySelectorAll(".kr")];
  if(rows.length){for(const r of rows){const l=pl((r.querySelector(".krl")||{}).textContent).toLowerCase(),v=r.querySelector(".krv"),L=items(v);
    /* «no loss listed as Được» (RV-215 item 1): a chip the kit itself colours as a loss (ef r) inside a Thành / Được row is a Mất of that way */
    const red=v?[...v.children].filter(e=>e.classList.contains("ef")&&e.classList.contains("r")).map(e=>pl(e.textContent)).filter(Boolean):[];
    if(/^tốn/.test(l))R.ton.push(...L);else if(/^(được|thành)/.test(l)){R.gain.push(...L.filter(x=>!red.includes(x)));R.kem.push(...red)}else if(/^bại|^hỏng/.test(l))R.fail.push(...L);else if(/^(kèm|mất)/.test(l))R.kem.push(...L);else if(!/^(cần|gợi ý|vì sao)/.test(l))R.more.push(...L)}}
  else{const P=String(h||"").split(/<span class="kl">([^<]*)<\/span>/);for(let i=1;i<P.length;i+=2){const l=pl(P[i]).toLowerCase(),b=document.createElement("div");b.innerHTML=P[i+1]||"";const L=items(b);
    if(l==="tốn")R.ton.push(...L);else if(/^(thành|được|ngay)/.test(l))R.gain.push(...L);else if(/^(hỏng|bại)/.test(l))R.fail.push(...L);else if(/^(kèm|mất)/.test(l))R.kem.push(...L);else R.more.push(...L)}}
  if(rawTon){R.ton=rawTon;const nt=x=>pl(typeof markTxt==="function"?markTxt(x,"ton"):x);R.kem=R.kem.filter(x=>!rawTon.some(t=>nt(t)===nt(x)));R.gain=R.gain.filter(x=>!rawTon.some(t=>nt(t)===nt(x)))}
  return R}
 const KH=/^\d+\s*khắc$/;
 let busy=0;
 function face(d){const p=d&&d._fp;if(!p||busy||d.ftier)return null;/* r3 (RV-E2-13 FAIL 1): a flat tier button (E2-N1-RIVAL, d.ftier) is ONE tier, never the door's table */const md=ONE.mode(d.door);if(md!=="keep"&&md!=="tier")return null;
  busy++;try{const i=curPeople().indexOf(p);if(i<0)return null;const P=PEND.door({i,k:d.door});const O=((P&&P.o)||[]).filter(o=>o&&(o.go||o.off)&&!/^Thôi/.test(pl(o.n)));if(O.length<2)return null;
   let raw=[];try{raw=doorRaw(p)||[]}catch(e){}
   const W=O.map(o=>{const n=pl(o.n),sp=n.split(" · "),t=TIER[sp[sp.length-1]]?sp.pop():"",nm=sp.join(" · ");const X=parts(o.x);
    /* a price paid only when it succeeds (the way's own w, e.g. Mua chuộc: Bạc on acceptance) is a price too → Tốn «Bạc 15 khi thành», not a gain / a Kèm mark */
    const a=raw.find(x=>x&&pl(x.n)===nm);const wn=a&&a.w?Object.fromEntries(Object.entries(a.w).filter(([k,v])=>v<0)):{};const wf=Object.keys(wn).length&&typeof fmt==="function"?pl(fmt(wn)):"";
    let ton=X.ton.map(x=>typeof markTxt==="function"?pl(markTxt(x,"ton")):x);if(ton.some(x=>KH.test(x)&&!/^0\s/.test(x)))ton=ton.filter(x=>!/^0\s*khắc$/.test(x));ton=ton.filter(x=>!/^không( tốn gì)?$/.test(x));/* a «0 khắc» beside the way's real khắc (in-person act lines) is not a second price */if(wf)wf.split(" · ").forEach(x=>ton.push(`${pl(markTxt(x,"ton"))} khi thành`));
    const kem=wf?X.kem.filter(x=>!wf.split(" · ").some(y=>x.split(" ")[0]===y.split(" ")[0])):X.kem;
    return {t,nm,lab:`${t?TIER[t]+" ":""}${nm}`,low:`${t?t+" ":""}${nm}`,odds:X.odds,ton,gain:X.gain,kem,fail:X.fail,off:o.off?pl(o.off.why||"chưa làm được"):"",oneOf:X.more.filter(x=>/^ra một trong/.test(x))}});
   /* RV-E2-91 (law 3 + MAIN 212 «no hidden cost», d-focus-gm «Hãm hại · nhẹ»): on a ONE door the tap runs the PICKED way (d.pn, its own line d.mx) — the door card rows
      need not hold it, and the lifted plaque named only the other ways' prices («Hắt nước: … · Đẩy xuống hồ sen: …») while the ✓ took «2 khắc, Đức 4»: the pick
      stands first with its own exact Tốn */
   if(d.one==="one"&&d.pn&&d.mx&&!W.some(w=>w.nm===pl(d.pn))){const X=parts(d.mx);const ton=X.ton.map(x=>typeof markTxt==="function"?pl(markTxt(x,"ton")):x).filter(x=>!/^không( tốn gì)?$/.test(x));W.unshift({t:"",nm:pl(d.pn),lab:pl(d.pn),low:pl(d.pn),odds:X.odds,ton,gain:X.gain,kem:X.kem,fail:X.fail,off:"",oneOf:[]})}
   if(d.one==="one"&&d.pn){const j=W.findIndex(w=>w.nm===pl(d.pn));if(j>0)W.unshift(W.splice(j,1)[0])}/* RV-E2-91 r2 F1 (law 3): the picked way stands FIRST also when the door card already lists it — the rest plaque shows the first way, which must be the way the ✓ runs */
   /* the old face stays when no way costs more than khắc and none loses anything */
   if(!W.some(w=>w.ton.some(x=>!KH.test(x))||w.kem.length||w.fail.length))return null;
   const it=(h,c)=>({h,c});
   /* a locked way still shows its price (law 3: the cost is known before she can take it) + why it is closed */
   const T=W.map(w=>it(`${w.lab}: ${w.ton.join(", ")||"không tốn gì"}${w.off?` (chưa làm được: ${w.off})`:""}`,w.off?"n":"t"));
   /* the pop-up keeps only Tốn + Ghi chú rows on a door face (its Được / Mất rows belong to one way): each way's result is ONE whole plain Ghi chú item,
      «Nhẹ <việc> (<odds>): được …; mất …; hỏng thì …» — plain text (a chip inside a chip is merged / de-duplicated by the kit row pass) */
   const L=W.filter(w=>!w.off||w.gain.length||w.kem.length).map(w=>it(`${w.lab}${w.odds?` (${w.odds})`:""}: ${[w.gain.length?`được ${w.gain.join(", ")}${w.oneOf.length?` (${w.oneOf.join(", ")})`:""}`:"",w.kem.length?`mất ${w.kem.join(", ")}`:"",w.fail.length?`hỏng thì ${w.fail.join(", ")}`:""].filter(Boolean).join("; ")}`,"n"));
   const row=(k,lab,I)=>{if(!I.length)return"";const h=kaRowH(k,lab,I);return /class="krv[^"]*klist/.test(h)?h:h.replace('class="krv','class="krv klist')};
   return `<span class="kb">${row("ton","Tốn",T)}${row("note","Ghi chú",L)}</span>`}
  catch(e){console.error("word-clear face",e);return null}finally{busy--}}
 ONE.face=face;
 const f0=doorFold;doorFold=function(p,A){const out=f0.apply(this,arguments);try{if(Array.isArray(out))for(const d of out)if(d&&d.door&&!d._fp)Object.defineProperty(d,"_fp",{value:p,enumerable:false,configurable:true})}catch(e){}
  if(typeof covWitName==="function")covWitName(p,out);/* «Đối phó nhân chứng <tên>» on every fold (jcover) */return out};window.doorFold=doorFold;
 if(typeof optLine==="function"){const o0=optLine;optLine=function(a){if(a&&a.door&&a._fp&&typeof a.srvFace!=="string"){const h=(typeof ONE.face==="function"?ONE.face:face)(a);if(h)return h}return o0.apply(this,arguments)}}})();
