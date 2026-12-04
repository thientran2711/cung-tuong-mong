/* topbar-box-gap (K-TB-FIT, Foreman B ticket 6 from B-RV-17: Fold top bar «sương sớm» read as cut by the «!» notice box; law 11 = every word of the bar).
   KIT §42.2 BOX #kntbox: its spot keeps the kit gap KIT_SIZE.edge from every word of header.hud, re-checked when the bar's words change and when the web font lands.
   Per device (Fold 755x1000, iPad 1180x820): a fresh life, one sticky notice (the box is up), the web font files HELD; every weather word of WX_BUOI × its 4 buổi is
   put in the bar (S.wx.n + render) and the smallest box↔word gap is read; then the font is released (display=swap widens the words) and every case is read again.
   FAIL = any gap < KIT_SIZE.edge (- .5 px). r2 (RV-15 REVIEW 9): the gap is read to every WORD and every PICTURE / DRAWN BOX of the bar (seal, portrait, icons, chips, ☰, framed rows), and Fold cover 412x1058 is in the default sizes.   usage: node dev/test/topbar-box-gap.js <url> [WxH,...]   exit 1 on a FAIL. Mutant: LIVE bc4a38e4 → gaps 3–6 px. */
const {chromium}=require('playwright');const [,,URL,SZ='755x1000,1180x820,412x1058']=process.argv;const sleep=t=>new Promise(r=>setTimeout(r,t));
const GAP=()=>{const H=document.querySelector('header.hud'),b=document.getElementById('kntbox');if(!H||!b||!b.getClientRects().length)return{nobox:1};const E=(typeof KIT_SIZE==='object'&&KIT_SIZE.edge)||12;
 const B=b.getBoundingClientRect();let min=1e9,who='';const see=(r,w)=>{if(r.width<1||r.height<1)return;const d=Math.max(B.left-r.right,r.left-B.right,B.top-r.bottom,r.top-B.bottom,0);if(d<min){min=d;who=w}};
 const tw=document.createTreeWalker(H,NodeFilter.SHOW_TEXT);let n;const rg=document.createRange();
 while((n=tw.nextNode())){if(!n.nodeValue.trim()||b.contains(n))continue;const pe=n.parentElement;if(!pe.getClientRects().length||getComputedStyle(pe).visibility==='hidden')continue;rg.selectNodeContents(n);
  for(const r of rg.getClientRects())see(r,'«'+n.nodeValue.trim().slice(0,24)+'»')}
 /* r2 (RV-15 REVIEW 9): every PICTURE and every DRAWN box of the bar counts too — seal, portrait, icons, chips, ☰, framed rows (border / fill / picture) */
 const al=c=>{const m=/rgba?\(([^)]+)\)/.exec(c||'');if(!m)return 0;const p=m[1].split(',');return p.length>3?+p[3]:1};
 for(const e of H.querySelectorAll('*')){if(e===b||b.contains(e)||e.contains(b)||!e.getClientRects().length)continue;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||+cs.opacity===0)continue;
  const pic=e.matches('img,svg,canvas,video');const fr=['Top','Right','Bottom','Left'].some(s=>parseFloat(cs['border'+s+'Width'])>0&&al(cs['border'+s+'Color'])>0)||al(cs.backgroundColor)>0||cs.backgroundImage!=='none';
  if(pic||fr)see(e.getBoundingClientRect(),e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(typeof e.className==='string'&&e.className?'.'+e.className.split(' ')[0]:''))}
 return{gap:Math.round(min*10)/10,who,edge:E}};
(async()=>{const b=await chromium.launch();let bad=0;
 for(const sz of SZ.split(',')){const [W,H]=sz.split('x').map(Number);const ctx=await b.newContext({viewport:{width:W,height:H},hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});
  let hold=true;await ctx.route(/fonts\.gstatic\.com/,async r=>{while(hold)await sleep(100);r.continue().catch(()=>{})});
  const p=await ctx.newPage();await p.goto(URL+(URL.includes('?')?'&':'?')+'khost=0',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&window.__ctmBuilt===1,null,{timeout:120000});
  await p.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();localStorage.clear();SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0});
  await sleep(4000);await p.evaluate(()=>{Q.length=0;['modal','dawn','klife'].forEach(i=>{const e=document.getElementById(i);if(e)e.hidden=true});kitNotice({id:'tbgap',kind:'tin',line:'Có tin thử',text:'Có tin thử',sticky:true});render()});
  const run=()=>p.evaluate(async gs=>{const G=eval('('+gs+')');const f2=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const out=[];
   for(const k of Object.keys(WX_BUOI))for(let bu=0;bu<4;bu++){S.buoi=bu;S.wx.b=k;S.wx.n='mưa';render();await f2();S.wx.n=WX_BUOI[k][bu][0];render();await f2();await f2();out.push(Object.assign({w:S.wx.n,bu},G()))}return out},GAP.toString());
  const pre=await run();hold=false;await p.waitForFunction(()=>document.fonts.status==='loaded',null,{timeout:60000}).catch(()=>{});await sleep(1500);const post=await run();
  for(const [tag,L] of [['font held',pre],['font landed',post]]){const nb=L.filter(x=>x.nobox).length,f=L.filter(x=>!x.nobox&&x.gap<x.edge-.5);bad+=f.length+nb;
   const g=L.filter(x=>!x.nobox).map(x=>x.gap);console.log(sz,tag,`cases ${L.length} · min gap ${Math.min(...g)} px (kit ${L[0].edge}) · under the gap ${f.length} · no box ${nb}`+(f.length?' · e.g. '+f.slice(0,3).map(x=>`«${x.w}» ${x.gap}px to «${x.who}»`).join(' | '):''))}
  await ctx.close()}
 await b.close();console.log(bad?`FAIL: ${bad}`:'PASS: the «!» box keeps the kit gap from every word, picture and drawn box of the top bar');process.exit(bad?1:0)})();
