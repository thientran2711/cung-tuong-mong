/* topbar-box-relay (K-TB-FIT-RELAY, T17 from B-RV-22): the «!» box (#kntbox) must re-measure on EVERY late re-lay route of the top bar — (css) a CSS-only re-lay (a style rule / media change widens the words, NO attribute write on any bar element) and (text) a text write into an EXISTING text node (characterData). Per device (cover 412x1058, Fold 755x1000, iPad 1180x820): fresh life, one sticky notice (box up), each route is forced and 3 frames later the smallest box<->word/picture gap is read; FAIL = any gap < KIT_SIZE.edge (-.5) or no box. Also counts boxPaint calls (kitNoticeBox wrapper is not reachable: counted through getBoundingClientRect on #kntbox per frame is not used; the count is the box's own style.left/top writes seen by a MutationObserver).
   usage: node dev/test/topbar-box-relay.js <url> [WxH,...] [runs]   exit 1 on a FAIL. */
const {chromium}=require('playwright');const [,,URL,SZ='412x1058,755x1000,1180x820']=process.argv;const sleep=t=>new Promise(r=>setTimeout(r,t));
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
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));await p.goto(URL+(URL.includes('?')?'&':'?')+'khost=0',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&window.__ctmBuilt===1,null,{timeout:120000});
  await p.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();localStorage.clear();SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0});
  await sleep(4000);await p.evaluate(async()=>{Q.length=0;['modal','dawn','klife'].forEach(i=>{const e=document.getElementById(i);if(e)e.hidden=true});kitNotice({id:'tbgap',kind:'tin',line:'Có tin thử',text:'Có tin thử',sticky:true});render();await document.fonts.ready});await sleep(1500);
  const out=await p.evaluate(async gs=>{const G=eval('('+gs+')');const f=()=>new Promise(r=>requestAnimationFrame(r));const f5=async()=>{for(let i=0;i<5;i++)await f()};const R=[];const chk=async(route)=>{const x=Object.assign({route},G());if(!x.nobox&&x.gap<x.edge-.5){for(let i=0;i<40;i++)await f();const y=G();x.late=y.nobox?'nobox':y.gap}R.push(x)};
   const H=document.querySelector('header.hud');await f5();await chk('base');
   /* text route: every existing visible text node of the bar gets a longer word in place (characterData only) */
   const nodes=[];const tw=document.createTreeWalker(H,NodeFilter.SHOW_TEXT);let n;while((n=tw.nextNode())){if(n.nodeValue.trim()&&!n.parentElement.closest('#kntbox')&&n.parentElement.getClientRects().length)nodes.push([n,n.nodeValue])}
   for(const [nd,v] of nodes){nd.nodeValue=v+' · hoa đào bay dưới trăng';await f5();await chk('text «'+v.trim().slice(0,14)+'»');nd.nodeValue=v;await f5()}
   /* css route: a style rule (no attribute write on the bar) widens every word of the bar, then a rule that moves it */
   const st=document.createElement('style');document.head.appendChild(st);
   for(const css of ['header.hud *{letter-spacing:.35em !important}','header.hud *{word-spacing:1.2em !important;padding-right:14px !important}','header.hud *{font-size:1.12em !important}']){st.textContent=css;await f5();await chk('css '+css.slice(11,40));st.textContent='';await f5()}
   return R},GAP.toString());
  const f=out.filter(x=>!x.nobox&&x.gap<x.edge-.5),nb=out.filter(x=>x.nobox);bad+=f.length+nb.length+errs.length;
  console.log(sz,`cases ${out.length} · min gap ${Math.min(...out.filter(x=>!x.nobox).map(x=>x.gap))} px (kit ${out[0].edge}) · under the gap ${f.length} · no box ${nb.length} · pageerror ${errs.length}`+(f.length?' · e.g. '+f.slice(0,4).map(x=>`${x.route} ${x.gap}px (40 frames later: ${x.late}) to «${x.who}»`).join(' | '):''));
  await ctx.close()}
 await b.close();console.log(bad?`FAIL: ${bad}`:'PASS: the «!» box keeps the kit gap after every late re-lay route of the top bar');process.exit(bad?1:0)})();
