/* D-RESULT-MEASURE A/B (from face-pace-ab2): the save hash leaves out the log text (S.logs, the .t text of S.hrec / S.news entries and, R2, the .end text of S.wwin.H world-window history), since a result-text job changes only that; every number, id and week in them still counts.
   D-FACE-PACE-3-R2 A/B (RV-D-46 (a) style: a face / result-text job must not move a live number). Two built roots, the same seed:
   Math.random, crypto, Date.now and performance.now seeded; a fresh life; each round: every rival × 4 places → placeHarms faces stringified
   (forces the ACT faces), every AOUT outcome text read with that rival as the card target (J78.cardV), rivalsBuoi, every queued card: all option
   faces stringified (x / risk / g / c / duoc / w …, getters included) and ONE option taken by a SEPARATE seeded picker (not Math.random, not always
   the first, so failure / NPC / judge roads run too), endTurn, the same again. Logged: every apply / ap / spAdd / ghenUp (who, args, her 8 stats
   after), every oanAdd / affAdd that landed, a whole-save hash + the RNG call count each round. PASS = both roots give the same log, hashes, count.
   Server: in-process (lib/face-pace-page.js), never a background python server.
   usage: node dev/test/face-pace-ab2.js <rootA> <rootB> [seeds=1,2,3,4,5] [rounds=240]   exit 1 on any difference */
const L=require('./lib/face-pace-page.js');const path=require('path');
const run=async(root,seed,rounds)=>{const {p,errs,close}=await L.open(path.resolve(root),{seed,noStart:1});
 const r=await p.evaluate(([seed,rounds,DK])=>{const DUMP=[];let s=seed*104729+7,cnt=0;const rnd=()=>{cnt++;s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  Math.random=rnd;let clk=1.7e12;Date.now=()=>(clk+=1000);try{crypto.getRandomValues=a=>{for(let i=0;i<a.length;i++)a[i]=Math.floor(rnd()*256);return a}}catch(e){}
  let KS=null;const TXT=(window.__abTxt||"logs").split(",");let pc=0;performance.now=()=>(pc+=5);const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;window.__bot=1;window.__nlInner=1;try{start()}finally{window.__nlInner=0}
  let ps=seed*7919+13;const pick=n=>{ps=(Math.imul(ps,1103515245)+12345)>>>0;return n?ps%n:0};/* the option picker: its own stream, never Math.random */
  const id=o=>o===S?"me":o&&(o.id!=null?String(o.id):o.sid!=null?"s"+o.sid:o.name)||"?";const log=[];const her=()=>["sung","danh","duc","tamco","sac","tai","suc","bac"].map(k=>Math.round((+S[k]||0)*1000)/1000).join(",");
  const J=v=>{try{return JSON.stringify(v)}catch(e){return "?"}};
  const wrap=(name,fmt)=>{const f0=window[name];if(typeof f0!=="function")return;window[name]=function(){const r=f0.apply(this,arguments);try{log.push(`${name} ${fmt(arguments)} | ${her()}`)}catch(e){}return r}};
  wrap("apply",a=>J(a[0]));wrap("ap",a=>id(a[0])+" "+J(a[1]));wrap("spAdd",a=>id(a[0])+" "+a[1]+" "+a[2]);wrap("ghenUp",a=>id(a[0])+" "+a[1]);
  const o0=oanAdd;oanAdd=function(x,y,n){let b=0;try{b=oan(x,y)}catch(e){}const r=o0.apply(this,arguments);let a=b;try{a=oan(x,y)}catch(e){}if(a!==b)log.push(`o ${id(x)}>${id(y)} ${Math.round((+n||0)*1000)/1000} ${Math.round((a-b)*1000)/1000}`);return r};
  const a0=affAdd;affAdd=function(x,y,n){if(AFF_DRY)return a0.apply(this,arguments);let b=0;try{b=aff(x,y)}catch(e){}const r=a0.apply(this,arguments);let a=b;try{a=aff(x,y)}catch(e){}if(a!==b)log.push(`a ${id(x)}>${id(y)} ${Math.round((+n||0)*1000)/1000} ${Math.round((a-b)*1000)/1000}`);return r};
  const H=[];const fnv=t=>{let h=0x811c9dc5;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(16)+":"+t.length};
  const FK=["x","risk","g","c","duoc","mat","kem","w","l","t","j67","win","fail","gain","cost","sub","tip"];let faces=0,answered=0;
  const face=o=>{if(!o||typeof o!=="object")return;for(const k of FK){try{const v=o[k];if(v!=null){String(Array.isArray(v)?v.join(" "):typeof v==="object"?J(v):v);faces++}}catch(e){}}};
  const force=()=>{let R=[];try{R=liveRivals(true).slice(0,6)}catch(e){}const pv=typeof J78==="object"?J78.cardV:null;
   for(const v of R){for(const k of ["vuon","home","r1","ngu"]){try{for(const h of placeHarms(v,k)||[])face(h)}catch(e){}}
    try{if(typeof J78==="object")J78.cardV=v;for(const k of Object.keys(AOUT)){const a=AOUT[k];if(Array.isArray(a))for(let i=0;i<a.length;i++){try{String(a[i]);faces++}catch(e){}}}}catch(e){}finally{if(typeof J78==="object")J78.cardV=pv}}};
  const ans=()=>{let k=0;while(Q.length&&k++<40){const q=Q.shift();const all=(q.opts||q.o||[]).filter(Boolean);all.forEach(face);const O=all.filter(x=>typeof x.go==="function"&&!x.dis&&!x.off);
    if(O.length){const c=O[pick(O.length)];answered++;try{c.go()}catch(e){log.push("E go "+e.message)}}}Q.length=0;if(S.mg)S.mg=null};
  for(let i=0;i<rounds&&!S.dead;i++){force();try{rivalsBuoi()}catch(e){log.push("E rb "+e.message)}ans();try{endTurn()}catch(e){log.push("E et "+e.message)}ans();
   let h="";try{const sv=ser();const strip=o=>{if(Array.isArray(o))return o.map(strip);if(o&&typeof o==="object"){const r={};for(const q in o)if(!TXT.includes(q))r[q]=strip(o[q]);return r}return o};const t=strip(sv);const S2=t&&t.S;if(S2&&S2.wwin&&Array.isArray(S2.wwin.H))S2.wwin.H=S2.wwin.H.map(e=>{if(!e||typeof e!=="object")return e;const c={...e};delete c.end;return c});/* R2: a world window's closing text (jworld worldEnd .end, a result line) */if(S2)for(const q of ["hrec","news"])if(Array.isArray(S2[q]))S2[q]=S2[q].map(e=>{if(!e||typeof e!=="object")return e;const c={...e};delete c.t;return c});h=fnv(JSON.stringify(t).replace(/"at":\d+/g,""));if(!KS)KS={};for(const q in t){const v=t[q];if(v&&typeof v==="object"&&!Array.isArray(v))for(const z in v)KS[q+"."+z]=(KS[q+"."+z]||[]).concat([fnv(JSON.stringify(v[z])||"")]);else KS[q]=(KS[q]||[]).concat([fnv(JSON.stringify(v)||"")])}}catch(e){h="ser:"+e.message}H.push(h+":"+cnt);if(DK.length){const sv2=ser();DUMP.push(DK.map(k=>JSON.stringify(sv2&&sv2.S&&sv2.S[k])||""))}}
  return {DUMP,KS,log,H,cnt,faces,answered,wk:typeof wk==="function"?wk():0,dead:!!S.dead}},[seed,rounds,(process.env.AB_DUMP||"").split(",").filter(Boolean)]);
 await close();return {...r,errs}};
const J2=v=>JSON.stringify(v);(async()=>{const [A,B]=process.argv.slice(2,4);const seeds=(process.argv[4]||"1,2,3,4,5").split(",").map(Number),rounds=+(process.argv[5]||240);let bad=0,tot=0;
 console.log("| seed | rounds run | week | logged calls | cards answered | faces forced | log equal | round hashes | RNG A / B | errors A/B |");console.log("|---|---|---|---|---|---|---|---|---|---|");
 for(const sd of seeds){const a=await run(A,sd,rounds),b=await run(B,sd,rounds);const le=a.log.join("\n")===b.log.join("\n");let he=0;for(let i=0;i<a.H.length;i++)if(a.H[i]===b.H[i])he++;
  const ok=le&&he===a.H.length&&a.H.length===b.H.length&&a.cnt===b.cnt;if(!ok)bad++;tot+=a.H.length;
  console.log(`| ${sd} | ${a.H.length}${a.dead?" (life ended)":""} | ${a.wk} | ${a.log.length} | ${a.answered} | ${a.faces} | ${le?"yes":"NO"} | ${he}/${a.H.length} | ${a.cnt} / ${b.cnt} | ${a.errs.length}/${b.errs.length} |`);
  if(!le){const al=a.log,bl=b.log;for(let i=0;i<Math.max(al.length,bl.length);i++)if(al[i]!==bl[i]){console.log(`first diff #${i}: A «${al[i]}» B «${bl[i]}»`);break}}
  if(he!==a.H.length){const dk=Object.keys(a.KS||{}).filter(q=>J2(a.KS[q])!==J2((b.KS||{})[q]));console.log('save keys differing:',dk.join(' '))}
  if(a.DUMP.length){const DK=process.env.AB_DUMP.split(',');for(let i=0;i<a.DUMP.length;i++){const d=DK.filter((k,j)=>a.DUMP[i][j]!==(b.DUMP[i]||[])[j]);if(d.length){for(const k of d){const j=DK.indexOf(k);const dd=[];const walk=(x,y,pp)=>{if(dd.length>12)return;if(J2(x)===J2(y))return;if(x&&y&&typeof x==='object'&&typeof y==='object'){for(const q of new Set([...Object.keys(x),...Object.keys(y)]))walk(x[q],y[q],pp+'.'+q)}else dd.push(pp+': A '+J2(x)+' | B '+J2(y))};walk(JSON.parse(a.DUMP[i][j]||'null'),JSON.parse(b.DUMP[i][j]||'null'),'S.'+k);console.log(`dump first diff round ${i+1}:`);dd.forEach(l=>console.log('  '+l.slice(0,400)))}break}}}
  if(a.errs.length||b.errs.length)console.log("page errors:",a.errs.slice(0,3),b.errs.slice(0,3))}
 console.log(`total rounds ${tot}`);console.log(bad?`FAIL ${bad}`:"PASS: live numbers byte-same");process.exit(bad?1:0)})();
