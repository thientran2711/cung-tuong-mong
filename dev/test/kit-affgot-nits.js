/* kit-affgot-nits (K-AFFGOT-NITS, RV-180 nits on kk68-ringdup; kit keeper KK74 28/11; RV-192 law 11 widening KK75; laws 3 / 4 / 11):
   (a) a measured thiện cảm / oán change (affGot / oanGot, j9) that is capped / rescaled to 0 prints «không đổi», never «0» / «+0» / «−0» — ONE helper affTxt(d) (j9)
       for the WHOLE group of affGot / oanGot prints across dev/build (≈40 sites: j8 giveTo, j83 wkGive, j9 talk, jagacts3, jemoact, jfeel, jdis, jexam, jvisit …);
   (b) affGot AND oanGot measure, then RETHROW an error from inside fn (giveTo used to throw; both had swallowed it).
   node dev/test/kit-affgot-nits.js [dev/index.html]
   KMUT=1      → affTxt = the old «+0» printer → must FAIL.
   KMUT=static → the static scan reads the LIVE sources (git show origin/main:dev/build/<f>) → must FAIL (proves it catches the old balSg / «−» prints). */
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');const cp=require('child_process');
const U0=process.argv[2]||'dev/index.html';const URL='file://'+path.resolve(U0);const KMUT=process.env.KMUT==='1',KST=process.env.KMUT==='static';
const out=[];const ok=(c,m)=>out.push([!!c,m]);
/* ---- static group scan over dev/build/j*.js ----
   per file: collect the names that hold an affGot / oanGot result (`x=affGot(`, `x.d=oanGot(`, `x.push(affGot(`, `x=L.map(y=>affGot(`), then FAIL on
   (0) «thiện cảm ${d<0?"":"+"}${d}»  (1) balSg(affGot(…)) / balSg(oanGot(…))  (2) balSg(<name>) / balSg(<name>[i])  (3) <name><0?"−"+(-<name>):balSg(<name>)
   (4) a bare ${<name>} after «thiện cảm» / «oán …» / «quý …» (prints 0) */
const esc=s=>s.replace(/[.$]/g,'\\$&');
function scan(src,f,bad){const ids=new Set();let m;src=src.replace(/function affTxt\(d\)\{[^}]*\}/,'');/* the helper itself is the one allowed balSg(d) */
 const A=/([A-Za-z_$][\w$]*(?:\.[\w$]+)?)\s*=\s*(?:affGot|oanGot)\(/g;while((m=A.exec(src)))ids.add(m[1]);
 const P=/([A-Za-z_$][\w$]*)\.push\(\s*(?:affGot|oanGot)\(/g;while((m=P.exec(src)))ids.add(m[1]);
 const M=/([A-Za-z_$][\w$]*)\s*=\s*[\w$.()]+\.map\(\(?[\w$,]*\)?\s*=>\s*(?:affGot|oanGot)\(/g;while((m=M.exec(src)))ids.add(m[1]);
 const hit=(re,why)=>{let k;while((k=re.exec(src)))bad.push(`${f}: ${why} «${k[0].slice(0,60)}»`)};
 hit(/thiện cảm \$\{([\w.\[\]]+)<0\?"":"\+"\}\$\{\1\}/g,'+0 printer');
 hit(/balSg\(\s*(?:affGot|oanGot)\(/g,'balSg(affGot/oanGot(…))');
 for(const id of ids){const e=esc(id);
  hit(new RegExp(`balSg\\(\\s*${e}(?:\\[[^\\]]*\\])?\\s*\\)`,'g'),`balSg(${id})`);
  hit(new RegExp(`(?<![\\w$.])${e}\\s*<\\s*0\\s*\\?\\s*"−"\\s*\\+\\s*\\(\\s*-\\s*${e}\\s*\\)\\s*:\\s*balSg\\(\\s*${e}\\s*\\)`,'g'),`«−» ternary on ${id}`);
  hit(new RegExp(`(?:thiện cảm|[Tt]hiện cảm|oán(?: ngươi| ta| nàng)?|quý(?: ngươi| nàng)?) \\$\\{\\s*${e}\\s*\\}`,'g'),`bare \${${id}}`)}
 return ids.size}
{const D=path.join(__dirname,'..','build');const bad=[];let nIds=0,nF=0;
 const files=fs.readdirSync(D).filter(f=>/^j.*\.js$/.test(f));
 for(const f of files){let s;if(KST){try{s=cp.execSync(`git show origin/main:dev/build/${f}`,{cwd:path.join(__dirname,'..','..'),encoding:'utf8',stdio:['ignore','pipe','ignore'],maxBuffer:1<<28})}catch(e){continue}}else s=fs.readFileSync(path.join(D,f),'utf8');
  nF++;nIds+=scan(s,f,bad)}
 ok(!bad.length,`static${KST?' (LIVE origin/main sources)':''}: ${nF} files, ${nIds} affGot/oanGot result names; raw prints (balSg / «−» ternary / bare / +0) = ${bad.length}${bad.length?' · first: '+bad.slice(0,6).join(' | '):''}`)}
if(KST){let f=0;for(const [c,m] of out){console.log((c?'PASS ':'FAIL ')+m);if(!c)f++}console.log(`KIT-AFFGOT-NITS (KMUT=static): ${f?'FAIL '+(out.length-f)+'/'+out.length:'ALL OK '+out.length}`);process.exit(f?1:0)}
(async()=>{const b=await chromium.launch();
 for(const [W,H] of [[755,1000],[1180,820]]){
  const p=await (await b.newContext({viewport:{width:W,height:H}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  await p.route(/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/,r=>r.abort());
  await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&!!window.__ctmBuilt,null,{timeout:180000});await p.waitForTimeout(2500);
  await p.evaluate(()=>{localStorage.clear();SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0});await p.waitForTimeout(7000);
  const R=await p.evaluate(KMUT=>{const r={};if(KMUT)window.affTxt=d=>(d<0?"":"+")+d;
   r.t0=affTxt(0);r.tp=affTxt(3);r.tn=affTxt(-2);
   /* (b) rethrow after measuring — affGot and oanGot */
   const C=(liveRivals(true)||[]).filter(v=>v&&v!==S&&v.alive!==false&&!v.coop);const x=C[0],y=S;let thrown=null,moved=null;try{affGot(x,y,()=>{affAdd(x,y,5);throw new Error("probe")})}catch(e){thrown=e.message}moved=aff(x,y);r.thrown=thrown;r.moved=moved;
   let thO=null,dO=null;const o0=oan(x,y);try{dO=oanGot(x,y,()=>{oanAdd(x,y,4);throw new Error("probeO")})}catch(e){thO=e.message}r.thO=thO;r.oMoved=oan(x,y)-o0;
   /* (a) the real gift line when the rise is rescaled to 0 (relAdd held still) */
   const QS=C.filter(c=>c&&c!==S&&!c.queen);let q=QS[0]||C[1];/* RV-192: a recipient may hand the gift back (giveTo.out «back», random) — try the next one until she takes it, never a false FAIL */const k=Object.keys(IT).find(k=>IT[k]&&IT[k].pr>0&&!IT[k].h&&Array.isArray(IT[k].tg));
   S.inv=S.inv||[];S.inv.push({k});const ix=S.inv.length-1;const RA=window.relAdd,AP=window.ap,AA=window.affAdd,OA=window.oanAdd;let line="";
   try{window.relAdd=()=>{};window.ap=(o,d)=>{if(d&&"hh" in d)return;return AP(o,d)};for(let a=0;a<24;a++){q=QS[a%Math.max(1,QS.length)]||q;if(a){S.inv.push({k})}line=giveTo(S,q,S.inv.length-1)||"";if(giveTo.out==="take")break}}catch(e){line="ERR "+e.message}finally{window.relAdd=RA;window.ap=AP}
   r.line=line;r.q=q&&q.name;
   /* the same gift with the real rise: a signed number */
   let line2="";try{for(let a=0;a<24;a++){S.inv.push({k});line2=giveTo(S,q,S.inv.length-1)||"";if(giveTo.out==="take")break}}catch(e){line2="ERR "+e.message}r.line2=line2;
   /* pattern «Nàng quý ngươi ${balSg(d)}» (j9 topicOpts «Cảnh báo nàng», affAdd held still) */
   const v=C[0];try{window.affAdd=()=>{};const w=topicOpts(v).find(a=>a.n==="Cảnh báo nàng");r.warn=w?String(w.run()||""):"(no option)"}catch(e){r.warn="ERR "+e.message}finally{window.affAdd=AA}
   /* an outburst target for her (jemoact eaRival: her S.ro grudge; mockOK: rank at or below hers) */
   const X=C.find(c=>c!==S&&!c.queen&&typeof c.rank==="number");if(X){X.rank=Math.min(X.rank,S.rank);S.ro=S.ro||{};S.ro[X.id]=999}
   const res=o=>o&&Array.isArray(o.res)?o.res.join(" | "):String(o);
   /* pattern «thiện cảm ${d<0?"−"+(-d):balSg(d)}» (jemoact «cham», jfeel «treo»), affAdd held still */
   try{window.affAdd=()=>{};r.cham=res(window.eaDo(S,{k:"cham",n:"Châm chọc",fxPaid:1}))}catch(e){r.cham="ERR "+e.message}finally{window.affAdd=AA}
   try{window.affAdd=()=>{};r.treo=res(feelDo(S,{k:"treo",n:"Bày trò trêu người",fxPaid:1}))}catch(e){r.treo="ERR "+e.message}finally{window.affAdd=AA}
   /* pattern «oán ngươi ${balSg(dO)}» (jemoact «kexau»), oanAdd held still */
   try{window.oanAdd=()=>{};r.kexau=res(window.eaDo(S,{k:"kexau",n:"Kể xấu",fxPaid:1}))}catch(e){r.kexau="ERR "+e.message}finally{window.oanAdd=OA}
   /* the real «cham»: a signed number, the same sign style as balSg («-N») */
   try{r.cham2=res(window.eaDo(S,{k:"cham",n:"Châm chọc",fxPaid:1}))}catch(e){r.cham2="ERR "+e.message}
   r.X=X&&X.name;return r},KMUT);
  const tag=`${W}x${H}`;const zero=s=>/không đổi/.test(s)&&!/(?:\s|\+|−|-)0(?:[.\s,|)]|$)/.test(s);
  ok(R.t0==="không đổi",`${tag} affTxt(0) = «${R.t0}» (want «không đổi»)`);ok(R.tp==="+3"&&R.tn==="-2",`${tag} affTxt(3)/(-2) = «${R.tp}» «${R.tn}»`);
  ok(R.thrown==="probe",`${tag} affGot rethrows the error from fn after measuring («${R.thrown}»)`);
  ok(R.thO==="probeO"&&R.oMoved>0,`${tag} oanGot rethrows the error from fn after measuring («${R.thO}», oán moved ${R.oMoved})`);
  ok(/thiện cảm không đổi/.test(R.line)&&!/thiện cảm \+0/.test(R.line),`${tag} gift with the rise held at 0 → «${R.line.trim()}»`);
  ok(/thiện cảm (?:[+-]\d+|không đổi)\./.test(R.line2)&&!/thiện cảm \+0/.test(R.line2),`${tag} real gift → «${R.line2.trim()}»`);
  ok(/quý ngươi không đổi\./.test(R.warn)&&zero(R.warn),`${tag} j9 «Cảnh báo nàng» held at 0 → «${R.warn}»`);
  ok(/thiện cảm không đổi/.test(R.cham)&&zero(R.cham),`${tag} jemoact «cham» held at 0 → «${R.cham}»`);
  ok(/thiện cảm không đổi/.test(R.treo)&&zero(R.treo),`${tag} jfeel «treo» held at 0 → «${R.treo}»`);
  ok(/oán ngươi không đổi/.test(R.kexau)&&zero(R.kexau),`${tag} jemoact «kexau» (oanGot) held at 0 → «${R.kexau}»`);
  ok(/thiện cảm (?:-\d+|không đổi)/.test(R.cham2)&&!/thiện cảm −/.test(R.cham2),`${tag} real «cham» → «${R.cham2}» (one sign style, «-N»)`);
  ok(!errs.length,`${tag} page errors ${errs.length} ${errs.slice(0,2).join(' | ')}`);
  await p.close()}
 await b.close();let f=0;for(const [c,m] of out){console.log((c?'PASS ':'FAIL ')+m);if(!c)f++}
 console.log(`KIT-AFFGOT-NITS${KMUT?' (KMUT)':''}: ${f?'FAIL '+(out.length-f)+'/'+out.length:'ALL OK '+out.length}`);process.exit(f?1:0)})();
