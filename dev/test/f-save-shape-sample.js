/* F-SAVE-SHAPE sampler: which JSON shape does each top-level S key have in REAL saves?
   For each origin (tt dtq muoi cn nc td ch thd) × RUNS lives: start, save at buổi 0 / 6 / 30 / 90, record per key the shapes seen:
   a = array · o = non-empty object · e = empty object {} · s = string · n = number · b = boolean · null = null.
   usage: [RUNS=2] [CK=0,6,30,90] [ORIGS=tt,..] [GEN=1] [CHECK=1] node dev/test/f-save-shape-sample.js <index.html> <out.json>
   GEN=1 prints the SAVE_SHAPE table for j8 (n s b a; o = any object (may be empty); O = never empty, only OREC (person / record read unguarded); keys seen only as null are left out).
   CHECK=1 (guard): exit 1 if any real save shows a shape the page's SAVE_SHAPE refuses (a whole save would then lose a real value). */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const HTML=process.argv[2],OUT=process.argv[3];const ROOT=path.resolve(__dirname,'../..');const URL0='http://ctm.local/';
/* RV22: O (never empty) only for the records a reader opens unguarded; a sample can never prove another object is never {} (kc home: menW rkSeen) */
const OREC=['maid','emp','court','st','knw','rt','tp'];const ORIGS=(process.env.ORIGS||'tt,dtq,muoi,cn,nc,td,ch,thd').split(',');const RUNS=+(process.env.RUNS||2);const CK=(process.env.CK||"0,6,30,90").split(",").map(Number);
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block',reducedMotion:'reduce'});
 await ctx.route(URL0+'**',async r=>{const u=new URL(r.request().url());if(u.pathname==='/'||u.pathname==='/index.html')return r.fulfill({status:200,contentType:'text/html; charset=utf-8',body:fs.readFileSync(HTML)});
  if(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)$/.test(u.pathname))return r.abort();const f=path.join(ROOT,decodeURIComponent(u.pathname));if(fs.existsSync(f)&&fs.statSync(f).isFile())return r.fulfill({status:200,body:fs.readFileSync(f)});r.fulfill({status:404,body:''})});
 await ctx.route(/^https?:\/\/(?!ctm\.local)/,r=>r.abort());
 const p=await ctx.newPage();p.setDefaultTimeout(600000);
 await p.goto(URL0,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.__ctmBuilt===1&&typeof start==='function',null,{timeout:300000});await p.waitForTimeout(1500);
 const seen={};const add=(k,sh)=>{(seen[k]=seen[k]||{})[sh]=(seen[k][sh]||0)+1};
 for(const og of ORIGS)for(let r=0;r<RUNS;r++){
  const snaps=await p.evaluate(async([og,CK])=>{window.__forceOrigin=og;SLOT=1;document.getElementById('title').hidden=true;start();Q.length=0;const out=[];let done=0;
   for(const c of CK){while(done<c){try{nextBuoi()}catch(e){}Q.length=0;done++;if(S.dead)break}quiet=false;try{save()}catch(e){}const s=slotGet(SK(1));if(s)out.push(s);if(S.dead)break}return out},[og,CK]);
  for(const s of snaps){const S=JSON.parse(s).S;for(const k in S){const v=S[k];add(k,v===null?'null':Array.isArray(v)?'a':typeof v==='object'?(Object.keys(v).length?'o':'e'):typeof v==='string'?'s':typeof v==='number'?'n':typeof v==='boolean'?'b':typeof v)}}
  console.log(og,r,snaps.length)}
 const table=process.env.CHECK?await p.evaluate(()=>SAVE_SHAPE):null;await b.close();fs.writeFileSync(OUT,JSON.stringify(seen,null,1));console.log('keys',Object.keys(seen).length);
 if(process.env.GEN){const g={n:[],s:[],b:[],a:[],o:[],O:[]},skip=[];for(const k of Object.keys(seen).sort()){const t=Object.keys(seen[k]).filter(x=>x!=='null');
   if(!t.length){skip.push(k+'(null)');continue}if(t.every(x=>x==='o'||x==='e')){g[!t.includes('e')&&OREC.includes(k)?'O':'o'].push(k);continue}if(t.length>1){skip.push(k+'('+t.join('')+')');continue}g[t[0]].push(k)}
  console.log('SAVE_SHAPE '+Object.entries(g).map(([c,v])=>c+':"'+v.join(',')+'"').join(','));console.log('skipped '+skip.join(' '))}
 if(table){const ok={n:v=>v==='n',s:v=>v==='s',b:v=>v==='b',a:v=>v==='a',o:v=>v==='o'||v==='e',O:v=>v==='o'};const cls={};for(const c in table)for(const k of table[c].split(','))cls[k]=c;
  let bad=0,unl=[];for(const k in seen){if(!cls[k]){unl.push(k);continue}for(const sh in seen[k])if(sh!=='null'&&!ok[cls[k]](sh)){bad++;console.log('GUARD FAIL',k,'class',cls[k],'real shape',sh,'x'+seen[k][sh])}}
  console.log(`GUARD ${bad?'FAIL':'PASS'} · keys checked ${Object.keys(seen).length-unl.length} · unlisted (not checked) ${unl.length}${unl.length?': '+unl.join(','):''}`);if(bad)process.exit(1)}})().catch(e=>{console.error(e);process.exit(2)});
