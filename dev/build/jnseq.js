/* ================= jnseq: NOTICE-SEQ fix (owner OD 30/11 ~01:46Z L2887 «Coi lại trong game còn sự kiện nào đang thông báo lộn xộn vậy nữa không»;
   brief dev/handover/briefs/d-notice-fix.md, audit dev/handover/reports/notice-seq.md rows 1 / 5 / 6 / 10; Foreman D) =================
   (1) the STORY STEP plays the scene (j93 kmStep): the Thái y finding (pregFind) → bloom; the edict (promoteP, seatUp) → kitEdict; the verdict that takes
       her rank (punish giáng, punGiang, demote) → kitGloom with ITS reason; the lãnh cung verdict (cold) → kitGloom «Vào lãnh cung». The outermost step plays
       once (STEPD), then kmDiff sees no change; kmDiff stays only as the fallback for a path with no step. Draws nothing new: the kit scenes of j93 (law 9). */
(function(){if(typeof kmStep!=="function")return;let STEPD=0;
 const NM=r=>r>=7?"Hoàng hậu":(RANKS[Math.max(0,r|0)]||{}).n||"";const plain=w=>String(w==null?"":w).replace(/<[^>]+>/g,"").trim();
 const snap=()=>({r:S.rank,out:!!S.out,pre:kmPre()});
 function step(name,why){const f0=window[name];if(typeof f0!=="function")return;window[name]=function(){const me=name==="cold"||name==="pregFind"||arguments[0]===S||typeof arguments[0]==="string";
  if(!me||STEPD||!S)return f0.apply(this,arguments);const a=snap(),pu=!!S.pregUnk;STEPD++;let r;try{r=f0.apply(this,arguments)}finally{STEPD--}
  try{if(S.dead||a.pre||kmPre())return r;const b=snap();const w=plain(why(arguments));
   if(name==="pregFind"){if(pu&&!S.pregUnk&&S.preg)kmStep("preg",KM_PREG)}
   else if(!a.out&&b.out)kmStep("out",{title:"Vào lãnh cung",sub:w||plain(S.coldWhy)||"Gió lạnh lùa qua song cửa.",from:a.r,to:-2});
   else if(!b.out&&b.r>a.r)kmStep("up",{from:a.r,to:b.r});
   else if(!b.out&&b.r<a.r)kmStep("down",{title:`Bị giáng xuống ${NM(b.r)}`,sub:`${w?`Vì ${w}. `:""}Từ ${NM(a.r)} xuống ${NM(b.r)}.`,from:a.r,to:b.r})}catch(e){console.error("nseq",e)}
  return r}}
 step("pregFind",()=>"");step("promoteP",()=>"");step("seatUp",A=>A[2]);
 step("punish",A=>typeof A[0]==="string"?A[0]:A[1]);step("punGiang",A=>A[1]);step("demote",A=>A[1]);step("cold",A=>A[0]);
 window.NSEQ={step:()=>STEPD};
})();
/* (6) EVIDENCE AFTER THE EVENT (audit row 6, iA 1/10: «Ngươi có thêm chứng cứ … sinh non, lệch ngày trong sổ Kính sự phòng» ×2 BEFORE «… sinh hạ Hoàng tử …»):
   the birth (birthP) writes the child, and the deed sync (jkh khDeed «lệch ngày») ran inside it — before the caller logged the birth line. A deed of a child born
   inside birthP now waits for the birth line (microtask: the caller logs birthP's text synchronously first), same date; its evidence lines for one person
   are folded into ONE line (one line per fact). */
(function(){if(typeof khDeed!=="function"||typeof pregMonthP!=="function")return;let BIRTH=0;/* the deed itself is written at once (the evidence record reads it, j78proof); only its LINES wait */
 function fold(fn){const L0=log;const G=[];log=function(h){const m=/^<b>Ngươi có thêm chứng cứ về (.+?)<\/b>: ([\s\S]*?)\.?$/.exec(String(h));if(m){const g=G.find(x=>x.w===m[1]);if(g){for(const it of m[2].split("; "))if(!g.it.includes(it))g.it.push(it);return}G.push({w:m[1],it:m[2].split("; ")});return}return L0.apply(this,arguments)};
  try{fn()}catch(e){console.error("nseq fold",e)}finally{log=L0;for(const g of G)L0(`<b>Ngươi có thêm chứng cứ về ${g.w}</b>: ${g.it.join("; ")}.`)}}
 const B=[];/* EVERY line written inside the birth waits for the birth line (one family, audit rows 5 + 6): the evidence lines (jkh khLech evA → evdSync)
    AND the birth's own side lines (bestow «Một vị Tần được Hoàng thượng ban …» named the new rank before «… được tấn phong Tần»: rank before its edict) */
 /* the birth text is RETURNED (pregMonthP → monthTick → the caller logs it), while jkh's pregMonthP wrapper calls khLech (evA → evdSync → log) before returning */
 for(const nm of ["pregMonthP","birthP"]){const b0=window[nm];if(typeof b0!=="function")continue;window[nm]=function(){if(BIRTH)return b0.apply(this,arguments);BIRTH++;const L0=log;log=function(h){B.push(h)};let r;
  try{r=b0.apply(this,arguments)}finally{log=L0;BIRTH--}
  if(B.length){const E=B.splice(0);const st=`<span class="ld">T${S.month}/${S.year} ${TUAN[S.tuan]}</span>`;
   Promise.resolve().then(()=>{const L1=log;/* written after the birth line, stamped with the birth's date */log=function(h){const r=L1.apply(this,arguments);try{const x=S.logs[0];if(typeof x==="string"&&x.startsWith('<span class="ld">')&&!x.startsWith(st))S.logs[0]=st+x.slice(x.indexOf("</span>")+7)}catch(e){}return r};
    try{fold(()=>{for(const h of E)log(h)})}catch(e){console.error("nseq deed",e)}finally{log=L1}})}return r}}
 window.NSEQ_FOLD=fold})();
/* (5) RANK ONLY FROM THE EDICT (audit row 5: during the selection days the tú nữ greet her «Thường tại tiểu chủ», the «Chờ chiếu» cards name the kept girls
   «Quý nhân …» / «Tú nữ Đáp ứng …» — the rank preset in S.rank / v.rank before «Tin sắc phong»): until her entry edict (kmPre) she — and every girl kept in
   the same selection (S.selx2.keptV, until the edict sets Z.done) — is named «Tú nữ» by the ONE title readers: rkName (j8), meRankN (jroad8), kitTitleOf
   (j79 kitName), grAddr (jgreet); r3: + k61Short / k61Desc / k61MaskT (j61), rkOfFace (face core), kaTitled (j63 result-card text titler). The rank itself is untouched: the edict writes and announces it. */
(function(){
 /* r3 (robot, entry day 1 Đông sở, before Điện tuyển: KẾT QUẢ «Tú nữ Đáp ứng Tần Vân Thường»): a girl of the selection (jselx p.tuNu) not kept yet is pre-edict too while
    SHE is (kmPre) — jselxsc's own «Tú nữ» wrappers only cover the selection days (selxDaysOn / rankStage), not the Đông sở day before them */
 /* E2-NOTICE-FIX-4 (RV-E2-12 FAIL 2, OD L104 Tiểu thư ngoài cung): «Tú nữ» only while she IS a tú nữ (rankStage "tunu"); at home (rankStage "home", jkc isKc) her name
    stays jkc's own word (Tiểu thư / Thôn nữ / Công chúa chờ hòa thân) — the scene hold (kmPre) still covers home */
 function nsTu(){try{return typeof rankStage==="function"?rankStage(S)==="tunu":false}catch(e){return false}}
 function nsPre(p){try{if(!S||!p)return false;if(p===S)return nsTu();if(p.tuNu&&nsTu())return true;const Z=S.selx2;return !!(Z&&!Z.done&&(Z.keptV||[]).includes(p))}catch(e){return false}}
 const W=(n,f)=>{const o=window[n];if(typeof o!=="function")return;window[n]=f(o)};
 /* E2-TUNU-ENTRY-2 (MAIN 220 20:35Z): HER word = jselx selxMeWord («Tú nữ», a hòa thân princess «Công chúa <nước>»); every other girl stays «Tú nữ» */
 const TW=p=>p===S&&typeof selxMeWord==="function"?selxMeWord():"Tú nữ";
 W("rkName",o=>function(p){return nsPre(p)?TW(p):o.apply(this,arguments)});
 W("meRankN",o=>function(){return S&&nsPre(S)?TW(S):o.apply(this,arguments)});
 W("kitTitleOf",o=>function(p){return nsPre(p)?TW(p):o.apply(this,arguments)});
 /* r3 law 11 (whole group): the j61 readers that print RANKS[e.rank] themselves (k61Short plate, k61Desc «một vị <rank>», k61MaskT mask title) and the face core rkOfFace */
 W("k61Short",o=>function(e){return nsPre(e)?TW(e):o.apply(this,arguments)});
 W("k61Desc",o=>function(e){return nsPre(e)?"một vị tú nữ":o.apply(this,arguments)});
 W("k61MaskT",o=>function(e){return nsPre(e)?TW(e):o.apply(this,arguments)});
 W("rkOfFace",o=>function(kind,p){const g=o.apply(this,arguments);try{if(kind==="consort"&&nsPre(p)&&Array.isArray(g))return [g[0],TW(p)]}catch(e){}return g});
 /* r3: the KẾT QUẢ card / kit text titler (j63 kaTitled) put RANKS[v.rank] before every rival's name in the text («Tú nữ Tần Vân Thường hành lễ» → «Tú nữ Đáp ứng
    Tần Vân Thường») — a pre-edict girl's name is left as the line wrote it */
 W("kaTitled",o=>function(s){let P=[];try{P=(typeof rivals!=="undefined"?rivals:[]).filter(v=>v&&v.name&&String(s).includes(v.name)&&nsPre(v))}catch(e){}if(!P.length)return o.apply(this,arguments);
  let x=String(s);P.forEach((v,i)=>{x=x.split(v.name).join(`\u0001${i}\u0002`)});x=o.call(this,x);P.forEach((v,i)=>{x=String(x).split(`\u0001${i}\u0002`).join(v.name)});return x});
 W("grAddr",o=>function(b){if(nsPre(b)&&b!==(S&&S.emp))return "tiểu chủ";return o.apply(this,arguments)});
 /* D-PLAY-B B27/B28 (VANPHONG 2.2 rows «Tú nữ»): before the edict a tú nữ is no consort, no official — to Hoàng thượng / Thái hậu / Hoàng hậu she is
    «Thần nữ» (never «Thần thiếp» / «Vi thần»); two tú nữ of the same selection are equals: the younger «Muội», the elder «Ta», each calls the other
    «tỷ tỷ» / «muội muội» by age, verb «ra mắt» (LIVE: a girl out of rivals fell to k61Kind "other" → «Vi thần thỉnh an tiểu chủ») */
 const nsTop=b=>{try{return !!b&&(b===S.emp||(S.thO&&b===S.thO)||(b!==S&&(rivals||[]).includes(b)&&!!b.queen))}catch(e){return false}};
 const nsAge=p=>{try{return +(p===S?S.age:p.age)||0}catch(e){return 0}};
 const nsPeer=(a,b)=>!!a&&!!b&&a!==b&&nsPre(a)&&nsPre(b);
 /* a post-edict consort (rival or she herself) heard by a tú nữ: no consort self-word «Tần thiếp» either (D-PLAY-B-FIX, same row as the top three) */
 const nsCons=b=>{try{return !!b&&!nsPre(b)&&((b===S&&!(typeof isSrv==="function"&&isSrv()))||(rivals||[]).includes(b))}catch(e){return false}};
 W("grSelf",o=>function(a,b){if(nsPre(a)){if(nsTop(b)||nsCons(b))return "Thần nữ";if(nsPeer(a,b))return nsAge(a)<=nsAge(b)?"Muội":"Ta"}return o.apply(this,arguments)});
 W("grSay",o=>function(a,b){if(nsPeer(a,b))return `“${grSelf(a,b)} ra mắt ${nsAge(a)<=nsAge(b)?"tỷ tỷ":"muội muội"}.”`;return o.apply(this,arguments)});
 /* D-PLAY-B-FIX (RV-D-29 FAIL 1, law 11): the ONE address core jvoice kAddr (every quoted line: kSay, kLine, jchat stage chatter, j67, jreign…) learns the
    same pre-edict register — LIVE: a tú nữ said «thần thiếp» to Hoàng thượng / Thái hậu / Hoàng hậu, «tần thiếp» to a fellow tú nữ, and {goi}/{ten} printed
    the hidden future rank («Thường tại») of a girl before her edict (OD 23/11 ~22:53Z: rank unknown until sắc phong).
    speaker pre-edict → top three or a consort: xung «thần nữ» (goi to a consort = grAddr, the greeting core) · → a fellow tú nữ: «muội» (younger) / «ta» (elder),
    goi «tỷ tỷ» / «muội muội» by age · → anyone else (servants, men): «ta» (never «bổn cung» from a hidden rank).
    listener pre-edict: {ten} «Tú nữ»; her rank title in {goi} → «Tú nữ» (a servant's «‹phẩm› tiểu chủ» → «tiểu chủ»), «nương nương» → «tiểu chủ», Hoàng thượng
    «ái phi» → «nàng»; a consort speaking to her = to one below: «muội muội» («ngươi» when cold), self «tỷ» (warm) / «bổn cung» (Tần up) / «ta». */
 const nsTop3=x=>x==="emp"||x==="th"||x==="hh"||nsTop(x);
 W("kAddr",o=>function(sp,ls,op){const a=o.apply(this,arguments);try{const sP=nsPre(sp),lP=nsPre(ls);if(!a||(!sP&&!lP))return a;const r=Object.assign({},a);
  if(sP){if(nsPeer(sp,ls)){const y=nsAge(sp)<=nsAge(ls);r.xung=y?"muội":"ta";r.goi=y?"tỷ tỷ":"muội muội"}
   else if(nsTop3(ls))r.xung="thần nữ";
   else if(nsCons(ls)){r.xung="thần nữ";let n=true;try{n=ls===S||k61Named(ls)}catch(e){}if(typeof grAddr==="function")r.goi=grAddr(ls,n)}
   else r.xung="ta"}
  if(lP){r.ten="Tú nữ";
   if(!sP){const cons=nsCons(sp)&&!sp.queen;
    if(cons){r.goi=a.m==="cold"?"ngươi":"muội muội";const rk=(sp===S?S.rank:sp.rank)|0;r.xung=a.m==="warm"?"tỷ":rk>=BAL.voice.nuong?"bổn cung":"ta"}
    else{let g=String(r.goi||"");if(a.ten&&g.includes(a.ten))g=g.split(a.ten).join("Tú nữ");if(g==="ái phi")g="nàng";
     g=g.replace(kRx("(^|[^\\p{L}])(?<!Hoàng hậu )nương nương","u"),"$1tiểu chủ").replace(/^Tú nữ\s+(?=tiểu chủ|chủ tử)/,"");r.goi=g}}}
  return r}catch(e){return a}});
 window.nsPre=nsPre})();
