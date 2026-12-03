/* ================= jsgmark: SUNG-MARK — every Sủng mark shows the REAL change (owner 30/11 via MAIN 212; law 3 «every choice's real result is
   clear before and after», law 4 one core, law 1 her and every NPC, law 11 whole family). Before the tap: sgSee peeks the SAME pace the stat
   uses (jstatpace spG, BAL.stp, her carry, no write) after sg() (Hoàng thượng nồng nàn / lạnh lùng); after the tap: the change that REALLY
   landed (the outermost apply / ap measure it), so «Sủng +8» typed at the rank bar reads «Sủng +1» on the card, the hint marks (+ / ++ / +++,
   read from that number) and the result. Read by j1 sgReal → sgStat / sgOf / sgRange / sgTxt / fmt (every printer of a Sủng change).
   No player-visible text of its own, no random draw (co-op safe). Must stay the LAST module that wraps apply / ap (assemble.py: at the end). */
var SG_LAND=[];/* [{p, raw, got}] the Sủng changes of this task (cleared when the next card / board is drawn) */
function sgLandClr(){SG_LAND.length=0}
function sgLandRec(p,raw,b){try{const got=Math.round((+p.sung||0)-b);SG_LAND.push({p,raw,got});if(SG_LAND.length>24)SG_LAND.shift();if(!SG_LAND.t){SG_LAND.t=1;setTimeout(()=>{SG_LAND.t=0;sgLandClr()},0)}}catch(e){}}
/* sgSee(v,p): the Sủng change v makes for p (p = S her, an NPC, or null = as written) */
function sgSee(v,p){if(!v||!p)return v;
 for(let i=SG_LAND.length-1;i>=0;i--){const L=SG_LAND[i];if(L.p===p&&L.raw===v)return L.got}/* after the tap: what landed */
 /* D-FACE-PACE-5: apply / ap run the title / gear share (jdh addGains) BEFORE sg and the pace → jstatpace spTi first (at the SP_TM end) */
 try{if(typeof spTi==="function")v=spTi(p,"sung",v);if(p===S){const w=typeof sgNow==="function"?sgNow(v):v;return w>0&&typeof spSee==="function"?spSee("sung",w):w}
  if(v>0&&typeof spG==="function")return spG("sung",p,+p.sung||0,v,spRk(p),"sung",1)/* the pace ap runs on her (peek: no carry write) */}catch(e){}
 return v}
(function(){if(typeof apply!=="function")return;const a0=apply;apply=function(o){const v=o&&typeof o==="object"?o.sung:0;if(!v||!S)return a0.apply(this,arguments);
  const b=+S.sung||0;const r=a0.apply(this,arguments);sgLandRec(S,v,b);return r}})();
(function(){if(typeof ap!=="function")return;const a0=ap;ap=function(p,o){const v=o&&typeof o==="object"?o.sung:0;if(!v||!p||p===S)return a0.apply(this,arguments);
  const b=+p.sung||0;const r=a0.apply(this,arguments);sgLandRec(p,v,b);return r}})();
(function(){if(typeof spAdd!=="function")return;const a0=spAdd;spAdd=function(p,k,n){if(k!=="sung"||!n||!p)return a0.apply(this,arguments);
  const b=+p.sung||0;const r=a0.apply(this,arguments);sgLandRec(p,n,b);return r}})();/* a raw write that rises (jstatpace spAdd) lands the same way */
/* the next card / the board is a new moment: its previews peek again */
(function(){for(const n of ["showModal","render"]){const f0=window[n];if(typeof f0!=="function")continue;window[n]=function(){sgLandClr();return f0.apply(this,arguments)}}})();
