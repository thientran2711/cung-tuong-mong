/* ================= WHAT SHE KNOWS: info acts show the facts, keep them, relation view in words ================= */
function kn(){S.kf=S.kf||{};S.notes=S.notes||{};S.met=S.met||{};return S}
/* tinbao-words (MAIN 149 look, owner k16): the notice of a new Sổ line is ONE plain sentence about the person — never «Sổ ghi thêm về X: <nhãn>: …».
   The stored Sổ line (under her card) stays the short fragment; here: «nghe nói nàng ta hay …» → «Nghe nói <X> hay …»; «<nguồn> báo/kể: …» → «<Nguồn> báo <X> …»;
   «<nhãn>: …» → «<Nhãn>: <X> …»; a fragment with no subject («để ý chỗ ngươi hay lui tới») → «<X> để ý …»; a whole sentence stays as it is. */
function noteSay(v,t){let s=String(t==null?"":t).replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim().replace(/[\s.]*$/,"");if(!s)return"";
 const W=v?(typeof knowWho==="function"?knowWho(v):v.name):"";const cap=x=>x?x[0].toUpperCase()+x.slice(1):x;const nang=/^nàng(?: ta)?\s+/;
 if(!W)return cap(s)+".";
 let m=/^(nghe nói|nghe lén được|nghe được|biết|chính ngươi bắt gặp|ngươi thấy)\s+nàng(?: ta)?\s+(.+)$/i.exec(s);if(m)return `${cap(m[1])} ${W} ${m[2]}.`;
 m=/^([^:]{2,40}?):\s+(.+)$/.exec(s);if(m){let lab=m[1].trim(),rest=m[2].trim();rest=nang.test(rest)?W+" "+rest.replace(nang,""):rest;
  if(/\s\p{Lu}/u.test(lab)&&!/(báo|kể)$/i.test(lab))return `${cap(lab)} ${rest}.`;/* «Phòng của Trình Tử Đàn: bày 1 món» → «Phòng của Trình Tử Đàn bày 1 món» */
  if(/(báo|kể)$/i.test(lab))return `${cap(lab)} ${rest.indexOf(W)<0&&!/^\p{Lu}/u.test(rest)?W+" ":""}${rest}.`;return `${cap(lab)}: ${rest.indexOf(W)<0&&!/^\p{Lu}/u.test(rest)?W+" ":""}${rest}.`}
 if(nang.test(s))return `${W} ${s.replace(nang,"")}.`;
 if(/^\p{Ll}/u.test(s)&&s.indexOf(W)<0)return `${cap(W)} ${s}.`;
 return cap(s)+"."}
function noteAdd(id,t,shown){kn();const L=S.notes[id]=S.notes[id]||[];L.unshift(`T${S.month}/${S.year} ${TUAN[S.tuan]}: ${t}`);if(L.length>6)L.length=6;try{/* KNOW-NOTICE (3rd arg `shown` = the act's own card/dialog/log already tells this fact → no second notice): every line written in her Sổ is something she learned: one notice at that moment (a trait / liking line sharing the key gives the richer text) */if(!shown&&typeof kitKnow==="function"&&id!=null){const v=typeof RV==="function"?RV(+id):null;kitKnow({key:"n:"+id,pri:0,text:noteSay(v,t)})}}catch(e){}}
function agoW(w){const d=wk()-w;return d<=0?"tuần này":d===1?"tuần trước":`${d} tuần trước`}
/* the favour book: true values (the whole book: her one road and the NPC's, F-LAW1-GAPS-A2; a visitor's gossip, j24, only the top few) */
/* F-LAW1-GAPS-A (law 1): ONE bed-book read for her and every NPC consort — kspRows = who the book shows (every consort not in
   lãnh cung), kspAf = the Kính sự phòng eunuch warms to the reader (+BAL.eff.j21.meTop), kspLearn = what an NPC reader keeps (x.kf[key] = {s,n,w},
   the same fact her S.kf keeps; jagharm haScoreT0 reads it when she picks whom to strike for Sủng) */
function kspRows(full){const P=consorts().filter(p=>!p.out).sort((a,b)=>b.sung-a.sung);return full===false?P.slice(0,BAL.eff.j21.bookTop):P}/* full === false: a visitor's gossip (j24) tells only the top BAL.eff.j21.bookTop */
/* F-RV16 (F c7, laws 1 + 3): the eunuch warms to a reader at most once per BAL.eff.j21.meTopWk tuần (her and every NPC, one rule; c.afW[id] = the tuần
   of the last regard gain); a repeat read inside the window still gives the whole book, no regard. kspAfLast = the regard the last read gained. */
let kspAfLast=0;
function kspAfOk(x){const c=S&&S.court&&S.court.ksp;if(!c)return false;const id=x===S?"me":x.id,w=(c.afW||{})[id];return !(w!=null&&wk()-w<BAL.eff.j21.meTopWk)}
function kspAfX(x,g,n){/* g = BAL.eff.j21.meTop, n = BAL.eff.j21.meTopWk: the caller passes the keys its act reads */return kspAfOk(x)?`Tổng quản quý ngươi ${balSg(g)} (${n===1?"mỗi tuần một lần":n+" tuần một lần"})`:"Tổng quản đã quý ngươi tuần này, xem lại không quý thêm"}
function kspAf(x,g){kspAfLast=0;try{const c=S.court&&S.court.ksp;if(c&&c.af){const id=x===S?"me":x.id;if(!kspAfOk(x))return 0;const d=g==null?BAL.eff.j21.meTop:g;c.af[id]=(c.af[id]||0)+d;(c.afW=c.afW||{})[id]=wk();kspAfLast=d}}catch(e){}return kspAfLast}
function kspLearn(x){const m0=S.turn*3;const L=kspRows().filter(p=>p!==x);x.kf=x.kf||{};for(const p of L)x.kf[key(p)]={s:p.sung,n:(p.nightLog||[]).filter(w=>w>=m0).length,w:wk()};x.kfW=wk();return L}
function kspRead(x,g){const a=kspAf(x,g);if(x===S)return favorBook()+(a?"":`<p class="past">Tổng quản đã quý ngươi tuần này; xem lại chỉ thấy sổ, không quý thêm.</p>`);return kspLearn(x)}
/* F-LAW1-GAPS-A2 (F-RV15 blocking, laws 1 + 2): ONE road to the bed book = the Nhẹ button «Xem sổ thị tẩm» of the Kính sự phòng flat set
   (jone hs-soksp; the H6 deck card is the same option object): the whole book, sure, its talk cost BAL.time.cost.talk khắc. The KSP court card
   has NO «Hỏi chuyện» button since TALK-MERGE (j10 / j15 `k==="ksp"?[]`), so courtAct("hoi","ksp") below is only an alias kept for old callers / tests:
   it is the same act (same cost, same result). The NPC's deed cx2:book is this act too (F-RV16). */
function kspBookK(){return BAL.time.cost.talk}
function kspBook(x,g){return kspRead(x,g)}/* g = the eunuch's regard gained (BAL.eff.j21.meTop; callers that print it pass it) */
function favorBook(full){kn();const P=consorts().filter(p=>!p.out).sort((a,b)=>b.sung-a.sung);const L=kspRows(full);const m0=S.turn*3;
 const last=P.map(p=>[p,Math.max(-1,...(p.nightLog||[]))]).sort((a,b)=>b[1]-a[1])[0];
 const rows=L.map(p=>{const n=(p.nightLog||[]).filter(w=>w>=m0).length;if(p!==S){S.kf[p.id]={s:p.sung,n,w:wk()};noteAdd(p.id,`Sủng ${p.sung}, ${n} đêm tháng này${p.preg&&!p.hidden?", "+pregTxt(p):""}`)}
  return `<div class="fbrow">${mdH(p===S?pMe():pv(p),"xs")}<b>${p===S?"Ngươi":p.name}</b><span class="past">${rkName(p)}</span><span class="ef g">Sủng ${p.sung}</span><span class="ef n">${n} đêm tháng này</span>${p.preg&&!p.hidden?`<span class="ef r">${pregTxt(p)}</span>`:""}</div>`}).join("");
 return `<div class="fbook"><b>Sổ thị tẩm${full===false?` (chỉ xem lướt được ${BAL.eff.j21.bookTop} người đầu)`:""}:</b>${rows}${last&&last[1]>=0?`<p class="past">Lần lật thẻ gần nhất: ${last[0]===S?"ngươi":last[0].name} (${agoW(last[1])}).</p>`:""}</div>`}
/* Kính sự phòng: the book is shown, not just 'thành' */
(function(){const t0=talkOpts;talkOpts=function(p){const A=t0.apply(this,arguments);if(p&&p.kind==="ksp"){const i=A.findIndex(a=>a.n==="Xem sổ thị tẩm");if(i>=0)A[i]=Object.assign({},A[i],{go:null,run:()=>{/* E-N2-NIGHT: the old «Hỏi chuyện» (court card) merged here, its outcome kept: the Tổng quản warms to her (kspBook: one rule with the NPC's read) */return kspBook(S,BAL.eff.j21.meTop)},x:`thấy Sủng và số đêm của từng người · ${kspAfX(S,BAL.eff.j21.meTop,BAL.eff.j21.meTopWk)}`})}return A}})();
(function(){const c0=courtAct;courtAct=function(a,k){if(a==="hoi"&&k==="ksp"&&S.court&&!S.dead&&!Q.length&&can(kspBookK())){spend(kspBookK());Q.unshift({t:"Thái giám Kính sự phòng kể",who:pEunCourt("ksp"),h:kspBook(S,BAL.eff.j21.meTop)});log("Hỏi Kính sự phòng: xem trọn sổ thị tẩm.");showModal();render();return}return c0.apply(this,arguments)}})();
/* every talk result also shows what was learned (the lines it logged) */
(function(){const t1=talk;talk=function(oi){const b=S?S.logSeq||0:0;const p=S&&curPeople()[popIdx];const r=t1.apply(this,arguments);try{if(p&&p.ref&&p.ref.id!=null){kn();k61MetSet(p.ref)}const n=(S.logSeq||0)-b;if(n>0&&popMsg){const L=S.logs.slice(0,n).map(plain).filter(x=>!/^[^.]{1,40}\. (Thành|Hỏng)\./.test(x)&&!popMsg.includes(x));if(L.length)popMsg+=`<br><span class="past">${L.join(" ")}</span>`;renderStage()}}catch(e){}return r}})();
/* acting on someone means having met her */
(function(){const d0=doAct;doAct=function(i,k){const v=rivals[i];if(v){kn();k61MetSet(v);if(k==="spy"){const e0=v.ev;const r=d0.apply(this,arguments);if(v.ev>e0)noteAdd(v.id,`dò la được thêm ${v.ev-e0} chứng cứ (nay ${v.ev}); Sủng ${v.sung}`);S.kf[v.id]={s:v.sung,n:(v.nightLog||[]).filter(w=>w>=S.turn*3).length,w:wk()};return r}}return d0.apply(this,arguments)}})();
/* ladder words for feelings */
function affW(v){return quyW(v)}/* ONE CORE: the VANPHONG "quý" word (jhc quyW, BAL.quyLv); was its own 7-word ladder with Thù / Lạnh nhạt / Thân */
/* (ONE CORE: dead second oán ladder 10/30/60 removed; the live one is jhc window.oanW on BAL.oanLv) */
function fbar(v,lo,hi,good){const pc=cl((v-lo)/(hi-lo)*100,0,100);return `<span class="fbar"><u class="${good?"g":"r"}" style="width:${pc}%"></u></span>`}
function feel(a,o){return a==null?`<span class="ef n">chưa rõ</span>`:`<span class="ef ${a>BAL.quyLv[2]?"g":a<BAL.quyLv[1]?"r":"n"}">${affW(a)} · ${a>0?"+":""}${a}</span>${fbar(a,-100,100,a>=0)} <span class="ef ${o>=30?"r":o>10?"r":"n"}">${oanW(o)} · ${Math.round(o)}</span>${fbar(o,0,100,false)}`}
function pron(p){return p==="emp"?"ngài":p==="th"?"người":"nàng"}
function knows(v){kn();return v===S||S.met[v.id]!=null||sameHouse(S,v)||(v.ev||0)>0||eyes(S)>=4}
function relLines(v){return [`<span class="rlab">Ngươi với ${pron(v)}:</span> ${feel(aff(S,v),oan(S,v))}`,`<span class="rlab">${pron(v)[0].toUpperCase()+pron(v).slice(1)} với ngươi:</span> ${knows(v)?feel(aff(v,S),oan(v,S)):feel(null)}`]}
function favLine(v){kn();const k=S.kf[v.id];return k?`${ic("sung",14)}Sủng ${k.s} <span class="past">(biết ${agoW(k.w)})</span>`:`${ic("sung",14)}Sủng: <span class="past">chưa rõ (xem sổ thị tẩm)</span>`}
function notesLine(v){kn();const L=S.notes[v.id]||[];return L.length?`<span class="past">Đã biết: ${L.slice(0,2).join(" · ")}</span>`:""}
/* the relation tab, one kit piece */
function relHTML(){kn();const P=consorts();const sel=relSel==="emp"||relSel==="th"?relSel:(byKey(relSel)||S);
 const chips=[["me","Ngươi",pMe()]].concat(liveRivals(true).map(v=>[v.id,v.name,pv(v)]),[["emp","Hoàng thượng",pEmp()]],S.thDead?[]:[["th","Thái hậu",pTH()]]);
 let h=`<div class="relsel"><span class="past">Xem quan hệ của:</span>${chips.map(([k,n,f])=>`<button data-rel="${k}" aria-pressed="${String(k)===String(relSel)}">${mdH(f,"xs")}${n}</button>`).join("")}</div><p class="past rleg">Thiện cảm: càng cao càng quý mến · Oán: càng cao càng thù.</p>`;
 const row=(f,name,rank,lines)=>`<div class="rrow2">${mdH(f,"sm")}<div><b>${name}</b> <span class="past">${rank}</span>${lines.map(l=>`<div class="rl">${l}</div>`).join("")}</div></div>`;
 if(sel==="emp"){return h+row(pEmp(),"Hoàng thượng",`niên hiệu ${empEra()}`,[`<span class="rlab">Với ngươi:</span> <span class="ef g">Sủng ${S.sung}</span>${fbar(S.sung,0,100,true)} <span class="ef g">Ân tình ${S.an||0}</span>${fbar(S.an||0,0,100,true)}`])+liveRivals(true).map(v=>row(pv(v),v.name,rkName(v),[`<span class="rlab">Ngài với nàng:</span> ${favLine(v)}`])).join("")}
 if(sel==="th"){return h+row(pTH(),"Thái hậu","",[`<span class="rlab">Người với ngươi:</span> <span class="ef ${S.th>=0?"g":"r"}">Thương ${S.th}</span>${fbar(S.th,-100,100,S.th>=0)}`])+liveRivals(true).map(v=>row(pv(v),v.name,rkName(v),[`<span class="rlab">Người với nàng:</span> ${knows(v)?`<span class="ef ${v.th>=0?"g":"r"}">Thương ${v.th||0}</span>`:'<span class="ef n">chưa rõ</span>'}`])).join("")}
 if(sel===S){return h+row(pEmp(),"Hoàng thượng","",[`<span class="rlab">Ngài với ngươi:</span> <span class="ef g">Sủng ${S.sung}</span>${fbar(S.sung,0,100,true)} <span class="ef g">Ân tình ${S.an||0}</span>`])+(S.thDead?"":row(pTH(),"Thái hậu","",[`<span class="rlab">Người với ngươi:</span> <span class="ef ${S.th>=0?"g":"r"}">Thương ${S.th}</span>${fbar(S.th,-100,100,S.th>=0)}`]))+P.filter(p=>p!==S).map(v=>row(pv(v),v.name+(sameHouse(S,v)?" · cùng cung":""),rkName(v),relLines(v).concat([notesLine(v),`<span class="pcb">${seeBtn(v)}</span>`].filter(Boolean)))).join("")}
 if(!knows(sel))return h+`<p class="past">Ngươi chưa gặp ${sel.name}, chưa rõ nàng đối với người khác ra sao. Gặp nàng, dò la, hoặc có thêm tai mắt.</p>`;
 return h+P.filter(p=>p!==sel).map(p=>row(p===S?pMe():pv(p),p===S?"Ngươi":p.name,rkName(p),[`<span class="rlab">${sel.name} với ${p===S?"ngươi":"nàng"}:</span> ${feel(aff(sel,p),oan(sel,p))}`])).join("")}
/* ===== ONE TAP TO A PERSON; the map shows who she can know is there ===== */
/* fog: she knows where someone is only if she saw her there this buổi or her eyes reported it this buổi */
function bkey(){return wk()+"-"+(S.buoi||0)}
function seeLoc(v,k){kn();S.seenLoc=S.seenLoc||{};S.seenLoc[v.id]={k:k||whereOf(v),b:bkey()}}
function locKnown(v){const s=S.seenLoc&&S.seenLoc[v.id];return s&&s.b===bkey()&&s.k===whereOf(v)?s.k:null}
/* faces on the map only for the exceptions: her household, public schedules, and people seen/reported this buổi */
function seenAt(k){const W=S.where||{},L=[];if(W.emp===k&&empPub(k)&&(k!=="dtd"||(S.buoi||0)===B4L||(S.buoi||0)===1||(S.sung||0)>=BAL.m95.dtdSung))L.push(pEmp());if(k==="tn"&&!S.thDead&&(S.buoi||0)===0)L.push(pTH());if(k==="home"){L.push(pMaid());S.kids.filter(x=>x.alive).forEach(x=>L.push(kidFace(x)))}
 for(const v of rivals)if(v.alive&&!v.out&&W[v.id]===k&&locKnown(v)===k)L.push(Object.assign(pv(v),{see:v.id}));return L}
function seenFaces(k){const L=seenAt(k),n=countAt(k);if(!n)return"";return `<span class="mfaces">${L.slice(0,5).map(f=>f.see!=null?`<i data-see="${f.see}">${mdH(f,"xs")}</i>`:mdH(f,"xs")).join("")}${n>L.length?`<span class="mq">+${n-L.length} chưa rõ</span>`:""}</span>`}
/* walk to a consort and open her card; if she has gone, say where, offer to follow */
function goSee(id){const v=rivals.find(x=>x.id===id);if(!v||S.dead||Q.length)return;const k=whereOf(v);
 const open=()=>{const i=curPeople().findIndex(p=>p.ref===v&&p.kind!=="chest");if(i>=0){popIdx=i;popMsg=""}else{const now=whereOf(v);S.visit.msg=`${v.name} vừa rời đi, sang ${placeName(now)}. <button class="btn" data-follow="${v.id}">Theo đến<small>${travel(S.place,now)} khắc</small></button>`}renderStage()};
 if(S.place===k){open();return}const tc=travel(S.place,k);if(S.confined||S.out)return;if(!walkOk(tc)){walkGo(k);return}goTo(k);open()}
function seeBtn(v){if(!v||v===S||!v.alive||v.out||together(S,v)||!locKnown(v))return"";const k=whereOf(v),tc=travel(S.place,k);const why=S.confined?"đang cấm túc":S.out?"đang ở lãnh cung":walkBlock(k,tc);
 return pbtn(`data-see="${v.id}" class="seeb"`,`Đến gặp ${v.name.split(" ").pop()}`,walkLate(k,tc)?`tốn: ${tc} khắc · thành: đến nơi buổi sau, có khi nàng đã đi chỗ khác`:`tốn: ${tc} khắc · thành: gặp mặt, mọi việc làm tại chỗ, dễ hơn sai người`,why)}
document.addEventListener("click",e=>{const s=e.target.closest("[data-see]");if(s&&!s.disabled){e.preventDefault();e.stopPropagation();goSee(+s.dataset.see);return}const f=e.target.closest("[data-follow]");if(f){e.preventDefault();e.stopPropagation();goSee(+f.dataset.follow)}},true);
/* finding someone: send her eyes (1 khắc), or invite her over */
function scoutBtn(v){if(!v||!v.alive||v.out||locKnown(v)||together(S,v))return"";const o=od(BAL.odb.j21.odO+eyes(S)*8+S.tamco/10);const pk=typeof ptOn==="function"&&ptOn();const k=pk?ptRow("scout").o:BAL.btn.scout.k;const busy=pk&&!ptRunner()?(typeof ptNoSentWhy==="function"?ptNoSentWhy():ptNoRunner()):"";return pbtn(`data-scout="${v.id}"`,"Sai tai mắt dò nơi ở",`${word(o)} · tốn: ${k} khắc${pk?", "+ptWaitTxt("scout"):""} · thành: biết nàng ở đâu · hỏng: không dò ra`,busy||whyTime(k))}
function inviteBtn(v){/* previews: placeWhere (the invite is answered there, relAdd BAL.eff.j21.top) */if(!v||!v.alive||v.out||sameHouse(S,v))return"";const pend=S.invite&&S.invite.id===v.id;const o=inviteO(S,v);const pk=typeof ptOn==="function"&&ptOn();const k=pk?ptRow("invite").o:BAL.btn.invite.k;const pend2=pk&&ptInvPend(v.id);const busy=pk&&!pend2&&!ptRunner()?(typeof ptNoSentWhy==="function"?ptNoSentWhy():ptNoRunner()):"";/* RECEIVER CHOICE (jrcv RCVK.invite): the guest answers (nhận lời / ghé qua cho có / từ chối / mách lẻo) — her button shows the willingness word, not odds */const w=typeof rcvWord==="function"?rcvWord(v,S):word(o);return pbtn(`data-invite="${v.id}"`,"Mời đến cung ta",`${v.name}: ${w} · tốn: ${k} khắc${pk?", "+ptWaitTxt("invite"):""} · nàng có thể nhận lời, ghé qua cho có, từ chối (hai bên quý nhau ${balSg(-BAL.ag.cx2.help.fail)}), hoặc đem chuyện đi kể · nhận lời: ${pk?"nàng sang cung ngươi":"buổi sau nàng sang cung ngươi"}`,pend2?"đã sai người đi mời, chờ tin":pend?"đã mời, chờ buổi sau":busy||whyTime(k)||(aff(v,S)<=netTh(v,"ghet")?"nàng ghét ngươi, sẽ không đến":""))}
function scout(id){const v=rivals.find(x=>x.id===id);const pk=typeof ptOn==="function"&&ptOn();const k=pk?ptRow("scout").o:BAL.btn.scout.k;if(!v||!can(k)||S.dead||Q.length)return;const o=od(BAL.odb.j21.odO+eyes(S)*8+S.tamco/10);/* odds read before the spend (shown-odds r2) */
 /* parallel time (jptime): her runner goes; the answer comes at the due khắc */if(pk){const m=ptRunner();if(!m)return;const a=ptSend({who:ptPid(m),nm:m.name,kind:"scout",place:palaceOf(v),tgt:"v"+v.id,a:{v:v.id,o,sid:m.sid!=null?m.sid:null},lbl:`đi dò nơi ở ${v.name}`});spend(k);render();return}spend(BAL.btn.scout.k);if(roll(o)){seeLoc(v);log(`Tai mắt báo: ${v.name} đang ở ${placeName(whereOf(v))} buổi này.`)}else log(`Tai mắt không dò ra ${v.name} ở đâu.`);render()}
/* ONE rule for every invitation (her button and an NPC host, AG-ALL-2e3 cx3:invite): the guest's odds of coming */
function inviteO(h,g){const I=BAL.invite;return od(BAL.odb.j21.odO_2+aff(g,h)/I.affD+(rkOf(h)-rkOf(g))*I.rk)}
function invite(id){const v=rivals.find(x=>x.id===id);const pk=typeof ptOn==="function"&&ptOn();const k=pk?ptRow("invite").o:BAL.btn.invite.k;if(!v||!can(k)||S.dead||Q.length)return;const o=inviteO(S,v);/* the odds on the button, read before the spend (shown-odds r2-rv) */
 /* parallel time (jptime): the messenger walks to her palace; the answer and the guest come at the due khắc */if(pk){if(ptInvPend(v.id))return;const m=ptRunner();if(!m)return;ptSend({who:ptPid(m),nm:m.name,kind:"invite",place:palaceOf(v),tgt:"v"+v.id,a:{v:v.id,o,sid:m.sid!=null?m.sid:null},lbl:`đi mời ${v.name}`});spend(k);render();return}spend(BAL.btn.invite.k);S.invite={id:v.id,o};log(`Ngươi sai người mời ${v.name} buổi sau sang cung.`);render()}
document.addEventListener("click",e=>{const s=e.target.closest("[data-scout]");if(s&&!s.disabled){e.stopPropagation();scout(+s.dataset.scout);return}const i=e.target.closest("[data-invite]");if(i&&!i.disabled){e.stopPropagation();invite(+i.dataset.invite)}},true);
/* invitations land when the next buổi's places are drawn; rivals may invite her too */
(function(){const pw=placeWhere;placeWhere=function(){pw.apply(this,arguments);try{if(S.invite){const v=rivals.find(x=>x.id===S.invite.id);const o=S.invite.o;S.invite=null;if(v&&v.alive&&!v.out&&!v.confined){if(typeof rcvInviteGo==="function"){rcvInviteGo(S,v)}else if(roll(o)){S.where[v.id]="home";seeLoc(v,"home");log(`${v.name} nhận lời, sang cung ngươi buổi này.`)}else{relAdd(S,v,BAL.eff.j21.top);log(`${v.name} từ chối lời mời.`)}}}
  if(typeof p3InvLand==="function")p3InvLand();
  const f=liveRivals(true).filter(v=>aff(v,S)>=netTh(v,"than")&&!v.confined&&!sameHouse(S,v));if(!(typeof p3On==="function"&&p3On())&&f.length&&roll(BAL.odb.j21.rlTop)){const v=pick(f);const k=palaceOf(v);S.where[v.id]=k;seeLoc(v,k);if(typeof rcvAsk==="function")rcvAsk("invite",v,S);else log(`${v.name} sai người mời ngươi sang cung nàng chơi buổi này.`)}}catch(e){}}})();
/* arriving somewhere reveals who is there */
(function(){const g=goTo;goTo=function(k){const r=g.apply(this,arguments);try{if(S.place===k)curPeople().forEach(p=>{if(p.ref&&p.kind!=="chest"&&p.ref.id!=null)seeLoc(p.ref,k)})}catch(e){}return r}})();
/* ===== visiting a consort at her own palace: chance she is home; her gatekeeper may tell where she went ===== */
function visitBtn(v){if(!v||!v.alive||v.out||sameHouse(S,v))return"";const k=palaceOf(v),tc=travel(S.place,k);if(S.place===k)return"";
 return pbtn(`data-visit="${v.id}"`,`Đến cung nàng thăm`,`tốn: ${tc} khắc · thành: ${walkLate(k,tc)?"đến nơi buổi sau, ":""}nếu nàng ở nhà thì gặp mặt · có khi nàng đi vắng`,S.confined?"đang cấm túc":S.out?"đang ở lãnh cung":walkBlock(k,tc))}
function visitPal(id){const v=rivals.find(x=>x.id===id);if(!v||S.dead||Q.length)return;const k=palaceOf(v),tc=travel(S.place,k);if(S.confined||S.out)return;if(!walkOk(tc)){walkGo(k);return}goTo(k);if(S.place!==k)return;
 const i=curPeople().findIndex(p=>p.ref===v&&p.kind!=="chest");
 if(i>=0){const must=typeof hgMustOf==="function"?hgMustOf(S,""):""/* law 1 (RV-E2-34 4): she cannot turn the Hoàng hậu away, nor can a host turn HER away when she is the Hoàng hậu (jhguest) */;
  if(aff(v,S)<=netTh(v,"ghet")&&!must){S.visit.tk=S.visit.tk||{};S.visit.tk[i]=1;S.visit.msg=`${v.name} cáo bệnh không tiếp ngươi (nàng ghét ngươi).`}else{popIdx=i;popMsg="";if(must&&aff(v,S)<=netTh(v,"ghet"))S.visit.msg=`${v.name} ghét ngươi nhưng không dám cáo bệnh (${must}): miễn cưỡng ra tiếp, mặt lạnh, không sai pha trà.`}}
 else{const now=whereOf(v);const friend=aff(v,S)>=netTh(v,"than")||(v.staff||[]).some(s=>s.spyFor==="me");if(friend){seeLoc(v,now);S.visit.msg=`Cung nữ gác cửa: “${kSay({srv:"f"},v,"{Goi}",{own:true})} sang ${placeName(now)} rồi.” <button class="btn" data-follow="${v.id}">Theo đến<small>${travel(S.place,now)} khắc</small></button>`}else S.visit.msg=`Cung nữ gác cửa: “${kSay({srv:"f"},v,"{Goi}",{own:true})} đi vắng.”`}
 renderStage()}
document.addEventListener("click",e=>{const s=e.target.closest("[data-visit]");if(s&&!s.disabled){e.stopPropagation();visitPal(+s.dataset.visit)}},true);
/* two-way: rivals call at her palace; if she is out, her maid tells or keeps quiet by loyalty */
(function(){const pw=placeWhere;placeWhere=function(){pw.apply(this,arguments);try{if(!S||S.out||wk()<(S.callW||0))return;const cm=npcWhy("callMe");if(!cm)return;S.callW=wk()+BAL.ag.why.call.gap;const v=cm.who;let fr=false;try{fr=!!NPW.reg.apFriend.why(v,{})}catch(e){}/* the call says why she came: a friend's errand or a taunt (cm.why) */const go=fr?`sang cung ngươi thăm hỏi (${cm.why})`:`sang cung ngươi, lời lẽ gai góc (${cm.why})`;
  if(S.place==="home"){S.where[v.id]="home";seeLoc(v,"home");log(`${v.name} ${go}.`)}else if(S.maid){log(S.maid.loyal>=BAL.loy.mid?`${v.name} ${go}, ngươi đi vắng; ${S.maid.name} không nói ngươi đi đâu.`:`${v.name} ${go}, ngươi đi vắng; ${S.maid.name} lỡ miệng nói ngươi ở ${placeName(S.place)}.`)}}catch(e){}}})();
/* her own palace has its art too (night bedchamber; brighter by day) */
SCIMG.home="tam-cung-dem";
