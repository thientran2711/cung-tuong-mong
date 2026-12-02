/* E2-LOGSYNC-FAMILY owner audit (law 3 + 11), injected after dev/measure/inpage4.js (runner: dev/test/logsync-owner.js).
   The Sổ ghi is HER book: jlogsync may read / rewrite only HER stat tokens. A token about someone else (NPC, servant, Hoàng thượng,
   a child) or a promise carries the owner marker U+2063 (LW, j1 lwOther / lwOf) put there by the line builder.
   Per bot action (one window) this records:
   - NPC deltas: every ap(p,…) with p !== S (real change of p's stat, after pace / clamps);
   - every log line as written (raw) and as finally shown (after lsSync);
   - REWRITE: a stat token of the raw line that the shown line no longer has (jlogsync rewrote it); kind "npc" when the raw token's
     number is an NPC's real change of that stat in the window and not hers;
   - FOREIGN: an UNMARKED token (counted as hers by the marker rule) whose number is an NPC's real change and not her real change,
     or a token that claims a change she did not have at all (her stat did not move in the window).
   Each record keeps the log() caller stack (mapped to dev/build file:line by the runner). */
(function(){
const LW="⁣";
const K={sac:"Sắc",tai:"Tài",tamco:"Tâm cơ",duc:"Đức",danh:"Danh",sung:"Sủng",bac:"Bạc",suc:"Sức",an:"Ân tình",mat:"Tai mắt"};
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
const RX={};for(const k in K)RX[k]=new RegExp(`(?<![\\p{L}\\d])${esc(K[k])}(?: (?:của )?(?:ngươi|ta))?:?\\s+(?:(-?\\d+)\\s*→\\s*(-?\\d+)|([+\\-−])(\\d+))`,"gu");
const strip=x=>String(x).replace(/^<span class="ld">[^<]*<\/span>/,"").replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ");
function toks(t){const o=[];for(const k in K){RX[k].lastIndex=0;let m;while((m=RX[k].exec(t))){const mk=t[m.index-1]===LW;
  const d=m[1]!=null?(+m[2])-(+m[1]):(m[3]==="+"?1:-1)*(+m[4]);o.push({k,i:m.index,raw:m[0],d,mk})}}return o.sort((a,b)=>a.i-b.i)}
const A=window.__own={win:0,lines:0,rw:[],fr:[],rwN:0,frN:0,npcRwN:0,mkN:0,unN:0};
Error.stackTraceLimit=40;
function stack(){return String(new Error().stack).split("\n").slice(2).map(l=>l.trim().replace(/^at /,"")).filter(l=>!/__own|logsync-owner/.test(l)).slice(0,10)}
let npc=[],raws=[],start=null,seq0=0;
const val=k=>S?(S[k]||0):0;
function snap(){const o={};for(const k in K)o[k]=val(k);return o}
/* NPC real deltas */
{const a0=ap;ap=function(p,o){if(!p||p===S||!o||typeof o!=="object")return a0.apply(this,arguments);const b={};for(const k in K)b[k]=p[k]||0;const r=a0.apply(this,arguments);
  try{for(const k in K){const d=(p[k]||0)-b[k];if(d)npc.push({k,d,who:p.name||"?"})}}catch(e){}return r}}
/* raw lines + caller */
{const l0=log;log=function(h){const r=l0.apply(this,arguments);try{raws.push({raw:String(S.logs[0]),seq:S.logSeq,st:stack()})}catch(e){}return r};window.log=log}
function begin(){start=S?snap():null;seq0=S?(S.logSeq||0):0;npc=[];raws=[]}
function check(){if(!S||!start){begin();return}A.win++;const herD={};for(const k in K)herD[k]=val(k)-start[k];
 const n=Math.max(0,Math.min((S.logSeq||0)-seq0,S.logs.length));
 /* what the Sổ ghi finally shows for this window (lines may be folded / moved by logChoice, so the whole window is searched) */
 let cut=S.logs.slice(0,n).map(strip).join("\n");const stt=cut;
 for(const R of raws){const age=(S.logSeq||0)-R.seq;if(age<0||age>=n)continue;A.lines++;
  const rt=toks(strip(R.raw));
  for(const t of rt){if(t.mk)A.mkN++;else A.unN++;
   const npcD=npc.filter(x=>x.k===t.k).map(x=>x.d);const isNpc=npcD.includes(t.d)&&t.d!==herD[t.k];
   /* rewritten? the raw token text is gone from the shown line (count-aware) */
   const j=cut.indexOf(t.raw);if(j>=0)cut=cut.slice(0,j)+"\u0000".repeat(t.raw.length)+cut.slice(j+t.raw.length);
   else{A.rwN++;if(isNpc)A.npcRwN++;if(A.rw.length<400)A.rw.push({kind:isNpc?"npc":"her?",k:t.k,raw:t.raw,mk:t.mk,npc:npc.filter(x=>x.k===t.k),herD:herD[t.k],line:strip(R.raw).slice(Math.max(0,strip(R.raw).indexOf(t.raw)-200),strip(R.raw).indexOf(t.raw)+80),shown:stt.slice(Math.max(0,stt.indexOf(strip(R.raw).slice(0,20))),Math.max(0,stt.indexOf(strip(R.raw).slice(0,20)))+300),st:R.st})}
   /* a marked token = someone else's number: it must be a real change of someone else in this window (law 3: NPC deltas print their real change) */
   if(t.mk){A.mkChk=(A.mkChk||0)+1;if(npcD.includes(t.d))A.mkOk=(A.mkOk||0)+1;else{A.mkBad=(A.mkBad||0)+1;if((A.mm=A.mm||[]).length<300)A.mm.push({kind:"marked-not-real",k:t.k,raw:t.raw,npc:npc.filter(x=>x.k===t.k),herD:herD[t.k],line:strip(R.raw).slice(Math.max(0,strip(R.raw).indexOf(t.raw)-200),strip(R.raw).indexOf(t.raw)+80),st:R.st})}}
   if(!t.mk&&(isNpc||(herD[t.k]===0&&t.d!==0))){A.frN++;if(A.fr.length<400)A.fr.push({kind:isNpc?"npc":"no-change",k:t.k,raw:t.raw,npc:npc.filter(x=>x.k===t.k),herD:herD[t.k],line:strip(R.raw).slice(Math.max(0,strip(R.raw).indexOf(t.raw)-200),strip(R.raw).indexOf(t.raw)+80),st:R.st})}}}
 begin()}
window.__ownCheck=check;
const st0=window.__bot.step;window.__bot.step=function(mode,n){for(let i=0;i<n;i++){begin();st0(mode,1);check()}return window.__res.length};
})();
