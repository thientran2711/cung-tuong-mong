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
   2. PAST-DEED GATE (B65; pastReal / pastScrub): a line that claims a shared past between her and the other person («hôm trước», «còn nhớ»,
      «từng … giúp» …) stays only if that past is REAL — a memory between the two in the one memory ledger (jmem memList, either way). Else the
      line is left out (the card text: that sentence; a dialogue scene: that line; too few lines left → no scene, the card shows as before).
      Covers every dialogue scene of a RANDOM-CAST family (jdlgs dlgsMk, one core; BAL.rep.pastFam: kỳ ngộ, j68 daily events, j72 favours, j7 plots,
      j70, wc — the person is drawn from the world now, so a shared past is not given) and every kỳ ngộ card text (KY.DEF t) except the encounters
      built on a real record (DEF.what: lost / plot / dead / rare items, true by construction). Story roads (nr, rd) are left alone: their past is
      the road's own earlier chapter. Scan: dev/test/past-deed.js.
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
function repStamp(k,v,who){const r=st()[k]||(st()[k]={});r.w=now();if(v!=null){r.v=(r.v||[]).filter(x=>x!==v);r.v.unshift(v);if(r.v.length>B().vMem)r.v.length=B().vMem}
 if(who!=null){r.p=r.p||{};r.p[who]=now()}}
/* the tuần this person last did this family (null = never) */
function repWho(k,who){const r=st()[k];return r&&r.p&&r.p[who]!=null?r.p[who]:null}
/* pool = [{id, ok?:()=>bool, t:()=>string}]: one that fits and is not among the last vMem used; all used → the one used longest ago */
function repPick(k,pool){const fit=(pool||[]).filter(x=>{try{return !x.ok||!!x.ok()}catch(e){return false}});if(!fit.length)return null;
 const used=(st()[k]&&st()[k].v)||[];const fresh=fit.filter(x=>!used.includes(x.id));if(fresh.length)return pick(fresh);
 return fit.slice().sort((a,b)=>used.indexOf(b.id)-used.indexOf(a.id))[0]}
/* pick + stamp + the text, in one call (null = nothing fits) */
function repTake(k,pool,who){const v=repPick(k,pool);if(!v)return null;let t="";try{t=v.t()}catch(e){return null}repStamp(k,v.id,who);return{id:v.id,t}}
Object.assign(window,{repCdOk,repStamp,repWho,repPick,repTake});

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
window.srvRewWhy=function(m){const r=repTake("srvRew",srvRewPool(m));return r?r.t:"vui lòng"};
window.srvScoldWhy=function(m){const r=repTake("cnvScold",srvScoldPool(m));return r?r.t:"trách ngươi làm việc chậm chạp"};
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
window.srvFrameTxt=function(s,m,pp){if(pp.ft)return pp.ft;const last=repWho("cnvFrame",s.sid);const r=repTake("cnvFrame",srvFramePool(s,m,pp),s.sid);if(!r)return null;
 if(pp.it!=null){const R=st().cnvFrame;R.it=[pp.it].concat((R.it||[]).filter(x=>x!==pp.it)).slice(0,B().vMem)}
 let past="";try{if(last!=null&&typeof memAgo==="function")past=`<p class="past">Lần trước cũng chính ${s.name} vu cho ngươi, ${memAgo(last)}.</p>`}catch(e){}
 pp.ft=`<p>${s.name} (${srkName(s)}) ${r.t}.</p>${past}`;return pp.ft};

/* ---------- 1b. «Hoàng thượng dạo vườn» / «Đêm thị tẩm»: the opening lines read the real season, weather, festival and his mood ---------- */
function sea(){try{return SEASON[S.month-1]}catch(e){return""}}
function festN(){try{const f=typeof festToday==="function"?festToday():null;return f&&f.n||""}catch(e){return""}}
window.strollTxt=function(){const E=S.emp||{};const a=repTake("adStroll",[
 {id:"base",t:()=>"Hoàng thượng đang dạo bước trong Ngự hoa viên"},
 {id:"xuan",ok:()=>sea()==="Xuân",t:()=>"Hoàng thượng dừng chân dưới hàng đào đang nở trong Ngự hoa viên"},
 {id:"ha",ok:()=>sea()==="Hạ",t:()=>"Hoàng thượng đứng bên hồ sen trong Ngự hoa viên"},
 {id:"thu",ok:()=>sea()==="Thu",t:()=>"Hoàng thượng chắp tay ngắm luống cúc vàng trong Ngự hoa viên, lá rụng đầy lối"},
 {id:"dong",ok:()=>sea()==="Đông",t:()=>"Hoàng thượng khoác áo lông, ngắm mai nở trong tuyết ở Ngự hoa viên"},
 {id:"wet",ok:wxBad,t:()=>"Trời còn ướt, Hoàng thượng thong thả đi dọc hành lang Ngự hoa viên"},
 {id:"fest",ok:()=>!!festN(),t:()=>`Ngày ${festN()}, Hoàng thượng tạm lánh tiệc, một mình dạo Ngự hoa viên`}]);
 /* the second half: the hour (real buổi) or his mood (real) */
 const b=repTake("adStroll2",[
 {id:"tg",t:()=>"thái giám theo hầu cách xa mấy bước"},
 {id:"s0",ok:()=>(S.buoi|0)===0,t:()=>"sương sớm còn đọng trên vạt áo, thái giám theo sau không dám lên tiếng"},
 {id:"s1",ok:()=>(S.buoi|0)===1,t:()=>"nắng trưa xuyên qua tán lá, thái giám cầm lọng đứng xa xa"},
 {id:"s2",ok:()=>(S.buoi|0)===2,t:()=>"bóng chiều đổ dài trên lối đá, thái giám đứng chờ ở cổng vườn"},
 {id:"fish",t:()=>"ngài dừng lại bên hồ, thả mồi cho đàn cá chép"},
 {id:"worry",ok:()=>(E.mood|0)>=2,t:()=>"chân mày nhíu lại như đang nghĩ việc triều"}]);
 return a&&b?`${a.t}, ${b.t}.`:"Hoàng thượng đang dạo bước trong Ngự hoa viên, thái giám theo hầu cách xa mấy bước."};
window.nightTxt=function(E){E=E||S.emp||{};const f=festN();const a=repTake("night1a",[
 {id:"base",t:()=>"Canh một, chăn gấm thêu phượng đưa ngươi vào Dưỡng Hòa điện."},
 {id:"dong",ok:()=>sea()==="Đông",t:()=>"Gió bấc rít ngoài song; chăn gấm thêu phượng đưa ngươi vào Dưỡng Hòa điện, lò than đã đỏ."},
 {id:"ha",ok:()=>sea()==="Hạ",t:()=>"Đêm hè oi ả, chăn gấm thêu phượng đưa ngươi vào Dưỡng Hòa điện, cung nữ đứng quạt hai bên."},
 {id:"rain",ok:wxBad,t:()=>"Mưa lộp độp trên mái ngói; chăn gấm thêu phượng đưa ngươi vào Dưỡng Hòa điện."},
 {id:"fest",ok:()=>!!f,t:()=>`Đêm ${f}, đèn lồng còn sáng khắp cung; chăn gấm thêu phượng đưa ngươi vào Dưỡng Hòa điện.`}]);
 const b=repTake("night1b",[
 {id:"book",t:()=>`Hoàng thượng gác quyển sách${(E.mood|0)>=2?", day nhẹ thái dương":""}`},
 {id:"memo",ok:()=>(E.mood|0)>=2,t:()=>"Hoàng thượng đặt bút phê tấu chương xuống, day nhẹ thái dương"},
 {id:"tea",t:()=>"Hoàng thượng đặt chén trà xuống án"},
 {id:"lamp",t:()=>"Hoàng thượng cho lui bớt đèn, chỉ để một ngọn nến bên giường"}]);
 if(!a||!b)return null;return `<p>${a.t}</p><p>Màn vàng rủ thấp. ${b.t}: “Lại đây.”</p>`};

/* ---------- 2. past-deed gate (B65) ---------- */
/* a sentence / line that claims a past shared with her */
const PAST_RE=/(hôm trước|hôm nọ|bữa trước|bữa nọ|lần trước|dạo trước|mấy (hôm|bữa|tháng|năm) trước|(tháng|năm) trước|năm ngoái|ngày ấy|hôm ấy|còn nhớ|vẫn nhớ|nhớ ơn|ghi ơn|ơn (cũ|xưa)|từng (giúp|cứu|che|đỡ|bênh|cho|tặng|mượn|hứa|bị|không bỏ|quở))/i;
const HER_RE=/(ngươi|\{goi\}|\{Goi\}|\{xung\}|\{Xung\}|nô tỳ|nàng)/;
function pastReal(p){try{if(!p||p===S||typeof memList!=="function")return true;return memList(p,S).length>0||memList(S,p).length>0}catch(e){return true}}
function pastClaim(t){return PAST_RE.test(String(t||""))&&HER_RE.test(String(t||""))}
/* card text: drop the sentences that claim a past that never happened (the HTML paragraphs are kept) */
function pastScrub(h,p){if(pastReal(p))return h;return String(h).replace(/<p([^>]*)>([\s\S]*?)<\/p>/g,(all,a,inner)=>{if(!pastClaim(inner))return all;
 const sen=(inner.match(/[^.!?…]+[.!?…]*\s*/g)||[inner]).map(x=>x.trim()).filter(Boolean);/* no regex lookbehind (Safari < 16.4) */const keep=sen.filter(x=>!pastClaim(x));PG.cut+=sen.length-keep.length;return keep.length?`<p${a}>${keep.join(" ")}</p>`:""})}
const PG={cut:0,scene:0,drop:0};window.PASTG=PG;
Object.assign(window,{pastReal,pastClaim,pastScrub,PAST_RE});
/* every dialogue scene (jdlgs dlgsMk = the one maker every family adapter calls): lines that claim a past with the other person are left out
   unless that past is real; too few lines left → no scene */
if(typeof dlgsMk==="function"&&typeof dlgsGet==="function"&&typeof dlgsResolve==="function"&&typeof dlgsCtx==="function"){const mk0=dlgsMk;
 dlgsMk=function(id,act,fill,at){try{const sp=dlgsGet(id);if(sp&&Array.isArray(sp.lines)&&(BAL.rep.pastFam||[]).includes(String(id).split(":")[0])){const L=sp.L,R=sp.R||"me";const oth=L==="me"?R:L;const o=act&&act[oth]&&act[oth].o;
   if(o&&!pastReal(o)&&sp.lines.some(x=>x&&pastClaim(x.text))){const lines=sp.lines.filter(x=>!(x&&pastClaim(x.text)));PG.scene++;
    if(lines.length<BAL.dlgs.min){PG.drop++;return null}
    return dlgsResolve(Object.assign({},sp,{lines}),dlgsCtx(act||{},fill||(t=>t),at))}}}catch(e){console.error("past dlg",e)}return mk0.apply(this,arguments)};window.dlgsMk=dlgsMk}
/* every kỳ ngộ card text (old encounters + THIN P5 composed seeds); encounters on a real record (DEF.what) are true by construction */
try{if(typeof KY==="object"&&KY&&KY.DEF)for(const id in KY.DEF){const D=KY.DEF[id];if(!D||typeof D.t!=="function"||D.what)continue;const t0=D.t;
 D.t=function(c){const h=t0.apply(this,arguments);try{if(c&&c.F!=null&&c.F!==S)return h;/* an NPC finder (law 1): her own past is not the question */const w=c&&c.W;const p=w&&(w.ref||(w.kind==="maid"?S.maid:null));return p&&typeof h==="string"?pastScrub(h,p):h}catch(e){return h}}}}catch(e){console.error("past ky",e)}

/* ---------- 3. illness prompt on the fx road (her as a cung nữ, every non-consort) ---------- */
if(typeof fxIllMonth==="function"){const f0=fxIllMonth;fxIllMonth=function(p){const me=p===S;const i0=me&&illOf(S);const st0=i0?i0.st:0,had=!!i0;const r=f0.apply(this,arguments);
 try{if(me&&!S.dead){const i=illOf(S);if(i&&window.IC&&IC.fit)IC.fit(S);if(i&&!had){S.illAlarm=1;S.illNew=1;if(window.IC){IC.alarm++;IC.fell=(IC.fell||0)+1}}else if(i&&i.st>st0&&i.st>=2){S.illAlarm=1;if(window.IC)IC.alarm++}}}catch(e){console.error("fx ill alarm",e)}
 return r};window.fxIllMonth=fxIllMonth}
})();
