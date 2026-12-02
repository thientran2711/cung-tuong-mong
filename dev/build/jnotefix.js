/* ================= jnotefix: NOTICES IN TIME ORDER — death + tang lễ, the Emperor's death as a sequence (worker NOTICE-FIX-W, audit dev/handover/reports/notice-seq.md rows 2 + 9) =================
   Laws: 3 (clear result: who, what, why), 6 (real world: a real cause gives a real effect, the dead stay dead and are told), 11 (one owner function for the whole family),
   4 (numbers from BAL.dth.note). Kit: kitNotice (jnotice, the ONE notice system) + log (Sổ ghi) + the saveable PEND card (j3 mkP / pushDil); no new kit part.
   1. DEATH NOTICE (row 2). Fault: a consort / hoàng tự who dies on a path that writes no line (19 sites set alive=false; a probe life lost 8 consorts in 2 years
      with no death line, no mark, no cause) was only ever «told» by the mood gossip «… đang buồn, vì X qua đời», weekly ×3–4. ONE sweep (dthNoteSweep) after
      every buổi finds every newly dead consort / imperial child (jdead dthIs: not a nun, not sent away) and tells it in order:
        step 1 — the death: «X qua đời, hưởng dương N tuổi. Nguyên do: …» (cause = jdead p.dth as the world knows it, else the j8 death mark dieK);
                 a notice always, a Sổ line only when the site that killed her did not already write one (no double line);
        step 2 — the next buổi: the tang lễ, by kind (an honourable death: Nội vụ phủ, linh đường, N days of mourning; the Hoàng hậu / Thái tử: none here — the world's «Quốc tang» (jworld EVD.tang) is that step;
                 a crime: no tang lễ, the body taken out of the palace; a disgrace: a bare funeral nobody may attend; a child: tẩm liệm theo nghi hoàng tự).
      The gossip about the death (jmoodknow mckLeak) is said only after step 1 and ONCE per dead person, whoever is sad. Old saves: the dead already on the
      books are marked told at the first sweep (no flood). Co-op: each seat tells its own feed (nothing sent).
   2. THE EMPEROR'S DEATH AS A SEQUENCE (row 9). Fault: one OVER card held the death, the cause, the succession and her fate. Now j3 monthTick hands the
      death to empDieSeq: card 1 «Tin dữ từ Càn Thanh cung» (who, age, cause) → card 2 «Quốc tang» (the mourning, the di chiếu: who takes the throne) →
      then the unchanged emperorDies() flow (j99succ choice card when the throne is hers to steer, else her fate card). Saved as PEND «empSeq» (S.empSeq),
      so a reload between the cards resumes them. Not used for an abdication / deposition (jreignend S.re.end: no death) nor in co-op (host rules).
   Test: dev/test/notice-fix-w.js. */
(function(){
const NB=()=>(typeof BAL==="object"&&BAL.dth&&BAL.dth.note)||{};
const nw=n=>{try{return typeof selxNumW==="function"?selxNumW(n):String(n)}catch(e){return String(n)}};
const plain=h=>String(h==null?"":h).replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
function on(){try{return !!(typeof S==="object"&&S&&!S.dead&&NB().on)}catch(e){return false}}
/* the people whose death the palace tells: every consort (living list rivals) and every imperial child */
function pool(){const L=[];try{for(const v of rivals||[])if(v&&v!==S&&!v.coop)L.push(v)}catch(e){}try{if(typeof allKids==="function")for(const [k] of allKids()||[])if(k)L.push(k)}catch(e){}return L}
/* CO-OP ONE WORLD (RV-E2-45 fix, coop-one-world seed 3: R.dthN moved in the guest week): the told-marks of a death are PER SEAT — in a room they live in a local map, never on the shared person (a world path); alone they stay on the person (saved) */
const CM=new WeakMap();function M(p){try{if(window.COOPW&&COOPW.on){let m=CM.get(p);if(!m){m={};CM.set(p,m)}return m}}catch(e){}return p}
const isKid=p=>p&&p.rel==null&&!(typeof rivals!=="undefined"&&rivals.includes(p));
function qKey(){try{const q=typeof queenP==="function"?queenP():null;return q&&q!==S&&q.id!=null?q.id:null}catch(e){return null}}
function who(p){try{if(isKid(p))return p.name;if(p.queen||(p.id!=null&&S.dthQk===p.id))return `Hoàng hậu ${p.name}`;return `${rkName(p)} ${p.name}`}catch(e){return p.name}}
/* the cause in words: the record jdead stamped (the same words as the site's log line), else the j8 death mark */
const DK_W={crime:"bị xử tội chết",disgrace:"chết trong ô nhục",ill:"lâm bệnh nặng",birth:"khó sinh, băng huyết",age:"tuổi cao sức yếu",murder:"đột tử, chưa rõ nguyên do",tuan:"tuẫn táng theo tiên đế",other:"không ai rõ nguyên do"};
function cause(p){let c="";try{const d=typeof dthOf==="function"?dthOf(p):null;if(d&&p.dth&&p.dth.c)c=d.cause}catch(e){}c=String(c||"").replace(/[,;\s]*(qua đời|mà chết|mà mất|băng hà)\s*$/,"").trim();/* «lâm trọng bệnh qua đời» → «lâm trọng bệnh» (the line already says qua đời) */return c||DK_W[p.dieK]||DK_W.other}
function kind(p){if(M(p).dthK)return M(p).dthK;const k=p.dieK||"other";return k==="crime"||k==="disgrace"?k:isKid(p)?"kid":(p.queen||(p.id!=null&&S.dthQk===p.id))?"hau":"thuong"}
/* the site that killed her already wrote her death into the Sổ? (the last BAL.dth.note.look lines) */
const DEATH_RX=/qua đời|mà chết|băng hà|bị ban chết|xử trảm|xử tử|mất vì|không qua khỏi|tự vẫn|tuẫn táng|yểu mệnh|chết /;
function logged(p){try{const n=NB().look||40;return (S.logs||[]).slice(0,n).some(h=>{const t=plain(h);return t.includes(p.name)&&DEATH_RX.test(t)})}catch(e){return false}}
function deathLine(p){const d=(typeof dthOf==="function"&&dthOf(p))||{age:p.age,term:"Hưởng dương"};const w=who(p),k=kind(p);
 const verb=k==="crime"?"bị xử tội chết":k==="hau"?"băng hà":"qua đời";
 return{chip:`Tin buồn: ${w} ${verb}`,text:`${w} ${verb}, ${String(d.term).toLowerCase()} ${d.age} tuổi. Nguyên do: ${cause(p)}.`}}
function tangLine(p){const T=NB().tang||{},w=who(p),k=kind(p);
 if(k==="crime")return `${w} chết vì tội, không được làm tang lễ; thi hài đưa ra ngoài cung chôn cất.`;
 if(k==="disgrace")return `Tang lễ ${w} làm sơ sài; trong cung không ai được đến viếng.`;
 if(k==="kid")return `Hoàng thượng thương xót, truyền tẩm liệm ${w} theo nghi hoàng tự; cung trong để tang ${nw(T.kid||7)} ngày.`;
 return `Tang lễ ${w}: Nội vụ phủ lo việc tang theo nghi phẩm của nàng; lục cung mặc đồ trắng ${nw(T.thuong||3)} ngày, các phi tần đến linh đường dâng hương.`}
function worldTang(p){try{const n=NB().look||40;return (S.logs||[]).slice(0,n).some(h=>{const t=plain(h);return t.includes(p.name)&&/để tang|Quốc tang/.test(t)})||(Q||[]).some(m=>m&&m.t==="Quốc tang"&&plain(m.h).includes(p.name))}catch(e){return false}}
function say(id,line,text){try{if(typeof kitNotice==="function")kitNotice({id,line,text,pic:"img/ev-tang-le.webp"})}catch(e){console.error("dthNote notice",e)}}
const DN=window.DTHN={stat:{death:0,tang:0,quiet:0,init:0,gosKeep:0,gosDrop:0},log:[]};
function dthNoteSweep(){if(!on())return;try{const P=pool();
 if(S.dthNi==null){S.dthNi=1;for(const p of P)if(typeof dthIs==="function"&&dthIs(p)&&!M(p).dthN){M(p).dthN=2;DN.stat.init++}S.dthQk=qKey();return}
 S.dthClk=(S.dthClk||0)+1;
 for(const p of P){if(typeof dthIs!=="function"||!dthIs(p))continue;
  if(!M(p).dthN){M(p).dthN=1;M(p).dthAt=S.dthClk;M(p).dthK=kind(p)/* kept: the queen flag / the queen key move on after the death */;try{if(!p.dth&&typeof dthStamp==="function")dthStamp(p,"","")}catch(e){}const L=deathLine(p);const had=logged(p);
   if(!had)log(`<span class="r">${L.text}</span>`);else DN.stat.quiet++;say("dth:"+(p.id!=null?p.id:p.name),L.chip,L.text);DN.stat.death++;DN.log.push({n:p.name,s:1,c:S.dthClk});continue}
  if(M(p).dthN===1&&S.dthClk>(M(p).dthAt||0)){M(p).dthN=2;/* the Hoàng hậu / Thái tử: the world's own «Quốc tang» (jworld EVD.tang: months of mourning, real effects) IS the tang lễ step — no second, shorter one */
   if(M(p).dthK==="hau"||worldTang(p)){DN.stat.tangWorld=(DN.stat.tangWorld||0)+1;continue}const t=tangLine(p);log(t);say("tang:"+(p.id!=null?p.id:p.name),`Tang lễ ${p.name}`,t);DN.stat.tang++;DN.log.push({n:p.name,s:2,c:S.dthClk})}}
 S.dthQk=qKey()}catch(e){console.error("dthNoteSweep",e)}}
window.dthNoteSweep=dthNoteSweep;
/* after every buổi (the turn's deaths are in), and before the morning gossip (so a death is told before anyone is said to grieve it) */
if(typeof nextBuoi==="function"){const n0=nextBuoi;nextBuoi=function(){const r=n0.apply(this,arguments);dthNoteSweep();return r};window.nextBuoi=nextBuoi}
if(typeof mckMorning==="function"){const m0=mckMorning;mckMorning=function(){dthNoteSweep();return m0.apply(this,arguments)};window.mckMorning=mckMorning}
/* the gossip about a death: only once the death was told, and once per dead person (whoever is sad) */
if(typeof mckLeak==="function"){const l0=mckLeak;mckLeak=function(){const L=l0.apply(this,arguments)||[];try{if(!on()||!Array.isArray(L))return L;S.dthGos=S.dthGos||{};const P=pool();
  return L.filter(t=>{const m=/vì (.+) qua đời\.?$/.exec(plain(t));if(!m)return true;const nm=m[1].trim();const p=P.find(x=>x.name===nm&&x.alive===false);
   if(!p||!M(p).dthN||S.dthGos[nm]){DN.stat.gosDrop++;return false}S.dthGos[nm]=1;DN.stat.gosKeep++;return true})}catch(e){return L}};window.mckLeak=mckLeak}

/* ---------- 1b. a theft punishment always has its case (notice-seq row 3; j92 caseVerdict writes the finding first) ---------- */
if(typeof punish==="function"){const p0=punish;punish=function(p,why,sev){try{const w=typeof p==="string"?p:why;if(/lấy trộm|ăn trộm/.test(String(w||""))&&!window.__caseV){DN.stat.theftNoCase=(DN.stat.theftNoCase||0)+1;console.error("punish: theft without a case (use caseVerdict)",w)}}catch(e){}return p0.apply(this,arguments)};window.punish=punish}
/* ---------- 2. the Emperor's death as a sequence ---------- */
function empHeir(){let h=null;try{h=S.heir&&S.heir.k&&S.heir.k.alive?{k:S.heir.k,v:S.heir.v}:null;
 if(!h&&typeof kvOrder==="function"){const o=kvOrder().slice().sort((a,b)=>a.k.bt-b.k.bt);const x=o.find(z=>z.dich)||o[0];if(x)h={k:x.k,v:x.v}}
 if(!h&&typeof allKids==="function"){const c=allKids().filter(([k])=>k.alive&&k.sex==="m").sort((a,b)=>b[0].age-a[0].age);if(c.length)h={k:c[0][0],v:c[0][1]}}}catch(e){}return h}
function empDieSeq(ev){try{if(!NB().emp||typeof S!=="object"||!S||S.dead||(window.COOPW&&COOPW.on)||(S.succ&&S.succ.on)||S.empSeq)return false;
 const R=S.re&&S.re.end;if(R&&!R.done)return reEndAsk(ev);/* nhường ngôi / bị phế / bị lật đổ (jreignend): he does not die — its own words; N22: her equal road (reEndAsk) */
 if(typeof PEND!=="object"||!PEND.empSeq)return false;
 if(ev)log(ev);const h=empHeir();
 S.empSeq={st:0,nm:typeof empName==="function"?empName():"Hoàng thượng",age:S.emp&&S.emp.age,why:(S.mort&&S.mort.empWhy)||"",h:h?h.k.name:"",hv:h?(h.v&&h.v!==S?h.v.name:"me"):""};
 log(`<b>${S.empSeq.nm} băng hà, thọ ${S.empSeq.age} tuổi.</b>${S.empSeq.why?" "+S.empSeq.why+".":""}`);
 pushDil(mkP("empSeq",{}),"Tin dữ từ Càn Thanh cung");try{showModal()}catch(e){}return true}catch(e){console.error("empDieSeq",e);return false}}
window.empDieSeq=empDieSeq;
function succLine(E){if(!E.h)return "Tiên đế không có hoàng tử nối ngôi; triều thần rước thân vương vào kế vị.";return `Di chiếu truyền ngôi cho ${E.h}${E.hv==="me"?", con ngươi":E.hv?`, con của ${E.hv}`:""}.`}
if(typeof PEND==="object")PEND.empSeq=function(){const E=S&&S.empSeq;if(!E||S.dead)return null;let who=null;try{who=typeof pEmp==="function"?pEmp():null}catch(e){}
 if(!E.st)return{who,art:"img/ev-quoc-tang.webp"/* approved D32 art (j32 END_ART) */,t:`<p>${E.nm} băng hà, thọ ${E.age} tuổi.</p><p>Nguyên do: ${E.why||"ngài lâm bệnh nặng rồi băng hà"}.</p>`,o:[{n:"Quỳ nghe tin dữ",fx:{},x:"tiếp: lệnh quốc tang và di chiếu",go:()=>{E.st=1;pushDil(mkP("empSeq",{}),"Quốc tang")}}]};
 return{who,art:"img/ev-quoc-tang.webp",t:`<p>Chuông Cảnh Dương gióng liền chín hồi; cả nước để quốc tang. Hậu cung bỏ hết trâm hoa, mặc đồ trắng, quỳ khóc ở linh cữu tiên đế.</p><p>${succLine(E)}</p>`,
  o:[{n:"Theo lục cung để tang",fx:{},x:bietHeirMine()||S.rank>=RANKS.length-1||(typeof isSrv==="function"&&isSrv())?"tiếp: số phận của ngươi sau ngày tiên đế băng hà":empFateX(0)/* her fate is sure there (own son / đích mẫu) */,go:()=>{E.st=2;/* after this tap has closed its card (the ending repaints the dialog) */setTimeout(()=>{try{if(!S||S.dead||S.empSeq!==E)return;S.empSeq=null;emperorDies("")}catch(e){console.error("empSeq end",e)}},0)}}]
   .concat(bietOk()?[bietOpt(E)]:[])}};
/* N22 (2) biệt cung at the reign change (e2-n22-closures; trungsinh.md §3 B): when her fate is not already sure (not the new Emperor's mother, not Hoàng hậu,
   not in lãnh cung, not a maid) the Quốc tang card offers the equal road beside the fate roll (law 2: the bạc road — tuẫn táng — has an equal road):
   «Xin dời ra biệt cung» (pregnant: «Dưỡng thai nơi biệt cung») = an alive closure, no roll (law 3: what she gives up is named before). Stay first, exit last. */
/* E2-N22-CLOSURES-2 (laws 3 + 7, RV-E2-68 FIX 2): the ONE fate line of «Theo lục cung để tang» / «Theo lục cung chờ chiếu» — only the fates that can
   happen to her (the jmort mortFate order: her son → theo con ra phủ; a daughter or rank ≥ phiRank → Thái phi; low rank + young → về quê or xuất gia;
   else xuất gia; mort off → Thái phi), and when a tuẫn táng can really strike (warned, jttw ttwWarned): the odds word of being SPARED before «thành»,
   the death after «hỏng». The chance = the very rolls of the day: path A j3 emperorDies od(j3SpareB(mother)+ttwPz) when another woman's son takes the
   throne; path B jmort mortFate BAL.mort.fate.tuanP (childless favourite, not saved by Đức / Thái hậu; jttw ttwSpare min(cap, pz)) — off at the
   jreignend ends (reign=1: tuanP is set to 0 there). Words via word() (BAL.odds.cut), never a number. */
function empFateX(reign){try{const m=S.vgAlly&&typeof manById==="function"&&manById(S.vgAlly);if(m&&m.tinh>=BAL.tinhLv.ally&&!(S.heir&&S.heir.k&&S.heir.k.alive&&!S.heir.v)&&S.rank<7)return `tiếp: ${m.name} đưa ngươi ra khỏi cung, sống dưới sự che chở của hắn`/* RV-E2-79: j24 «Vương gia che chở» comes first in emperorDies — no death roll then */}catch(e){}
 const Fm=BAL.mort&&BAL.mort.on!==false&&BAL.mort.fate;const sons=typeof mySons==="function"?mySons():[],daus=typeof myDaus==="function"?myDaus():[];
 const t=sons.length?`Thái phi, theo ${sons[0].name} ra vương phủ`:!Fm||daus.length||S.rank>=Fm.phiRank?`lui về làm Thái phi${reign?"":" của tiên đế"}`:S.rank<=Fm.homeRank&&S.age<Fm.homeAge?"được cho xuất cung về quê, hoặc cạo tóc vào chùa làm ni cô":"cạo tóc vào chùa làm ni cô";
 const warned=typeof ttwWarned!=="function"||ttwWarned();let spare=1;if(warned)try{const h=empHeir(),v=h&&h.v&&h.v!==S?h.v:null,pz=typeof ttwPz==="function"?ttwPz():0;
  if(v&&v.alive&&!v.out)spare*=od(j3SpareB(v)+pz-(!v.coop&&typeof succNpcClaims==="function"&&succNpcClaims(v,h.k)?BAL.succN.npcOd||0:0)/* RV-E2-79: the regent mother's cut, as j99succ on the day */)/100;
  const TT=BAL.mort&&BAL.mort.ttw;if(!reign&&Fm&&!sons.length&&!daus.length&&(S.sung||0)>=Fm.tuanSung&&!((S.duc||0)>=Fm.tuanDuc||(!S.thDead&&(S.th||0)>=netTh("th","than"))))spare*=1-Fm.tuanP/100*(1-Math.min(TT&&TT.cap||0,pz)/100)}catch(e){console.error("empFateX",e)}
 if(spare>=1)return `tiếp: ${t}`;const o=oddsCl(Math.round(spare*100));
 return `${word(o)} · thành: được tha, ${t} · hỏng: bị ép ${reign?"tự vẫn":"tuẫn táng theo tiên đế"}`}
function bietHeirMine(){try{const h=typeof empHeir==="function"?empHeir():null;return !!(h&&(!h.v||h.v===S))}catch(e){return false}}/* RV-E2-68: the ONE heir pick of the Quốc tang sequence (empHeir, kvOrder đích first), never a second copy */
function bietOk(){try{return !!(S&&!S.dead&&!S.out&&!(typeof isSrv==="function"&&isSrv())&&S.rank<RANKS.length-1&&!bietHeirMine())}catch(e){return false}}
function bietOpt(E,P){P=P||{};const preg=!!(S.preg&&!S.fake);const kids=(typeof mySons==="function"?mySons().length:0)+(typeof myDaus==="function"?myDaus().length:0);
 const n=preg?"Dưỡng thai nơi biệt cung":"Xin dời ra biệt cung";const pl=P.place||"Tây uyển";
 return {n,fx:{},x:`thành: rời hậu cung, sống trọn đời nơi biệt cung ${pl}${preg?", sinh con ở đó":""}, không ai còn tính chuyện cũ · kèm: bỏ tước Thái phi và mọi chỗ đứng trong hậu cung mới · kết thúc kiếp này`,
  go:()=>{E.st=2;setTimeout(()=>{try{if(!S||S.dead||(P.own?!P.own():S.empSeq!==E))return;if(P.done)P.done();else S.empSeq=null;
   const pre=P.pre?P.pre():`Năm ${S.year}, ${E.nm} băng hà, thọ ${E.age} tuổi. `;
   const t=preg?`${pre}Ngươi đang mang long thai, dâng biểu xin dời ra biệt cung ở ${pl} dưỡng thai. Tân đế chuẩn tấu. Đứa trẻ chào đời nơi biệt cung, lớn lên xa mọi tranh đoạt; ngươi sống trọn đời bên con, giữa vườn mai và tiếng chuông chùa xa.`
    :`${pre}Ngươi dâng biểu xin dời ra biệt cung ở ${pl}, ${P.live?`sớm hôm kinh kệ, cầu an cho ${P.live}`:"rằm và mồng một thắp hương cho tiên đế"}. Tân đế chuẩn tấu.${kids?" Các con ngươi được phép ra vào thăm mẹ.":""} Hậu cung mới ai lên ai xuống không còn liên can đến ngươi; những năm còn lại trôi qua giữa vườn mai và tiếng chuông chùa xa.`;
   over(n,t,preg?"Dưỡng thai nơi biệt cung":(P.fate||"Dời ra biệt cung sau quốc tang"),true)}catch(e){console.error("empSeq biet",e)}},0)}}}
/* the same equal road at the OTHER reign ends (jreignend: nhường ngôi · bị phế · bị lật đổ — today's usual end; law 11, whole group): ONE card before the
   unchanged emperorDies flow, only when her fate is not already sure (bietOk); else the flow runs as before. Saved as S.reAsk (PEND «reAsk»). */
function reEndAsk(ev){try{if(!(bietOk()||(typeof htMe==="function"&&htMe()))||typeof PEND!=="object"||!PEND.reAsk)return false;if(ev)log(ev);S.reAsk={t:S.turn};pushDil(mkP("reAsk",{}),reEndTi());try{showModal()}catch(e){}return true}catch(e){console.error("reEndAsk",e);return false}}
function reEndTi(){return typeof reTx==="function"?reTx("Tiên đế băng hà"):"Hết một triều"}
function reEndPre(){const R=S.re&&S.re.end||{};const nm=typeof empName==="function"?empName():"Hoàng thượng";const t=`Năm ${S.year}, ${nm} băng hà, thọ ${R.age!=null?R.age:(S.emp&&S.emp.age)} tuổi. `;return typeof reTx==="function"?reTx(t):t}
if(typeof PEND==="object")PEND.reAsk=function(){const A=S&&S.reAsk,R=S&&S.re&&S.re.end;if(!A||!R||R.done||S.dead)return null;let who=null;try{who=typeof pEmp==="function"?pEmp():null}catch(e){}
 const goOn=()=>{S.reAsk=null;setTimeout(()=>{try{if(!S||S.dead)return;emperorDies("")}catch(e){console.error("reAsk end",e)}},0)};
 const hk=R.hk?(typeof reTx==="function"?reTx(`Di chiếu truyền ngôi cho ${R.hk}.`):`Ngôi báu truyền cho ${R.hk}.`):"";
 return {who,art:typeof htMe==="function"&&htMe()&&window.HT_ART?HT_ART:"img/ev-quoc-tang.webp",t:`<p>${reEndPre()}</p>${hk?`<p>${hk}</p>`:""}<p>Hậu cung của tiên triều chờ chiếu định phận.</p>`,
  o:[{n:"Theo lục cung chờ chiếu",fx:{},x:bietHeirMine()?"tiếp: con ngươi lên ngôi, ngươi thành Hoàng thái hậu":empFateX(1),go:()=>{try{if(typeof htRefuse==="function")htRefuse()}catch(e){console.error("htRefuse",e)}goOn()}/* E2-N22-THEO-HT-2: she stays → he picks again among the others (or leaves alone) */}]
   .concat(bietOk()?[bietOpt({},{own:()=>!!S.reAsk&&!!(S.re&&S.re.end)&&!S.re.end.done,done:()=>{try{if(typeof htRefuse==="function")htRefuse()}catch(e){console.error("htRefuse",e)}/* RV-E2-80: biệt cung is a refusal too → he picks again */S.reAsk=null;try{S.re.end.done=1}catch(e){}},pre:reEndPre,fate:"Dời ra biệt cung khi đổi triều",place:"Bắc uyển",live:S.re&&S.re.end&&S.re.end.k==="abd"?"Thái thượng hoàng":"cựu hoàng"/* RV-E2-68: deposed / overthrown, he is alive too — no incense «cho tiên đế» */})]:[])
   .concat(typeof htMe==="function"&&htMe()?[htOpt()]:[])/* N22 (5) jght: «Cùng người du ngoạn thiên hạ» when HE picks her at an abdication end */}};
window.reEndPre=reEndPre;window.bietHeirMine=bietHeirMine;window.empHeir=empHeir;
})();
