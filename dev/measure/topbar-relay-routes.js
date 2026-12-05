/* topbar-relay-routes (K-TB-FIT-RELAY, LUẬT SỬA CẢ NHÓM): lists EVERY route that can re-lay the top bar (header.hud) and whether the «!» box (#kntbox) notices it.
   STATIC part: greps dev/build/j*.js (not all.js) for code that writes into the bar (hud / hud2 / hud-mood / kseal-hud / k3 bar parts) and prints file:count per write kind.
   DYNAMIC part (per device): a fresh life + one sticky notice; for each route the bar is really re-laid (a word grows 2x) and the number of reads of #kntbox's rect in the next 6 frames
   is counted (a box paint that reaches the spot check reads it): >0 = observed, 0 = NOT observed. Run the same script on LIVE (r5) and on the branch (r6) for the before/after table.
   usage: node dev/measure/topbar-relay-routes.js <url> [WxH,...]   (exit 0 always; the table is the result; exit 1 if a route is NOT observed and ARG --strict) */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const [,,URL,SZ='412x1058,755x1000,1180x820',STRICT]=process.argv;const sleep=t=>new Promise(r=>setTimeout(r,t));
const BD=path.join(__dirname,'..','build');const kinds={'classList/className':/(hud|hud2|hud-mood|kseal-hud)[^;\n]{0,80}(classList\.(add|remove|toggle)|className\s*=)/,'style write':/(hud|hud2|hud-mood|kseal-hud)[^;\n]{0,80}\.style\.[a-zA-Z]+\s*=/,'hidden':/(hud|hud2|hud-mood)[^;\n]{0,60}\.hidden\s*=/,'text (textContent/innerHTML/nodeValue)':/(hud|hud2|hud-mood|kseal-hud|k3wx|k3tt)[^;\n]{0,80}(textContent|innerHTML|nodeValue)\s*=/,'node add/remove':/(hud|hud2)[^;\n]{0,60}(appendChild|insertBefore|insertAdjacentHTML|\.remove\(\))/,'media/CSS rule (@media / html.kv)':/@media[^{]{0,80}hud|hud[^{]{0,80}@media/};
console.log('STATIC: bar write sites in dev/build/j*.js');for(const [k,re] of Object.entries(kinds)){const hit={};for(const f of fs.readdirSync(BD)){if(!/^j.*\.js$/.test(f)||f==='all.js')continue;const n=fs.readFileSync(path.join(BD,f),'utf8').split('\n').filter(l=>re.test(l)).length;if(n)hit[f]=n}console.log(' ',k.padEnd(42),Object.entries(hit).map(([f,n])=>f+':'+n).join(' ')||'-')}
const src=fs.readFileSync(path.join(BD,'jnotice.js'),'utf8');console.log('  listeners in jnotice.js of THIS working tree (branch; LIVE r5 lacks characterData + ResizeObserver):','font loadingdone',/fonts\.addEventListener\("loadingdone"/.test(src),'· window resize',/addEventListener\("resize"/.test(src),'· picture load (capture on bar)',/addEventListener\("load"/.test(src),'· characterData',/characterData:true/.test(src),'· ResizeObserver',/new ResizeObserver/.test(src));
(async()=>{const b=await chromium.launch();let miss=0;
 for(const sz of SZ.split(',')){const [W,H]=sz.split('x').map(Number);const ctx=await b.newContext({viewport:{width:W,height:H},hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});const p=await ctx.newPage();
  await p.goto(URL+(URL.includes('?')?'&':'?')+'khost=0',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&window.__ctmBuilt===1,null,{timeout:120000});
  await p.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();localStorage.clear();SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0});await sleep(4000);
  await p.evaluate(async()=>{Q.length=0;kitNotice({id:'rt',kind:'tin',line:'t',text:'t',sticky:true});render();await document.fonts.ready});await sleep(1500);
  const R=await p.evaluate(async()=>{const f=()=>new Promise(r=>requestAnimationFrame(r));const fs=async()=>{for(let i=0;i<6;i++)await f()};const hud=document.querySelector('header.hud');let n=0;const o=Element.prototype.getBoundingClientRect;Element.prototype.getBoundingClientRect=function(){if(this.id==='kntbox')n++;return o.call(this)};
   const st=document.createElement('style');st.textContent='.rtbig{font-size:2em !important}';document.head.appendChild(st);
   const word=()=>{const tw=document.createTreeWalker(hud,NodeFilter.SHOW_TEXT);let t;while((t=tw.nextNode()))if(t.nodeValue.trim()&&!t.parentElement.closest('#kntbox')&&t.parentElement.getClientRects().length)return t};
   const out=[];const probe=async(name,go,undo)=>{await fs();n=0;go();await fs();out.push([name,n]);undo();await fs()};
   let t=word(),e=t.parentElement;
   await probe('class write',()=>e.classList.add('rtbig'),()=>e.classList.remove('rtbig'));
   await probe('style write',()=>{e.style.fontSize='2em'},()=>{e.style.fontSize=''});
   await probe('hidden toggle',()=>{e.hidden=true;},()=>{e.hidden=false});
   await probe('node add',()=>{const s=document.createElement('span');s.id='rtadd';s.textContent='thêm chữ dài dài';hud.appendChild(s)},()=>{const s=document.getElementById('rtadd');if(s)s.remove()});
   const v=t.nodeValue;await probe('text write (characterData)',()=>{t.nodeValue=v+' · hoa đào bay dưới trăng'},()=>{t.nodeValue=v});
   const s2=document.createElement('style');document.head.appendChild(s2);await probe('CSS-only re-lay (style rule)',()=>{s2.textContent='header.hud *{letter-spacing:.35em !important}'},()=>{s2.textContent=''});
   await probe('window resize event',()=>{dispatchEvent(new Event('resize'))},()=>{});
   Element.prototype.getBoundingClientRect=o;return out});
  console.log('DYNAMIC',sz,R.map(([k,c])=>`${k}: ${c>0?'observed ('+c+' reads)':'NOT observed'}`).join(' | '));miss+=R.filter(x=>x[1]===0).length;await ctx.close()}
 await b.close();console.log('routes NOT observed:',miss);process.exit(STRICT==='--strict'&&miss?1:0)})();
