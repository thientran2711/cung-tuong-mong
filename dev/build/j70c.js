/* ================= j70c: COMPOSED j70 ROUTES (ORDER THIN P6, owner OD 23/11 ~22:50Z; EVCAT §3 P6) =================
   Seeds (data J70SEEDS in j70sd.js, built from dev/handover/content/thin/j70seeds*.md by dev/build/j70sd_build.py; schema reports/thin.md «## API P6»):
   one seed = one more route of an existing method m (method × route × tell): its two tells (+ optional alternates), the place a tell is seen, the
   price / prep time / visibility tiers (numbers BAL.j70c, law 4), the accomplice, the real object (law 6c), her guard and her cut.
   At load every seed becomes ONE more entry of M70[m].R, so the whole j70 runtime plays it unchanged for every plotter (NPC→her, NPC→NPC,
   her→NPC, law 1): pickRoute70 (price, wit, accomplice), tells, detection, guard/cut, execution, aftermath.
   Law 2 ladder (owner OD 27/11 ~00:46Z): every plotter (her «Bày mưu» card and every NPC, law 1) chooses among ONE route per tier NHẸ · VỪA · NẶNG
   (ladder70 below); within a tier the routes NOT met in a past life come first (P0 jnorep, family "j70", key "<m>:<route>"), the old ones included.
   Tell wordings: a seed with alternates draws its two tells per plot (family "j70t", key "<m>:<route>:<i>", fresh-first) and keeps them (p.tv).
   The real object: the plot keeps {name, from, trace}; her people's report and the aftermath name where it really ends (S.j70.ob, personal list). */
(function(){
if(typeof M70==="undefined")return;
const J70C={};window.J70C_SEEDS=J70C;
const Bj=()=>BAL.j70c;
function tier(map,k,d){const T=Bj()[map];return T[k]!=null?T[k]:T[d]}/* law 4: an unknown tier falls back to a NAMED BAL tier, never a typed number */
/* every route (composed AND the hand-written ones of j70.js / jscent) names its tiers vk / nk / bk; vis / need / bac read BAL.j70c (law 4) */
function keyed(r,vk,nk,bk){for(const[f,k,map,d]of[["vis",vk,"vis","lo"],["need",nk,"need","s"],["bac",String(bk),"bac","0"]]){
  Object.defineProperty(r,f[0]+"k",{value:k,writable:true,configurable:true,enumerable:false});Object.defineProperty(r,f,{get(){return tier(map,this[f[0]+"k"],d)},configurable:true,enumerable:true})}return r}
function route(sd){return keyed({id:sd.id,n:sd.n,tl:(sd.tl||[]).slice(0,2),tlx:(sd.tlx||[]).slice(),pl:sd.pl||null,
 acc:sd.acc||undefined,win:sd.win?1:undefined,gd:sd.gd,st:sd.st,obj:sd.obj||null,opp:sd.opp||null,cs:1},sd.vis,sd.need,sd.bac)}
window.j70cKey=r=>{if(r&&typeof r.vis==="string")keyed(r,r.vis,r.need,r.bac);return r};
for(const m in M70)for(const r of M70[m].R)window.j70cKey(r);/* the hand-written routes */
/* law 2 NHẸ · VỪA · NẶNG (owner OD 27/11 ~00:46Z; replaces in place the old «every route offered, 2..3 cost points» equal-value rule, law 14):
   tier70 = how hidden the route is (Được, BAL.j70c.tier.vis); ton70 = its Tốn (tier.pts need + bac + acc); the converter dev/tools/j70tier keeps
   the Tốn of every route in the band of its tier (tier.cut), the test dev/test/j70-tier.js proves it for every live route. */
const TT=()=>Bj().tier;
function tier70(r){const i=TT().vis[r&&r.vk];return i==null?null:i}
function ton70(r){const P=TT().pts;return (P.need[r.nk]||0)+(P.bac[r.bk]||0)+(r.acc?P.acc:0)}
function tonTier70(r){const x=ton70(r);return TT().cut.filter(c=>x>=c).length}
/* ONE route per tier over the methods ms (her «Bày mưu» card: the act's methods; an NPC plotter: her one method — law 1, the same ladder;
   an item [m, routes] = that method's routes already narrowed by an outer wrapper, e.g. jscent's lò hương only when the target wears a scent):
   routes she cannot take are left out (a servant accomplice needs the target's staff; an NPC short of Bạc only while the twin hook is off),
   then per tier the routes NOT met in a past life first (P0 jnorep «j70», key «<m>:<route>»), one drawn at random; NHẸ first. */
function ladder70(a,t,ms){const by=[[],[],[]];const tw=typeof twinOn==="function"&&twinOn();
 for(const x of ms){const m=Array.isArray(x)?x[0]:x,R=Array.isArray(x)?x[1]:(M70[m]||{}).R;if(!R)continue;for(const r of (Bj().on?R:R.filter(y=>!y.cs))){if(r.acc==="tsv"&&!((t&&t.staff||[]).length))continue;
  if(a!==S&&r.bac&&(a.bac||0)<r.bac&&!tw)continue;const i=tier70(r);if(i==null||!by[i])continue;by[i].push({m,r,i})}}
 return by.map(L=>{if(!L.length)return null;const F=typeof nrFresh==="function"?nrFresh("j70",L,x=>x.m+":"+x.r.id):L;const P=F&&F.length?F:L;return P[Math.floor(Math.random()*P.length)]}).filter(Boolean)}
window.j70Ladder=ladder70;window.j70Tier=r=>({t:tier70(r),ton:ton70(r),tt:tonTier70(r)});
window.j70TwSuc=(r,rk)=>twinSuc(r.bac,rk,tier70(r));/* an NPC's twin (newPlot70 nb): the Sức band of the route's tier */
const keyOf=M=>{for(const k in M70)if(M70[k]===M)return k;return null};
/* every plotter picks among the ladder of her method (one route per tier, fresh-first across lives); p0 weighs the ≤3 by her wit as before */
if(typeof pickRoute70==="function"){const p0=pickRoute70;pickRoute70=function(a,t,M){try{const m=keyOf(M)||Object.keys(M70).find(k=>M70[k].k===M.k&&M70[k].n===M.n);if(m&&BAL.j70c){const L=ladder70(a,t,[[m,M.R]]);
  return L.length?p0.call(this,a,t,Object.assign({},M,{R:L.map(x=>x.r)})):null}}catch(e){console.error("j70c pick",e)}
 return p0.apply(this,arguments)}}
/* tell wording of a composed route: two of tl + tlx per plot, fresh-first (j70t) */
function tellPair(m,r){const A=r.tl.concat(r.tlx||[]);if(A.length<=2)return null;const idx=A.map((_,i)=>i);const fam="j70t";
 const one=L=>{const F=nrFresh(fam,L,i=>m+":"+r.id+":"+i);const i=nrPick(fam,F,x=>m+":"+r.id+":"+x);if(i!=null)nrMark(fam,m+":"+r.id+":"+i);return i};
 const a=one(idx);const b=one(idx.filter(i=>i!==a));return a==null||b==null?null:[a,b]}
if(typeof newPlot70==="function"){const n0=newPlot70;newPlot70=function(a,t,m,rid,mo,opt){const p=n0.apply(this,arguments);try{if(p&&!p.end){const M=M70[p.m];const r=M&&M.R.find(x=>x.id===p.r);
  if(r&&r.cs){if(r.tlx&&r.tlx.length)p.tv=tellPair(p.m,r)||undefined;if(r.obj){const z=j70();(z.ob=z.ob||[]).push({pl:p.id,r:r.id,name:r.obj.name,from:r.obj.from,trace:r.obj.trace,born:S.turn});if(z.ob.length>Bj().obKeep)z.ob.splice(0,z.ob.length-Bj().obKeep)}}}}catch(e){console.error("j70c plot",e)}return p}}
if(typeof tellOf70==="function"){const t0=tellOf70;tellOf70=function(p,i){try{if(p&&p.tv){const r=pr70(p);if(r&&r.cs){const A=r.tl.concat(r.tlx||[]);const s=A[p.tv[Math.min(i,1)]];
  if(s){const t=pt70(p);return s.replace(/nạn nhân/g,t?(t===S?"ngươi":t.name):"người khác")}}}}catch(e){}return t0.apply(this,arguments)}}
/* the real object ends somewhere (law 6c): once the plot is carried out / cut / trapped, where it is now is said to whoever knew of it */
if(typeof exec70==="function"){const x0=exec70;exec70=function(p,opp){const r=x0.apply(this,arguments);try{const o=p&&j70cObj(p.id);
  if(o&&p.end&&p.end!=="miss"&&(p.a==="me"||p.t==="me"||p.kn)){o.done=S.turn;log(`<i>${o.name} (${o.from}): ${o.trace}.</i>`)}}catch(e){}return r}}
/* register */
function j70cReg(sd){if(!sd||sd.type!=="route"||!sd.id||J70C[sd.id])return false;const M=M70[sd.m];if(!M||M.R.some(r=>r.id===sd.id))return false;
 J70C[sd.id]=sd;M.R.push(route(sd));return true}/* loaded right after j70.js (inner to every later wrapper: jptime's timed deed, j95b, jtruth); BAL is read lazily */
window.j70cReg=j70cReg;
try{const L=(typeof J70SEEDS!=="undefined"&&Array.isArray(J70SEEDS))?J70SEEDS:[];for(const sd of L)j70cReg(sd)}catch(e){console.error("j70c",e)}
/* the old counter keeps counting the hand-written routes only; composed ones apart (j70cCount) */
{const c0=window.j70Count;if(typeof c0==="function")window.j70Count=function(){const r=c0.apply(this,arguments);try{r.types-=Object.values(M70).reduce((a,M)=>a+M.R.filter(x=>x.cs).length,0)}catch(e){}return r}}
window.j70cCount=function(){const by={};for(const id in J70C){const m=J70C[id].m;by[m]=(by[m]||0)+1}return{routes:Object.keys(J70C).length,methods:by}};
/* the object's trace (law 6c): where the real thing of a composed route ends, for the aftermath / Tai mắt */
window.j70cObj=function(pid){try{const z=j70();return (z.ob||[]).find(o=>o.pl===pid)||null}catch(e){return null}};
})();
