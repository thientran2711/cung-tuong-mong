/* ===== N17 EMP-DAY (TASKS_OPEN N17, OD 27/11 ~00:26Z L2708 part (b); law 4 one core + law 6b real people) =====
   The Emperor's real day. His plan stays j95planEmp (weights BAL.empSched, j95.js) and, with the agent day on, the day drawn at dawn
   (jagday agDaySlot("emp", b), with the agent deeds emp:tea / emp:visit at a consort's palace). This module:
   (1) lays the morning-court khắc (BAL.led.court) back on the OUTER plan, so the agent day's one-place-per-buổi row keeps the court
       (jagday now takes his buổi's main place, not the court row: before, his whole morning was always Cần Chính điện);
   (2) empDayRows(): «Lịch ngài hôm nay» = a kit .khab block in his person panel's «Thói quen» tab (jhc.js empDayHTML; the info-only card hides groups, KIT §6.4b) — one kitRows row per buổi:
       place · việc · how she knows it: lệ (court sáng, tối lật thẻ) · bây giờ (where he is now, public as before) · tai mắt báo
       (oSee(S) × BAL.empSched.eye, one hashed roll per buổi of the day, kept once known) · else «chưa rõ» (never names a place);
   (3) empMovesAt(k): which Emperor moves do not fit his place (BAL.empSched.at) — data for the HT pop-up path (seat N2), not wired here.
   Old saves: only the lazy S.empKn {d: day, m: {buổi: place}} cache; missing / stale → rebuilt. */
(function(){
 const e0=j95planEmp;
 j95planEmp=function(c){const P=e0.apply(this,arguments);try{if(c===0&&J95.court!==false&&Array.isArray(P)){const n=Math.min(P.length,(BAL.led&&BAL.led.court)||0);
   for(let i=0;i<n;i++)if(!P[i]||P[i][0]!=="thu"||P[i][1]!=="court")P[i]=["thu","court",null,"lệ thượng triều buổi sáng"]}}catch(e){J95.errs.push("empday:court "+e)}return P};
 window.j95planEmp=j95planEmp;
})();
/* the agent day draws only the buổi now (perf); when her eyes hear of a later buổi, that buổi of HIS day is drawn then and KEPT (.told):
   the report is true, he keeps the plan he set (the per-buổi re-pick skips a told slot) */
(function(){if(typeof agDrawPerson!=="function")return;const d0=agDrawPerson;
 agDrawPerson=function(p,id,from,kind,to){try{if(id==="emp"&&from===to){const D=agDz();const s=D.P.emp&&D.P.emp[from];if(s&&s.told&&D.d===wk())return}}catch(e){}return d0.apply(this,arguments)};window.agDrawPerson=agDrawPerson})();
function empDayAhead(b){try{if(!(typeof agDOn==="function"&&agDOn())||!S.emp)return null;let away=null;try{away=typeof worldWin==="function"&&worldWin("away")}catch(e){}if(away)return null;
  const D=agDz();if(D.d!==wk())return null;if(!(D.P.emp&&D.P.emp[b])){agDrawPerson(S.emp,"emp",b,"emp",b);const s=D.P.emp&&D.P.emp[b];if(s)s.told=1}
  const s=D.P.emp&&D.P.emp[b];return s&&s.pl?{pl:s.pl,a:s.a,why:s.why}:null}catch(e){J95.errs.push("empday:ahead "+e);return null}}
function empDayHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0)%100}
function empKnZ(){const d=typeof wk==="function"?wk():0;if(!S.empKn||typeof S.empKn!=="object"||S.empKn.d!==d)S.empKn={d,m:{}};S.empKn.m=S.empKn.m||{};return S.empKn}
/* his slot for buổi b of today: the live place now, else the day drawn at dawn (agent day), else unknown */
function empDaySlot(b){const cur=S.buoi||0;
 if(b===cur){const k=(S.where||{}).emp;if(!k)return null;let a="",why="";try{const R=S.roster;if(R&&R.P&&R.P.emp){const kh=typeof j95kh==="function"?j95kh():0;const r=R.P.emp[kh]||R.P.emp[0];if(r&&r[0]===k){a=r[1];why=r[3]}}}catch(e){}return{pl:k,a,why}}
 try{if(typeof agDaySlot==="function"){const s=agDaySlot("emp",b);if(s&&s.pl)return{pl:s.pl,a:s.a,why:s.why}}}catch(e){}return null}
function empDayWhat(s){if(!s)return"";let a="";try{a=(typeof ACT95==="object"&&ACT95[s.a])||""}catch(e){}if(!a&&s.why&&!/^ngươi/.test(s.why))a=s.why;
 let n=s.pl;try{n=s.pl===J95OUT_?"ngoài cung":placeName(s.pl)}catch(e){}return a?`${n}, ${a}`:n}
/* one row per buổi: {nm, txt, how, now} — txt "" = chưa rõ (never a place) */
function empDayRows(){const L=[];try{
  const nB=typeof j95nB==="function"?j95nB():3,cur=S.buoi||0,last=nB-1,Z=empKnZ();const E=BAL.empSched||{};
  let away=null;try{away=typeof worldWin==="function"&&worldWin("away")}catch(e){}
  const pEye=Math.round((typeof oSee==="function"?oSee(S):0)*(E.eye||0));
  for(let b=0;b<nB;b++){const nm=String(BUOI[b]||("Buổi "+(b+1)));const s=empDaySlot(b);let txt="",how="";
   if(away){txt="ngài xuất cung";how="cả cung đều biết"}
   else if(b===cur&&s){txt=empDayWhat(s);how="bây giờ";Z.m[b]=txt}
   else if(Z.m[b]){txt=Z.m[b];how=b<cur?"đã qua":"tai mắt báo"}
   else if(b>cur&&b<last&&empDayHash(`${Z.d}|${cur}|${b}|${S.name||""}`)<pEye){const s2=s||empDayAhead(b);if(s2){txt=empDayWhat(s2);how="tai mắt báo";Z.m[b]=txt}}
   if(!txt&&b===0&&(BAL.led&&BAL.led.court)){txt=`${placeName("thu")}, thượng triều`;how="lệ triều"}
   if(!txt&&b===last){txt="chờ lật thẻ ở Kính sự phòng";how="lệ hằng đêm"}
   L.push({nm,txt,how:txt?how:"chưa có tin",now:b===cur})}
 }catch(e){J95.errs.push("empday:rows "+e)}
 return L}
/* plan §3.2: which Emperor moves do not fit where he is → {doorKey: reason} (empty = every move fits) */
function empMovesAt(k){const A=(BAL.empSched&&BAL.empSched.at)||{};return Object.assign({},A[k]||{})}
