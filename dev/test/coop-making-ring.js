/* COOP-MAKING-RING (test-only, Foreman B c3 ruling 02/12: thin-g week-3 stall = lb1-42 ring-all × W8). node dev/test/coop-making-ring.js <index.html with jhcring> [old lib]
   The Hậu cung tab's person picker (jhcring hcOpen → kitRing.cur.hc, a .kscn.kring layer) is a TAB VIEW: «Sẵn sàng» stays live under it. The coop bot waits that read
   «a .kscn on screen» (lib/coop-clear.js SCN = the bot's own step waits; MAKING = lifeWait «still making her life») must NOT wait on it; every other scene still counts.
   1 the picker really opens on the Hậu cung tab (kitRing.cur.hc set, .kscn.kring on screen, #next live)
   2 OLD lib (LIVE 6c72039e): MAKING / SCN = true under the picker (the 6-min lifeWait per press)   ← the fault, shown
   3 NEW lib: MAKING = false and SCN = false under the picker; no kscn leak counted for it
   4 control: a real scene layer (.kscn, not the picker) → NEW MAKING / SCN = true (nothing else changed) */
const {chromium}=require('playwright');const path=require('path'),fs=require('fs'),cp=require('child_process');
const A=process.argv[2],OLDLIB=process.argv[3]||'';const U=x=>'file://'+path.resolve(x);
const res=[];const ok=(c,m,x)=>{res.push(!!c);console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x).slice(0,600):''))};
const NEW=require('./lib/coop-clear.js');
const oldSrc=OLDLIB?fs.readFileSync(OLDLIB,'utf8'):cp.execSync('git show 6c72039e:dev/test/lib/coop-clear.js',{cwd:path.join(__dirname,'..','..')}).toString();
const OLD={};{const f=path.join(__dirname,'lib','.coop-clear-old.tmp.js');fs.writeFileSync(f,oldSrc);try{Object.assign(OLD,require(f))}finally{fs.unlinkSync(f)}}/* the old lib needs its own relative requires: loaded from lib/, file removed at once */
const SCNsrc=s=>{const m=s.match(/const SCN=\(\)=>\{[\s\S]*?\};\n/);return m?'('+m[0].replace('const SCN=','').replace(/;\n$/,'')+')()':''};
(async()=>{const b=await chromium.launch();const errs=[];
 for(const [w,h] of [[755,1000],[1180,820]]){const ctx=await b.newContext({viewport:{width:w,height:h},serviceWorkers:'block'});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  await p.goto(U(A),{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof HCR!=='undefined',null,{timeout:0});await p.waitForTimeout(1500);
  await p.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{localStorage.clear()}catch(e){}SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0;Q.length=0;document.getElementById('modal').hidden=true});
  const dev=w+'x'+h;let up=false;
  for(let i=0;i<40&&!up;i++){up=await p.evaluate(()=>{try{Q.length=0;const m=document.getElementById('modal');m.hidden=true;
    const t=[...document.querySelectorAll('button,[data-tab]')].find(x=>/Hậu cung/.test(x.textContent||'')&&x.offsetParent!==null);if(t&&!(kitRing.cur&&kitRing.cur.hc))t.click();
    if(!(kitRing.cur&&kitRing.cur.hc))HCR.after();return !!(kitRing.cur&&kitRing.cur.hc&&kitRing.cur.L&&kitRing.cur.L.getClientRects().length)}catch(e){return false}});if(!up)await p.waitForTimeout(500)}
  const st=await p.evaluate(()=>{const n=document.getElementById('next');return{hc:kitRing.cur&&kitRing.cur.hc,cls:kitRing.cur&&kitRing.cur.L&&kitRing.cur.L.className,kscnOn:document.body.classList.contains('kscn-on'),next:n?{dis:!!n.disabled,txt:(n.textContent||'').trim().slice(0,20)}:null}});
  ok(up&&/kscn/.test(st.cls||''),dev+' 1 Hậu cung picker open (kitRing.cur.hc, .kscn.kring), #next under it',st);
  const ev=async(fn)=>p.evaluate(fn).catch(e=>'ERR '+e.message);
  const oS=SCNsrc(oldSrc),nS=SCNsrc(fs.readFileSync(path.join(__dirname,'lib','coop-clear.js'),'utf8'));
  const o={making:await ev(OLD.MAKING),scn:await p.evaluate(oS).catch(e=>'ERR')};
  await p.evaluate(()=>{window.__kscnLeak=null});
  const n={making:await ev(NEW.MAKING),scn:await p.evaluate(nS).catch(e=>'ERR'),leak:await p.evaluate(()=>window.__kscnLeak)};
  ok(o.making===true||o.scn===true,dev+' 2 OLD lib waits under the picker (the fault)',o);
  ok(n.making===false&&n.scn===false&&!n.leak,dev+' 3 NEW lib: not «making», not «a scene covers the game», no leak counted',n);
  await p.evaluate(()=>{const d=document.createElement('div');d.className='kscn';d.id='fakescn';document.body.appendChild(d);document.body.classList.add('kscn-on')});
  const c={making:await ev(NEW.MAKING),scn:await p.evaluate(nS).catch(e=>'ERR')};
  ok(c.making===true&&c.scn===true,dev+' 4 control: any other scene layer still counts (NEW)',c);
  await ctx.close()}
 ok(errs.length===0,'5 no page errors',errs.slice(0,4));
 await b.close();const f=res.filter(x=>!x).length;console.log(f?f+' FAIL':'ALL PASS ('+res.length+')');process.exit(f?1:0)})();
