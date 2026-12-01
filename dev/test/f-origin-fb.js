/* f-origin-fb — the COMMON NPC start comes from ONE table BAL.start.npc.def (law 4 ONE CORE; follow-up of review/f-origin, F-RV4 note b)
   node dev/test/f-origin-fb.js <this build index.html> [reference build index.html = review/f-origin, before this branch]
   1 source: j8 rstats and j1 newRival type no start number (no «N+R(», «R(N)-N», «loyal:N», «d("suc",N)», «?23:», «sung:N+») and read BAL.start.npc.def
   2 same game (START STAT fields Sắc Tài Tâm cơ Đức Danh Bạc Sức; th / hh / loyalty follow name-registry draws, F-RV4): with the same seeded Math.random, a fallback consort (no origin row: co-op guest path) and a newRival consort get EXACTLY the
     stats the reference build gives (the numbers moved, the values did not)
   3 MUTATE proof: changing BAL.start.npc.def moves the start of a new fallback consort / newRival (Sắc, Sức, Danh per rank, maid loyalty, Sủng, age)
   4 no page errors */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const A=path.resolve(process.argv[2]||'dev/index.html'),B=process.argv[3]?path.resolve(process.argv[3]):null;
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
const BD=path.join(path.dirname(A),'build');
const fnOf=(src,name)=>{const i=src.indexOf('function '+name+'(');let d=0,j=src.indexOf('{',i);for(let k=j;k<src.length;k++){if(src[k]==='{')d++;else if(src[k]==='}'){d--;if(!d)return src.slice(i,k+1)}}return ''};
const probe=async(file,mut)=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:755,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/\.(webp|png|jpg|mp3|ogg)$/,r=>r.abort());await p.goto('file://'+file,{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
 const r=await p.evaluate((mut)=>{localStorage.clear();SLOT=4;const t=document.getElementById('title');if(t)t.hidden=true;try{store.set(NL_KEY,{seed:424242,at:0})}catch(e){}window.__forceOrigin='thd';try{start()}finally{window.__forceOrigin=undefined}
  if(mut&&BAL.start.npc.def){const D=BAL.start.npc.def;D.sac=[99,99];D.suc=7;D.danhRk=30;D.loyal=[3,3];D.sung0=77;D.ageHi=20}
  const seed0=null;const seed=s=>{let x=s>>>0;Math.random=function(){x=(x+0x6D2B79F5)>>>0;let t=x;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}};
  const K=['age','sac','tai','tamco','duc','danh','bac','suc','th','hh','sung','rel','malice'];const row=v=>K.map(k=>v[k]).concat([v.maid&&v.maid.loyal]);
  const ag0=window.agGuest;window.agGuest=()=>true;/* the fallback path (co-op guest: no origin row) */const mr=Math.random;const out={fb:[],nr:[]};
  try{for(let i=0;i<8;i++){seed(1000+i);out.fb.push(row(rstats({id:9e5+i,name:'x'+i,rank:i%7,malice:30+i*5},i%7)))}
   for(let i=0;i<8;i++){seed(2000+i);out.nr.push(row(newRival(i%7,i===6)))}}finally{window.agGuest=ag0;Math.random=mr}
  return out},mut);await b.close();return {r,errs}};
(async()=>{
 const j8=fs.readFileSync(path.join(BD,'j8.js'),'utf8'),j1=fs.readFileSync(path.join(BD,'j1.js'),'utf8');const rs=fnOf(j8,'rstats'),nr=fnOf(j1,'newRival');
 const typed=(src)=>(src.match(/\d+\s*\+\s*R\(\d+\)|R\(\d+\)\s*-\s*\d+|loyal:\s*\d+\s*\+|d\("suc",\s*\d|\?\s*23\s*:|sung:\s*\d+\s*\+|d\("danh",\s*\d|d\("bac",\s*\d/g)||[]);
 ok(!typed(rs).length&&/BAL\.start\.npc\.def/.test(rs),'1 j8 rstats types no start number and reads BAL.start.npc.def',typed(rs));
 ok(!typed(nr).length&&/BAL\.start\.npc\.def/.test(nr),'1 j1 newRival types no start number and reads BAL.start.npc.def',typed(nr));
 const me=await probe(A,false);
 if(B){const ref=await probe(B,false);{const i=me.r.fb.findIndex((x,j)=>JSON.stringify(ST(x))!==JSON.stringify(ST(ref.r.fb[j])));ok(i<0,'2 fallback consorts: same stats as the reference build (same seeds)',i<0?undefined:{i,me:me.r.fb[i],ref:ref.r.fb[i]})}
  {const i=me.r.nr.findIndex((x,j)=>JSON.stringify(ST(x))!==JSON.stringify(ST(ref.r.nr[j])));ok(i<0,'2 newRival consorts: same stats as the reference build (same seeds)',i<0?undefined:{i,me:me.r.nr[i],ref:ref.r.nr[i]})}}
 else console.log('skip 2 (no reference build given)');
 const mu=await probe(A,true);const fb=mu.r.fb,nrr=mu.r.nr;/* row: age sac tai tamco duc danh bac suc th hh sung rel malice loyal */
 ok(fb.every(x=>x[1]===99&&x[7]===7&&x[13]===3),'3 MUTATE def.sac / suc / loyal → every new fallback consort follows',fb.map(x=>[x[1],x[7],x[13]]).slice(0,3));
 ok(fb.every((x,i)=>x[5]===BAL_DANH(i)),'3 MUTATE def.danhRk → Danh = danh + rank × danhRk',fb.map(x=>x[5]));
 ok(nrr.every((x,i)=>x[10]>=77+(i%7)*9&&x[0]>=18+((i%7)>=5||i===6?20:0)),'3 MUTATE def.sung0 / ageHi → newRival follows',nrr.map(x=>[x[10],x[0]]));
 ok(!me.errs.length&&!mu.errs.length,'4 no page errors',me.errs.concat(mu.errs).slice(0,3));
 const n=res.filter(x=>!x).length;console.log(n?`FAIL ${n}/${res.length}`:`PASS ${res.length}/${res.length}`);process.exit(n?1:0)})().catch(e=>{console.error(e);process.exit(1)});
/* test 2 compares the START STAT fields only (Sắc Tài Tâm cơ Đức Danh Bạc Sức = row 1..7): th / hh / maid loyalty come after nmNew / tmInstall draws whose count depends on the name registry, so they move between runs of the SAME build (F-RV4: 2/3 flaky) */
function ST(x){return x.slice(1,8)}
function BAL_DANH(i){return 8+(i%7)*30}
