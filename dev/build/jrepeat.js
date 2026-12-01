/* ================= jrepeat: ONE REPEAT RULE for recurring event cards (E2-REPEAT, Foreman E2; play-test c-playtest-0112 B59 / B61 / B65 + illness note) =================
   Laws: 2 («one button, many real results»: the same card must not read word for word again and again), 6 (real world: the accuser, the item,
   the reason, a cited past deed are REAL), 3 (illness: when it worsens she gets the card with Tốn / Được / Mất), 1 (NPCs on the same roads), 4 (BAL.rep).
   1. COOLDOWN + VARIANT POOL (repCdOk / repStamp / repPick / repWho): every recurring card family that comes to her keeps, in S.evRep[<key>],
      the tuần it last fired (w), its last BAL.rep.vMem variant ids (v) and, per person, the tuần that person last did it (p). A family with a
      cooldown (BAL.rep.cd[<key>], tuần) does not fire inside it; a family's text is picked from its pool of REAL variants (each variant reads the
      live state: a real item from the mistress's chest, a real friend, the mistress's real mood and its cause, the weather, her Sức …) and never
      one of the last vMem variants while another one fits. The chosen text is stored on the card's pp, so a saved card reloads the same.
      Users: j42 cnvFrame («Bị vu oan», B59), cnvScold («… quở mắng», B61), srvMoodEvent reward («Chủ thưởng»), jact adStroll («Hoàng thượng dạo
      vườn»), j8 night1 («Đêm thị tẩm»), j24 svCause («Việc của kẻ hầu»). Robot: dev/measure/repeat-table.js (repeats per 12 months).
   2. PAST-DEED GATE (B65; FIX r2 = RV-E2-61 items 1 + 2): every line that really claims a past shared with her is flagged BY HAND (PAST_LN:
      scene id → line, a text guard, the memory KIND it needs: help / warm / know / emp) — no word regex; without that memory the line takes
      its written variant (alt) or the whole scene goes (its premise), never a lone cut. Events whose own card claims the past (PAST_EV) are
      cast only on a person with it; the one kỳ ngộ card sentence (PAST_KY) is left out without it. A hostile memory never backs a thank-you.
      Scan: dev/test/past-deed.js (all 78 candidate lines, claim or not).
   1 (FIX r2 item 3): the stamps of a card are written when the card is SHOWN (repCommit on showModal), never at build.
   4. GUEST GREETING (FIX r2 item 5): j77 accEtqCard — a bow is remembered BAL.rep.cd.etq tuần; the whole lệ once per host per BAL.rep.etqLong;
      between, a short real opening + one of four wordings (etqTxt).
   3. ILLNESS PROMPT (illness note): a cung nữ (and every non-consort) falls ill and worsens through jface fxIllMonth, which wrote only a log line
      («Ngươi: kiết lỵ trở nặng.») and never raised her illness card; and her card said «không tự nặng thêm», which was false. Now: the month she
      falls ill or her illness worsens on that road, her illness card (jillcure illOpen: kit door card, Tốn / Thành / Bại per tier) opens by
      itself once (S.illAlarm, the same alarm as j13); the danger line (jillcure illDanger) prints the true monthly odds of that road
      (BAL.odb.jface). NPCs on the fx road already take the same cure roads (jillcure IC.staffRoad, law 1). */
(function(){
const B=()=>(typeof BAL==="object"&&BAL.rep)||{cd:{},vMem:2,who:{}};
function st(){if(!S.evRep||typeof S.evRep!=="object")S.evRep={};return S.evRep}
function now(){try{return wk()}catch(e){return 0}}
/* ---------- 1. cooldown + variant pool ---------- */
function repCdOk(k){const c=(B().cd||{})[k];if(!c)return true;const r=st()[k];return !r||r.w==null||now()-r.w>=c}
function repStamp(k,v,who){const r=st()[k]||(st()[k]={});r.w=now();if(v!=null){r.v=(r.v||[]).filter(x=>x!==v);r.v.unshift(v);const vm=(B().vMemK||{})[k]||B().vMem;if(r.v.length>vm)r.v.length=vm}
 if(who!=null){r.p=r.p||{};r.p[who]=now()}}
/* the tuần this person last did this family (null = never) */
function repWho(k,who){const r=st()[k];return r&&r.p&&r.p[who]!=null?r.p[who]:null}
/* pool = [{id, ok?:()=>bool, t:()=>string}]: one that fits and is not among the last vMem used; all used → the one used longest ago */
function repPick(k,pool){const fit=(pool||[]).filter(x=>{try{return !x.ok||!!x.ok()}catch(e){return false}});if(!fit.length)return null;
 const used=(st()[k]&&st()[k].v)||[];const fresh=fit.filter(x=>!used.includes(x.id));if(fresh.length)return pick(fresh);
 return fit.slice().sort((a,b)=>used.indexOf(b.id)-used.indexOf(a.id))[0]}
/* pick + the text, in one call (null = nothing fits). FIX r2 (RV-E2-61 item 3): with a card holder `hold` (the card's pp, or the card itself) the
   stamp is NOT written now: it rides on hold.rs and is written when the card is SHOWN (repCommit, the showModal hook below), so a card that
   j68 evGate drops unseen (an optional card on a template cooldown / a full hold) eats no cooldown, no variant and names no earlier deed */
function repTake(k,pool,who,hold){const v=repPick(k,pool);if(!v)return null;let t="";try{t=v.t()}catch(e){return null}
 if(hold){(hold.rs=hold.rs||[]).push([k,v.id,who==null?null:who])}else repStamp(k,v.id,who);return{id:v.id,t}}
/* write the stamps a card carries (once): the card is on screen now */
function repCommit(x){if(!x||!Array.isArray(x.rs)||!x.rs.length)return 0;const L=x.rs;x.rs=[];let n=0;for(const r of L){try{if(!Array.isArray(r))continue;repStamp(r[0],r[1],r[2]);
 if(r[3]!=null){const R=st()[r[0]];R.it=[r[3]].concat((R.it||[]).filter(z=>z!==r[3])).slice(0,B().vMem)}n++}catch(e){}}REPC.n+=n;return n}
const REPC={n:0};window.REPC=REPC;
Object.assign(window,{repCdOk,repStamp,repWho,repPick,repTake,repCommit});
if(typeof showModal==="function"){const s0=showModal;showModal=function(){const r=s0.apply(this,arguments);try{const M=typeof $==="function"?$("modal"):null;const m=typeof Q!=="undefined"&&Q[0];
 if(m&&M&&!M.hidden){repCommit(m);if(m.pp)repCommit(m.pp)}}catch(e){console.error("repCommit",e)}return r};window.showModal=showModal}

/* ---------- 1a. the real pools of the maid's weekly cards (j42) ---------- */
const EMOW={gian:"đang giận",buon:"đang buồn",ghen:"đang ghen",so:"đang lo sợ"};
function emoOf(m){try{const e=m&&m.emo;if(e&&e.why&&(e.v|0)>=BAL.rep.emoMin)return e}catch(x){}return null}
function wxBad(){try{return typeof wxSev==="function"&&wxSev()>=1}catch(e){return false}}
/* «… quở mắng» (B61): her mistress's real reason this time */
function srvScoldPool(m){const me=S;return [
 {id:"tea",ok:()=>hasT(m,"Kiêu ngạo"),t:()=>"chê trà nguội, hắt cả chén vào người ngươi"},
 {id:"sneak",ok:()=>hasT(m,"Kín đáo"),t:()=>"nghi ngươi lén lút ra ngoài, gọi vào tra hỏi"},
 {id:"slow",t:()=>"trách ngươi làm việc chậm chạp"},
 {id:"mood",ok:()=>{const e=emoOf(m);return !!(e&&EMOW[e.k])},t:()=>{const e=emoOf(m);return `${EMOW[e.k]} vì ${e.why}, trút giận lên đầu ngươi chỉ vì một chén trà`}},
 {id:"weak",ok:()=>(me.suc|0)<BAL.rep.weakSuc,t:()=>"thấy ngươi mặt mày phờ phạc, mắng ngươi đứng hầu mà lơ là"},
 {id:"ill",ok:()=>typeof illOf==="function"&&!!illOf(me),t:()=>`chê ngươi mang ${illName(me).replace(/ · .*/,"").toLowerCase()} mà còn hầu cận, sợ lây sang mình`},
 {id:"mud",ok:wxBad,t:()=>"trách ngươi để bùn nước theo giày vào điện"},
 {id:"tin",ok:()=>(me.tin|0)<BAL.rep.lowTin,t:()=>"chê ngươi hầu hạ vụng về, chẳng việc gì vừa ý"},
 /* the chore of this buổi (real time of day) and a REAL thing of her chest (law 6c) */
 {id:"buoi",t:()=>["trách ngươi bưng nước rửa mặt lên chậm, nước đã nguội","trách ngươi dọn cơm trưa chậm, thức ăn nguội cả","trách ngươi để hoa trong bình héo mà không thay","trách ngươi trải giường chậm, đèn đã thắp mà chăn chưa xong"][Math.min(3,S.buoi|0)]},
 {id:"thing",ok:()=>frameItems(m).some(e=>!/^y_/.test(e.k)),t:()=>`chê ngươi lau <b>${itemNm(pick(frameItems(m).filter(e=>!/^y_/.test(e.k))))}</b> chưa sạch`},
 {id:"dress",ok:()=>frameItems(m).some(e=>/^y_/.test(e.k)),t:()=>`chê ngươi là <b>${itemNm(pick(frameItems(m).filter(e=>/^y_/.test(e.k))))}</b> còn nếp nhăn`}]}
/* «Chủ thưởng»: what pleased her mistress this time */
function srvRewPool(m){let f=null;try{f=typeof festToday==="function"?festToday():null}catch(e){}return [
 {id:"glad",t:()=>"vui lòng"},
 {id:"mood",ok:()=>{const e=emoOf(m);return !!(e&&e.k==="vui")},t:()=>`đang vui vì ${emoOf(m).why}`},
 {id:"care",ok:()=>(S.tin|0)>=BAL.rep.hiTin,t:()=>"khen ngươi hầu hạ chu đáo"},
 {id:"fest",ok:()=>!!(f&&f.n),t:()=>`nhân ${f.n}`},
 {id:"hand",ok:()=>(S.tai|0)>=BAL.rep.hiTai,t:()=>"khen ngươi khéo tay"}]}
window.srvRewWhy=function(m,hold){const r=repTake("srvRew",srvRewPool(m),null,hold);return r?r.t:"vui lòng"};
window.srvScoldWhy=function(m,hold){const r=repTake("cnvScold",srvScoldPool(m),null,hold);return r?r.t:"trách ngươi làm việc chậm chạp"};
/* «Bị vu oan» (B59): what the accuser claims — a REAL item of the mistress (her chest, law 6c: named, it never moves), or a real friend she talks with */
function frameItems(m){const L=[];try{for(const e of (m.inv||[])){const d=typeof itm==="function"?itm(e.k):null;if(d&&d.n&&e.iu!=null)L.push(e)}}catch(x){}return L}
function itemNm(e){const d=itm(e.k);return `${d.n}${e.from==="emp"?" ngự ban":""}`}
function srvFramePool(s,m,pp){const R=st().cnvFrame||{},usedIt=R.it||[];const its=frameItems(m).filter(e=>!usedIt.includes(e.iu));
 const dress=its.filter(e=>/^y_/.test(e.k)),other=its.filter(e=>!/^y_/.test(e.k));let fr=null;
 try{const F=srvFriendList().filter(x=>x!==s&&ownerOf(x)&&ownerOf(x)!==m);fr=F.length?pick(F):null}catch(x){}
 return [
 {id:"steal",ok:()=>other.length>0,t:()=>{const e=pick(other);pp.it=e.iu;return `tố với ${m.name} rằng ngươi lấy trộm <b>${itemNm(e)}</b>`}},
 {id:"wear",ok:()=>dress.length>0,t:()=>{const e=pick(dress);pp.it=e.iu;return `tố với ${m.name} rằng ngươi lén mặc thử <b>${itemNm(e)}</b> của chủ`}},
 {id:"talk",ok:()=>!!fr,t:()=>`tố với ${m.name} rằng ngươi đem chuyện trong cung kể cho ${fr.name}, người hầu bên cung ${ownerOf(fr).name}`},
 {id:"food",t:()=>`tố với ${m.name} rằng ngươi ăn vụng điểm tâm dâng chủ`}]}
/* the card text of «Bị vu oan»: built once (pp keeps it), with the REAL earlier time this same colleague framed her */
window.srvFrameTxt=function(s,m,pp){if(pp.ft)return pp.ft;/* «Lần trước»: only a frame she SAW (stamps are written on show, repCommit) */const last=repWho("cnvFrame",s.sid);const r=repTake("cnvFrame",srvFramePool(s,m,pp),s.sid,pp);if(!r)return null;
 if(pp.it!=null&&pp.rs&&pp.rs.length)pp.rs[pp.rs.length-1][3]=pp.it;
 let past="";try{if(last!=null&&typeof memAgo==="function")past=`<p class="past">Lần trước cũng chính ${s.name} vu cho ngươi, ${memAgo(last)}.</p>`}catch(e){}
 pp.ft=`<p>${s.name} (${srkName(s)}) ${r.t}.</p>${past}`;return pp.ft};

/* ---------- 1b. «Hoàng thượng dạo vườn» / «Đêm thị tẩm»: the opening lines read the real season, weather, festival and his mood ---------- */
function sea(){try{return SEASON[S.month-1]}catch(e){return""}}
function festN(){try{const f=typeof festToday==="function"?festToday():null;return f&&f.n||""}catch(e){return""}}
window.strollTxt=function(hold){const E=S.emp||{};const a=repTake("adStroll",[
 {id:"base",t:()=>"Hoàng thượng đang dạo bước trong Ngự hoa viên"},
 {id:"xuan",ok:()=>sea()==="Xuân",t:()=>"Hoàng thượng dừng chân dưới hàng đào đang nở trong Ngự hoa viên"},
 {id:"ha",ok:()=>sea()==="Hạ",t:()=>"Hoàng thượng đứng bên hồ sen trong Ngự hoa viên"},
 {id:"thu",ok:()=>sea()==="Thu",t:()=>"Hoàng thượng chắp tay ngắm luống cúc vàng trong Ngự hoa viên, lá rụng đầy lối"},
 {id:"dong",ok:()=>sea()==="Đông",t:()=>"Hoàng thượng khoác áo lông, ngắm mai nở trong tuyết ở Ngự hoa viên"},
 {id:"wet",ok:wxBad,t:()=>"Trời còn ướt, Hoàng thượng thong thả đi dọc hành lang Ngự hoa viên"},
 {id:"fest",ok:()=>!!festN(),t:()=>`Ngày ${festN()}, Hoàng thượng tạm lánh tiệc, một mình dạo Ngự hoa viên`}],null,hold);
 /* the second half: the hour (real buổi) or his mood (real) */
 const b=repTake("adStroll2",[
 {id:"tg",t:()=>"thái giám theo hầu cách xa mấy bước"},
 {id:"s0",ok:()=>(S.buoi|0)===0,t:()=>"sương sớm còn đọng trên vạt áo, thái giám theo sau không dám lên tiếng"},
 {id:"s1",ok:()=>(S.buoi|0)===1,t:()=>"nắng trưa xuyên qua tán lá, thái giám cầm lọng đứng xa xa"},
 {id:"s2",ok:()=>(S.buoi|0)===2,t:()=>"bóng chiều đổ dài trên lối đá, thái giám đứng chờ ở cổng vườn"},
 {id:"fish",t:()=>"ngài dừng lại bên hồ, thả mồi cho đàn cá chép"},
 {id:"worry",ok:()=>(E.mood|0)>=2,t:()=>"chân mày nhíu lại như đang nghĩ việc triều"}],null,hold);
 return a&&b?`${a.t}, ${b.t}.`:"Hoàng thượng đang dạo bước trong Ngự hoa viên, thái giám theo hầu cách xa mấy bước."};
window.nightTxt=function(E,hold){E=E||S.emp||{};const f=festN();const a=repTake("night1a",[
 {id:"base",t:()=>"Canh một, chăn gấm thêu phượng đưa ngươi vào Dưỡng Hòa điện."},
 {id:"dong",ok:()=>sea()==="Đông",t:()=>"Gió bấc rít ngoài song; chăn gấm thêu phượng đưa ngươi vào Dưỡng Hòa điện, lò than đã đỏ."},
 {id:"ha",ok:()=>sea()==="Hạ",t:()=>"Đêm hè oi ả, chăn gấm thêu phượng đưa ngươi vào Dưỡng Hòa điện, cung nữ đứng quạt hai bên."},
 {id:"rain",ok:wxBad,t:()=>"Mưa lộp độp trên mái ngói; chăn gấm thêu phượng đưa ngươi vào Dưỡng Hòa điện."},
 {id:"fest",ok:()=>!!f,t:()=>`Đêm ${f}, đèn lồng còn sáng khắp cung; chăn gấm thêu phượng đưa ngươi vào Dưỡng Hòa điện.`}],null,hold);
 const b=repTake("night1b",[
 {id:"book",t:()=>`Hoàng thượng gác quyển sách${(E.mood|0)>=2?", day nhẹ thái dương":""}`},
 {id:"memo",ok:()=>(E.mood|0)>=2,t:()=>"Hoàng thượng đặt bút phê tấu chương xuống, day nhẹ thái dương"},
 {id:"tea",t:()=>"Hoàng thượng đặt chén trà xuống án"},
 {id:"lamp",t:()=>"Hoàng thượng cho lui bớt đèn, chỉ để một ngọn nến bên giường"}],null,hold);
 if(!a||!b)return null;return `<p>${a.t}</p><p>Màn vàng rủ thấp. ${b.t}: “Lại đây.”</p>`};

/* ---------- 2. past-deed gate (B65; FIX r2 = RV-E2-61 items 1 + 2) ---------- */
/* No word regex: every line that REALLY claims a past shared with her is flagged here by hand, one by one (scene id → line index, the first
   words of the line as a guard, the memory KIND the claim needs, and what happens without it). Questions («… còn nhớ không?»), promises
   («nhớ ơn suốt đời»), the speaker's own past, third persons and the event of this very scene are NOT claims and are never touched (the scan
   table of all 78 candidate lines: dev/handover/reports/e2-repeat.md «FIX r2»). Without the fitting memory a flagged line either
   - alt: is replaced by its written variant with no past in it (the partner line still answers it), or
   - scene: takes the whole scene with it (the line is the scene's premise; the card shows as before, its own claim is the event gate below).
   A line is never cut alone, so no answer is ever left without its question (item 1).
   KINDS (item 2: a hostile memory never backs a thank-you):
   help = the speaker remembers a GOOD deed of hers of the helping kind (PAST_HELP; jmem memList(speaker, her), sign > 0) — thanks / «{goi} đã giúp»;
   warm = a kind memory between the two, either way (sign > 0) — «tình xưa»;  know = any memory between the two, either way — «những lần trước {goi} đến»;
   emp  = she has served the Emperor a night (S.nights > 0) — his «hôm trước {goi} nói …». */
const PAST_HELP=["help","helped","good","care","visit","warn","mediate","srvshield","rescue","pardon","reward","srvreward","kept","gift"];
function pastOk(p,k){try{if(k==="emp")return (S.nights|0)>0;if(!p||p===S||typeof memList!=="function")return false;
 const a=memList(p,S),b=memList(S,p);if(k==="help")return a.some(m=>m.s>0&&PAST_HELP.includes(m.d));if(k==="warm")return a.concat(b).some(m=>m.s>0);
 return a.length>0||b.length>0}catch(e){return false}}
/* scene id → [{i line, t first words (guard), k kind, alt | scene}] */
const PAST_LN={
 "j68:j68c-day-001":[{i:2,t:"Chân trâm có một vết khắc",k:"know",scene:1}],
 "j68:j68c-visit-005":[{i:1,t:"Nghe danh {goi} hiền hậu, lần trước",k:"help",scene:1},{i:2,t:"Hương trầm xứ xa",k:"help",scene:1}],
 "j68:j68c-serv-021":[{i:1,t:"Bẩm {goi}, {goi} từng hứa thưởng",k:"know",scene:1}],
 "j68:j68c-emp-020":[{i:1,t:"{Goi} còn nhớ lần đầu gặp trẫm",k:"emp",scene:1}],
 "j68:j68c-emp-040":[{i:1,t:"Đêm nay trẫm nhớ.",k:"emp",scene:1}],
 "j68:j68c-emp-059":[{i:1,t:"Ngày nào {goi} từng hứa thêu",k:"emp",scene:1}],
 "j68:j68c-court-031":[{i:1,t:"Bẩm {goi}, nghe đồn triều đình sắp đại xá",k:"cold",scene:1}],
 "j68:slyVisit":[{i:2,t:"Hỏi tỉ mỉ thế",k:"know",alt:"Hỏi tỉ mỉ thế, {xung} lấy làm lạ. Chuyện nhà {xung}, sao {goi} lại để tâm đến vậy?"}],
 "ky:kyc-sv-016":[{i:1,t:"{Goi} vạn phúc. Nô tỳ... nô tỳ vẫn nhớ",k:"help",scene:1},{i:2,t:"{Xung} nhớ rõ nàng bị oan",k:"help",scene:1}],
 "j72:j72c-court-003":[{i:1,t:"Đêm bão ấy sổ ghi",k:"emp",scene:1}],
 "j72:tra_emp":[{i:1,t:"Trẫm mất ngủ mấy đêm.",k:"emp",scene:1}],
 "j72:lc_ao":[{i:2,t:"Tình xưa thì {xung} vẫn nhớ.",k:"warm",alt:"Chút áo ấm có đáng là bao. {Goi} chịu lạnh bao lâu rồi, sao không báo ai?"}],
 "j72:thuoc_cam":[{i:3,t:"Họ cũng bị canh giữ nghiêm.",k:"warm",alt:"Họ cũng bị canh giữ nghiêm. Chỉ mong {goi} thương tình, mà đừng để bị bắt."}],
 "j72:fam_cn":[{i:1,t:"{Goi} còn nhớ {xung} không? Ngày trước",k:"know",scene:1},{i:2,t:"Ta nhớ ngươi, hồi ấy",k:"know",scene:1}]};
/* an EVENT whose own card text is the claim (premise): cast only on a person who has that real past (j68 composed cast / j72 favour fit) */
const PAST_EV={"j68:j68c-day-001":"know","j68:j68c-visit-005":"help","j68:j68c-serv-021":"know","j68:j68c-emp-020":"emp","j68:j68c-emp-040":"emp","j68:j68c-emp-059":"emp",
 "j68:j68c-court-031":"cold","j72:c:j72c-court-003":"emp","j72:tra_emp":"emp","j72:fam_cn":"know"};
/* «cold»: an old friend of hers really sits in lãnh cung (court-031 «một người {goi} từng quen biết nằm trong đó») */
function pastEvOk(k,p){if(k==="cold"){try{return (rivals||[]).some(v=>v&&v.alive!==false&&v.out&&pastOk(v,"warm"))}catch(e){return false}}return pastOk(p,k)}
/* kỳ ngộ card text: the sentence that claims her past with the person, by id (no regex) */
/* RV-E2-64: the card sentence is the SAME claim as the scene line 2 («{Xung} nhớ rõ nàng bị oan …», kind help) → the same gate: a hostile memory (she only scolded / humiliated the maid) no longer backs it (was know) */
const PAST_KY={"kyc-sv-016":[{t:"Ngươi nhớ nàng từng bị người ta quở trách oan mà không dám cãi.",k:"help"}]};
const PG={cut:0,alt:0,scene:0,drop:0,ev:0,miss:0};window.PASTG=PG;
Object.assign(window,{pastOk,PAST_LN,PAST_EV,PAST_KY,PAST_HELP,pastEvOk});
/* every dialogue scene (jdlgs dlgsMk = the one maker every family adapter calls) */
if(typeof dlgsMk==="function"&&typeof dlgsGet==="function"&&typeof dlgsResolve==="function"&&typeof dlgsCtx==="function"){const mk0=dlgsMk;
 dlgsMk=function(id,act,fill,at){try{const F=PAST_LN[id];const sp=F&&dlgsGet(id);if(sp&&Array.isArray(sp.lines)){const L=sp.L,R=sp.R||"me";const oth=L==="me"?R:L;const o=act&&act[oth]&&act[oth].o;
   let lines=null,drop=false;for(const f of F){const l=sp.lines[f.i];if(!l||String(l.text).indexOf(f.t)!==0){PG.miss++;continue}if(pastEvOk(f.k,o))continue;
    if(f.alt){lines=lines||sp.lines.slice();lines[f.i]=Object.assign({},l,{text:f.alt});PG.alt++}else drop=true}
   if(drop){PG.scene++;PG.drop++;return null}
   if(lines)return dlgsResolve(Object.assign({},sp,{lines}),dlgsCtx(act||{},fill||(t=>t),at))}}catch(e){console.error("past dlg",e)}return mk0.apply(this,arguments)};window.dlgsMk=dlgsMk}
/* premise events: j68 composed seeds (role A) */
if(typeof j68cCast==="function"){const c0=j68cCast;j68cCast=function(sd){const r=c0.apply(this,arguments);try{const k=r&&sd&&PAST_EV["j68:"+sd.id];if(k){let o=null;
  try{const X=A6(j68cK(sd.roles.A),r.a0);o=X&&X.o}catch(e){}if(!pastEvOk(k,o)){PG.ev++;return null}}}catch(e){console.error("past ev68",e)}return r};window.j68cCast=j68cCast}
/* premise events: j72 favours (the asker A) */
function pastWrap72(){try{if(typeof T72I!=="object")return;for(const id in PAST_EV){if(id.indexOf("j72:")!==0)continue;const T=T72I[id.slice(4)];if(!T||T.__past)continue;const k=PAST_EV[id],rf0=T.rf;
  T.rf=function(o,a){if(rf0&&!rf0.apply(this,arguments))return false;if(!pastEvOk(k,o)){PG.ev++;return false}return true};T.__past=1}}catch(e){console.error("past ev72",e)}}
pastWrap72();if(typeof j72cReg==="function"){const g0=j72cReg;j72cReg=function(){const r=g0.apply(this,arguments);pastWrap72();return r};window.j72cReg=j72cReg}
/* kỳ ngộ card text (KY.DEF t): the flagged sentence is left out without the memory (an NPC finder, law 1: her own past is not the question) */
try{if(typeof KY==="object"&&KY&&KY.DEF)for(const id in PAST_KY){const D=KY.DEF[id];if(!D||typeof D.t!=="function")continue;const t0=D.t;
 D.t=function(c){const h=t0.apply(this,arguments);try{if(c&&c.F!=null&&c.F!==S)return h;const w=c&&c.W;const p=w&&(w.ref||(w.kind==="maid"?S.maid:null));if(typeof h!=="string")return h;let x=h;
  for(const f of PAST_KY[id])if(x.indexOf(f.t)>=0&&!pastOk(p,f.k)){x=x.replace(f.t,"").replace(/\s{2,}/g," ").replace(/\s+(<\/p>)/g,"$1").trim();PG.cut++}return x}catch(e){return h}}}}catch(e){console.error("past ky",e)}

/* ---------- 4. the guest-greeting card (j77 accEtqCard; FIX r2 item 5, law 2): she goes into a higher consort's palace again and again (her own move),
   and the card read the same words each time (3–11 a robot year). The first time with a host — and again after BAL.rep.etqLong tuần — the
   whole lệ (null here → j77's own line); between, a short opening from the REAL moment (buổi, rain, festival, the host's illness), then the
   lệ in one of four wordings; never the last vMem ones again. The rule itself (greet, walk in, or not go) is unchanged. ---------- */
window.etqTxt=function(h,nm,hn,sh,req){try{if(!h||h.id==null)return null;const R=st().etq||(st().etq={});const H=R.h||(R.h={});const t=H[h.id];
 if(t==null||now()-t>=B().etqLong){H[h.id]=now();return null}
 const f=festN(),b=S.buoi|0,ill=typeof illOf==="function"&&!!illOf(h),se=sea();
 const A=[
  {id:"base",t:()=>`${hn} đang ở ${nm}.`},
  {id:"b0",ok:()=>b===0,t:()=>`Sáng sớm, ${hn} đã ngồi ở chính điện ${nm}.`},
  {id:"b1",ok:()=>b===1,t:()=>`Giờ ngọ, ${hn} còn ở ${nm}, cung nhân đi lại khẽ khàng.`},
  {id:"b2",ok:()=>b===2,t:()=>`Bóng chiều đã xế, ${hn} vẫn ở ${nm}.`},
  {id:"b3",ok:()=>b>=3,t:()=>`Đèn ở ${nm} đã thắp; ${hn} chưa nghỉ.`},
  {id:"xuan",ok:()=>se==="Xuân",t:()=>`Hoa trong sân ${nm} đang nở; ${hn} ở trong điện.`},
  {id:"ha",ok:()=>se==="Hạ",t:()=>`Trời hè oi ả, rèm ${nm} buông thấp; ${hn} ở trong điện.`},
  {id:"thu",ok:()=>se==="Thu",t:()=>`Lá thu rụng đầy sân ${nm}; ${hn} ở trong điện.`},
  {id:"dong",ok:()=>se==="Đông",t:()=>`Gió bấc lùa qua sân ${nm}; ${hn} ngồi bên lò sưởi trong điện.`},
  {id:"wet",ok:wxBad,t:()=>`Trời ướt, ${hn} không ra ngoài, đang ở ${nm}.`},
  {id:"ill",ok:()=>ill,t:()=>`${hn} đang dưỡng bệnh ở ${nm}.`},
  {id:"fest",ok:()=>!!f,t:()=>`Ngày ${f}, ${hn} ở ${nm} nhận lễ các cung.`}];
 const C=[
  {id:"r0",t:()=>`Khách phẩm thấp hơn ${req?"phải":"theo lệ nên"} vào chào chủ vị trước`},
  {id:"r1",t:()=>`Lệ hậu cung: người phẩm thấp đến ${nm} ${req?"phải":"nên"} bái kiến chủ vị trước`},
  {id:"r2",t:()=>`Phẩm ngươi thấp hơn, ${req?"phải":"nên"} vào bái kiến chủ vị trước`},
  {id:"r3",t:()=>`Lễ trên dưới không bỏ được: ${req?"phải":"nên"} chào chủ vị trước khi đi tiếp`}];/* never her short name: she may not know it (hn is the seen-rule name) */
 /* one pool of whole openings (a real moment × a wording): the same words never again while another one fits (memory BAL.rep.vMemK.etq) */
 const P=[];for(const x of A)for(const y of C)P.push({id:x.id+"|"+y.id,ok:()=>(!x.ok||x.ok()),t:()=>`${x.t()} ${y.t()}`});
 const r=repTake("etq",P);
 return r?r.t:null}catch(e){console.error("etqTxt",e);return null}};
/* the cooldown: after she BOWED to a host (j77 accEtqGo greet), that host does not ask again for BAL.rep.cd.etq tuần (a bow is remembered);
   walking in without the bow leaves the greeting owed, so the card comes again next time (unchanged) */
function etqBowed(h){try{const R=st().etq;const t=R&&R.bow&&R.bow[h.id];return t!=null&&now()-t<((B().cd||{}).etq||0)}catch(e){return false}}
if(typeof accEtq==="function"){const e0=accEtq;accEtq=function(p,k){const h=e0.apply(this,arguments);try{if(h&&(p==null||p===S)&&etqBowed(h))return null}catch(e){}return h};window.accEtq=accEtq}
if(typeof accEtqGo==="function"){const g0=accEtqGo;accEtqGo=function(k,h,greet){const r=g0.apply(this,arguments);try{if(greet&&h&&h.id!=null&&S&&S.place===k){const R=st().etq||(st().etq={});(R.bow=R.bow||{})[h.id]=now()}}catch(e){}return r};window.accEtqGo=accEtqGo}

/* ---------- 3. illness prompt on the fx road (her as a cung nữ, every non-consort) ---------- */
if(typeof fxIllMonth==="function"){const f0=fxIllMonth;fxIllMonth=function(p){const me=p===S;const i0=me&&illOf(S);const st0=i0?i0.st:0,had=!!i0;const r=f0.apply(this,arguments);
 try{if(me&&!S.dead){const i=illOf(S);if(i&&window.IC&&IC.fit)IC.fit(S);if(i&&!had){S.illAlarm=1;S.illNew=1;if(window.IC){IC.alarm++;IC.fell=(IC.fell||0)+1}}else if(i&&i.st>st0&&i.st>=2){S.illAlarm=1;if(window.IC)IC.alarm++}}}catch(e){console.error("fx ill alarm",e)}
 return r};window.fxIllMonth=fxIllMonth}
})();
