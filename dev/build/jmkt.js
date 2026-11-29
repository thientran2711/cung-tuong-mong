/* ================= jmkt: MAKEUP THEME + PER-PERSON MAKEUP TASTE (review/makeup-theme) =================
   Owner 17/11 03:32Z "Làm luôn" (OD:L1514), 03:35Z tone words off (OD:L1515), 03:38Z bold makeup is not negative, overdoing = phô trương
   (OD:L1516), 05:03Z/05:16Z final names (OD:L1553-1554); Foreman B STATUS 17/11 03:33Z / 03:35Z / 03:38Z / 05:09Z.
   (1) [REMOVED 28/11 ~19:02Z with the contest, owner order; history only] Hội phối đồ (jts.js): every đề has a HIDDEN makeup want (tone đào cam / hồng tím, and whether it wants Kiểu cầu kỳ + at least Kiều diễm).
       She finds it out through the existing roads: her trusted ma ma (wdMama, e.g. Tống ma ma), her Tai mắt, a consort who likes her
       (hỏi người), past contests (the result names the want; remembered) and the đề's own colours + the season (shown in the notice).
       On the day she sits at the mirror before presenting (the ONE morning mirror, jtoil, in the ONE kit mini-game frame); the look is scored
       against the want next to the dress (BAL.toil.taste.pts × w). Rivals play the same rule: whether they know the want comes from their
       own scouting (Tâm cơ, Tài, Đức, Tai mắt, traits), their face from Sắc + Họa (toilNpcPlay).
   (2) Every person has a hidden liked tone (Thái hậu, Hoàng hậu, Hoàng thượng = LIKES.mk in his 'Điều ngài thích', each consort).
       Inside the ONE judgement (toilFx → leAttire → aaThieuLeApply → toilReact): known → it shows on the card in advance and counts there;
       unknown → it surprises her once (a toilReact popup) and she learns it. NPCs seen by a host are judged by the same table (two-way).
   (3) Big occasions want at least Kiều diễm (BAL.toil.underOcc). makeup-lux (OD L1638): overdoing is no longer a face level — the makeup level's
       xa xỉ joins the ONE luxury total (jtoil luxOf wrapper) and "diêm dúa" is the word for that total far above the occasion (jlux luxVerdict).
   (4) makeup-lux: each person also has a liked LEVEL (Đoan trang / Kiều diễm / Khuynh thành) from her own nết (taste.lvTrait), else her hash;
       learnt and judged exactly like the liked tone (known → on the card; unknown → a surprise once, then known).
   Old saves: new fields S.mkKnow / S.emp.likes.mk are filled on first use; stored look ids are unchanged. Co-op: every NPC value is a hash of
   person + contest (no Math.random), the friend is judged by her own sitting (toilFriendRec). Numbers: BAL.toil (below + jtoil.js). */
Object.assign(BAL.toil,{
 /* a big occasion (F ≥ F) wants at least Kiều diễm: a face of these levels is under the occasion (thiện cảm n), except for hosts of these kinds */
 underOcc:{F:2,lv:["moc","vung","vua"],n:-1,skip:["frugal","jealous"]},
 taste:{
  /* each person's liked tone: hash share < like[0] → đào cam, < like[1] → hồng tím, else none; react = thiện cảm when the tone is liked / disliked */
  like:[.4,.8],react:[1,-1],
  /* makeup-lux: each consort's liked LEVEL — by nết first (the first trait listed here wins), else hash share < lvLike[i] → TOIL_LVS[i+2]
     (Đoan trang / Kiều diễm / Khuynh thành), else none. react: her level = lvReact[0]; two or more steps away (Vụng về counts as below Đoan trang) = lvReact[1] */
  lvTrait:{"Khiêm nhường":"vua","Ân cần":"vua","Kín đáo":"vua","Kiêu ngạo":"tuyet","Tham vọng":"tuyet"},
  lvLike:[.25,.5,.75],lvReact:[1,-1]
}});
/* player words (VANPHONG §1 makeup table): the two hidden tones, as the swatches show them */
const TOIL_TONE={w:"tông đào cam",c:"tông hồng tím"};
try{LIKES.mk=["son phấn "+TOIL_TONE.w,"son phấn "+TOIL_TONE.c];LIKEN.mk="Son phấn"}catch(e){}

/* ---------- tones ---------- */
/* the tone of a set of colours: "w" / "c" (pure), "m" (warm and cool mixed), "" (no toned colour) */
function toilToneOf(col){const B=BAL.toil;const t=new Set();col=col||{};for(const k of ["mat","ma","son"]){const x=(B.tone[k]||{})[col[k]];if(x)t.add(x)}return t.size===1?[...t][0]:t.size?"m":""}
function mktH(s){try{return wdHash(String(s))>>>0}catch(e){let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h}}
function mktR(s){return (mktH(s)%1000)/1000}
function mktKnow(){S.mkKnow=S.mkKnow&&typeof S.mkKnow==="object"?S.mkKnow:{};S.mkKnow.p=S.mkKnow.p||{};S.mkKnow.th=S.mkKnow.th||{};return S.mkKnow}

/* ---------- per-person liked tone ---------- */
function toilTasteKey(host){return host==="th"?"th":host==="emp"?"emp":host&&host.id!=null?"v"+host.id:host&&host.name?"n:"+host.name:""}
function toilTasteOf(host){try{const B=BAL.toil.taste;
  if(host==="emp"){const E=S.emp;E.likes=E.likes||{};if(!E.likes.mk)E.likes.mk=LIKES.mk[mktH((E.name||"")+":mk")%2];return E.likes.mk===LIKES.mk[0]?"w":"c"}
  const nm=host==="th"?"th:"+((typeof pTH==="function"&&pTH()&&pTH().name)||""):host&&host.name?toilTasteKey(host)+":"+host.name:"";if(!nm)return"";
  const r=mktR(nm+":mktone");return r<B.like[0]?"w":r<B.like[1]?"c":""}catch(e){return""}}
/* who = whose knowledge (S, or the co-op friend via her synced mkKnow; makeup-lux parity fix, the same as the liked level) */
function toilTasteKnown(host,who){try{who=who||S;const K=who.mkKnow||{};const k=host==="emp"?"emp":toilTasteKey(host);if(k&&K.p&&K.p[k])return true;
  return who===S&&host==="emp"&&!!(S.emp&&S.emp.known&&S.emp.known.mk)}catch(e){return false}}
function toilTasteLearn(host){try{if(toilTasteKnown(host))return;const t=toilTasteOf(host);if(!t)return;if(host==="emp"){S.emp.known=S.emp.known||{};S.emp.known.mk=true}mktKnow().p[host==="emp"?"emp":toilTasteKey(host)]=1;
  log(`<span class="g">Ngươi biết được: ${toilWho(host)} ưa son phấn ${TOIL_TONE[t]}.</span>`);kitKnow({key:"mkp:"+host,text:`Ngươi biết được: ${toilWho(host)} ưa son phấn ${TOIL_TONE[t]}.`})}catch(e){}}
/* the tone part of one host's judgement of person p's look today (0 = none): only a made face that shows its colours (not vụng / diêm dúa) */
function toilTasteN(p,host){if(!host||host===p)return 0;const rec=p===S?toilToday(S):toilFriendRec(p)||toilNpc(p);if(!rec||!rec.makeup)return 0;const mk=toilMk(rec);if(mk==="vung")return 0;
 const tone=toilToneOf(rec.col),like=toilTasteOf(host);if(!like||(tone!=="w"&&tone!=="c"))return 0;return tone===like?BAL.toil.taste.react[0]:BAL.toil.taste.react[1]}
/* ---------- makeup-lux: the per-person liked LEVEL (the same taste system: key, learn, known, surprise) ---------- */
try{LIKES.mkLv=TOIL_LVS.slice(2).map(k=>"dung nhan "+TOIL_MK[k]);LIKEN.mkLv="Dung nhan"}catch(e){}
function toilLvTasteOf(host){try{const B=BAL.toil.taste;
  /* Hoàng thượng / Thái hậu: from the name hash only, like the liked tone — their traits are not one world value on both co-op seats */
  if(host==="emp"){const E=S.emp;E.likes=E.likes||{};if(!E.likes.mkLv)E.likes.mkLv=LIKES.mkLv[mktH((E.name||"")+":mklv")%LIKES.mkLv.length];return TOIL_LVS.slice(2).find(k=>E.likes.mkLv==="dung nhan "+TOIL_MK[k])||""}
  let T=[];try{T=host&&host!=="th"&&host!=="emp"?traitsOf(host):[]}catch(e){}
  const t=Object.keys(B.lvTrait).find(k=>T.includes(k));if(t)return B.lvTrait[t];
  const nm=host==="th"?"th:"+((typeof pTH==="function"&&pTH()&&pTH().name)||""):host&&host.name?toilTasteKey(host)+":"+host.name:"";if(!nm)return"";
  const r=mktR(nm+":mklv");for(let i=0;i<B.lvLike.length;i++)if(r<B.lvLike[i])return TOIL_LVS[i+2];return""}catch(e){return""}}
/* Hoàng thượng's two makeup likes exist before "Nói thật lòng" can reveal them (j1 discover reads E.likes[k]) */
(function(){if(typeof discover!=="function")return;const d0=discover;discover=function(){try{toilTasteOf("emp");toilLvTasteOf("emp")}catch(e){}const r=d0.apply(this,arguments);try{const K=mktKnow();if(S.emp.known&&S.emp.known.mkLv){K.lv=K.lv||{};K.lv.emp=1}if(S.emp.known&&S.emp.known.mk)K.p.emp=1}catch(e){}return r}})();
/* who = whose knowledge (S, or the co-op friend: her mkKnow rides jcoopworld LOOK) — both seats then judge her the same way */
function toilLvTasteKnown(host,who){try{who=who||S;const K=who.mkKnow||{};const k=host==="emp"?"emp":toilTasteKey(host);if(k&&K.lv&&K.lv[k])return true;
  return who===S&&host==="emp"&&!!(S.emp&&S.emp.known&&S.emp.known.mkLv)}catch(e){return false}}
function toilLvTasteLearn(host){try{if(toilLvTasteKnown(host))return;const t=toilLvTasteOf(host);if(!t)return;if(host==="emp"){S.emp.known=S.emp.known||{};S.emp.known.mkLv=true}const K=mktKnow();K.lv=K.lv||{};K.lv[host==="emp"?"emp":toilTasteKey(host)]=1;
  log(`<span class="g">Ngươi biết được: ${toilWho(host)} ưa dung nhan ${toilMkW(t)}.</span>`);kitKnow({key:"mkl:"+host,text:`Ngươi biết được: ${toilWho(host)} ưa dung nhan ${toilMkW(t)}.`})}catch(e){}}
/* the level part of one host's judgement of p's look today (0 = none): a made face only; Vụng về sits below Đoan trang */
function toilLvTasteN(p,host){if(!host||host===p)return 0;const rec=p===S?toilToday(S):toilFriendRec(p)||toilNpc(p);if(!rec||!rec.makeup)return 0;const mk=toilMk(rec);
 const like=toilLvTasteOf(host);if(!like)return 0;const B=BAL.toil.taste;const d=Math.abs(TOIL_LVS.indexOf(mk)-TOIL_LVS.indexOf(like));return d===0?B.lvReact[0]:d>=2?B.lvReact[1]:0}
/* the note under the colour swatches: the đề's want (contest sitting) and the tastes she already knows */
function toilTasteNote(){try{const L=[];
  const K=[];for(const host of ["th","emp",typeof queenP==="function"&&queenP()!==S?queenP():null].filter(Boolean)){if(toilTasteKnown(host)){const t=toilTasteOf(host);if(t)K.push(`${toilWho(host)} ưa ${TOIL_TONE[t]}`)}
   if(toilLvTasteKnown(host)){const t=toilLvTasteOf(host);if(t)K.push(`${toilWho(host)} ưa dung nhan ${toilMkW(t)}`)}}
  if(K.length)L.push(`Đã biết: ${K.join(" · ")}.`);return L.length?" "+L.join(" "):""}catch(e){return""}}

/* ---------- the ONE judgement: toilFx gains the tone part (known) and the big-occasion want ---------- */
(function(){if(typeof toilFx!=="function")return;const f0=toilFx;toilFx=function(p,host,F,baseState){let r=f0.apply(this,arguments);try{
  if(!toilOn(p)||(p===S&&toilSeen(host)))return r;const rec=p===S?toilToday(S):toilFriendRec(p)||toilNpc(p);const mk=toilMk(rec);const hk=toilHostKind(host);const add=[];
  const U=BAL.toil.underOcc;if((F|0)>=U.F&&U.lv.includes(mk)&&!U.skip.includes(hk))add.push([`dung nhan ${toilMkW(mk)} (dịp lớn cần ${toilMkW("dep")} trở lên)`,U.n]);
  const t=toilTasteN(p,host);if(t&&((p!==S&&!p.coop)||toilTasteKnown(host,p)))add.push([`son phấn ${TOIL_TONE[toilToneOf(rec.col)]} (${toilWho(host)} ${t>0?"ưa":"không ưa"})`,t]);
  const tl=toilLvTasteN(p,host);if(tl&&((p!==S&&!p.coop)||toilLvTasteKnown(host,p)))add.push([`dung nhan ${toilMkW(mk)} (${toilWho(host)} ${tl>0?"ưa":"không ưa"})`,tl]);
  if(!add.length)return r;if(!r)r={aff:0,danh:0,duc:0,why:[],hk,dress:null,mk};const C=BAL.toil.cap;
  r.aff=Math.max(C[0],Math.min(C[1],r.aff+add.reduce((a,x)=>a+x[1],0)));r.why=r.why.concat(add);if(!r.aff&&!r.danh)return null}catch(e){console.error("mkt toilFx",e)}return r};window.toilFx=toilFx})();

/* an unknown taste surprises her once per host per day (a toilReact popup) and she learns it — the same reaction system */
function toilTasteSurprise(host,v){try{if(!toilOn(S)||toilTasteKnown(host))return;S.toilSeen=S.toilSeen&&S.toilSeen.wk===toilWk()?S.toilSeen:{wk:toilWk(),h:{}};const sk="t"+toilTasteKey(host);if(S.toilSeen.h[sk])return;
  const n=toilTasteN(S,host);if(!n)return;S.toilSeen.h[sk]=1;const s0=S.logSeq||0;toilBack(host,n);const like=toilTasteOf(host);const who=toilWho(host);
  const k=host==="th"?(n>0?"th-praise":"th-scold"):host==="emp"?(n>0?"emp-like":"emp-dislike"):host&&host.queen?(n>0?"hh-praise":"hh-scold"):(n>0?"rival-praise":"rival-tease");
  const pic=host==="th"?pTH():host==="emp"?pEmp():pv(host);const nm=host==="emp"?"Sủng":`${who} thiện cảm`;
  toilReact({k,who:pic,host,v,s0,n,name:who,line:`son phấn ${TOIL_TONE[toilToneOf((toilToday(S)||{}).col)]}, ${who} ${n>0?"ưa":"không ưa"}: ${host==="emp"?`Sủng ${n>0?"+":"-"}${Math.abs(Math.sign(n))}`:`${nm} ${n>0?"+":""}${n}`}`,ctx:{mk:toilMk(toilToday(S)),tone:n>0?"like":"dis"}});
  toilTasteLearn(host)}catch(e){console.error("mkt surprise",e)}}
/* makeup-lux: an unknown liked LEVEL surprises her the same way (its own seen key "l…"), then she knows it */
function toilLvTasteSurprise(host,v){try{if(!toilOn(S)||toilLvTasteKnown(host))return;S.toilSeen=S.toilSeen&&S.toilSeen.wk===toilWk()?S.toilSeen:{wk:toilWk(),h:{}};const sk="l"+toilTasteKey(host);if(S.toilSeen.h[sk])return;
  const n=toilLvTasteN(S,host);if(!n)return;S.toilSeen.h[sk]=1;const s0=S.logSeq||0;toilBack(host,n);const who=toilWho(host);const mk=toilMk(toilToday(S));
  const k=host==="th"?(n>0?"th-praise":"th-scold"):host==="emp"?(n>0?"emp-like":"emp-dislike"):host&&host.queen?(n>0?"hh-praise":"hh-scold"):(n>0?"rival-praise":"rival-tease");
  const pic=host==="th"?pTH():host==="emp"?pEmp():pv(host);const nm=host==="emp"?"Sủng":`${who} thiện cảm`;
  toilReact({k,who:pic,host,v,s0,n,name:who,line:`dung nhan ${toilMkW(mk)}, ${who} ${n>0?"ưa":"không ưa"}: ${host==="emp"?`Sủng ${n>0?"+":"-"}${Math.abs(Math.sign(n))}`:`${nm} ${n>0?"+":""}${n}`}`,ctx:{mk}});
  toilLvTasteLearn(host)}catch(e){console.error("mkt lv surprise",e)}}
/* the meeting cards (thỉnh an Thái hậu / Hoàng hậu, Hoàng thượng, a consort met in person): after the card's own effect, the unknown taste (once per host per day) */
(function(){if(typeof talkOpts!=="function")return;const t0=talkOpts;talkOpts=function(p){const A=t0.apply(this,arguments);try{if(!p||!toilOn(S)||!(p.kind==="th"||p.kind==="hh"||p.kind==="emp"||(p.kind==="rival"&&p.ref)))return A;
  const host=p.kind==="th"?"th":p.kind==="emp"?"emp":p.ref;if(!host||(toilTasteKnown(host)&&toilLvTasteKnown(host)))return A;
  return A.map(a=>{if(!a||((p.kind==="th"||p.kind==="hh")&&!/^Thỉnh an/.test(a.n)))return a;const o=Object.assign({},a);const after=f=>function(){const r=f?f.apply(this,arguments):undefined;toilTasteSurprise(host,null);toilLvTasteSurprise(host,null);return r};
   if(o.run)o.run=after(o.run);else{o.go=after(o.go);if(o.fail)o.fail=after(o.fail)}return o})}catch(e){console.error("mkt talkOpts",e)}return A}})();
/* the words of a tone reaction (spoken line), before the dress / face pools */
const TOIL_TONE_SAY={like:{th:"“Sắc son hôm nay hợp mắt ai gia.”",hh:"“Màu son này khéo chọn, bổn cung ưa.”",emp:"“Sắc son này, trẫm thích.”",rival:"“Màu son ấy… quả là khéo chọn.”"},
 dis:{th:"“Sắc son này ai gia không ưa.”",hh:"“Màu son này chẳng hợp mắt bổn cung.”",emp:"“Sắc son ấy, trẫm không quen mắt.”",rival:"“Màu son ấy… chẳng hợp lắm nhỉ.”"}};
(function(){if(typeof toilSay!=="function")return;const s0=toilSay;toilSay=function(k,ctx){try{if(ctx&&ctx.tone&&TOIL_TONE_SAY[ctx.tone]){const w=/^th-/.test(k)?"th":/^hh-/.test(k)?"hh":/^emp-/.test(k)?"emp":"rival";return TOIL_TONE_SAY[ctx.tone][w]}}catch(e){}return s0.apply(this,arguments)}})();

/* ---------- Hội phối đồ makeup want / scouting / contest mirror (tsMk*): REMOVED with the contest (owner 28/11 ~19:02Z, jts tsDressGone) ---------- */
window.toilLvTasteOf=toilLvTasteOf;window.toilToneOf=toilToneOf;window.toilTasteOf=toilTasteOf;
