/* F-ONECORE-6 (law 4): RANKS + BANDS + ORIGINS live in BAL.tbl (jbal.js). Proof that the title / resume path still works with saves made by an OLDER build:
   saves are made in OLD (a normal life in sổ 1, lives whose rank is NaN in sổ 2 and sổ 3 (rank 5 before; sổ 3 also has no S.origin and an origin key that resolves to nothing — F-RV21 case, LIVE repairs it to rank 0) — the FLIGHT B repair path, read by the boot title before the rulebook), then NEW boots
   on Fold 755x1000 and iPad 1180x820 with that storage: 0 page errors, the title slot list equals the one BASE (the same source before this move)
   draws from the same storage (and the same taps give it no page error BASE lacks: an unknown origin key throws «null reading k» on resume in LIVE / BASE too), «Tiếp tục kiếp này» resumes sổ 1 and sổ 2 (rank word shown, BANDS / RANKS read), a week passes.
   usage: node dev/test/f-onecore-6-oldsave.js <old.html> <base.html> <new.html> */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const [OLD,BASEH,NEW]=process.argv.slice(2);const ROOT=path.resolve(__dirname,'../..');const URL0='http://ctm.local/';
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
async function page(b,html,W,H,store){const ctx=await b.newContext({viewport:{width:W,height:H},serviceWorkers:'block',reducedMotion:'reduce'});
 await ctx.route(URL0+'**',async r=>{const u=new URL(r.request().url());if(u.pathname==='/'||u.pathname==='/index.html')return r.fulfill({status:200,contentType:'text/html; charset=utf-8',body:fs.readFileSync(html)});
  if(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)$/.test(u.pathname))return r.abort();const f=path.join(ROOT,decodeURIComponent(u.pathname));if(fs.existsSync(f)&&fs.statSync(f).isFile())return r.fulfill({status:200,body:fs.readFileSync(f)});r.fulfill({status:404,body:''})});
 await ctx.route(/^https?:\/\/(?!ctm\.local)/,r=>r.abort());
 if(store)await ctx.addInitScript(s=>{if(!sessionStorage.getItem('__seeded')){for(const k in s)localStorage.setItem(k,s[k]);sessionStorage.setItem('__seeded','1')}},store);
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(180000);
 await p.goto(URL0,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.__ctmBuilt===1&&typeof start==='function',null,{timeout:180000});await p.waitForTimeout(1500);return {p,ctx,errs}}
const resumeAll=async(p,W,H,check)=>{const out=[];for(const s of [1,2,3]){const r=await p.evaluate(async s=>{const d=loadSlot(s);if(!d)return{err:'no save '+s};document.querySelector(`#slots [data-load="${s}"]`).click();await new Promise(z=>setTimeout(z,800));
    Q.length=0;const rk=typeof rkName==='function'?rkName(S):'';let wk=0;try{for(let i=0;i<3;i++){nextBuoi();Q.length=0}wk=1}catch(e){wk=String(e)}
    const bands=BANDS===BAL.tbl.BANDS&&RANKS===BAL.tbl.RANKS&&ORIGINS===BAL.tbl.ORIGINS&&BANDS[2][2].indexOf('lygian')>=0&&BANDS[3][2].indexOf('slowpoison')>=0;
    const r={name:S.name,rank:S.rank,orig:S.origin&&S.origin.k,rk,wk,bands,hidden:document.getElementById('title').hidden};try{save()}catch(e){}try{showTitle()}catch(e){r.title=String(e)}return r},s);
   if(check)ok(!r.err&&r.hidden&&r.wk===1&&r.bands&&typeof r.rank==='number'&&r.rk,`${W}x${H} sổ ${s} resumes, a week of buổi passes, BANDS/RANKS/ORIGINS = BAL.tbl`,r)}};
(async()=>{const b=await chromium.launch();
 /* 1. OLD build makes three saves */
 const o=await page(b,OLD,755,1000,null);
 const store=await o.p.evaluate(()=>{const out={};for(const n of [1,2,3]){SLOT=n;document.getElementById('title').hidden=true;start();Q.length=0;
   if(n===3)S.rank=5;for(let i=0;i<2;i++){try{nextBuoi()}catch(e){}Q.length=0}quiet=false;save();if(n>=2){const d=JSON.parse(slotGet(SK(n)));d.S.rank=null;if(n===3){d.ok='zz_unknown';delete d.S.origin}slotPut(SK(n),JSON.stringify(d))}}
  for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);out[k]=localStorage.getItem(k)}return out});
 ok(!o.errs.length,'OLD build: saves made, no page errors',o.errs.slice(0,3));await o.ctx.close();
 for(const [W,H] of [[755,1000],[1180,820]]){
  const base=await page(b,BASEH,W,H,store);const bt=await base.p.evaluate(()=>document.getElementById('slots').innerText+'\n#'+document.getElementById('slots').innerHTML);await resumeAll(base.p,W,H,false);const berr=base.errs.slice();await base.ctx.close();
  const n=await page(b,NEW,W,H,store);const p=n.p;
  const t=await p.evaluate(()=>({vis:!document.getElementById('title').hidden,txt:document.getElementById('slots').innerText+'\n#'+document.getElementById('slots').innerHTML,load:document.querySelectorAll('#slots [data-load]').length}));
  ok(t.vis&&t.load===3,`${W}x${H} title shows 3 saved sổ`,t.load);ok(t.txt===bt,`${W}x${H} title slot list = BASE (text + HTML)`,t.txt===bt?undefined:[t.txt,bt]);
  await resumeAll(p,W,H,true);
  const extra=n.errs.filter(e=>!berr.includes(e));ok(!extra.length,`${W}x${H} NEW build: no page error that BASE does not have on the same saves and taps (NEW ${n.errs.length}, BASE ${berr.length})`,extra.slice(0,3).concat(n.errs.length?['all: '+n.errs.slice(0,2).join(' | ')]:[]));await n.ctx.close()}
 await b.close();const f=res.filter(x=>!x).length;console.log('RESULT',res.length-f,'/',res.length);process.exit(f?1:0)})().catch(e=>{console.error(e);process.exit(2)});
