/* F-SAVE-SHAPE (sibling of f-origin-null-oldsave.js): old saves with WRONG-TYPE values ([] {} "" "7" where a person, list or number belongs) resume with
   0 page errors on Fold 755x1000 + iPad 1180x820; a whole save is untouched (its title row and its loaded state equal LIVE's).
   Saves are made by OLD (LIVE), origin tt: sổ 1 whole · sổ 2 maid "" emp {} kids {} name [] nightLog "7" staff {} · sổ 3 knw [] buoi "7" men {} lost {} ag "7" tb "7" thO "7" rcpL "7".
   usage: node dev/test/f-save-shape-oldsave.js <old.html (LIVE)> <new.html> */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const [OLD,NEW]=process.argv.slice(2);const ROOT=path.resolve(__dirname,'../..');const URL0='http://ctm.local/';
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''))};
async function page(b,html,W,H,store){const ctx=await b.newContext({viewport:{width:W,height:H},serviceWorkers:'block',reducedMotion:'reduce'});
 await ctx.route(URL0+'**',async r=>{const u=new URL(r.request().url());if(u.pathname==='/'||u.pathname==='/index.html')return r.fulfill({status:200,contentType:'text/html; charset=utf-8',body:fs.readFileSync(html)});
  if(/\.(webp|png|jpg|jpeg|mp3|ogg|mp4|webm)$/.test(u.pathname))return r.abort();const f=path.join(ROOT,decodeURIComponent(u.pathname));if(fs.existsSync(f)&&fs.statSync(f).isFile())return r.fulfill({status:200,body:fs.readFileSync(f)});r.fulfill({status:404,body:''})});
 await ctx.route(/^https?:\/\/(?!ctm\.local)/,r=>r.abort());
 if(store)await ctx.addInitScript(s=>{if(!sessionStorage.getItem('__seeded')){for(const k in s)localStorage.setItem(k,s[k]);sessionStorage.setItem('__seeded','1')}},store);
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.setDefaultTimeout(180000);
 await p.goto(URL0,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.__ctmBuilt===1&&typeof start==='function',null,{timeout:180000});await p.waitForTimeout(1500);return {p,ctx,errs}}
const rowOf=(p,n)=>p.evaluate(n=>{const b=document.querySelector(`#slots [data-load="${n}"]`);const s=b&&b.closest('.slot,.kslot');return s?s.innerText:null},n);
const stateOf=(p,n)=>p.evaluate(n=>{const d=loadSlot(n);if(!d)return null;quiet=true;try{kmReset()}catch(e){}deser(d);quiet=false;const o=ser().S;if(o.emp)delete o.emp.ea/* the Emperor's month picture is drawn at load in LIVE too (jbalcore) */;const j=JSON.stringify(o).replace(/\b1\d{12}\b/g,'0')/* clock stamps (rkT0 …) differ per page */;try{showTitle()}catch(e){}return j},n);
(async()=>{const b=await chromium.launch();
 const o=await page(b,OLD,755,1000,null);
 const store=await o.p.evaluate(()=>{const out={};for(const n of [1,2,3]){SLOT=n;window.__forceOrigin='tt';document.getElementById('title').hidden=true;start();Q.length=0;for(let i=0;i<2;i++){try{nextBuoi()}catch(e){}Q.length=0}quiet=false;save();
   const d=JSON.parse(slotGet(SK(n)));if(n===2)Object.assign(d.S,{maid:"",emp:{},kids:{},name:[],nightLog:"7",staff:{}});if(n===3)Object.assign(d.S,{knw:[],buoi:"7",men:{},lost:{},ag:"7",tb:"7",thO:"7",rcpL:"7"});if(n>1)slotPut(SK(n),JSON.stringify(d))}
  for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);out[k]=localStorage.getItem(k)}return out});
 ok(!o.errs.length,'OLD (LIVE) build: saves made',o.errs.slice(0,3));await o.ctx.close();
 for(const [W,H] of [[755,1000],[1180,820]]){
  const L=await page(b,OLD,W,H,store);const lrow=await rowOf(L.p,1);const lst=await stateOf(L.p,1);await L.ctx.close();
  const n=await page(b,NEW,W,H,store);const p=n.p;
  const t=await p.evaluate(()=>document.querySelectorAll('#slots [data-load]').length);ok(t===3,`${W}x${H} title shows 3 saved sổ`,t);
  ok((await rowOf(p,1))===lrow,`${W}x${H} sổ 1 (whole save): title row = LIVE`);const nst=await stateOf(p,1);if(process.env.DIFF){const A=JSON.parse(lst),B=JSON.parse(nst);console.log('DIFF keys',Object.keys(Object.assign({},A,B)).filter(k=>JSON.stringify(A[k])!==JSON.stringify(B[k])).map(k=>{const a=JSON.stringify(A[k]),b=JSON.stringify(B[k]);let i=0;while(i<a.length&&a[i]===b[i])i++;return k+' @'+i+': '+a.slice(Math.max(0,i-60),i+60)+' | '+b.slice(Math.max(0,i-60),i+60)}).join('\n'))}ok(nst===lst,`${W}x${H} sổ 1 (whole save): loaded state = LIVE (nothing repaired)`);
  for(const s of [1,2,3]){const e0=n.errs.length;const r=await p.evaluate(async s=>{document.querySelector(`#slots [data-load="${s}"]`).click();await new Promise(z=>setTimeout(z,800));Q.length=0;let wk=1;
    try{for(let i=0;i<3;i++){nextBuoi();Q.length=0;render()}}catch(e){wk=String(e)}const r={hidden:document.getElementById('title').hidden,orig:S.origin&&S.origin.k,court:!!S.court,kids:Array.isArray(S.kids),maid:!!(S.maid&&S.maid.name),emp:!!(S.emp&&Object.keys(S.emp).length>1),name:typeof S.name==='string',buoi:typeof S.buoi==='number',lists:['nightLog','staff','men','lost'].every(k=>S[k]==null||Array.isArray(S[k])),knw:!!(S.knw&&S.knw.I),wk};
    try{save()}catch(e){}r.ok=JSON.parse(slotGet(SK(s))).ok;try{showTitle()}catch(e){}return r},s);
   ok(r.hidden&&r.wk===1&&r.orig&&r.court&&r.kids&&r.maid&&r.emp&&r.name&&r.buoi&&r.lists&&r.knw&&r.ok===r.orig&&n.errs.length===e0,`${W}x${H} sổ ${s} resumes, 3 buổi, 0 page errors, every value well-shaped again`,r)}
  ok(!n.errs.length,`${W}x${H} NEW build: 0 page errors`,n.errs.slice(0,3));await n.ctx.close()}
 await b.close();const f=res.filter(x=>!x).length;console.log('RESULT',res.length-f,'/',res.length);process.exit(f?1:0)})().catch(e=>{console.error(e);process.exit(2)});
