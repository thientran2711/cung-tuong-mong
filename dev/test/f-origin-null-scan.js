/* F-ORIGIN-NULL family scan: which save fields, when missing / null in an OLD save, crash the resume («Tiếp tục kiếp này»)?
   One built page (Fold 755x1000): a life is made and saved; then for every top-level key of the save's S (and d.ok) two variants —
   key deleted, key = null — are loaded through the real title button path (loadSlot + the #slots data-load click) and played 3 buổi.
   A variant FAILS when anything throws (page error, console.error, or a throw out of the taps). Control: the unmodified save, 3 runs.
   usage: [ORIG=<origin key>] node dev/test/f-origin-null-scan.js <index.html> [out.json] [--keys k1,k2]   exit 1 if any variant fails
   F-SAVE-SHAPE: SHAPES=1 adds the wrong-type variants [] / {} / "" / "7" (digits as a string) for every key (RV22 found 25 [] {} "" crashes).
   RV22: a field read only on some roads (S.logs: rtCards on the tt road) hides from one random life — run it once per origin (ORIG=tt … thd). */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const HTML=process.argv[2],OUT=process.argv[3]&&!process.argv[3].startsWith('--')?process.argv[3]:null;const KI=process.argv.indexOf('--keys');const ONLY=KI>0?process.argv[KI+1].split(','):null;
const ROOT=path.resolve(__dirname,'../..');const URL0='http://ctm.local/';
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block',reducedMotion:'reduce'});
 await ctx.route(URL0+'**',async r=>{const u=new URL(r.request().url());if(u.pathname==='/'||u.pathname==='/index.html')return r.fulfill({status:200,contentType:'text/html; charset=utf-8',body:fs.readFileSync(HTML)});
  if(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)$/.test(u.pathname))return r.abort();const f=path.join(ROOT,decodeURIComponent(u.pathname));if(fs.existsSync(f)&&fs.statSync(f).isFile())return r.fulfill({status:200,body:fs.readFileSync(f)});r.fulfill({status:404,body:''})});
 await ctx.route(/^https?:\/\/(?!ctm\.local)/,r=>r.abort());
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('pageerror: '+(process.env.STACK?String(e.stack).slice(0,600):e.message.slice(0,160))));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text().slice(0,160))});p.setDefaultTimeout(300000);
 await p.goto(URL0,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.__ctmBuilt===1&&typeof start==='function',null,{timeout:300000});await p.waitForTimeout(1500);
 const keys=await p.evaluate((OG)=>{if(OG)window.__forceOrigin=OG;SLOT=1;document.getElementById('title').hidden=true;start();Q.length=0;for(let i=0;i<3;i++){try{nextBuoi()}catch(e){}Q.length=0}quiet=false;save();
  window.__base=slotGet(SK(1));return Object.keys(JSON.parse(window.__base).S)},process.env.ORIG||'');
 errs.length=0;
 const run=async(label,mut)=>{errs.length=0;const r=await p.evaluate(async([mut])=>{const thrown=[];const d=JSON.parse(window.__base);try{(new Function('d',mut))(d)}catch(e){return{skip:String(e)}}
   slotPut(SK(1),JSON.stringify(d));try{showTitle()}catch(e){thrown.push('showTitle: '+e.message)}
   const btn=document.querySelector('#slots [data-load="1"]');if(!btn)return{thrown:thrown.concat(['no «Tiếp tục» button (slot read as empty)'])};
   try{btn.click()}catch(e){thrown.push('load: '+e.message)}await new Promise(z=>setTimeout(z,300));
   for(let i=0;i<3;i++){try{Q.length=0;nextBuoi();Q.length=0;render()}catch(e){thrown.push('buoi: '+e.message.slice(0,160));break}}await new Promise(z=>setTimeout(z,200));
   return{thrown}},[mut]);
  const bad=(r.thrown||[]).concat(errs.splice(0)).filter(e=>!/Failed to load resource/.test(e))/* pictures are not served here */;return{label,skip:r.skip,bad}};
 const res=[];for(let i=0;i<3;i++)res.push(await run('control '+i,''));
 const K=ONLY||keys;
 for(const k of ['ok'].concat(K)){const tgt=k==='ok'?'d':'d.S';
  res.push(await run(k+' deleted',`delete ${tgt}[${JSON.stringify(k)}]`));res.push(await run(k+' = null',`${tgt}[${JSON.stringify(k)}]=null`));
  if(process.env.SHAPES)for(const [nm,v] of [['[]','[]'],['{}','{}'],['""','""'],['"7"','"7"']])res.push(await run(k+' = '+nm,`${tgt}[${JSON.stringify(k)}]=${v}`))}
 res.push(await run('ok unknown','d.ok="zz_unknown"'));
 await b.close();const fails=res.filter(x=>!x.skip&&x.bad.length);
 for(const f of fails)console.log('FAIL',f.label,'::',f.bad.slice(0,2).join(' | '));
 if(OUT)fs.writeFileSync(OUT,JSON.stringify(res,null,1));
 const ctl=res.filter(x=>x.label.startsWith('control')&&x.bad.length);
 console.log(`variants ${res.length} · control fails ${ctl.length} · fails ${fails.length}`);process.exit(fails.length?1:0)})().catch(e=>{console.error(e);process.exit(2)});
