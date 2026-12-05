
/* ================= NGƯỜI LẠ: SHE KNOWS NOBODY AT FIRST (j61, appended last; wraps, edits nothing) =================
   S.known {key:stage} with three reveal stages: 1 Thấy mặt (face, figure and role by dress), 2 Biết tên (name),
   3 Quen biết (traits, bars, relations). S.known lists people she has met or had identified. A new life knows only herself, her own servants, her family
   (same house, her father's clan head) and whom her origin plausibly knows. Everyone else is a stranger: grey
   silhouette (kitKnown(p) -> false), a descriptor of what is visibly true instead of the name ("Một phi tần áo bậc Tần",
   "Một thái giám", "Một nam nhân áo vàng"), no traits, bars or numbers, and only meeting acts (greet, ask a servant,
   scout, go see, visit) until identified. Ways to know someone: greeting / talking face to face, them speaking to her,
   the first night (the Emperor), the morning audience (thỉnh an), festival banquets (names announced), a servant's true
   report, scouting. Logged once: "<tên> xưng danh với ngươi.".
   Two-way: NPCs do not know newcomers either (her at the start, girls of a new tuyển tú). npcKnows(a,b) gates targeted NPC
   acts; they learn fast (each week, at audiences and festivals, when they act socially or meet her).
   Stages: greeting face to face -> 1; asking the name, a servant's true report, scouting, an introduction (audience,
   festival, someone addressing her) -> 2; further talk, spying or the first night (the Emperor) -> 3. The card shows
   the stage. Hooks: kitKnown(p) = face revealed (>=1), kitKnownName(p) = name known (>=2); unknown names show "???".
   Old saves: everyone present on load is fully known (3). */
let K61NEW=false,K61VER=0;const KREG={},K61SRC={};
function k61S(){if(!S)return null;if(S.known&&!S.kwm){S.kwm=1;k61WMig()}if(!S.known){if(K61NEW)return null;S.known={};S.nkn={};k61All().forEach(e=>{S.known[kOf61(e)]=3});S.kRids=rivals.map(v=>v.id);K61VER++}return S.known}
/* STAGE/LIST DESCRIPTORS ({kind,name,ini,col,info[,ref,sid]} from curPeople/homePeople, never real entities): resolve to the real person (ref, else her maid), never register the
   descriptor itself (review/emo-seal-vanish: kOf61 gave the maid descriptor a fresh key at level 0, so after one tap on its mood seal it became a "stranger" and its seal vanished).
   undefined = not a descriptor; null = descriptor with no known person (treated as known, as before); else the person. */
function k61StageDesc(e){return e&&typeof e==="object"&&e.kind&&e.ini!=null&&e.info!=null&&e.id==null?(e.ref||(e.kind==="maid"&&S&&S.maid)||null):undefined}
function kOf61(e){if(!e||!S)return"";{const d=k61StageDesc(e);if(d===null)return"";if(d)e=d}if(e===S)return"me";if(e===S.emp)return"emp";if(S.thO&&e===S.thO)return"th";let k;
 if((rivals||[]).includes(e))k="r"+e.id;else if(e.coop&&e.id!=null)k="r"+e.id/* coop-guest-names: the friend's stand-in while her entry is out of rivals (k61CoopFr) = her rivals key */;else if(e.sid!=null)k="s"+e.sid;else if(k=k61WKey(e)){if(typeof e.kk==="string"&&S.known&&S.known[k]==null&&S.known[e.kk]!=null)S.known[k]=S.known[e.kk]/* old save: what she knew under the old «x<n>» key */}else{if(!e.kk)e.kk=k61NewKey();k=e.kk}
 if(k61GuestOwn(e))k="g"+k;else if(k61HostCopy(e))k="h"+k;KREG[k]=e;return k}
/* flight-sid-rebirth (b) (law 6b, one j61 key = one person): a WORLD person (shared by both seats of a co-op room) is keyed from a stable
   world identity, never from the per-seat counter S.kseq: each seat issued «x<n>» lazily from its own counter, so the two seats could give two
   different world men the same «x34» and the world merge carried both (coop-sync-r review, after week 3 / rejoin, both seats).
   Palace men «n<id>» (S.men id, j22/jmen/j96), court officers «o<office>» (S.court), the five house heads «t<i>» (S.trieu.H, CLANS order) and
   the censor «tns» (S.trieu.ns), an NPC consort's child «c<name>» (names are one per person for life, jname/nmReg). «x<n>» stays only for her
   own people and passing records, issued by k61NewKey below. Old saves: the level she knew under the old «x<n>» (e.kk) is copied once to the new key (kOf61 + k61WMig). */
function k61WKey(e){try{if(!e||typeof e!=="object"||!S||e.coop)return"";if(e.id!=null&&(S.men||[]).includes(e))return"n"+e.id;
  for(const c in (S.court||{}))if(S.court[c]===e)return"o"+c;
  const T=S.trieu;if(T){if(T.ns===e)return"tns";if(T.H)for(const c in T.H)if(T.H[c]===e){const i=typeof CLANS!=="undefined"?CLANS.indexOf(c):-1;return"t"+(i>=0?i:c)}}
  if(e.name&&"fond" in e)for(const v of rivals||[])if(v&&!v.coop&&(v.kids||[]).includes(e))return"c"+e.name}catch(x){}return""}
function k61WMig(){try{if(!S||!S.known)return;for(const e of k61All())if(e&&typeof e.kk==="string")kOf61(e);const T=S.trieu;if(T&&T.ns)kOf61(T.ns)}catch(e){console.error("k61WMig",e)}}
/* ONE j61 KEY = ONE PERSON, the «x<n>» part of the same rule (SELSCENE-12 + SELSCENE-19 merge, law 11/14; world people use k61WKey above): a person with no id / sid / world key keeps the key she was given on herself (.kk)
   for life, but the counter that issued it lives on HER (S.kseq): (1) a new life in the same world (rebirth, a life ended at the selection — ban hoa,
   a new co-op player) starts S.kseq at 0 while every world maid / official / child still holds the old life's keys → x34 given twice (coop-e2e a3:
   «Bích Đào» maid of #15 and «Vân Nhi» maid of #23); (2) the two co-op seats each run a counter, and the merged world carries the host's keys to
   the guest → her next key = a key the host already gave. Rule: the first key of a life starts above every key any person still holds; a key a
   registered person holds is never issued again; the guest seat issues its own namespace («x<n>b»; /^x\d/ readers unchanged). Old saves keep
   every key they hold; solo and the host issue «x<n>» as before. */
const K61SQ=new WeakSet();
function k61NewKey(){let sx="";try{const W=window.COOPW;if(W&&W.on&&W.seat&&W.seat!=="a")sx=String(W.seat)}catch(x){}
 if(!K61SQ.has(S)){K61SQ.add(S);let m=+S.kseq||0;try{for(const p of k61All()){const r=/^x(\d+)/.exec(p&&typeof p.kk==="string"?p.kk:"");if(r)m=Math.max(m,+r[1])}}catch(x){}S.kseq=m}
 let k;do{S.kseq=(+S.kseq||0)+1;k="x"+S.kseq+sx}while(KREG[k]);return k}
/* coop-guest-names (law 6b, OD:L165 per PERSON): the two seats issue their own "x<n>" keys (S.kseq) and servant ids (sidN), so a person of the
   GUEST player (her maid, servants, children, home family — on her seat, and their copies on the friend entry of the host's seat) could share a
   key with a world / host person ("x1" = both players' maids): one S.known slot, one KREG slot → the mask read the other person's title over a
   name («Hàn lâm học sĩ ???», rv-hao-huu r2 A). Her people get their own namespace "g…" on BOTH seats; the host's people and the world keep
   the solo keys (old saves, solo and the host change nothing; her own people are always known on her seat, k61Own). */
function k61GuestOwn(e){try{const W=window.COOPW;if(!W||!W.on||!S||e.coop)return false;
  if(W.seat!=="a")return e===S.maid||(S.staff||[]).includes(e)||(S.kids||[]).includes(e)||!!(S.kc&&(S.kc.fam||[]).includes(e));
  for(const v of rivals||[])if(v&&v.coop&&(e===v.maid||(v.staff||[]).includes(e)||(v.kids||[]).includes(e)))return true}catch(x){}return false}
/* coop-guest-names r1 (law 1 two-way): the mirror on the GUEST seat — the copies of the HOST player's people on her entry (her children, maid,
   servants) carry keys issued by the host's counter, while this seat's own counter runs from the same shared value (S.kseq) and issues the
   same "x<n>" to its own new records: one key, two people. They get their own namespace "h…" on the guest seat, as hers get "g…" on the host. */
function k61HostCopy(e){try{const W=window.COOPW;if(!W||!W.on||!S||e.coop||W.seat==="a")return false;
  for(const v of rivals||[])if(v&&v.coop&&(e===v.maid||(v.staff||[]).includes(e)||(v.kids||[]).includes(e)))return true}catch(x){}return false}
function k61Ent(k){if(!k||!S)return null;if(k==="me")return S;if(k==="emp")return S.emp;if(k==="th")return S.thO||null;return KREG[k]||null}
function k61All(){const L=[];if(!S)return L;const add=e=>{if(e&&typeof e==="object"&&!L.includes(e))L.push(e)};
 add(S.emp);if(!S.thDead){S.thO=S.thO||{};add(S.thO)}add(S.maid);(S.staff||[]).forEach(add);(S.kids||[]).forEach(add);
 (rivals||[]).forEach(v=>{add(v);add(v.maid);(v.staff||[]).forEach(add);(v.kids||[]).forEach(add)});
 for(const c in (S.court||{}))add(S.court[c]);(S.men||[]).forEach(add);try{const T=S.trieu;if(T&&T.H)for(const c in T.H)add(T.H[c])}catch(e){}return L}
/* her own household (maid, servants hired later, her own children born later) lives with her: always fully known (review/face-reveal:
   new servants were "Thái giám ???" in her own guard-order and spy dialogs) */
/* kc-roads fix: her own family while she still lives at home (S.kc.fam, !S.kc.inPal) are her own people — known, mood and nature seen (all nine home roads) */
function k61Kin(e){try{return !!(e&&S&&S.kc&&!S.kc.inPal&&(S.kc.fam||[]).includes(e))}catch(x){return false}}
function k61Own(e){try{return e===S.maid||(!!e&&!!e.tm96&&(S.men||[]).includes(e))/* j96 Thanh mai trúc mã: her old love is a man she knew before the palace (mkMan96 known:1) — never veiled «một vị Thống lĩnh cấm quân» (road-dialogue dlgs-play rd:tm96b#arc) */||(S.staff||[]).includes(e)||(S.kids||[]).includes(e)||k61Kin(e)||(typeof isSrv==="function"&&isSrv()&&(e===srvM()||(e&&e.sid!=null&&((S.srv.met||[]).includes(e.sid)||ownerOf(e)===srvM()))))/* maid-8tabs #34/#35 (law 6b): a cung nữ knows her own chủ and the colleagues she serves with or has met (S.srv.met = her Đồng liêu) — never a grey «Người lạ» on the stage, the chủ row, the Đồng liêu pager, nor a card whose buttons the stranger rule greys out */}catch(x){return false}}
function k61St(e){if(!e||!S||e===S)return 3;{const d=k61StageDesc(e);if(d===null)return 3;if(d)e=d;if(e===S)return 3}const K=k61S();if(!K)return 3;if(k61Own(e))return 3;return +K[kOf61(e)]||0}
/* owner 11/15 (stranger rule, KIT §49.3): a consort Ta has NOT MET is a grey silhouette everywhere (portraits, strips, news rows, figures,
   the week book) — her name may be known, her face is not. Met = she talked / acted with her (S.met), or lives in the same palace
   (the "Đã quen" level alone is not enough: owner case "listed in Ân oán, Ta chưa gặp"). Everyone else keeps the face level (>= 1). */
function met61(e){try{return !!(S&&S.met&&S.met[e.id]!=null)||/* a meeting in week 0 stores 0 (review ts-a r6) *//* a cung nữ has met the consort she serves (review/small-bugs-2) */!!(S&&S.srv&&e&&S.srv.mid===e.id)||(typeof sameHouse==="function"&&sameHouse(S,e))}catch(x){return false}}
/* KNOW-NOTICE: the ONE writer of S.met (a face seen for the first time = a kit notice at that moment; later meetings only refresh the week) */
function k61MetSet(v){try{if(!S||!v||v.id==null)return;S.met=S.met||{};const first=S.met[v.id]==null;S.met[v.id]=wk();
 if(first&&v!==S&&typeof kitKnow==="function"&&!window.__k61noKn)kitKnow({key:"id:"+kOf61(v),pri:0,text:k61Named(v)?`Ngươi gặp ${k61Title(v)}.`:`Ngươi gặp ${k61Desc(v)}.`})}catch(e){console.error("k61MetSet",e)}k61RankSync()}
/* KNOW-NOTICE (owner rule covers "phẩm"): the rank of ANOTHER person she knows (face seen) changes — promotion, demotion, crowned Hoàng hậu, a friend in co-op — she is told once, batched
   (S.rkSeen[id] = the rank she last knew; the first sight of a face is already told by k61Know with the rank in its title/descriptor, this only records it). Called after every week, every promoteP and every k61Know/k61MetSet. */
function k61RankSync(){try{if(!S||!S.known||S.dead||typeof kitKnow!=="function")return;S.rkSeen=S.rkSeen||{};
 for(const v of rivals||[]){if(!v||v.id==null||v.out||v.alive===false||!isKnown61(v))continue;const k=String(v.id),r=rkOf(v)|0;
  if(S.rkSeen[k]==null){S.rkSeen[k]=r;continue}if(S.rkSeen[k]===r)continue;const up=r>S.rkSeen[k];S.rkSeen[k]=r;
  kitKnow({key:"rk:"+k,pri:3,text:`${k61Named(v)?v.name:k61Desc(v)} nay ${up?"được tấn phong":"bị giáng xuống"} ${rkName(v)}.`})}}catch(e){console.error("k61RankSync",e)}}
(function(){if(typeof endTurn==="function"){const e0=endTurn;endTurn=function(){const r=e0.apply(this,arguments);k61RankSync();return r}}if(typeof promoteP==="function"){const p0=promoteP;promoteP=function(){const r=p0.apply(this,arguments);k61RankSync();return r}}})();
/* ONE source of truth for "met" (review/small-bugs-2, LUẬT SỬA CẢ NHÓM): the chí tôn Hoàng thượng and Thái hậu are MET from the first
   day of palace life on every road (consort, cung nữ, lãnh cung): their face shows on the stage, in dialogs, news rows and the Tuần lục alike.
   The reigning Hoàng hậu is a consort: met61 (S.met / same palace). kitChiTonMet(k) answers the same for the stage chips (kitCourtKnown). */
function k61ChiTon(e){return !!(S&&e&&(e===S.emp||(S.thO&&e===S.thO)))}
function kitChiTonMet(k){try{if(!S)return true;if(k==="emp")return true;if(k==="th")return !S.thDead;if(k==="hh"){const q=typeof queenP==="function"?queenP():null;return !q||q===S||isKnown61(q)}}catch(e){}return true}
window.kitChiTonMet=kitChiTonMet;window.kitCourtKnown=kitChiTonMet;
function isKnown61(e){if(k61ChiTon(e))return true;if(k61St(e)<1)return false;if(S&&e&&e!==S&&(rivals||[]).includes(e))return met61(e);return true}
/* public figures (kit review): Hoàng thượng, Thái hậu and the reigning Hoàng hậu are known by name and title (stage 2) from the first
   day; their face (grey silhouette until then) shows after the first meeting / thỉnh an */
function k61Pub(e){if(!e||!S)return false;if(e===S.emp)return true;if(S.thO&&e===S.thO)return true;if(k61IsKid(e))return true;return !!((rivals||[]).includes(e)&&e.queen&&!e.out&&e.alive!==false)}
/* the Emperor's children are announced at birth: every name is public; the FACE only after she has met the child (owner 11/15, jht) */
function k61IsKid(e){return !!(e&&typeof e==="object"&&(e.sex==="m"||e.sex==="f")&&"fond" in e&&allKids().some(([k])=>k===e))}
function k61SeedChiTon(){try{if(!S||!S.known)return;if(S.emp){const k=kOf61(S.emp);if((+S.known[k]||0)<2)S.known[k]=2}if(!S.thDead){S.thO=S.thO||{};const k=kOf61(S.thO);if((+S.known[k]||0)<2)S.known[k]=2}
 /* goal-links r2 (owner OD 26/11 ~18:05Z + MAIN LOOK, law 6b real people): the Nội vụ phủ eunuch who sells (S.court.ped, roster c:ped) is a named person
    from the first day (name + face): her chapter tells her to go to HIM, so his name prints in the goal, «Cách làm» and his shop header, never «???» */
 const P=S.court&&S.court.ped;if(P&&P.name){const k=kOf61(P);if(k&&(+S.known[k]||0)<2)S.known[k]=2}}catch(e){}}
function k61Named(e){return k61St(e)>=2||k61Pub(e)}
/* co-op friend (owner OD:L165: "Người lạ" until met, reborn = unknown again; OD:L1061 header chip): while she has not met the friend, ONE label everywhere —
   the owner's wording (OD:L1060 "hảo hữu của ta", = the header chip + panel title in jcooptimer): "Hảo hữu của ta" (no rank, no "???"); met -> her real name (k61Named) */
const K61FR="Hảo hữu của ta";
function k61Coop(e){try{return !!(e&&e.coop&&!k61Named(e))}catch(x){return false}}
/* the friend can sit in rivals OR in a consort's staff (guest maid): look in the whole world, not only rivals */
function k61CoopEnt(){try{return k61All().find(e=>e&&e.coop)||null}catch(x){return null}}
window.k61Coop=k61Coop;window.k61CoopEnt=k61CoopEnt;window.K61FR=K61FR;
function kitKnown(p){try{const e=k61PortEnt(p);return e?isKnown61(e):true}catch(e){return true}}
function kitKnownName(p){try{const e=k61PortEnt(p);return e?k61Named(e):true}catch(e){return true}}
/* the ONE helper for a list of people printed in a line: names she knows (fmt(v), default the name) + "thêm N vị chưa quen biết" for the rest -
   never "Quý phi ???, Tần ???" (owner 16/11 'Phi ???'; reign-road fix). Used by Triều cục, sổ thị tẩm, thiên điện, ứng viên, quà, tư tình... */
function kitNameList(L,fmt,none){const f=fmt||(v=>v.name),K=[],U=[];for(const v of L||[])(kitKnownName(v)?K:U).push(v);const A=K.map(f);if(U.length){const T=[...new Set(U.map(v=>{try{return k61MaskT(v)}catch(e){return"phi tần"}}))];const t=T.length===1?T[0]:"người trong cung";A.push(U.length===1?`${K.length?"thêm ":""}một vị ${t}`:`${K.length?"thêm ":""}${U.length} vị ${t}`)}return A.join(", ")||none||""}
const K61STN=["Người lạ","Thấy mặt","Biết tên","Quen biết"];
function k61PortEnt(p){if(!p)return null;{const d=k61StageDesc(p);if(d!==undefined)return d===S?null:d}if(p.kk){if(k61WKey(p))return p/* a world person itself: her own e.kk is no longer her key */;return k61Ent(p.kk)}if(p.src&&K61SRC[p.src])return k61Ent(K61SRC[p.src]);if(p.__kp&&typeof p.__kp==="object")return p.__kp===S?null:p.__kp;
 if(S&&(p===S.emp||p===S.thO||(rivals||[]).includes(p)))return p;return null}
/* what she can see: the dress tells rank and role, nothing more */
function k61Kind(e){if(!S||!e)return"";if((rivals||[]).includes(e))return"consort";if(e===S.emp)return"emp";if(S.thO&&e===S.thO)return"th";
 for(const c in (S.court||{}))if(S.court[c]===e)return c==="ty"?"phys":c==="tq"?"tq":"eun";
 if((S.men||[]).includes(e))return"man";if(e.isMin)return"off";if(allKids().some(([k])=>k===e))return"kid";
 if(e.role==="maid"||(rivals||[]).some(v=>v.maid===e)||e===S.maid)return(e.age||BAL.ageMin)>=BAL.ageBand[1]||e.old?"mama":"maid";if(e.role==="eunuch"||e.role==="eun")return"eun";return"other"}
/* D-PLAY-B-FIX B52 (RV-D-29 FAIL 2, law 6b): the ROLE word she can SEE on a man of S.men (j22 MROLES: thị vệ, thái y, vương gia, nhạc sư, sứ thần, họa sư) —
   ONE source for the stranger desc (k61Desc «một vị vương gia») and the quote address (jvoice unnamedAddr «vương gia»); "" = no role she can see */
function k61RoleW(e){try{const r=e&&e.role;const M=r&&typeof MROLES!=="undefined"?MROLES.find(x=>x[0]===r):null;return M?M[1]:""}catch(x){return""}}
window.k61RoleW=k61RoleW;
function k61Desc(e){const k=k61Kind(e);
 if(k==="consort"){if(e.out)return"một vị phế phi";if(e.queen)return"Hoàng hậu";return`một vị ${RANKS[e.rank].n}`}/* owner 22:14Z: the rank title she sees — «một vị Thường tại», never «chưa quen biết» / «áo bậc» */
 if(k==="emp")return"một nam nhân áo vàng";if(k==="th")return"một quý phụ mặc phượng bào";if(k==="tq")return"một vị thái giám áo bậc Tổng quản";
 if(k==="eun")return"một vị thái giám";if(k==="phys")return"một vị thái y";if(k==="maid")return"một vị cung nữ";if(k==="mama")return"một vị ma ma";if(k==="off")return"một vị quan";
 if(k==="kid")return e.sex==="m"?"một hoàng tử":"một công chúa";
 if(k==="man"){const w=k61RoleW(e);return w==="sứ thần"?"một vị sứ thần ngoại bang":w?`một vị ${w}`:"một nam nhân áo gấm"}
 return"một người lạ"}
function k61Short(e){const k=k61Kind(e);if(k==="consort")return e.out?outTitleN(e):e.queen?"Hoàng hậu":RANKS[e.rank].n;if(k==="emp")return"Áo vàng";if(k==="th")return"Phượng bào";
 const d=k61Desc(e).replace(/^một (vị )?/,"");return d[0].toUpperCase()+d.slice(1)}
const k61Cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
function k61Title(e){const k=k61Kind(e);if(k==="consort")return typeof kitTitled==="function"?kitTitled(rkName(e),e.name):`${rkName(e)} ${e.name}`;if(k==="emp")return"Hoàng thượng";if(k==="th")return"Thái hậu";
 const T=(t,x)=>typeof kitTitled==="function"?kitTitled(t,x):`${t} ${x}`;/* KIT 9 kitTitled: no "Tổng quản thái giám Tổng quản …" */
 if(k==="tq")return T("Tổng quản thái giám",e.name);if(k==="phys")return T("thái y",e.name);if(k==="eun")return T("thái giám",e.name);if(k==="maid")return T("cung nữ",e.name);if(k==="mama")return T("ma ma",e.name);
 if(k==="off")return T((typeof TDOFF!=="undefined"&&TDOFF[e.c])||"quan",e.name);return e.name||"người ấy"}
/* becoming known (logged once); the other side learns her too when they meet */
/* the "how" of a meeting is appended to the log line as its own sentence: a bare fragment ("Thỉnh an", "gặp") must never dangle at the end of "Dạo này" (stat-fx-2) */
function k61How(h){h=String(h||"").trim();if(!h)return"";h=h.charAt(0).toLocaleUpperCase("vi")+h.slice(1);return /[.!?…"”)]$/.test(h)?h:h+"."}
function k61Know(list,how,quiet,st){st=st||2;how=k61How(how);if(!S||!k61S())return[];const L=(Array.isArray(list)?list:[list]).filter(e=>e&&e!==S&&k61St(e)<st);if(!L.length)return[];
 const nm=L.filter(e=>!k61Named(e)&&st>=2);const pubSeen=L.filter(e=>k61Pub(e)&&!isKnown61(e));const desc=L.filter(e=>!isKnown61(e)&&st===1).map(k61Desc);
 L.forEach(e=>{S.known[kOf61(e)]=st<2&&k61Pub(e)?2:st});K61VER++;
 try{/* KNOW-NOTICE: every gain of face / name / acquaintance = one kit notice at that moment (batched per act), also when the caller is quiet; not for a visitor announced at the door (jgreet __k61noKn) */if(typeof kitKnow==="function"&&!window.__k61noKn){const nmS=new Set(nm);
  for(const e of L){const key="id:"+kOf61(e);if(nmS.has(e))kitKnow({key,pri:2,text:`${k61Cap(k61Title(e))} xưng danh với ngươi.`});else if(st===1&&!k61Named(e))kitKnow({key,pri:1,text:`Ngươi gặp ${k61Desc(e)}.`});else if(st===1)kitKnow({key,pri:1,text:`Ngươi gặp ${k61Title(e)}.`});else if(st===3)kitKnow({key,pri:3,text:`Ngươi đã quen biết ${k61Title(e)}.`})}}}catch(x){console.error("k61KnowNotice",x)}k61RankSync();
 if(!quiet){if(nm.length)log(`<span class="g">${nm.map(k61Title).join(", ")} ${nm.length>1?"lần lượt xưng danh":"xưng danh với ngươi"}.</span>${how?" "+how:""}`);else if(pubSeen.length&&st<3)log(`Ngươi gặp ${pubSeen.map(k61Title).join(", ")}.${how?" "+how:""}`);else if(desc.length)log(`Ngươi gặp ${desc.join(", ")}.${how?" "+how:""}`);else if(st===3)log(`<span class="g">Ngươi đã quen biết ${L.map(k61Title).join(", ")}.</span>${how?" "+how:""}`)}return L}
function k61Meet(e,how,st){k61Know(e,how,false,st);if((rivals||[]).includes(e)){npcLearn(e,S);/* face to face = met (KIT §49.3 met61): a consort she meets is no longer a grey silhouette (review ts-a r6) */try{if(S&&e.id!=null){S.met=S.met||{};if(S.met[e.id]==null)k61MetSet(e)}}catch(x){}}}
/* ---- NPCs and newcomers (light): S.nkn[target] = {npcKey:1}; a missing entry means everyone knows the target ---- */
function npcKnows(a,b){if(!S||!S.nkn||!a||!b||a===b)return true;const T=S.nkn[b===S?"me":"r"+b.id];if(!T)return true;return !!T[a===S?"me":"r"+a.id]}
function npcLearn(a,b){if(!S||!S.nkn||!a||!b)return;const kb=b===S?"me":"r"+b.id;const T=S.nkn[kb];if(!T)return;T[a===S?"me":"r"+a.id]=1;
 if(liveRivals(true).every(x=>x===b||T["r"+x.id]))delete S.nkn[kb]}
function npcLearnAll(){if(S)S.nkn={}}
function k61Week(){if(!S||!S.known)return;S.nkn=S.nkn||{};S.kRids=S.kRids||rivals.map(v=>v.id);
 for(const v of rivals)if(!S.kRids.includes(v.id)){S.kRids.push(v.id);if(v.alive&&!v.out)S.nkn["r"+v.id]={}}
 for(const kb in S.nkn){const b=kb==="me"?S:RV(+kb.slice(1));if(!b||(b!==S&&(!b.alive||b.out))){delete S.nkn[kb];continue}/* NPC-PURPOSE G3: she learns who b is from a real source — she stood where b is (npcWit), or one who knows b tells her (npcTell: a grudge against b or a liking for her) */
  const U=liveRivals(true).filter(a=>a!==b&&!S.nkn[kb]["r"+a.id]);if(!U.length)continue;for(const w of npcWit(npwAt(b,null),null,{pool:U}))npcLearn(w.p,b);
  const K=liveRivals(true).filter(k=>k!==b&&npcKnows(k,b));for(const a of U)if(!S.nkn[kb]["r"+a.id]&&npcTell(b,{from:K.filter(k=>k!==a),to:a}))npcLearn(a,b)}}
/* ---- a new life: who she knows from the first day ---- */
function k61InitNew(){if(!S)return;S.known={me:3};k61SeedChiTon();S.nkn={me:{}};S.kRids=rivals.map(v=>v.id);const K=e=>{if(e)S.known[kOf61(e)]=3},o=S.origin&&S.origin.k;
 K(S.maid);(S.staff||[]).forEach(K);(S.kids||[]).forEach(K);
 rivals.forEach(v=>{try{if(sameHouse(S,v)){K(v);npcLearn(v,S)}}catch(e){}});
 try{const T=S.trieu;if(T&&T.H)for(const c in T.H)if(T.H[c].dadOf==="me")K(T.H[c])}catch(e){}
 if(o==="ch"){S.thO=S.thO||{};K(S.thO)}
 if(o==="cn"){K(S.emp);for(const c in (S.court||{}))if(c!=="ty")K(S.court[c]);rivals.forEach(v=>{K(v.maid);(v.staff||[]).forEach(K)})}
 if(o==="cnv"&&S.srv){const m=RV(S.srv.mid);if(m){K(m);npcLearn(m,S);K(m.maid);(m.staff||[]).forEach(K)}(S.srv.met||[]).forEach(id=>K(servById(id)))}
 rivals.forEach(v=>{if(v.oldmis){K(v);npcLearn(v,S)}});
 if(S.ally){const v=liveRivals(false).filter(x=>!sameHouse(S,x)).sort((a,b)=>aff(S,b)-aff(S,a))[0];if(v&&aff(S,v)>=netTh(S,"than")){K(v);npcLearn(v,S)}}
 K61VER++}
(function(){const s0=start;start=function(){K61NEW=true;let r;try{r=s0.apply(this,arguments)}finally{K61NEW=false}try{k61InitNew();if(Q.length)showModal();render()}catch(e){console.error(e)}return r}})();
(function(){const n0=normAll;normAll=function(){const r=n0.apply(this,arguments);try{if(K61NEW&&S&&!S.known)k61InitNew();k61SeedChiTon()}catch(e){}return r}})();
/* ---- portraits carry who they are (a key string); strangers render as the grey silhouette ---- */
(function(){const W=(name,get)=>{const f0=window[name];if(typeof f0!=="function")return;window[name]=function(){const r=f0.apply(this,arguments);try{const e=get.apply(this,arguments);if(e&&r){const k=kOf61(e);if(typeof r==="object")r.kk=k;else if(typeof r==="string"&&r)K61SRC[r]=k}}catch(x){}return r}};
 W("pv",v=>v);W("pEmp",()=>S.emp);W("pTH",()=>{S.thO=S.thO||{};return S.thO});W("pMaid",()=>S.maid);W("pDoc",()=>S.court&&S.court.ty);W("pServ",s=>s);W("pServ0",s=>s);
 W("pMan",m=>m);W("pMin",h=>h);W("kidFace",k=>k);W("pEunCourt",k=>S.court&&S.court[k]);W("pMsg",()=>S.court&&S.court.tq);W("courtSrc",(k,c)=>c);W("maidSrc",m=>m);
 W("pFaceOf",p=>{if(!p||p.kind==="chest")return null;if(p.kind==="ksp"&&!p.ref)return S.court&&S.court.ksp;if(p.kind==="peddler"&&!p.ref)return S.court&&S.court.ped;return null})})();
const K61U={};["f","m","k","e","fig-f","fig-m","fig-k","fig-e"].forEach(g=>{try{const im=new Image();im.onload=()=>{K61U[g]=1;kitRenderSoon(250)};im.src=`img/kit/unknown-${g}.webp`}catch(e){}});
function k61G(e){const k=k61Kind(e);return k==="kid"?"k":["emp","man","eun","tq","phys","off"].includes(k)?"m":"f"}
function k61Sil(p){const e=k61PortEnt(p);if(!e||isKnown61(e))return p;const g=k61G(e);
 return Object.assign({},p,{src:K61U[g]?`img/kit/unknown-${g}.webp`:"",ini:"?",col:"#8a8a8a",rw:p.rw?(k61Named(e)?k61Lab(e):k61Short(e)):p.rw,stranger:1})}
/* the same grey silhouette for a person Ta has not met (knows(v) false), whatever her face level: Ân oán strips + panel (KIT §49.3) */
function kitStrangerOf(v){const p=pv(v);const g=k61G(v);return Object.assign({},p,{src:K61U[g]?`img/kit/unknown-${g}.webp`:"",ini:"?",col:"#8a8a8a",stranger:1})}
window.kitStrangerOf=kitStrangerOf;
(function(){const c0=pcPort;pcPort=function(f,col,status){const g=k61Sil(f||{});return c0.call(this,g,g.stranger?g.col:col,status)}})();
(function(){const m0=mdH;mdH=function(p,cls){return m0.call(this,k61Sil(p||{}),cls)}})();
(function(){const p0=pframe;pframe=function(f,col){const g=k61Sil(f||{});return k61Pass(g,()=>p0.call(this,g,g.stranger?g.col:col))}})();
/* full-body figures on place screens: none for strangers (the silhouette token stays) */
(function(){if(typeof figFor!=="function")return;const f0=figFor;figFor=function(p,kind){try{if(kind!=="por"&&p&&S){const f=p===S?null:p.kind?pFaceOf(p):null;const e=p===S?null:f?k61PortEnt(f):(typeof p==="object"&&!p.ref?p:null);if(e&&!isKnown61(e)){const g="fig-"+k61G(e);return K61U[g]?`img/kit/unknown-${g}.webp`:""}}}catch(e){}return f0.apply(this,arguments)}})();
/* ---- the person card: a stranger shows only what is visible, and meeting acts ---- */
const K61WHY="Chưa biết người này là ai";
function k61Dis(b){if(!b||!/^<button/.test(b)||/data-(see|scout|visit|k61|pct|pg)=/.test(b))return b;if(/data-o=/.test(b))return b;
 let h=b.replace(/^<button([^>]*?)( disabled)?>/,"<button$1 disabled>");
 if(/<span class="kwhy">/.test(h))h=h.replace(/<span class="kwhy">[\s\S]*?<\/span>/,`<span class="kwhy">${K61WHY}</span>`);else if(/<small>/.test(h))h=h.replace("<small>",`<small><span class="kwhy">${K61WHY}</span> `);else h=h.replace(/<\/button>$/,`<small><span class="kwhy">${K61WHY}</span></small></button>`);return h}
function k61AskBtn(e){const k=kOf61(e);const o=od(BAL.odb.j61.odO+eyes(S)*8+((S.maid&&S.maid.loyal)||40)/5);
 return pbtn(`data-k61="ask" data-kk="${k}"`,"Hỏi người hầu: đó là ai?",`${word(o)} · tốn: ${BAL.time.cost.ask} khắc · thành: biết người này là ai (lời thật) · hỏng: người hầu cũng không biết`,whyTime(BAL.time.cost.ask))}
/* owner 11/15 08:00Z: no "3/3" — a plain level word, tap = what raises it and what it opens (KIT_GLOSS "Quen biết", jhc) */
const K61STW=["Người lạ","Mới thấy mặt","Biết tên","Đã quen"];
function k61StChip(st){const w=K61STW[st]||K61STN[st];return chip(typeof kitGloss==="function"?kitGloss("Quen biết",w):w,st>=3?"ok":"")}
(function(){const c0=pcard;pcard=function(o){try{const e=o&&k61PortEnt(o.f);if(e&&k61IsKid(e)){const a=arguments;return k61Pass(o.f,()=>c0.apply(this,a))}/* children: jht draws what the palace knows */const st=e?k61St(e):3;if(e&&!k61Named(e)){const pop=!!o.close;
  const G=(o.groups||[]).filter(g=>g&&g[1]).map(([hd,B])=>[hd,B.filter(b=>b&&/^<button/.test(String(b))).map(b=>pop?b:k61Dis(String(b)))]).filter(g=>g[1].length);
  if(!pop)G.unshift(["Làm quen",[k61AskBtn(e)]]);
  const chips=[k61StChip(st)].concat((o.chips||[]).filter(c=>c&&/class="chip loc/.test(c)));
  const how=st===0?"Chào hỏi khi gặp mặt, hỏi người hầu, hoặc sai tai mắt dò la thì mới biết.":"Đã thấy mặt, chưa biết tên: hỏi danh tính khi gặp, hỏi người hầu hoặc dò la.";
  return c0.call(this,Object.assign({},o,{name:k61Coop(e)?K61FR:k61Cap(k61MaskT(e))/* act-card3: role word, never «???» */,rank:(()=>{const d=k61Desc(e),t=String(k61MaskT(e)||"").toLowerCase();return !k61Coop(e)&&t&&String(d).toLowerCase().split(/\s+/).join(" ").endsWith(t)?"":k61Cap(d)})()/* RV-E2-91 (OD 29/11 ~19:34Z, law 3): the role word ONCE — «một vị Tần» under the name «Tần» is dropped; a description that adds something (một nam nhân áo vàng) stays */,ghen:null,lines:[`<span class="past">${K61WHY}. ${how}</span>`],chips,groups:G,note:o.note&&pop?o.note:"",empty:o.empty}))}
 if(e&&st<=2&&e!==S)return k61Pass(o.f,()=>c0.call(this,Object.assign({},o,{ghen:null,lines:[`<span class="past">Mới biết tên: tính nết, sủng ái, quan hệ chưa rõ. Trò chuyện thêm hoặc dò la để quen biết.</span>`],chips:[k61StChip(2)].concat((o.chips||[]).filter(c=>c&&/class="chip loc/.test(c)))})));
 if(e&&e!==S&&S&&S.known&&e!==S.maid&&!(S.staff||[]).includes(e)&&!(S.kids||[]).includes(e))return c0.call(this,Object.assign({},o,{chips:[k61StChip(3)].concat(o.chips||[])}))}catch(x){console.error(x)}return c0.apply(this,arguments)}})();
/* face strips: the label is the descriptor */
(function(){const p0=pager;pager=function(key,items,mk){try{items=items.map(t=>{const e=t&&k61PortEnt(t.f);return e&&t.name!=="Người lạ"&&!k61Named(e)?Object.assign({},t,{name:k61Coop(e)?K61FR:isKnown61(e)?k61Cap(k61MaskT(e))/* act-card3: role word */:"Người lạ"}):t})}catch(x){}return p0.call(this,key,items,mk)}})();
/* place screen tags */
function k61VisEnt(p){if(!p||p.kind==="chest")return null;try{return k61PortEnt(pFaceOf(p))}catch(e){return null}}
(function(){const r0=renderStage;renderStage=function(){const r=r0.apply(this,arguments);try{const ppl=curPeople();document.querySelectorAll("#tokens .tok").forEach(b=>{const p=ppl[+b.dataset.p];const e=k61VisEnt(p);if(e&&!k61Named(e)){const t=b.querySelector(".tag");if(t)t.textContent=k61Coop(e)?K61FR:isKnown61(e)?k61Cap(k61MaskT(e))/* act-card3: role word */:"Người lạ"}else if(e&&k61NoFace(e)){const t=b.querySelector(".tag");if(t&&t.textContent==="Người lạ"&&p.name)t.textContent=p.name}})}catch(e){}return r}})();
/* talking face to face: a stranger first; greeting (1 khắc, sure) reveals both ways and leaves the talk open */
let K61RAW=false;(function(){const d0=directActs;directActs=function(){K61RAW=true;try{return d0.apply(this,arguments)}finally{K61RAW=false}}})();
/* k61Gate(p,A): the ONE stranger gate of a talk list (greet first, every other option locked). greet-stranger (owner 18/11 01:38Z): a later
   talkOpts wrapper that answers a kind by itself without calling down (jmen "min" officials) skipped this gate, so a stranger official got the
   plain "Chào hỏi đúng lễ" (no face, no name). jgreet re-applies the gate as the last wrapper; already-gated lists pass through unchanged. */
function k61Gate(p,A){if(K61RAW||!Array.isArray(A)||(A[0]&&A[0].k61))return A;try{const e=k61VisEnt(p);const st=e?k61St(e):3;if(e&&st<2){const k=k61Kind(e);const big=k==="emp"||k==="th";const riv=(rivals||[]).includes(e);
  const g=st===0?{n:big?"Hành lễ":"Chào hỏi",o:100,fix:1,k61:"greet",kke:kOf61(e),x:`thấy mặt, rõ thân phận${riv?" · nàng cũng biết mặt ngươi":""} · chưa biết tên`}
   :{n:big?"Kính cẩn hỏi danh tính":"Hỏi danh tính",o:100,fix:1,k61:"name",kke:kOf61(e),x:`biết tên người này${riv?" · nàng cũng biết ngươi":""}`};
  return [g].concat(A.map(a=>Object.assign({},a,{lock:true,t:K61WHY})))}}catch(x){}return A}
window.k61Gate=k61Gate;
(function(){const t0=talkOpts;talkOpts=function(p){return k61Gate(p,t0.apply(this,arguments))}})();
(function(){const t0=talk;talk=function(oi){try{if(S&&popIdx!=null&&!S.dead&&!Q.length){const p=curPeople()[popIdx];const a=p&&talkOpts(p)[oi];
  if(a&&(a.k61==="greet"||a.k61==="name")){const e=k61Ent(a.kke);if(e&&can(BAL.btn.k61Greet.k)){spend(BAL.btn.k61Greet.k);const k=k61Kind(e);
   if(a.k61==="greet"){/* jgreet: ONE greeting name rule (rank + nết), the line says why */const G=greetName(S,e);popMsg=G.line;log(G.line)}
   else{k61Meet(e,k==="emp"?"Nam nhân áo vàng chính là Hoàng thượng; ngươi vội quỳ xuống.":"Người ấy xưng danh.",2);popMsg=k==="emp"?"Nam nhân áo vàng cho ngươi đứng dậy: “Trẫm đây.”":`${k61Cap(k61Desc(e))} khẽ xưng danh: “Ta là ${k61Title(e)}.”`}render()}return}
  const e=p&&k61VisEnt(p);const st0=e?k61St(e):3;const r=t0.apply(this,arguments);if(e&&st0===2&&S.visit&&(S.visit.tk||{})[popIdx])k61Know(e,"Trò chuyện thêm, ngươi hiểu người ấy hơn.",false,3);return r}}catch(x){console.error(x)}return t0.apply(this,arguments)}})();
/* asking a servant (true answers only) */
function k61Ask(k){const e=k61Ent(k);if(!e||!S||S.dead||Q.length||k61Named(e)||!can(BAL.time.cost.ask))return;const o=od(BAL.odb.j61.odO+eyes(S)*8+((S.maid&&S.maid.loyal)||40)/5);/* read before the spend (shown-odds r2-rv) */spend(BAL.time.cost.ask);
 if(roll(o))k61Know(e,`${S.maid.name} thưa: "Đó là ${k61Title(e)}."`);else log(`${S.maid.name} cũng không biết ${k61Desc(e)} ấy là ai.`);render()}
document.addEventListener("click",e=>{const b=e.target.closest("[data-k61]");if(!b||b.disabled)return;e.preventDefault();e.stopPropagation();if(b.dataset.k61==="ask")k61Ask(b.dataset.kk)},true);
/* acts on a stranger need knowing her first */
(function(){const b0=rvButtons;rvButtons=function(v,i){try{if(v&&!k61Named(v))return `<p class="past">${K61WHY}.</p>`}catch(e){}return b0.apply(this,arguments)}})();
(function(){const d0=doAct;doAct=function(i,k){const v=rivals[i];if(v&&!k61Named(v))return;const st=v?k61St(v):3;const r=d0.apply(this,arguments);try{if(v&&st===2&&k==="spy"&&!/bị phát hiện|bị bắt|hỏng/i.test(String(S.logs[0]||"")))k61Know(v,"Tai mắt dò la được tính nết, sủng ái của nàng.",false,3)}catch(e){}return r}})();
(function(){const s0=seeBtn;seeBtn=function(v){const h=s0.apply(this,arguments);try{if(h&&v&&!k61Named(v))return h.replace(`Đến gặp ${v.name.split(" ").pop()}`,"Đến gặp nàng")}catch(e){}return h}})();
(function(){if(typeof inviteBtn!=="function")return;const i0=inviteBtn;inviteBtn=function(v){const h=i0.apply(this,arguments);try{if(h&&v&&!k61Named(v))return k61Dis(h)}catch(e){}return h}})();
/* relation and faction tabs: strangers left out (no numbers), counted at the end */
function k61Hide(fn,st){const L0=liveRivals;liveRivals=function(q){return L0(q).filter(v=>k61St(v)>=st)};try{return fn()}finally{liveRivals=L0}}
function k61Unknown(st){return (rivals||[]).filter(v=>v.alive&&!v.out&&k61St(v)<(st||2))}
(function(){const r0=relHTML;relHTML=function(){if(!S||!S.known)return r0.apply(this,arguments);const h=k61Hide(()=>r0.apply(this,arguments),3);const n=k61Unknown(3).length;
 return h+(n?`<p class="past">Còn ${n} phi tần chưa gặp mặt: chưa xem được quan hệ. Gặp mặt trò chuyện, hỏi người hầu hoặc dò la để biết.</p>`:"")}})();
(function(){if(typeof facHTML!=="function")return;const f0=facHTML;facHTML=function(){if(!S||!S.known)return f0.apply(this,arguments);return k61Hide(()=>f0.apply(this,arguments),2)}})();
/* ---- ways she gets to know people ---- */
/* someone speaking to her in an event (a dialog she must answer) */
/* FACE REVEAL (owner 15/11 ~21:00Z, whole class): EVERY event dialog that SHOWS a person to her — comes to talk, picks a quarrel,
   frames / harms her, summons her, a merit task, a toilette reaction, a j67 arc step, a j68 event, a gift handed over in person: any
   Q item that carries the person (who / who2 / stage / faces / kit.subject) — reveals that person's FACE (stage >= 1; a consort also
   counts as met, met61) the moment the dialog opens, so the dialog itself already draws the real face and full-body figure, and so
   does every other screen afterwards (stage, news, Tuần lục, Ân oán). The NAME (stage >= 2) comes with it when the person speaks to
   her (a dialog with options and the person as `who`) or the text names her / him. Hoàng thượng / Thái hậu / Hoàng hậu / the
   Emperor's children are named from day one (k61Pub); the dialog now gives their face too (was: grey in summons, Thái hậu triệu,
   lake-trip / festival invitations). People only MENTIONED (a name in a news list, a tuyển tú roll, a rumour) stay strangers. */
function k61ShownEnts(m){const L=[];if(!m||!S)return L;const add=x=>{if(!x||typeof x!=="object")return;let e=null;
  try{e=k61PortEnt(x)||(x.__kp&&typeof x.__kp==="object"?x.__kp:null)||(k61All().includes(x)?x:null)}catch(er){}if(e&&e!==S&&!L.includes(e))L.push(e)};
 (Array.isArray(m.stage)?m.stage:[]).forEach(add);add(m.who);add(m.who2);add(m.kit&&m.kit.subject);(Array.isArray(m.kit&&m.kit.stage)?m.kit.stage:[]).forEach(add);
 (Array.isArray(m.faces)?m.faces:[]).forEach(f=>add(f&&f[0]));return L}
function k61NameIn(e,txt){return k61Vars(e).some(v=>txt.includes(v))}
/* panels she opens herself to look something up (Chứng cứ về X, Đã biết về X, Tâm trạng · X) only SHOW what she already has:
   never a meeting (review face-reveal r1: opening the intel / evidence panel of an unmet consort made her met) */
function k61Look(m){return !!(m&&m.kit&&m.kit.look)}
function k61Shown(m){try{if(!m||!S||m.__k61||!k61S()||k61Look(m))return;const E=k61ShownEnts(m);m.__k61=1;if(!E.length)return;
  const txt=String((m.t||"")+" "+(m.h||"")).replace(/<[^>]+>/g," ");let w=null;try{w=m.who?k61PortEnt(m.who)||m.who.__kp||m.who:null}catch(x){}
  for(const e of E){/* D-PLAY-B B16 (law 6b): a dialog whose own words call the speaker a stranger («một vị tú nữ», k61Desc) is no introduction — she only SEES
    her (stage 1); LIVE named her on the plate («Tú nữ Thôi Vân Yên») while the line said «một vị tú nữ» */
   let veil=false;try{const dsc=String(k61Desc(e)||"").toLowerCase();veil=!!dsc&&dsc.length>6&&txt.toLowerCase().includes(dsc)&&!k61NameIn(e,txt)}catch(x){}
   const talk=!!(m.opts&&m.opts.length)&&e===w&&!veil;const st=talk||k61NameIn(e,txt)?2:1;
   const how=k61Pub(e)?"":talk?"Người ấy đến tận nơi nói chuyện với ngươi.":"Người ấy hiện ra trước mặt ngươi.";
   if(k61St(e)<st||((rivals||[]).includes(e)&&!met61(e)))k61Meet(e,how,st)}}catch(x){console.error("k61Shown",x)}}
/* WHEN: only the dialog that is really drawn. j68 evGate (assembled before j61, so it runs INSIDE this wrapper) holds / drops optional
   events from Q right before drawing; revealing Q[0] before it ran met people whose dialog never opened (review face-reveal r1). So the
   reveal runs right after evGate; without j68 (or for an item left unrevealed) it runs here, before / after drawing. */
(function(){if(typeof evGate==="function"){const g0=evGate;/* D13 jspread (review spread-events-r3): evGate(1) = a dry sift inside a buổi change, nothing is drawn → no meeting */
 evGate=function(dry){const r=g0.apply(this,arguments);if(!dry)try{k61Shown(Q[0])}catch(e){}return r}}
 const s0=showModal;showModal=function(){try{if(typeof evGate!=="function")k61Shown(Q[0])}catch(e){}const r=s0.apply(this,arguments);
  try{const M=document.getElementById("modal");if(M&&!M.hidden&&Q[0]&&!Q[0].__k61)k61Shown(Q[0])}catch(e){}return r}})();
/* old saves (cheap backfill, once): a consort the old rule named in a dialog ("… đến tận nơi nói chuyện với ngươi") was never marked met,
   so she stayed a grey silhouette; her logged line marks her met now */
function k61Backfill(){try{if(!S||!S.known||S.k61bf)return;S.k61bf=1;const T=(S.logs||[]).map(x=>String(x).replace(/<[^>]+>/g," ")).filter(x=>/đến tận nơi nói chuyện với ngươi|tự đến gặp ngươi|tự tìm đến ngươi/.test(x));
  if(!T.length)return;S.met=S.met||{};for(const v of rivals||[])if(v.id!=null&&S.met[v.id]==null&&k61Named(v)&&T.some(x=>k61Vars(v).some(n=>x.includes(n))))k61MetSet(v)}catch(e){}}
(function(){const n0=normAll;normAll=function(){const r=n0.apply(this,arguments);try{if(!K61NEW)k61Backfill()}catch(e){}return r}})();
/* morning audience */
(function(){const a0=act;act=function(i){const a=deck[i];const was=a&&a.done;const r=a0.apply(this,arguments);try{if(a&&a.done&&!was&&S&&S.known){
  if(/^Thỉnh an Thái hậu/.test(a.n)&&!S.thDead){S.thO=S.thO||{};k61Know(S.thO,"Buổi thỉnh an, ngươi được dẫn đến trước mặt Thái hậu.")}
  if(/^Thỉnh an Hoàng hậu/.test(a.n)&&qOn()){const q=rivals[0];const others=k61Unknown().filter(v=>v!==q).sort(()=>Math.random()-.5).slice(0,2);
   k61Know([q].concat(others),"Buổi thỉnh an ở Càn Ninh cung, từng người được xướng tên.");[q].concat(others).forEach(v=>greetName(S,v,{ann:1}))/* jgreet: herald = the rule's announce step */}}}catch(e){}return r}})();
/* festival banquets: every name is announced */
(function(){const f0=festival;festival=function(title){const r=f0.apply(this,arguments);try{if(r&&S&&S.known){S.thO=S.thO||{};k61Know(liveRivals(true).concat(S.thDead?[]:[S.thO]),`${title}: tên từng người được xướng lên trước yến.`);npcLearnAll()}}catch(e){}return r}})();
/* the first night: she sees the Emperor's face */
(function(){const n0=nightFx;nightFx=function(){const r=n0.apply(this,arguments);try{if(S&&S.known&&k61St(S.emp)<3)k61Know(S.emp,"Đêm ấy, lần đầu ngươi được nhìn rõ long nhan.",false,3)}catch(e){}return r}})();
/* scouting identifies */
(function(){if(typeof scout!=="function")return;const s0=scout;scout=function(id){const v=rivals.find(x=>x.id===id);const r=s0.apply(this,arguments);try{if(v&&locKnown(v)&&!k61Named(v)){k61Know(v,"Tai mắt chỉ mặt, nói tên cho ngươi.");render()}}catch(e){}return r}})();
/* NPCs acting on her face to face: she meets them; NPCs cannot target someone they do not know yet */
const K61FACE=["help","visit","warn","provoke","humiliate","test","ally","feign","apologise","drop"];
(function(){if(typeof SOC!=="object")return;for(const k in SOC){const s=SOC[k];const ok0=s.ok,run0=s.run;
  s.ok=function(v,t){if(t&&v&&!npcKnows(v,t))return false;return ok0.apply(this,arguments)};
  s.run=function(v,t){const r=run0.apply(this,arguments);try{if(t===S&&K61FACE.includes(k)&&S.known&&v)greetName(v,S)/* jgreet: ONE greeting rule */}catch(e){}return r}}})();
(function(){const r0=runAct;runAct=function(a,t,k){try{if(a&&t&&a!==S&&(rivals||[]).includes(a)&&!npcKnows(a,t)){if(roll(BAL.odb.j61.rlTop))npcLearn(a,t);return""}
  if(a===S&&t&&(rivals||[]).includes(t))npcLearn(t,S);if(t===S&&a&&a!==S&&["ally","gift"].includes(k)&&S.known)greetName(a,S)/* jgreet: ONE greeting rule */}catch(e){}return r0.apply(this,arguments)}})();
(function(){const e0=endTurn;endTurn=function(){const r=e0.apply(this,arguments);try{k61Week()}catch(e){}return r}})();
/* ---- names of strangers never reach the screen: every text node is rewritten to the descriptor ---- */
const K61T="(?:(Hoàng hậu|Hoàng quý phi|Quý phi|Phế phi|Phi|Tần|Quý nhân|Thường tại|Đáp ứng) )?";let K61RX=null,K61RN=-1,K61RV=-1,K61RT=0,K61MAP={};
function k61Vars(e){const n=e&&e.name;if(!n||typeof n!=="string")return[];const w=n.split(" ").filter(Boolean);const V=[n];if(w.length>=3){V.push(w.slice(-2).join(" "));V.push(w[0]+" "+w[w.length-1])}return V.filter(x=>x.length>=4&&x.split(" ").length>=2)}
function k61Table(){if(!S||!S.known)return null;const now=Date.now();const rn=(rivals||[]).length;if(K61RX!==null&&K61RV===K61VER&&K61RN===rn&&now-K61RT<1500)return K61RX;K61RV=K61VER;K61RT=now;K61RN=rn;/* name-mask: a new consort (tuyển tú, a maid promoted) is in the table the same tick */
 const M={},prot=new Set();const ents=k61All();ents.push(S);
 /* coop-guest-names: the co-op SHARED people come first (the friend + the people of hers this seat shows), so no unmet local / world record
    with the same words takes her name (first holder wins below); her people known only through the room blob (not in this seat's list:
    her servants, home family, the friend herself while her entry is out of rivals) are protected by full name — never masked by another's title */
 const sh=k61Shared(ents);for(const e of sh.ents.reverse()){const i=ents.indexOf(e);if(i>=0)ents.splice(i,1);ents.unshift(e)}for(const n of sh.prot)prot.add(n);
 for(const e of ents){const kn=k61Named(e);for(const v of k61Vars(e)){if(kn){prot.add(v);M[v]=null}else if(!(v in M))M[v]=kOf61(e)}}
 for(const v of prot)M[v]=null;const keys=Object.keys(M).filter(v=>M[v]||prot.has(v));if(!keys.some(v=>M[v])){K61RX=false;return false}
 keys.sort((a,b)=>b.length-a.length);K61MAP=M;const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
 K61RX=kRx(`(?<![\\p{L}\\p{M}])${K61T}(${keys.map(esc).join("|")})(?![\\p{L}\\p{M}])`,"gu");return K61RX}
/* coop-guest-names: the shared people of a co-op seat. ents = the friend (her coop entry; while it is out of rivals — at home, pulled for the week
   end, between rebuilds — a stand-in {coop,id:pid,name} with her rivals key (a cung nữ: {coop,sid:pid}, her servant key), so she still reads «Hảo hữu của ta» until met) and the copies of
   her people in this seat's list; prot = full names of her people this seat only knows from the room blob (P of the other seat: nmPers) */
let K61CF=null;
function k61CoopFr(){try{const W=window.COOPW;if(!W||!W.on||!W.base||!W.base.P)return null;const P=W.base.P[W.seat==="a"?"b":"a"];if(!P||P.dead||!P.S||P.S.dead||!P.pid)return null;
  const nm=String(P.name||P.S.name||"");if(!nm)return null;const sv=!!(P.S.srv&&!P.S.srv.risen)/* she serves as a cung nữ: her entry is a servant {sid:pid} (key "s"+pid) */;
  if(!K61CF||(sv?K61CF.sid:K61CF.id)!==P.pid||K61CF.name!==nm)K61CF=sv?{coop:true,sid:P.pid,name:nm,role:"maid",fr:1}:{coop:true,id:P.pid,name:nm,rank:P.S.rank||0,out:!!P.S.out,fr:1};return K61CF}catch(e){return null}}
function k61Shared(ents){const o={ents:[],prot:[]};try{const W=window.COOPW;if(!W||!W.on)return o;let f=(rivals||[]).find(v=>v&&v.coop)||ents.find(e=>e&&e.coop)||null;
  if(!f){f=k61CoopFr();if(f){ents.push(f);kOf61(f)}}if(f){o.ents.push(f);for(const x of [f.maid,...(f.staff||[]),...(f.kids||[])])if(x&&ents.includes(x))o.ents.push(x)}
  if(W.seat!=="a")for(const x of [S.maid,...(S.staff||[]),...(S.kids||[])])if(x&&ents.includes(x)&&!o.ents.includes(x))o.ents.push(x);
  const P=W.base&&W.base.P&&W.base.P[W.seat==="a"?"b":"a"];if(P&&P.S&&!P.dead&&typeof nmPers==="function"){const have=new Set(o.ents.map(e=>e&&e.name))/* her person's own copy is here: it follows the knowledge rule itself */;
   for(const x of nmPers(P.S)){const n=x.o&&x.o.name;if(x.fp==="name"||!n||have.has(n))continue;o.prot.push(n)}}}catch(e){}return o}
window.k61CoopFr=k61CoopFr;window.k61Shared=k61Shared;
/* the mask for a name she does not know: "<title> ???" (title = what the dress shows), never a descriptor sentence */
function k61MaskT(e){const k=k61Kind(e);if(k==="consort")return e.out?outTitleN(e):e.queen?"Hoàng hậu":RANKS[cl(e.rank||0,0,7)].n;if(k==="emp")return"Hoàng thượng";if(k==="th")return"Thái hậu";
 if(k==="tq")return"Tổng quản thái giám";if(k==="eun")return"thái giám";if(k==="phys")return"thái y";if(k==="maid")return"cung nữ";if(k==="mama")return"ma ma";
 if(k==="off")return(typeof TDOFF!=="undefined"&&TDOFF[e.c])||"quan";if(k==="kid")return e.sex==="m"?"Hoàng tử":"Công chúa";
 if(k==="man"){const r=e.role;return r&&!/^(Công tử|Nam nhân)$/i.test(r)?r:"công tử"}return"người"}
function k61Mask(e,before,plain){if(k61Coop(e))return K61FR;const t=k61MaskT(e);if(plain)return `một vị ${t}`;/* plain = prose/log wording (no literal ???; name-mask) */const b=String(before||"").replace(/\s+$/,"").toLowerCase();return b.endsWith(t.toLowerCase())?"":k61Cap(t)}/* act-card3 CANON OVERWRITE (OD 29/11 ~19:34Z «never «???» (unknown = role word)», law 14 over OD:L673): a stranger's tag / plate / row = her ROLE WORD alone («Thường tại», «Thái giám», «Thái y»), never «<tước> ???» */
/* public announcements (thẻ bài lật, sớ hặc tội at court, thánh chỉ, tấn phong / giáng / phế, births): everyone named in them
   becomes known by name and title (stage 2) the moment it is announced */
const K61ANN=/thẻ bài của|sớ (?:hặc|khen|xin)|thánh chỉ|sắc phong|tấn phong|được phong|phong (?:Hoàng quý phi|Quý phi|Phi|Tần|Quý nhân|Thường tại|Đáp ứng) |lập .{1,60}? làm (Hoàng hậu|Thái tử|Hoàng quý phi)|bị giáng|giáng xuống|bị phế|xướng tên|hạ sinh|băng hà/i;
function k61Announce(text){try{if(!S||!S.known||!text)return false;const t=String(text).replace(/<[^>]+>/g," ");if(!K61ANN.test(t))return false;const L=[];
 for(const e of k61All()){if(k61Named(e))continue;if(k61Vars(e).some(v=>t.includes(v)))L.push(e)}if(L.length){k61Know(L,"",true,2);K61RX=null}return L.length>0}catch(e){return false}}
/* name-mask (LUẬT SỬA CẢ NHÓM): EVERY log line (= Nhật ký, result sentences, toasts) passes the one kit mask once: a person she has not met by name
   never prints as a raw name ("Hà Thục Lan sang cung ngươi thăm hỏi" -> "Một vị Tần chưa quen biết sang cung ngươi thăm hỏi"); announcements first */
(function(){const l0=log;log=function(h){try{k61Announce(h);if(typeof h==="string"&&S&&S.known)h=k61Scrub(h,true,"",h,true)}catch(e){}return l0.call(this,h)}})();
let K61PL=null;function k61Places(){if(K61PL)return K61PL;const L=new Set();const add=n=>{if(typeof n==="string"&&/ (?:cung|điện|viện|hiên|các|phủ|uyển)$/i.test(n))L.add(n.toLowerCase())};
 try{Object.keys(((typeof BAL!=="undefined"&&BAL.banCung)||{}).danh||{}).forEach(add)}catch(e){}try{if(typeof PLNAME!=="undefined")Object.values(PLNAME).forEach(v=>add(v&&v[0]))}catch(e){}
 try{if(typeof PALN!=="undefined")PALN.forEach(add)}catch(e){}try{if(typeof HOMEN!=="undefined")add(HOMEN)}catch(e){}try{if(typeof places==="function")places().forEach(x=>add(x&&x.n))}catch(e){}
 return K61PL=[...L]}/* fix-7 r2 (BIG REVIEWER #5): the words are kept ONLY inside a REAL place name of the game (banCung + PLNAME + map), never before any place word («… các cung nữ», «… phủ đầu», «… điện hạ» stay masked) */
function k61InPlace(str,off,len){const s=String(str).toLowerCase();for(const P of k61Places()){let i=s.indexOf(P);while(i>=0){if(i<=off&&off+len<=i+P.length)return true;i=s.indexOf(P,i+1)}}return false}
const K61SENT=/^\s+(?!thiện cảm|oán|ghen|Ân|quý |→|·|[-+−\d])[a-zà-ỹ]{2,}/;/* a lowercase word follows the name = the name is a sentence subject */
function k61Scrub(s,lead,prev,ann,plain,post){const rx=k61Table();if(!rx||!s)return s;rx.lastIndex=0;if(!rx.test(s))return s;rx.lastIndex=0;
 return s.replace(rx,(m,ti,nm,off,str)=>{const k=K61MAP[nm];if(!k)return m;const e=k61Ent(k);if(!e||k61Named(e))return m;
  if(ann&&k61Announce(ann))return m;
  /* button-crawl-fix-7 (robot s10 «Hà cô cô ở Tổng quản thái giám ??? cung»): words that are a PLACE (a palace / hall named like an unknown person,
     «Vĩnh Thọ cung» vs a servant «… Vĩnh Thọ») are never masked — same rule as the map labels (K61SKIP), now for prose too */
  if(k61InPlace(str+(post||""),off,m.length))return m;
  const before=(ti?"":(prev||""))+str.slice(0,off);const aft=str.slice(off+m.length)||post||"";let d=k61Mask(e,before,plain||K61SENT.test(aft)||(/^\s*([,;.!?…)]|(và|cùng|với)\s|$)/.test(aft)&&/(^|[^\p{L}])\p{Ll}[\p{L}]{1,}/u.test(str.replace(rx,"").replace(/<[^>]+>/g," "))));/* D-PLAY-B B52: a list item inside a sentence («Vào hầu: X, Y …») is prose too (k61ListChip) *//* owner 24/11 ~21:58Z: «???» never as the SUBJECT of a sentence — «Một vị Phi tâu xin …»; the «???» tag stays on a name tag / chip (nothing but a stat or a separator follows) */
  /* idempotent (review/coop-main-faults): a mask that holds the name itself (a friend named "Hảo hữu" → "Hảo hữu của ta") is already
     in place when the text around the name reads the mask; masking it again grew the line forever and hung the page (the two DOM observers, this one
     and j84's, kept answering each other) */
  {const dl=String(d||"").toLowerCase(),j=dl.indexOf(m.toLowerCase());if(j>=0&&off>=j&&str.slice(off-j,off-j+dl.length).toLowerCase()===dl)return m}
  /* E2-ROLL-PCT (RV-E2-54 nit, VANPHONG «giữa câu viết thường», law 11): «(» starts a capital only when the bracket itself opens the line / a sentence («(Một vị Phi …)» alone); mid-sentence «… máu Thử nhi (một vị Quý phi sai)» stays lower case (was: any «(» → «Một») */const pre=str.slice(0,off),bk=/\(\s*$/.test(pre);/* RV-E2-56: the bracket test reads the text without tags, a <br> = a line break («ngươi.<br>(Một vị …)», «Bát giữ nguyên. <span>(Một vị …)» stay capital on the string path, as on LIVE) */const pt=bk?pre.replace(/<br\s*\/?>/gi,".").replace(/<[^>]+>/g,""):"";const capit=/^(\s|<[^>]+>)*$/.test(pre)?lead:bk?(/^\s*\(\s*$/.test(pt)?lead:/[.!?:“"]\s*\(\s*$/.test(pt)):/[.!?:“"]\s*$/.test(pre);return capit?k61Cap(d):d})}
function k61PrevText(n){let x=n;for(let i=0;i<6&&x;i++){let p=x.previousSibling;while(p){const t=p.textContent;if(t&&t.trim())return t;p=p.previousSibling}x=x.parentNode;if(!x||/^(DIV|P|LI|BUTTON|H\d|FIGCAPTION|SECTION|TD)$/.test(x.nodeName))return""}return""}
/* the title-screen pages (Chọn sổ, Sổ luân hồi, Thiết lập: .kpt-mount) and every .kslot card show OTHER lives (a saved sổ, a co-op room, the cloud copy): their names are real, never masked by the knowledge of the life now loaded (owner 17/11 "Kiếp Đáp ứng Hạ Thị vệ ???": a slot's own name matched a palace person the loaded life does not know yet) */
const K61SKIP="[data-k61skip],.kpt-mount,.kslot,.mspot .mlab,.mtile>b";
/* KK42 (MAIN 157/158 «Tổng quản thái giám ??? …» in story prose, law 11): a stranger's kit name chip (kitName below, «<tước> ???») follows the SAME rule as a raw
   name in text (k61Scrub, owner 24/11 ~21:58Z): when a lowercase word follows it, it is the subject / part of a sentence → «một vị <tước>» («Một vị …» at the
   start of a line); a bare tag (a plate, a heading, a row label, a name followed by a stat or «:») keeps «<tước> ???». One pass, on the chip once it is in the page. */
/* D-PLAY-B B52 (OD 29/11 ~19:34Z: a result / tin báo / BÁO / night / day-end panel never shows «???» — unknown = role word; law 11): a stranger chip that is
   an ITEM OF A LIST inside a sentence («Vào hầu: <Quý phi ???>, <Phi ???>, Tần Âu Dương …», «… cùng <Thường tại ???>.») is prose too → «một vị <tước>».
   It is a list item when a separator or the end follows it («,» «;» «.» «và» «cùng» «với» or nothing) AND its block holds words of its own outside the
   name chips (a plate, a heading, a row label, «<tên>:» keep «<tước> ???» as KK42 says). */
function k61ListChip(b,after){try{if(!/^\s*([,;.!?…)]|(và|cùng|với)\s|$)/.test(after||""))return false;if(b.closest&&b.closest(".tok,.tag,.kptag,.ktag,.kpname,.kprank,.krow b:first-child,h1,h2,h3,h4,.kpst,.kpt,figcaption,.kplate"))return false;
  const blk=b.closest&&b.closest(".kft,.kitem,.logs > div,p,li,.rt,.spkt,.krv,.knt,.kntx,.kpnote");if(!blk)return false;
  let own="";const walk=n=>{for(const c of n.childNodes){if(c.nodeType===3)own+=c.nodeValue+" ";else if(c.nodeType===1&&!(c.classList&&(c.classList.contains("kname")||c.classList.contains("kname2"))))walk(c)}};walk(blk);
  return /(^|[^\p{L}])\p{Ll}[\p{L}]{1,}/u.test(own)}catch(e){return false}}
function k61UnkChip(b){try{if(!b||b.dataset.kunkDone||!b.isConnected||(b.closest&&b.closest(K61SKIP)))return;const t=b.dataset.kunk;if(!t)return;
 let nx=b.nextSibling;while(nx&&nx.nodeType===3&&!nx.nodeValue.trim()&&nx.nextSibling)nx=nx.nextSibling;if(!nx&&b.parentNode&&!/^(DIV|P|LI|BUTTON|H\d|TD|SECTION)$/.test(b.parentNode.nodeName))nx=b.parentNode.nextSibling;
 const after=nx?(nx.nodeType===3?nx.nodeValue:nx.textContent||""):"";if(!K61SENT.test(after)&&!k61ListChip(b,after))return;b.dataset.kunkDone="1";
 const ti=b.querySelector(".kti");const st=ti?ti.getAttribute("style")||"":"";let tt=ti&&ti.textContent.trim()||t;
 /* RV-KK41 (fold «Tổng quản một vị thái giám»): j79 kpPeopleIn takes only the LAST title word into the chip («thái giám»); the title words written right
    before the chip in the same text («Tổng quản ») join the chip's title, so the group «<tước> <chip>» is rewritten ONCE */
 try{const TR=typeof KP_TITLE_RX!=="undefined"?new RegExp("(^|\\s)("+KP_TITLE_RX.source.replace(/\s*\$$/,"")+")\\s+$"):null;let pr=b.previousSibling;
  if(pr&&pr.nodeType===3){const q=pr.nodeValue,j=q.toLowerCase().lastIndexOf(tt.toLowerCase());if(j>=0&&/^\s+$/.test(q.slice(j+tt.length))&&(j===0||/\s/.test(q[j-1])))pr.nodeValue=q.slice(0,j)}/* the same title written before the chip («Vương gia <Vương gia ???>») */
  for(let i=0;TR&&i<3&&pr&&pr.nodeType===3;i++){const m=TR.exec(pr.nodeValue);if(!m)break;tt=m[2]+" "+tt;pr.nodeValue=pr.nodeValue.slice(0,m.index+m[1].length)}}catch(x){}
 const pv=k61PrevText(b);const lead=!pv.trim()||/[.!?:“"]\s*$/.test(pv);/* the text's own title («Tổng quản thái giám …», j79 kpPeopleIn puts it inside the chip) wins over the dress title */
 /* the wording of the ONE prose rule kitNoUnkT (jnotice): «một vị <tước>», servant words lower case; the chip's WHOLE title is kept («Tổng quản thái giám») */
 const t2=/^(thái giám|cung nữ|thị nữ|tì nữ|nô tì)$/i.test(tt)?tt.toLowerCase():tt;
 b.innerHTML=`${lead?"Một":"một"} vị <span class="kti"${st?` style="${st}"`:""}>${t2}</span>`}catch(e){}}/* Dư đồ place names (map spots + tiles): a place called like an unknown servant ("Vĩnh Thọ") must never read "Thái giám ???" (map-portrait-r2) */
function k61Node(n){if(n.nodeType===3){const t=n.nodeValue;if(!t||t.length<4)return;const p=n.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(p.nodeName))return;if(p.closest&&p.closest(K61SKIP))return;/* co-op chat Thư từ (KIT §76): real players' names are shown as they are */
  const pv=k61PrevText(n);let lead=!pv.trim()||/[.!?:]\s*$/.test(pv);/* sentence start after a short chip / icon / button label in the same row (owner 24/11: «Một vị Phi tâu xin …», never «một vị …» at the start of a line) */if(!lead){let q=n.previousSibling;while(q&&q.nodeType===3&&!q.nodeValue.trim())q=q.previousSibling;if(!q&&p&&p.nodeName!=="P"&&p!==(p.closest&&p.closest(".krow,.kitem,li,.logs > div"))){q=p.previousSibling;while(q&&q.nodeType===3&&!q.nodeValue.trim())q=q.previousSibling}if(q&&q.nodeType===1&&(q.textContent||"").trim().length<=24&&!/[\p{L}]{3,}\s+[\p{L}]{3,}\s+[\p{L}]{3,}/u.test(q.textContent||"")){let o=q.previousSibling,solo=true;while(o){if(o.nodeType===3&&/[\p{L}]/u.test(o.nodeValue)){solo=false;break}o=o.previousSibling}if(solo)lead=true}}let nx=n.nextSibling;if(!nx&&p.nextSibling)nx=p.nextSibling;/* a bold name / chip ends its own element: the sentence continues in the next text node */const post=nx&&nx.nodeType===3?nx.nodeValue:"";const blk=p.closest&&p.closest(".kft,.kitem,.logs > div,p,li,.rt,.spkt,.krv,.tag,figcaption");
  let s=k61Scrub(t,lead,pv,blk?blk.textContent:t,false,post);/* KIT §7.4b: a title never keeps «???» / «một vị» (name tags inside it keep theirs) */try{if(typeof kitTitleClean==="function"&&p.closest(KIT_TTL_SEL)&&!p.closest(".kname,.kname2,.kti,.krname,.kptag,.ktag,.kpname,.kprank"))s=kitTitleClean(s,!pv.trim())}catch(e){}if(s!==t)n.nodeValue=s;return}
 if(n.nodeType!==1||/^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(n.nodeName)||(n.closest&&n.closest(K61SKIP)))return;
 try{const U=n.matches&&n.matches("b.kname[data-kunk]")?[n]:[...(n.querySelectorAll?n.querySelectorAll("b.kname[data-kunk]"):[])];U.forEach(k61UnkChip)}catch(e){}
 for(const a of ["title","aria-label"]){const v=n.getAttribute&&n.getAttribute(a);if(v){const s=k61Scrub(v,true);if(s!==v)n.setAttribute(a,s)}}
 const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);let c;const L=[];while((c=w.nextNode()))L.push(c);for(const x of L){if(x.nodeType===3)k61Node(x);else for(const a of ["title","aria-label"]){const v=x.getAttribute(a);if(v){const s=k61Scrub(v,true);if(s!==v)x.setAttribute(a,s)}}}}
(function(){try{if(typeof MutationObserver!=="function")return;const ob=new MutationObserver(ms=>{if(!S||!S.known||!k61Table())return;for(const m of ms){if(m.type==="characterData")k61Node(m.target);else if(m.type==="attributes")k61Node(m.target);else m.addedNodes.forEach(k61Node)}});
 const go=()=>ob.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["title","aria-label"]});if(document.body)go();else addEventListener("DOMContentLoaded",go)}catch(e){}})();
/* the map's anonymous "hữu duyên" silhouettes: the kit's grey full-body figures (f/m/k by who is truly there), in the
   same .msil chip; until the kit art is present the old drawn silhouette stays */
function k61SexAt(k){const W=S.where||{},L=[];for(const v of rivals)if(v.alive&&!v.out&&W[v.id]===k)L.push("f");if(W.emp===k&&empPub(k))L.push("m");
 if(k==="tn"&&!S.thDead)L.push("f");if(k==="home"){L.push("f");S.kids.filter(x=>x.alive).forEach(()=>L.push("k"))}if(k==="tyv"||k==="ksp")L.push("m");
 if(k==="lc")for(let i=0;i<Math.min(3,typeof lcPeople==="function"?lcPeople("").length:rivals.filter(v=>v.alive&&v.out).length);i++)L.push("f");
 for(const id in (S.menW||{}))if(S.menW[id]===k&&manById(id))L.push("m");return L}
function k61SilChip(k,n){return"";const L=k61SexAt(k);while(L.length<n)L.push("f");const im=g=>K61U["fig-"+g]?`<svg viewBox="0 0 10 14" aria-hidden="true"><image href="img/kit/unknown-fig-${g}.webp" width="10" height="14" preserveAspectRatio="xMidYMax meet"/></svg>`:SILH;
 return `<span class="msil" aria-label="${n} bóng người">${L.slice(0,Math.min(n,3)).map(im).join("")}${n>1?`<b>${n}</b>`:""}</span>`}
(function(){const m0=mapHTML;mapHTML=function(){let h=m0.apply(this,arguments);try{if(S&&typeof SILH==="string"&&(K61U["fig-f"]||K61U["fig-m"]||K61U["fig-k"]))
 h=h.replace(/(<(?:button|div) class="mspot[^"]*" data-(?:go|ak)="([^"]+)"[^>]*>(?:(?!class="mspot)[\s\S])*?)<span class="msil" aria-label="(\d+) bóng người">[\s\S]*?<\/span>/g,(all,open,k,n)=>open+k61SilChip(k,+n))}catch(e){}return h}})();

/* kit names for strangers: j79's kitName/kitPersonLine draw "<title> ???" (rank colour kept: the dress shows the rank) */
setTimeout(()=>{try{if(typeof kitName!=="function")return;const n0=kitName;kitName=function(p,o){try{if(p&&p!==S&&S&&S.known){const e=k61PortEnt(p)||p;
  if(e&&k61All().includes(e)&&!k61Named(e)){if(k61Coop(e))return `<b class="kname" style="--rc:${typeof kitPersonCol==="function"?kitPersonCol(e):"#8a7350"}">${K61FR}</b>`;const t=o&&o.noTitle?"":k61MaskT(e);return `<b class="kname" data-kunk="${k61MaskT(e)}" style="--rc:${typeof kitPersonCol==="function"?kitPersonCol(e):"#8a7350"}">${t?`<span class="kti" style="--rt:${kitRtOf(t)}">${k61Cap(t)}</span>`:k61Cap(k61MaskT(e))}</b>`/* act-card3: role word, never «???» (OD 29/11 ~19:34Z) */}}}catch(x){}return n0.apply(this,arguments)}}catch(e){}},0);
/* ---- kit review (FAIL 11/14): a NAME she knows is never hidden. Stage 2 "Biết tên" and the public figures (Hoàng thượng, Thái hậu,
   Hoàng hậu) whose face she has not seen yet: grey silhouette in the grey stone frame (j60), but the name stays (card name, strip,
   stage tag, kitName, podium) and the frame label is the title (tước) instead of "Người lạ". Only stage 0 reads "Người lạ" (j60) or
   "<tước> ???" (kitName above). j60 is not edited: its "Người lạ" checks (pcard, pframe) are passed once for these people. ---- */
function k61NoFace(e){try{return !!e&&!!S&&e!==S&&!!S.known&&k61Named(e)&&!isKnown61(e)}catch(x){return false}}
function k61Lab(e){const k=k61Kind(e);return k==="tq"?"Tổng quản":k61Cap(k61MaskT(e))}
let K61PASS=null;
function k61Pass(f,fn){const kp=f&&f.__kp;const e=f&&(k61PortEnt(f)||kp);if(!kp||!k61NoFace(e))return fn();K61PASS=kp;try{return fn()}finally{K61PASS=null}}
(function(){const i0=kitIsKnown;kitIsKnown=function(p){if(K61PASS&&p===K61PASS){K61PASS=null;return true}return i0.apply(this,arguments)}})();
(function(){const d0=kitDecor;kitDecor=function(f){const d=d0.apply(this,arguments);try{if(d&&!d.known&&f){const e=k61PortEnt(f)||f.__kp;if(k61NoFace(e))d.label=k61Lab(e)}}catch(x){}return d}})();
/* podium (j90): a stranger by name stands as a silhouette but is called by name */
setTimeout(()=>{try{if(typeof kpodName!=="function")return;const k0=kpodName;kpodName=function(p){try{if(p&&p!==S&&k61NoFace(k61PortEnt(p)||p))return kitName(p)}catch(x){}return k0.apply(this,arguments)}}catch(e){}},0);
