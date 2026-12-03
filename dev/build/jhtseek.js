/* ================= jhtseek: HT-SEEKS — the Emperor comes because he MISSES her (owner OD 30/11 ~18:10Z; MAIN 217 order «NEW JOB HT-SEEKS»;
   report dev/handover/reports/e2-ht-seeks.md on the handover branch). Stacked on N17 (BAL.empSched / S.where.emp).
   CANON OVERWRITE (law 14): the old random tea visit (j24 empTeaCard: flat Sủng / Ân tình, no choice) is GONE; its two doors now build THIS card:
     (a) the approach pool key «empTea» (j24 AP_MK, carried key ap.empTea kept so an old queued card still loads), who = jagwhy1 npwReg «empTea»;
     (b) the agent day «emp:tea» (jagacts2) — his day plan picks WHOM he misses most (htsMiss × his memory empMemF).
   «Nhớ» weight (law 4, BAL.htSeek): Sủng · tuần since he last saw her (his empMet log / p.htsW) · her best bậc of cầm / kỳ / thi / họa.
   Place: her palace, or (BAL.htSeek.fetch) a eunuch fetches her to Ngự hoa viên (cờ / đàn) or Ngự thư phòng (thơ / họa) where his day takes him.
   Scene: 2 lines cổ ngữ (OD 30/11 ~14:20Z) on the jdlgs scene (m.dlg → KIT §95; the two-box talk when ev-talk-2 lands, OD ~14:45Z). Nothing drawn here (law 9).
   ONE set (law 2): Nhẹ «Hầu trà, nghe ngài kể» · Vừa «Cùng ngài <chơi>» (her bậc sets the odds; pool: ngài khen tài / ngài cầm tay chỉ thêm) ·
   Nặng «Khéo thắng / Khéo nhường để ngài nhớ mãi» (the variant best for her: bậc ≥ win → khéo thắng (Danh), else khéo nhường (Ân tình)).
   Law 1: rivals ghen by tier; the most jealous rival may CHEN NGANG (Vừa / Nặng) — her gain × cut.k, named before (Mất) and after.
   Two-way: NPC consorts are sought by the same weight and get the same pool; a rival may cut in on theirs, and when he seeks a rival at a
   public place (Ngự hoa viên / Ngự thư phòng) SHE hears and gets ONE set: Mặc kệ · Ghé qua chen ngang.
   STORY-SPINE hook (Foreman D): window event «ctm:htseek» {first, who, art, tier, ok, at} after each of HER seeks + htsFirst() / HTS.first.
   ===================================================================================================================== */
const HTS={n:0,npc:0,cut:0};
/* the four shared arts: [verb with him, the thing he remembers] */
const HTS_ART={ky:["đánh cờ","ván cờ"],cam:["gảy đàn","khúc đàn"],thi:["họa thơ","bài thơ"],hoa:["vẽ tranh","bức tranh"]};
try{Object.assign(EMPMEM,{thi:"bài thơ",hoa:"bức tranh"})}catch(e){}
function htsLv(p,k){try{const A=p===S?S.arts:p&&p.arts;return Math.max(0,Math.min(BAL.art.tier.length-1,(A&&+A[k])||0))}catch(e){return 0}}
/* her best of the arts L (ties: the first in L) */
function htsBest(p,L){let b=L[0],bv=-1;for(const k of L){const v=htsLv(p,k);if(v>bv){b=k;bv=v}}return b}
/* tuần since he last saw p: his meeting log (jagemp empMet) or the last seek stamp (capped gapCap) */
function htsGap(p){const H=BAL.htSeek,w=wk();let last=-1;try{const L=typeof empMetL==="function"?empMetL(p):null;if(L)for(const e of L)if(e[0]>last)last=e[0]}catch(e){}
 if(p&&p.htsW!=null&&p.htsW>last)last=p.htsW;if(last<0)last=0;/* never seen since she came: count from the start of her life */return Math.max(0,Math.min(H.gapCap,w-last))}
/* how much he misses p (0 = not at all: below the Sủng gate, gone, out, confined) */
function htsMiss(p){try{const H=BAL.htSeek;if(!p)return 0;if(p===S){if(S.dead||S.out||S.confined)return 0}else if(p.alive===false||p.out||p.confined)return 0;
 const sg=(p===S?S.sung:p.sung)||0;if(sg<H.minSung)return 0;return Math.round(H.wS*sg+H.wG*htsGap(p)+H.wA*htsLv(p,htsBest(p,H.arts)))}catch(e){return 0}}
function htsOk(p){return htsMiss(p)>=BAL.htSeek.min}
/* where: her palace, or he sends for her to the garden (cờ / đàn) / the study (thơ / họa) — decided once when he plans it (law 6b: his day goes there) */
function htsPlan(p){const H=BAL.htSeek;const k=htsBest(p,H.arts);const at=roll(H.fetch)?(H.atOf[k]||"vuon"):palaceOf(p);p.htsPl={k,at,w:wk()};return at}
function htsPl(p){const x=p&&p.htsPl;if(x&&x.w===wk()&&HTS_ART[x.k])return x;htsPlan(p);return p.htsPl}
function htsHome(p,at){return at===palaceOf(p)}
/* the rival who may cut in (law 1): the most jealous living consort at ghen ≥ cut.g, not p, not confined */
function htsCutter(p){const C=BAL.htSeek.cut;let b=null;try{for(const v of liveRivals(true)){if(v===p||v.confined||v.out||(+v.ghen||0)<C.g)continue;if(!b||(+v.ghen||0)>(+b.ghen||0))b=v}}catch(e){}return b}
function htsCutP(v){const C=BAL.htSeek.cut;return v?Math.min(C.cap,Math.round(C.p+(+v.ghen||0)*C.w)):0}
/* ---------- HER card ---------- */
/* RV-E2-30 item 4 (real world): the garden line follows the season (never «hoa đang nở» in winter) */
const HTS_SEAS={xuan:"hoa xuân đang nở",ha:"sen trong hồ đang nở",thu:"cúc đã vàng",dong:"mai vừa hé nụ"};
function htsSeas(){try{return HTS_SEAS[({"Xuân":"xuan","Hạ":"ha","Thu":"thu","Đông":"dong"})[SEASON[(S.month||1)-1]]]||HTS_SEAS.xuan}catch(e){return HTS_SEAS.xuan}}
/* RV-E2-30 item 3 (law 3): a part that really lands 0 (stat pace, his nature) is not printed — before: the peek (sgReal / spSee), after: the measured change */
function htsSgP(v){try{const w=sgReal(v);if(!w)return "";if(w<0&&-w>Math.round(+S.sung||0)){const f=-Math.round(+S.sung||0);return f?statTxt("sung",f).replace(/ (?=[+\-−]?\d+$)/,SG_NB):""}/* a fall never takes more than she has (S.sung ≥ 0) */return sgStat(v)}catch(e){return statTxt("sung",v)}}
/* E2-HT-SEEKS-3 (law 11): her Ân tình as it REALLY lands (S.an is clamped at 100 in ap1); 0 → not printed */
function htsAnP(n){const w=Math.max(0,Math.min(n,100-Math.round(+S.an||0)));return w?`Ân tình +${w}`:""}
function htsDnP(v){try{if(typeof spHas==="function"&&spHas(S,"danh")){const [a,b]=spRg(()=>spSee("danh",v));if(a!==b)return `Danh ${rgSay(a,b)}`}}catch(e){}/* D-FACE-PACE-5: her Danh title / gear share as a range */let w=v;try{if(typeof spSee==="function")w=spSee("danh",v)}catch(e){}return w?`Danh ${balSg(w)}`:""}
function htsJ(L){return L.filter(Boolean).join(", ")}
function htsGot(n,lbl){return n?`${lbl} ${balSg(n)}`:""}
function htsLines(k,at,home){const g=kSay("emp",S,"{goi}"),x=kSay(S,"emp","{xung}");const A=HTS_ART[k];
 const L1=home?`Mấy hôm không gặp, trẫm nhớ ${g}. Bày ${A[1]} ra, cùng trẫm ${A[0]} một lúc.`:`${at==="vuon"?placeName(at)+" "+htsSeas():"Tấu chương đã phê xong"}, một mình trẫm thấy buồn. Nhớ ${g}, nên cho người đón đến cùng trẫm ${A[0]}.`;
 const L2=home?`${x} xin hầu bệ hạ, chỉ mong không làm rộn long tâm.`:`${x} tạ ơn bệ hạ còn nhớ đến, xin hầu bệ hạ.`;return[L1,L2]}
function htsDlg(L,at){try{if(typeof dlgsOn!=="function"||!dlgsOn())return null;const E=dlgsActor({k:"emp",o:S.emp,n:"Hoàng thượng"}),M=dlgsMe();if(!E||!M)return null;
 let bg="";try{const a=kitPlaceArt(at);bg=a&&a.src||""}catch(e){}
 return{bg,figs:[E.src,M.src],names:[E.n,M.n],lines:[{fig:0,who:E.n,text:dlgsVp(L[0],true),focus:false},{fig:1,who:M.n,text:dlgsVp(L[1],true),focus:false}],watch:false}}catch(e){console.error("jhtseek dlg",e);return null}}
function htsCard(){try{if(!S||S.dead||!S.emp||S.out||S.confined)return null;const H=BAL.htSeek;const pl=htsPl(S);delete S.htsPl;const k=pl.k,at=pl.at,home=htsHome(S,at);
 const l=htsLv(S,k),A=HTS_ART[k],an=artNm(l).toLowerCase(),O=BAL.art.odds[l]||0;const oV=od(H.mid.o+O*H.mid.w),oN=od(H.hi.o+O*H.hi.w);
 const win=l>=H.win,cv=htsCutter(S),cp=htsCutP(cv),ck=H.cut.k;S.htsW=wk();
 const L=htsLines(k,at,home);const cutX=n=>{if(!cv)return"";const c=Math.max(1,Math.round(n*ck)),w=sgReal(c),cg=sgReal(H.cut.me.sung,cv);
  /* RV-E2-44 (law 1 mirror of her rumour Vừa: a cutter gains BAL.htSeek.cut.me.sung, as she does when she cuts in): named «<tên> có thể chen ngang thì nàng Sủng +N» = the kit's
     named-person grammar (jk2b kitHintNamed / kitNamedSign K-FACE-RCV: a rival's rise = HER loss, its own piece; sgTxt keeps «<Tên> Sủng» raw); 0 → not printed.
     A cut that leaves her 0 says so in words, never «Sủng 0» (law 3, RV-E2-30 item 3 family) */
  return `, ${cv.name} có thể chen ngang${cg?` thì nàng Sủng ${balSg(cg)}`:""}${w||sgReal(n)?` (ngươi ${w?"chỉ còn "+sgStat(c):"mất trắng phần Sủng"})`:""}`};/* ONE named piece (the kit face names 2 pieces per row: a third «<tên> Sủng +N» piece was cut off on the Fold shot) */
 const lo=H.lo,mi=H.mid,hi=H.hi;
 const fin=(tier,ok,cut,what)=>{HTS.n++;const first=!S.htsN;S.htsN=(S.htsN||0)+1;try{empMet(S,k,ok)}catch(e){}if(tier==="nang"&&ok)try{empMet(S,k,1)}catch(e){}
  if(cut){HTS.cut++;let cg=0;try{const c0=+cut.sung||0;ap(cut,{sung:H.cut.me.sung});cg=Math.round((+cut.sung||0)-c0)}catch(e){}/* RV-E2-44 law 1: the cutter's gain, measured */try{relAdd(S,cut,-H.cut.rel)}catch(e){}log(`<span class="r">${cut.name} «tình cờ» ghé ${placeName(at)}, chen ngang buổi ${A[0]} của ngươi với Hoàng thượng${cg?`; Sủng của ${cut.name} ${balSg(cg)}`:""}.</span>`)}
  log(`Hoàng thượng ${home?"đến cung ngươi":"cho người đón ngươi đến "+placeName(at)}${tier==="nhe"?"":", cùng "+A[0]}: ${what}.`);
  try{window.dispatchEvent(new CustomEvent("ctm:htseek",{detail:{first,who:"me",art:k,tier,ok:!!ok,at}}))}catch(e){}};
 const cutRoll=()=>cv&&roll(cp)?cv:null,gk=(n,c)=>c?Math.max(1,Math.round(n*ck)):n;
 /* law 3: the result names what REALLY changed (stat pace / his nature bend the raw number) */const ap1=(o,an)=>{const s0=S.sung||0,d0=S.danh||0,a0=S.an||0;apply(o);if(an)S.an=cl((S.an||0)+an,0,100);const ds=Math.round(((S.sung||0)-s0)*10)/10,dd=Math.round(((S.danh||0)-d0)*10)/10,da=Math.round(((S.an||0)-a0)*10)/10;
  return{s:htsGot(ds,"Sủng"),d:htsGot(dd,"Danh"),a:htsGot(da,"Ân tình")}};
 /* RV-E2-30 item 1 (law 6c + OD 30/11 ~18:50Z): the Nhẹ pours 1 REAL tea from her chest (hgTeaUse, the ONE tea spend of HOME-GUEST, jhguest — byte-identical copy);
    better grade = more Ân tình (BAL.htSeek.tea); no tea → the same button is a plain talk (never blocked) */
 const tk=typeof hgTeaK==="function"?hgTeaK(S):null,tN=k0=>stipNm(k0,1).replace(/^1 \S+ /,""),anT=k0=>lo.an+((k0&&H.tea[k0])|0);
 const opts=[
  {n:`${tk?"Hầu trà":"Hầu chuyện"}, nghe ngài kể · nhẹ`,fx:{suc:-lo.suc},x:`${tk?`tốn: ${stipNm(tk,1)} · `:""}thành: ${htsJ([htsSgP(lo.sung),htsAnP(anT(tk))])}, ngài nhớ ${tk?`chén ${tN(tk)} của ngươi`:"buổi chuyện trò"} · kèm: ${tk?"":"rương không còn trà ngon để pha, "}các phi tần ghen +${ghenN(lo.ghen)}`,
   go:()=>{const k0=typeof hgTeaUse==="function"?hgTeaUse(S):null;const r=ap1({sung:lo.sung},anT(k0));ghenAll(lo.ghen,"thấy Hoàng thượng tìm đến ngươi");
    fin("nhe",1,null,`${k0?`ngươi pha ${tN(k0)} (hao ${stipNm(k0,1)}, rương còn ${hgTeaLeft(S)} món trà)`:"ngươi không còn trà ngon, chỉ ngồi hầu chuyện"}, nghe ngài kể chuyện; ${htsJ([r.s,r.a])}`)}},
  {n:`Cùng ngài ${A[0]} · vừa`,fx:{suc:-mi.suc},x:`${word(oV)} · tài ${A[0]} của ngươi: ${an} · thành: ${htsJ([htsSgP(mi.sung),win?htsDnP(mi.danh):htsAnP(mi.an)])}${win?" (ngài khen tài)":" (ngài cầm tay chỉ thêm)"}, ngài nhớ ${A[1]} · hỏng: ngài mất hứng${htsSgP(-mi.lose)?", "+htsSgP(-mi.lose):""} · kèm: các phi tần ghen +${ghenN(mi.ghen)}${cutX(mi.sung)}`,
   go:()=>{const c=cutRoll();ghenAll(mi.ghen,"thấy Hoàng thượng tìm đến ngươi");if(roll(oV)){const r=ap1(win?{sung:gk(mi.sung,c),danh:mi.danh}:{sung:gk(mi.sung,c)},win?0:mi.an);const g=htsJ(win?[r.s,r.d]:[r.s,r.a]);
     fin("vua",1,c,win?`${A[1]} hay, ngài khen tài${g?"; "+g:""}`:`ngài cười, cầm tay chỉ thêm${g?"; "+g:""}`)}
    else{const r=ap1({sung:-mi.lose});fin("vua",0,c,`${A[1]} vụng, ngài mất hứng${r.s?"; "+r.s:""}`)}}},
  {n:`${win?"Khéo thắng":"Khéo nhường"} để ngài nhớ mãi · nặng`,fx:{suc:-hi.suc},x:`${word(oN)} · tài ${A[0]} của ngươi: ${an} · thành: ${htsJ([htsSgP(hi.sung),win?htsDnP(hi.danh):htsAnP(hi.an)])}, ngài nhớ mãi ${A[1]} · hỏng: ngài nhận ra ngươi cố ý${htsSgP(-hi.lose)?", "+htsSgP(-hi.lose):""} · kèm: các phi tần ghen +${ghenN(hi.ghen)}${cutX(hi.sung)}`,
   go:()=>{const c=cutRoll();ghenAll(hi.ghen,"thấy Hoàng thượng tìm đến ngươi");if(roll(oN)){const r=ap1(win?{sung:gk(hi.sung,c),danh:hi.danh}:{sung:gk(hi.sung,c)},win?0:hi.an);const g=htsJ(win?[r.s,r.d]:[r.s,r.a]);
     fin("nang",1,c,win?`ngươi thắng một nước thật đẹp, ngài phục tài${g?"; "+g:""}`:`ngươi nhường khéo, ngài thắng mà vui${g?"; "+g:""}`)}
    else{const r=ap1({sung:-hi.lose});fin("nang",0,c,`ngài nhận ra ngươi cố ý ${win?"phô tài":"nhường"}, không vui${r.s?"; "+r.s:""}`)}}}];
 return{ev:1,t:home?"Hoàng thượng đến":"Hoàng thượng cho đón",who:pEmp(),h:`${home?"":`<p>Thái giám Ngự tiền truyền khẩu dụ, đón ngươi đến ${placeName(at)}.</p>`}<p>“${L[0]}”</p>`,opts,mustChoose:1,must:1/* he is at her door / his eunuch waits: never held by the pacing gate (as j7 empnight) */,dlg:htsDlg(L,at)}}catch(e){console.error("jhtseek card",e);return null}}
/* ---------- an NPC consort he seeks (two-way: the same pool, by HER own art) ---------- */
function htsNpc(t){const H=BAL.htSeek;const pl=htsPl(t);delete t.htsPl;const k=pl.k,at=pl.at,l=htsLv(t,k),A=HTS_ART[k];t.htsW=wk();HTS.npc++;
 const O=BAL.art.odds[l]||0,tier=l>=H.win?"nang":"vua",T=tier==="nang"?H.hi:H.mid;const ok=roll(odA(t,T.o+O*T.w));const cv=htsCutter(t);const c=cv&&roll(htsCutP(cv))?cv:null;
 /* law 1 (OD 30/11 ~18:50Z (3)): at her own palace the consort pours from HER OWN chest (the same hgTeaUse), the grade adds Ân tình (BAL.htSeek.tea) */
 const tk=htsHome(t,at)&&typeof hgTeaUse==="function"?hgTeaUse(t):null,ta=(tk&&H.tea[tk])|0;
 const s0=+t.sung||0;if(ok){const s=c?Math.max(1,Math.round(T.sung*H.cut.k)):T.sung;ap(t,{sung:s,an:T.an+ta})}else ap(t,{sung:-T.lose,an:ta});try{empMet(t,k,ok)}catch(e){}
 const g=Math.round((+t.sung||0)-s0);/* E2-HT-SEEKS-3 (RV-E2-38): the gain that REALLY landed — what her cut-in can take back */
 if(c){try{ap(c,{sung:H.cut.me.sung})}catch(e){}/* RV-E2-44 law 1: a cutter gains as she does when she cuts in */try{relAdd(t,c,-H.cut.rel)}catch(e){}}
 /* she hears of it at a public place → ONE set (law 1: she can cut in as they can). Only when there is a real gain to cut (law 3: never a cost-only Vừa) */
 try{if(!htsHome(t,at)&&ok&&htsHearCut(g)>0&&!S.out&&!S.confined&&!S.dead&&roll(H.hear))Q.push(htsHearCard(t,k,at,g))}catch(e){console.error("jhtseek hear",e)}
 return `Hoàng thượng ${htsHome(t,at)?"ghé cung "+t.name:"cho đón "+t.name+" đến "+placeName(at)} cùng ${A[0]}${tk?`, nàng pha ${stipNm(tk,1).replace(/^1 \S+ /,"")} mời ngài`:""}${c?`, ${c.name} chen ngang`:""}`}
/* E2-HT-SEEKS-3 (RV-E2-38, law 1 + law 3 + law 11): her cut-in mirrors a rival's — the Sủng the rival REALLY got from his seek (g) is cut the SAME way
   (kept = max(1, round(g × BAL.htSeek.cut.k)), as gk() cuts hers); returns the Sủng the rival loses */
function htsHearCut(g){g=Math.round(+g||0);if(g<=0)return 0;return Math.max(0,g-Math.max(1,Math.round(g*BAL.htSeek.cut.k)))}
/* her Đức rise as it REALLY lands now (stat pace peek, jstatpace spSee); 0 → not printed */
function htsDuP(n){let w=n;try{if(typeof spSee==="function")w=spSee("duc",n)}catch(e){}return w?`Đức ${balSg(w)}`:""}
/* her rumour set (two-way of the cut-in): every number printed = the number applied (sgStat / spSee / affPreview peeks), 0 parts dropped, result = MEASURED */
function htsHearCard(t,k,at,g){const H=BAL.htSeek,C=H.cut,A=HTS_ART[k],o=od(C.me.o);const L=htsHearCut(g),keep=Math.max(0,Math.round(+g||0)-L);
 let rl=-C.rel;try{rl=-affPreview(t,S,-C.rel)}catch(e){}/* affPreview returns the (negative) change of the rival's regard toward her */rl=Math.abs(rl);
 const lose=htsSgP(-C.me.lose);
 return{ev:1,t:"Tin đồn trong cung",who:pv(t),
 h:`<p>Cung nhân xì xào: Hoàng thượng đang cùng ${t.name} ${A[0]} ở ${placeName(at)}.</p>`,opts:[
 {n:"Mặc kệ · nhẹ",fx:{},x:`thành: ${htsDuP(C.me.duc)||"ngươi giữ mình, không dây vào"}`,
  go:()=>{const d0=+S.duc||0;apply({duc:C.me.duc});const d=Math.round((+S.duc||0)-d0);log(`Ngươi mặc kệ chuyện ${t.name} ${A[0]} với Hoàng thượng${d?`; ${htsGot(d,"Đức")}`:""}.`)}},
 {n:"Ghé qua chen ngang · vừa",fx:{suc:-C.me.suc},x:`${word(o)} · thành: ${htsJ([htsSgP(C.me.sung),L?`${t.name} Sủng -${L} (chỉ còn +${keep})`:""/* RV-E2-44 law 11: the rival's cut named with the kit's named-person grammar (K-FACE-RCV: a rival's drop = HER gain, its own piece, never merged into her «Sủng +») */,rl?`${t.name} mất hứng, thiện cảm -${rl}`:""])} · hỏng: ngài phật ý${lose?", "+lose:""}, ${t.name} oán ngươi`,
  go:()=>{const s0=+S.sung||0,dS=()=>Math.round(((+S.sung||0)-s0)*10)/10;
   if(roll(o)){apply({sung:C.me.sung});let dv=0,dr=0;
    if(L&&t.alive!==false&&!t.out){const v0=+t.sung||0;ap(t,{sung:-Math.min(L,Math.round(v0))});dv=Math.round((+t.sung||0)-v0)}
    try{const r0=aff(t,S);relAdd(S,t,-C.rel);dr=Math.round(aff(t,S)-r0)}catch(e){}
    log(`Ngươi ghé ${placeName(at)} chen ngang ${t.name}: ${htsJ([htsGot(dS(),"Sủng"),dv?`Sủng của ${t.name} ${balSg(dv)}`:"",dr?`${t.name} thiện cảm ${balSg(dr)}`:""])||"ngài không để tâm"}.`)}
   else{apply({sung:-C.me.lose});let dO=0;try{dO=oanGot(t,S,()=>oanAdd(t,S,C.rel))}catch(e){}
    log(`<span class="r">Ngươi ghé ${placeName(at)} chen ngang, Hoàng thượng phật ý: ${htsJ([htsGot(dS(),"Sủng"),dO?`${t.name} oán ngươi +${dO}`:`${t.name} oán ngươi`])}.</span>`)}}}]}}
/* STORY-SPINE: true until her first seek has happened (D serves the «lần đầu Hoàng thượng để ý» beat on ctm:htseek detail.first) */
function htsFirst(){return !(S&&S.htsN)}
