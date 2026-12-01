/* ================= jpgomen: N22 E — THE LATE-PREGNANCY OMEN LINE (E2-N22-REBIRTH unit 4, owner 01/12 ~21:00Z MAIN CHÍNH 220; brief dev/handover/briefs/e2-n22.md) =================
   Owner (verbatim, OD law 15): «(4) E omen line only (late-pregnancy visible warning) — childbirth death rate UNCHANGED (14.4 %)».
   Before: a childbirth death came with no word unless she opened the pregnancy card (jgthai «Hiểm sinh nở», tap 2). Now: from the month a real, known
   pregnancy reaches term − BAL.pgOmen.at (the 7th month: jkh's preterm roll can bring the birth in months 8–9, so the line comes before any birth) the month's own report carries ONE omen line, once per pregnancy:
     a sign in the palace (its tone follows the odds band) · «Thái y bẩm: mẹ tròn con vuông <odds word>» (law 7, BAL.odds.cut ladder) · what weighs on it
     (her visible state from birthRisk's own list: no physician, Y thuật, Sức, age) · what can still be done for each.
   NOTHING ROLLS HERE: no roll / R / Math.random, no state but the once-per-pregnancy mark S.pgOmen — every rate and every random draw is unchanged
   (proof: dev/test/pgomen-same.js, same seed → same birth outcomes before = after). A midwife bribed by a rival stays hidden (law 6a: proof is found, not told).
   The odds word = the real chance of «mẹ tròn con vuông» = no stillbirth (jmort stillP + stillAge) and no hard birth (birthRisk × hardX), from the same keys
   the birth uses (law 4). The pregnancy card line (jgthai) reads the same helper (one wording, law 11). */
function pgSmooth(p){p=p||S;try{const r=birthRisk(p);const M=BAL.mort,on=M&&M.on;const B=on?M.birth:null;
 const still=on?Math.min(100,B.stillP+Math.max(0,(p.age||20)-35)*B.stillAge):0,hard=Math.min(100,r*(on?B.hardX:1));
 return Math.round((100-still)*(100-hard)/100)}catch(e){return 50}}
function pgSmoothWord(p){return word(oddsCl(pgSmooth(p)))}
/* the visible causes (birthRisk wrote them on S.birthWhy) and what still helps; the bribed midwife is a hidden plot, never told here */
const PGO_FIX=[[/thái y tâm phúc/,"lấy lòng một thái y làm tâm phúc"],[/Y thuật/,"học thêm Y thuật"],[/^Sức/,"nghỉ ngơi cho Sức lên"],[/tuổi/,"an thai, tránh việc nặng"]];
function pgOmenLine(p){p=p||S;const ok=pgSmooth(p),w=word(oddsCl(ok));const why=(S.birthWhy||[]).filter(x=>!/mua chuộc/.test(x));
 /* the sign's tone = the band of the same ladder word (KIT_ODDS 7 bands): the lower three ominous, the top two auspicious */const L=oddsLv(oddsCl(ok)),lv=L>=KIT_ODDS.length-2?2:L>=3?1:0;
 const sign=["Đêm qua quạ kêu trên mái điện, ngọn nến đầu giường tắt ngấm dù không ai thổi.","Gió lạnh lùa qua tẩm điện, ngọn đèn đầu giường chập chờn suốt đêm.","Hoa sen trong ao nở sớm, cung nhân bảo là điềm lành."][lv];
 const fix=why.map(x=>(PGO_FIX.find(([re])=>re.test(x))||[])[1]).filter(Boolean);
 return `<span class="pgomen${lv?"":" r"}">Thai đã ${typeof kitNumVi==="function"?kitNumVi(p.preg):p.preg} tháng, ngày lâm bồn không còn xa. ${sign}</span> Thái y bẩm: mẹ tròn con vuông <b>${w}</b>${why.length?`; điều đáng lo: ${why.join(", ")}`:""}.${fix.length?` Còn kịp: ${[...new Set(fix)].join(", ")}.`:""} `}
/* the month's report of her own pregnancy: a real, known pregnancy at month ≥ term − at gets the line once (a pregnancy found late gets it when it is found) */
(function(){if(typeof pregMonthP!=="function")return;const p0=pregMonthP;pregMonthP=function(p){const r=p0.apply(this,arguments);
 try{if(p===S&&S&&!S.dead){if(!S.preg){S.pgOmen=0;return r}
  if(!S.fake&&!S.pregUnk&&!S.pgOmen&&S.preg>=pregTermM()-BAL.pgOmen.at){S.pgOmen=1;return (r||"")+pgOmenLine(S)}}}catch(e){console.error("pgomen",e)}return r}})();
