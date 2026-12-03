/* ================= jffav: FESTIVAL FAVOUR NIGHT (tranh sủng ở yến lễ) — owner 30/11 ~02:05Z + ~02:10Z, MAIN 210 seat FEST-FAVOR =================
   Owner (verbatim): «Các lễ khác làm kiểu khác, đừng làm thi nữa, làm kiểu tranh sủng sao đó, win vẫn được chọn thị tẩm đêm đó chẳng hạn»
   Every festival NOT in the contest list (BAL.evc.ctFest || BAL.ffav.contest) = ONE card on its day (merged with the invitation: no j71i
   invitation, no FV7 contest variant): one flat set Nhẹ · Vừa · Nặng (law 2) + «Không dự», each with Tốn / thành / hỏng + odds word (law 3/7),
   rivals attend and vie the same way (law 1). The WINNER serves the Emperor THAT night through jctn ctnWin (S.ntk night-taken mark: no second
   night system); Vu Lan: kept to hear sutras tonight, thị tẩm the NEXT night (MAIN 210 Q1). Wording: expert pass (dev/handover/fest-favor-expert.md).
   REUSE: j71 fDay7 / fPlan7 (wrapped), FV7 flavour lines, SC7 talents, mgRun7 (the same mini-game entry as contests), jctn ctnWin, j3 rcpReg.
   Save: S.ffav = {y:{k:year}, nx:{w,who,t}} (absent in old saves = nothing pending). */
(function(){
const B=()=>BAL.ffav;
const on=()=>!!(typeof BAL==="object"&&BAL.ffav&&BAL.ffav.on&&typeof FEST==="object");
const ctList=()=>(BAL.evc&&Array.isArray(BAL.evc.ctFest)&&BAL.evc.ctFest)||B().contest;
/* EVENT-BUDGET's helper (jevc evcCtFestOn: true = contest festival) when present; else the same BAL list */
const isFav=k=>on()&&!!FEST[k]&&!(typeof window.evcCtFestOn==="function"&&BAL.evc&&BAL.evc.on?window.evcCtFestOn(k):ctList().includes(k));
const st=()=>{const s=S.ffav=S.ffav||{};s.y=s.y||{};return s};
const isRam=k=>!!(FEST[k]&&FEST[k].t&&FEST[k].t.includes(1));
/* the acts (expert-checked labels; v = SC7 talent of Vừa; vv = alternate talent, the better of the two for her) */
const ACT={
 nguyentieu:{feast:"Yến hoa đăng đêm Nguyên tiêu",n:["Dâng chè trôi nước","Đề câu đố đèn","Mời Hoàng thượng riêng ngắm đèn"],v:"tho",
  s:["Nàng dâng chén nguyên tiêu, chúc Hoàng thượng đoàn viên.","Nàng đề câu đố trên đèn lồng, Hoàng thượng dừng chân ngẫm nghĩ.","Nàng khẽ mời Hoàng thượng rời tiệc, cùng dạo dưới dãy hoa đăng."],risk:"vượt phận, bỏ Hoàng hậu lại giữa tiệc"},
 thanhminh:{feast:"Buổi đạp thanh chiều Thanh minh (sau lễ tảo mộ buổi sáng)",n:["Dâng trà minh tiền","Ngâm thơ đạp thanh","Mời Hoàng thượng thả diều"],v:"tho",
  s:["Nàng pha chén trà minh tiền, hương xuân thoảng nhẹ.","Giữa cỏ non, nàng ngâm một bài thơ tả xuân.","Nàng dâng con diều tự vẽ, mời Hoàng thượng cùng thả."],risk:"cười đùa ngày tảo mộ, dễ bị chê bất kính"},
 doanngo:{feast:"Yến xem đua thuyền rồng ngày Đoan ngọ",n:["Dâng rượu hùng hoàng","Dâng túi thơm tự may","Xin hầu cạnh xem đua thuyền"],v:"huong",
  s:["Nàng rót chén rượu hùng hoàng, cầu Hoàng thượng trừ tà an khang.","Túi hương ngải thơm nàng tự tay phối, Hoàng thượng đưa lên ngửi.","Nàng rời chỗ ngồi, xin đứng hầu bên long ỷ xem đua thuyền."],risk:"rời chỗ theo phẩm, vượt phận"},
 vulan:{feast:"Trai yến lúc chiều tà lễ Vu Lan, đèn hoa sen thả trên Thái Dịch trì",n:["Dâng trà chay","Thả đèn hoa sen cầu siêu","Xin cùng Hoàng thượng thả đèn đầu"],v:"doden",
  s:["Nàng dâng chén trà sen thanh đạm, cung kính đứng hầu.","Ngọn đèn sen nàng tự gấp trôi xa giữa mặt hồ.","Ngọn đèn đầu vốn để Hoàng thượng và Hoàng hậu cùng thả; nàng bước lên xin được thả cùng."],risk:"giành chỗ Hoàng hậu trong lễ, Thái hậu cho là mượn lễ cầu sủng"},
 vantho:{feast:"Yến Vạn thọ mừng thánh đản Hoàng thượng",n:["Dâng lễ chúc thọ","Hiến khúc chúc thọ","Giành lời chúc thọ trước"],v:"dan",vv:["mua","Hiến vũ chúc thọ","Điệu múa chúc thọ của nàng khiến cả điện lặng nhìn."],
  s:["Nàng quỳ dâng lễ vật, chúc Hoàng thượng vạn thọ vô cương.","Tiếng đàn nàng vang lên, cả điện lặng nghe.","Chưa đến lượt, nàng đã bước ra dâng lời chúc đầu tiên."],risk:"vượt phận trước Hoàng hậu và các phi vị cao hơn"},
 trungcuu:{feast:"Yến lên cao ngắm cúc ngày Trùng cửu",n:["Dâng rượu hoa cúc","Làm thơ đăng cao","Cài thù du cho Hoàng thượng"],v:"tho",
  s:["Nàng dâng chén rượu cúc, chúc Hoàng thượng trường thọ.","Trên đài cao, nàng đọc bài thơ mùa thu.","Nàng mạnh dạn cài nhánh thù du lên vạt áo rồng."],risk:"tự tiện chạm long thể, vượt phận"},
 thanhtho:{feast:"Thọ yến ở Từ Ninh cung mừng Thái hậu",n:["Dâng lễ chúc thọ Thái hậu","Thêu Bách thọ đồ dâng lên","Cầu Thái hậu nói đỡ lời"],v:"theu",
  s:["Nàng dâng lễ, chúc Thái hậu phúc như Đông Hải.","Bức Bách thọ đồ nàng thêu suốt ba tháng được mở ra.","Nàng ghé tai xin Thái hậu nhắc khéo với Hoàng thượng về mình."],risk:"Thái hậu cho là dùng thọ yến của bà để tranh sủng"},
 dongchi:{feast:"Yến tối Đông chí, sau khi long giá tế Nam Giao hồi cung",n:["Dâng bát hoành thánh","Vẽ Cửu cửu tiêu hàn đồ","Đội tuyết đón giá hồi cung"],v:"ve",
  s:["Bát hoành thánh nóng nàng dâng lên xua tan giá lạnh.","Nàng vẽ cành mai tám mươi mốt cánh, mỗi ngày tô một cánh đợi xuân.","Nàng đứng giữa tuyết đợi long giá từ Nam Giao trở về."],risk:"bị chê làm màu"},
 lapbat:{feast:"Ngày Lạp bát, cả cung dùng cháo lạp bát",n:["Dâng cháo lạp bát","Cắm bình lạp mai","Mời Hoàng thượng nếm cháo tự nấu"],v:"hoa",
  s:["Nàng dâng chén cháo lạp bát từ Ngự thiện phòng, cầu năm mới bình an.","Bình lạp mai vàng nàng cắm tỏa hương khắp điện.","Nàng mở hộp cháo tự tay nấu, xin Hoàng thượng nếm thử."],risk:"thức ăn ngoài Ngự thiện phòng phải thử độc, dễ bị nghi"},
 giaothua:{feast:"Gia yến đêm trừ tịch ở Càn Thanh cung",n:["Dâng sủi cảo trừ tịch","Đối câu đối tiễn năm","Xin thủ tuế bên Hoàng thượng"],v:"doi",
  s:["Nàng dâng đĩa sủi cảo đúng giờ Tý, chúc Hoàng thượng năm mới an khang.","Hoàng thượng ra vế trên, nàng đối lại trôi chảy.","Nàng xin được ngồi bên Hoàng thượng thức trọn đêm trừ tịch."],risk:"đêm đoàn viên của Hoàng hậu và Thái hậu, vượt phận"}};
const TIER=["nhe","vua","nang"],TW=["Nhẹ","Vừa","Nặng"];
const actOf=k=>ACT[k]||null;
/* Vừa talent for a person: vv (alternate) when it is her better one */
function vk(k,p){const A=actOf(k);if(!A.vv)return A.v;try{return SC7[A.vv[0]].f(p)>SC7[A.v].f(p)?A.vv[0]:A.v}catch(e){return A.v}}
function vLabel(k,p){const A=actOf(k);return A.vv&&vk(k,p)===A.vv[0]?A.vv[1]:A.n[1]}
function vLine(k,p){const A=actOf(k);return A.vv&&vk(k,p)===A.vv[0]?A.vv[2]:A.s[1]}
const nm=p=>p===S?"ngươi":p.name;
/* the Nhẹ courtesy gain: the variant most useful to her NOW (lowest standing: Danh 0..100, Thái hậu / Hoàng hậu −100..100), never heavier than the tier */
function nheV(p){const V=B().lose.nhe;if(p!==S)return V[0];const q=queenP();const sc=o=>{const k=Object.keys(o)[0];if(k==="th")return S.thDead?999:((S.th||0)+100)/2;if(k==="hh")return !q||q===S?999:((S.hh||0)+100)/2;return S[k]||0};
 return V.slice().sort((a,b)=>sc(a)-sc(b))[0]}
function baseOf(p){const b=B().base;return (p.sung||0)*b.sung+sac7(p)*b.sac}
function loCh(p){const N=B().nang;return Math.max(N.loMin,N.lo-(p.tamco||0)*N.loTc)}
/* the act part (no luck); Vừa: vs = her mini-game score when given */
function part(k,p,t,vs){const b=B();if(t==="nhe")return (p.tamco||0)*b.nhe.tamco+b.nhe.add;if(t==="vua")return b.vua.k*(vs!=null?vs:SC7[vk(k,p)].f(p));return b.nang.add+(p.tamco||0)*b.nang.tamco}
/* rivals that attend + the tier each picks (her own stats, law 1) — fixed when the card is made, so the odds shown are the real field */
function field(k,sd){const r=rng7(sd),W=B().npcW,L=[];for(const v of liveRivals(true).filter(present7)){if(r()*100>=B().go)continue;
  const w=[W.nhe,W.vua+SC7[vk(k,v)].f(v)*W.vuaArt,W.nang+(v.tamco||0)*W.nangTc+((v.sung||0)<W.lowSungAt?W.nangLowSung:0)+(v.ghen||0)*W.nangGhen];
  let x=r()*(w[0]+w[1]+w[2]),i=0;while(i<2&&x>w[i]){x-=w[i];i++}L.push([v.id,TIER[i]])}return L}
const RVp=id=>{try{return RV(id)}catch(e){return (rivals||[]).find(v=>v&&v.id===id)||null}};
const fieldP=pp=>(pp.R||[]).map(([id,t])=>[RVp(id),t]).filter(([v])=>v&&present7(v));
/* one draw: [{p,t,s,lo}] sorted */
function draw(k,F,meT,meVs,r){const L=[];for(const [p,t] of F){const lo=t==="nang"&&r()*100<loCh(p);L.push({p,t,lo,s:lo?baseOf(p):baseOf(p)+part(k,p,t,p===S?meVs:null)+r()*B().luck})}return L.sort((a,b)=>b.s-a.s)}
function npcDraw(k,pp){const r=rng7(pp.sd+7919);return draw(k,fieldP(pp),null,null,r)}
function odds(k,pp,t){const F=[[S,t]].concat(fieldP(pp));const r=rng7(pp.sd+TIER.indexOf(t)*97+1);let w=0;const N=B().sims;for(let i=0;i<N;i++){if(draw(k,F,t,null,r)[0].p===S)w++}return oddsCl(Math.round(100*w/N))}
/* the texts (law 3: what she pays / gets / risks, real numbers) */
/* her own rises are paced (jstatpace spG): the face prints what the rise REALLY adds now (spSee, law 3/4: the button and the result say the
   same number); NPC rises and her losses print as they are */
/* D-FACE-PACE-5: apply runs her title / gear share first (jstatpace spTi; inside spSee for Danh / thiện cảm); ends that round by chance → «a đến b» */
const seeV=(q,v)=>{const ti=typeof spTi==="function"?spTi:(p,k,n)=>n;return v>0&&typeof spSee==="function"?spSee(q,q==="sung"?ti(S,q,v):v):ti(S,q,v)};
/* a rise that shows 0 now (paced) is not printed: the face never promises «+0» (law 3) */
const fxT=(o,me)=>Object.entries(o).filter(([q])=>q!=="kh").map(([q,v])=>{if(!me)return [q,v];if(typeof spHas==="function"&&spHas(S,q)){const [a,b]=spRg(()=>seeV(q,v));if(a!==b)return [q,a,b]}return [q,seeV(q,v)]})
 .filter(([,v,w])=>v||w).map(([q,v,w])=>w!=null?`${NAMES[q]||q} ${rgSay(v,w)}`:statTxt(q,v)).join(", ");
/* the real change of her stats across f() (result lines name what truly moved) */
function realD(keys,f){const b={};keys.forEach(q=>b[q]=S[q]||0);f();return keys.map(q=>[q,(S[q]||0)-b[q]]).filter(([,v])=>v)}
const dTxt=L=>L.map(([q,v])=>statTxt(q,v)).join(", ");
/* an NPC's real change (ap paces her rises like the player's: law 3, the line prints what truly moved) named for HER (NAMES.th / hh read «→ ta»: law 6) */
function realN(p,o){const b={};for(const q in o)b[q]=p[q]||0;ap(p,o);return Object.keys(o).map(q=>[q,(p[q]||0)-b[q]]).filter(([,v])=>v)}
const nTxt=(p,L)=>L.map(([q,v])=>lwOf(p,statTxt(q,v,q==="th"?`Thái hậu → ${p.name}: thiện cảm`:q==="hh"?`Hoàng hậu → ${p.name}: thiện cảm`:undefined))).join(", ");/* E2-LOGSYNC-FAMILY: an NPC's numbers carry the owner marker */
function tonTxt(t){const c=B().cost[t];return `tốn: ${c.kh} khắc${c.suc?`, Sức -${c.suc}`:""}`}
function winTxt(k,t){const nx=B().nextNight.includes(k);const g=fxT(B().win[t],1);let s=nx?`thành: Hoàng thượng giữ lại nghe kinh${g?`, ${g}`:""}, đêm sau thị tẩm`:`thành: đêm nay thị tẩm${g?`, ${g}`:""}`;
 if(isRam(k)&&queenP()&&queenP()!==S)s+=`, Hoàng hậu bất mãn (thiện cảm -${B().hh})`;return s}
function loseTxt(k,t){const L=B().lose;if(t==="nhe"){const g=fxT(nheV(S),1);return `hỏng: không mất gì, được khen lễ độ${g?` (${g})`:""}`}if(t==="vua")return `hỏng: đứng chót thì mất mặt (${fxT(L.vuaLast)})`;
 const th=thF(k);return `hỏng: lộ thì ${th?`bị Thái hậu quở (${statTxt("th",L.nangTh)})`:`bị chê vượt phận (${statTxt("danh",L.nangDanh)})`} · rủi ro: ${riskT(k)}`}
/* Thái hậu alive only (law 6): her scolding / her name in the risk line */
function thF(k){return B().thFest.includes(k)&&!S.thDead}
function riskT(k){const r=actOf(k).risk;return S.thDead?r.split(/,\s*(?=Thái hậu)/)[0].replace(/ và Thái hậu/g,""):r}
/* the card */
const card=rcpReg("ffav",(k,pp)=>{if(!on()||!actOf(k)||!pp)return null;const A=actOf(k),fn=fName7(k);const F=fieldP(pp);
 /* the scene line: a festival's own rite / scene lines (R · W · P), never a line that invites her to something this card does not offer (G gamble,
    B host a party: their own j71 cards), never an unfilled «{A}», never the Thái hậu once she is gone (law 3 / 6; RV-E2-25) */
 const flav=(()=>{try{const V=(FV7[k]||[]).filter(v=>/^[RWP]$/.test(v[0])&&!/\{[A-Z]\}/.test(v[2])&&!(S.thDead&&(v[1]==="th"||/Thái hậu/.test(v[2]))));return V.length?V[pp.sd%V.length][2]:""}catch(e){return ""}})();
 const lbl=[A.n[0],vLabel(k,S),A.n[2]];
 const opts=TIER.map((t,i)=>{const p=odds(k,pp,t);const c=B().cost[t];
  return {n:lbl[i],fx:c.suc?{suc:-c.suc}:{},od:p,x:`${word(p)} · ${tonTxt(t)} · ${winTxt(k,t)} · ${loseTxt(k,t)}`,go:()=>play(k,pp,t)}});
 opts.push({n:"Không dự",fx:{},x:"giữ khắc · không được không mất · đêm nay có thể về tay người khác",go:()=>fin(k,pp,null,null)});
 const who=F.length?`${F.length} phi tần dự yến: ${F.map(([v,t])=>v.name).join(", ")}.`:"Chưa phi tần nào khác dự yến.";
 return {t:`${fShort7(k)} · ${A.feast.split(",")[0]}`,h:`<p>${flav}</p><p>${A.feast}. Các phi tần dự yến đều mong lọt vào mắt Hoàng thượng; ai được ngài để ý nhất ${B().nextNight.includes(k)?"được giữ lại nghe kinh, đêm sau thị tẩm":"đêm nay được thị tẩm"}.</p><p class="past">${who} Bậc may rủi tính theo Sủng, Sắc và việc mỗi người chọn làm.</p>`,
  who:pEmp(),must:1,ev:"fest",headArt:{src:`img/ev-fest-${k}-b.webp`,label:fn},evId:"fest:"+k,opts}});
/* Vừa = the talent mini-game when it plays (the SAME entry as contests: mgRun7 → startContest; Lạp bát = the Cắm hoa game) */
function play(k,pp,t){const c=B().cost[t];try{spend(c.kh)}catch(e){}
 if(t==="vua"&&B().vuaMg&&typeof startContest==="function"){const art=vk(k,S),b=B(),hb=baseOf(S);const pre=npcDraw(k,pp);
  /* the board shows the attending rivals on HER talent scale (their feast score minus her footing, ÷ k): the board's order = the true order */
  const rv=pre.map(x=>{const sc=Math.max(0,Math.round((x.s-hb)/b.vua.k));return{id:x.p.id,name:x.p.name,face:pv(x.p),score:sc,talent:sc,prep:0,luck:0}});
  try{startContest({art,artName:SC7[art].n,title:fName7(k),rivals:rv,noCup:1/* no contest prizes, no title: a feast, not a contest (owner 02:10Z) */,prep:0,talent:Math.round(SC7[art].f(S)),talentBy:det7(art,S),luck:J71.luck,big:false,fk:k,
   stakes:{win:Object.entries(b.win.vua).map(([q,v])=>[NAMES[q],v]),top3:[],last:Object.entries(b.lose.vuaLast).map(([q,v])=>[NAMES[q],v]),paid:[["Sức",-c.suc]],note:"được Hoàng thượng để ý nhất: đêm nay thị tẩm"},
   onDone:res=>{try{fin(k,pp,t,res&&typeof res.score==="number"?res.score:null,pre);showModal();render()}catch(e){console.error(e)}}});return}catch(e){console.error("ffav mg",e)}}
 fin(k,pp,t,null)}
/* resolve the feast (her tier t or null = absent): rank, results, the night */
function fin(k,pp,t,vs,pre){const s=st();if(s.y[k]===S.year)return null;/* once per festival a year (a card answered late never resolves twice) */s.y[k]=S.year;const A=actOf(k),b=B();const N=pre||npcDraw(k,pp);
 if(!t&&!N.length){log(`${fName7(k)}: không phi tần nào dự yến.`);return}
 /* her entry: Vừa played = footing + k × her mini-game score (the game's own luck); else the same draw as everyone */
 let me=null;if(t){if(t==="vua"&&vs!=null)me={p:S,t,lo:false,s:baseOf(S)+b.vua.k*vs};else me=draw(k,[[S,t]],t,null,rng7(pp.sd+4421))[0]}
 const L=(me?[me]:[]).concat(N).sort((a,b2)=>b2.s-a.s);const F=L;const w=L[0].p;const rows=[],ch=[];
 /* winner */
 const wv=b.win[L[0].t]||b.win.none;if(w===S){const D=realD(Object.keys(wv),()=>ap(w,wv));if(D.length)ch.push(`Ngươi: ${dTxt(D)}`)/* nothing moved (at the top): no number claimed */}else{const D=realN(w,wv);if(D.length)ch.push(`${w.name}: ${nTxt(w,D)}`)}
 if(isRam(k)){const q=queenP();if(q&&q!==w){if(w===S){const D=realD(["hh"],()=>apply({hh:-b.hh}));ch.push(`Hoàng hậu → ngươi: ${D.length?D[0][1]:-b.hh}`)}else relAdd(w,q,-b.hh)}}
 if(w===S)for(const x of L)if(x.p!==S){const g=ghenUp(x.p,b.ghen,`ngươi được Hoàng thượng để ý ở ${fName7(k)}`,S);if(g)ch.push(`${x.p.name} ghen tức +${g}`)}
 /* losers: named result */
 L.forEach((x,i)=>{if(i===0)return;const p=x.p;let o=null,why="";
  if(x.lo){if(thF(k)){o={th:b.lose.nangTh};why="bị Thái hậu quở"}else{o={danh:b.lose.nangDanh};why="bị chê vượt phận"}}
  else if(x.t==="vua"&&i===L.length-1){o=b.lose.vuaLast;why="mất mặt"}
  else if(x.t==="nhe"&&p===S){o=nheV(S);why="được khen lễ độ"}
  if(o){if(p===S){const D=realD(Object.keys(o),()=>apply(o));ch.push(D.length?`Ngươi ${why}: ${dTxt(D)}`:`Ngươi ${why}`)}else{const D=realN(p,o);ch.push(D.length?`${p.name} ${why}: ${nTxt(p,D)}`:`${p.name} ${why}`)}}});
 L.forEach((x,i)=>rows.push(`${i+1}. ${x.p===S?"Ngươi":x.p.name} — ${x.t==="vua"?vLabel(k,x.p):A.n[TIER.indexOf(x.t)]}${x.lo?" (lộ)":""}`));
 /* the night (jctn: same rule for her and NPCs; its own «not given» reason line) */
 const title=fName7(k);let night="";
 if(b.nextNight.includes(k)){s.nx={w:wk()+1,who:w===S?"me":w.id,t:title};night=`${w===S?"Ngươi":w.name} được Hoàng thượng giữ lại nghe kinh; đêm sau thị tẩm.`;log(`${title}: ${night}`)}
 else{const ln=typeof ctnWin==="function"?ctnWin(w,title):"";night=ln?(w===S?"Đêm nay ngươi thị tẩm.":`Đêm nay ${w.name} thị tẩm.`):(w===S?"Ngươi được để ý nhất, nhưng đêm nay không thể hầu (xem nhật ký).":`${w.name} được để ý nhất.`)}
 const sl=t==="vua"?vLine(k,S):t?A.s[TIER.indexOf(t)]:"";const her=t?(w===S?`<p class="g">${sl} Hoàng thượng để ý ngươi nhất.</p>`:`<p>${sl} Nhưng người được để ý nhất là ${w.name}.</p>`):`<p>Ngươi không dự yến.</p>`;
 log(`${title}: ${w===S?"ngươi":w.name} được Hoàng thượng để ý nhất. ${ch.join("; ")}.`);
 try{if(window.__ffavRec)window.__ffavRec.push({k,d:wk(),y:S.year,t,w:w===S?"me":"npc",od:t?odds(k,pp,t):null,n:F.length,nx:b.nextNight.includes(k),ntk:S.ntk&&S.ntk.w===wk()?S.ntk.who:null})}catch(e){}
 /* her result: the kit result toast shows her own Được / Mất; she WON → jctn's Kính sự phòng card follows (no second result card);
    she LOST → one short card naming who won the night and the places (law 3: a real person) */
 if(t&&w!==S){Q.unshift({t:`${fShort7(k)} · Người được để ý`,h:`${her}<p>${night}</p><p class="past">${rows.join("<br>")}</p><p class="past">${ch.join(" · ")}</p>`,who:pEmp()});try{showModal()}catch(e){}}
 return w}
/* j71 wraps: no invitation for a favour festival; its day = the favour card */
const p0=fPlan7;fPlan7=function(){try{if(on()){const n=nextT7(),f=festAt7(n.m,n.t);if(f&&isFav(f.k))return null}}catch(e){console.error(e)}return p0.apply(this,arguments)};
const d0=fDay7;fDay7=function(k){try{if(isFav(k)&&actOf(k)){const pp={k,sd:1+R(1e6)};pp.R=field(k,pp.sd);const m=card(k,pp);if(m)st().pend={k,y:S.year,d:wk(),pp};return m}}catch(e){console.error("ffav",e)}return d0.apply(this,arguments)};
/* tuần hook: (1) she cannot come (cấm túc: j71 pushes no card) → the rivals still vie (law 1); (2) Vu Lan next night */
const e0=endTurn;endTurn=function(){const w0=S&&!S.dead?wk():null;const r=e0.apply(this,arguments);
 try{if(!on()||!S||S.dead||w0==null||wk()===w0)return r;const s=st();
  /* her festival day with no card for her (cấm túc, lãnh cung, not yet a consort…: j71 makes none) → the rivals still vie (law 1) */
  const f=festToday();if(f&&isFav(f.k)&&actOf(f.k)&&s.y[f.k]!==S.year&&!(s.pend&&s.pend.k===f.k&&s.pend.y===S.year)){const pp={k:f.k,sd:1+R(1e6)};pp.R=field(f.k,pp.sd);fin(f.k,pp,null,null)}
  if(s.nx&&s.nx.w<=wk()){const n=s.nx;s.nx=null;if(n.w===wk()){const p=n.who==="me"?S:RVp(n.who);if(p&&typeof ctnWin==="function")ctnWin(p,n.t)}}}catch(e){console.error("ffav tick",e)}return r};
/* jdc «Cáo lỗi, về cung nghỉ» (dress-code family, being removed by EVENT-CULL, owner 02:55Z) drops the festival's cards from Q: she left the
   feast → the rivals still vie for the night (law 1). Only while dcOut exists. */
try{if(typeof dcOut==="function"){const o0=dcOut;dcOut=function(f){const r=o0.apply(this,arguments);try{const k=f&&f.k;const s=st();if(k&&isFav(k)&&actOf(k)&&s.y[k]!==S.year&&!Q.some(m=>m&&m.rk==="ffav")){const P=s.pend&&s.pend.k===k&&s.pend.y===S.year?s.pend.pp:(()=>{const pp={k,sd:1+R(1e6)};pp.R=field(k,pp.sd);return pp})();fin(k,P,null,null)}}catch(e){console.error("ffav dc",e)}return r}}}catch(e){}
/* note: the j31 FESTEV light acts are no popups (jact2 moved them to the festival's place on Dư đồ: her own walk), so they stay. */
/* testing */
window.ffavIs=isFav;window.ffavAct=ACT;window.ffavOdds=function(k,t){const pp={k,sd:1+R(1e6)};pp.R=field(k,pp.sd);return [odds(k,pp,t),pp.R.length]};
window.ffavDay=function(k){if(!S||!isFav(k))return false;const m=fDay7(k);if(!m)return false;Q.unshift(m);showModal();return true};
window.ffavSim=function(k,t){const pp={k,sd:1+R(1e6)};pp.R=field(k,pp.sd);const w=fin(k,pp,t||null,null);return w===S?"me":w&&w.id};
})();
