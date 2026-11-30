/* act-card3 «???» FAMILY SCAN (law 11; OWNER OD 29/11 ~19:34Z «never «???» (unknown = role word)»; MAIN 208 job act-card3 (4) + KIT GAP kitNameTag(S.emp) empty plate).
   STATIC: every source line in dev/build/j*.js that PRINTS a literal «???» (a string that is shown, not a comment / a sentinel compare / the old-save scrubber).
   LIVE: boot a life, meet nobody by name, render every bottom tab + Hậu cung, then read the visible text of the page for «???»; the kit name producers
   for a stranger (kitName, kitNameTag, j59tagHTML, k61Mask, kszRankName) and kitNameTag(S.emp) (never an empty plate).
   usage: node dev/test/no-unk-scan.js <url> [W] [H]   → table + PASS / FAIL (exit 1). Shots never in git. */
const fs=require('fs'),path=require('path');
const D=path.join(__dirname,'..','build');
const SENT=/nm="\?\?\?"|nm!=="\?\?\?"|head===rn\[0\]\+" \?\?\?"|kitNoUnk|indexOf\("\?\?\?"\)|replace\(\/\\\?\\\?\\\?/;
function staticScan(){const out=[];for(const f of fs.readdirSync(D).filter(f=>/^j.*\.js$/.test(f))){
  const src=fs.readFileSync(path.join(D,f),'utf8').replace(/\/\*[\s\S]*?\*\//g,m=>m.replace(/[^\n]/g,' '));
  src.split('\n').forEach((l,i)=>{if(l.indexOf('???')<0||f==='jnotice.js'/* the old-save / prose scrubber itself */)return;
   const lits=(l.match(/"[^"\n]*\?\?\?[^"\n]*"|`[^`\n]*\?\?\?[^`\n]*`|'[^'\n]*\?\?\?[^'\n]*'/g)||[]).filter(x=>!SENT.test(l.slice(Math.max(0,l.indexOf(x)-16),l.indexOf(x)+x.length+2))&&!/^"\?\?\?"$/.test(x)||(/[(=:?]\s*$/.test(l.slice(0,l.indexOf(x)))&&!/(===|!==)\s*$/.test(l.slice(0,l.indexOf(x)))&&!/nm=$/.test(l.slice(0,l.indexOf(x)))));
   if(lits.length)out.push(`${f}:${i+1} ${lits[0].slice(0,40)}`)})}return out}
(async()=>{const [,,URL,W='755',H='1000']=process.argv;const S0=staticScan();console.log(`STATIC «???» printers: ${S0.length}`+(S0.length?' → '+S0.join(', '):''));
 if(!URL){process.exit(S0.length?1:0)}
 const {chromium}=require('playwright');const sleep=t=>new Promise(r=>setTimeout(r,t));const b=await chromium.launch();
 const ctx=await b.newContext({viewport:{width:+W,height:+H},serviceWorkers:'block'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.goto(URL,{waitUntil:'domcontentloaded'});for(let i=0;i<300;i++){if(await p.evaluate(()=>typeof start==='function'&&!!window.__ctmBuilt).catch(()=>false))break;await sleep(300)}
 await p.evaluate(()=>{window.__bot=1;window.__awoff=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;quiet=false});await sleep(1500);
 const R=await p.evaluate(()=>{const o={};const txt=h=>{const d=document.createElement('div');d.innerHTML=String(h||'');return d.textContent.replace(/\s+/g,' ').trim()};
  const v=(liveRivals(true)||[]).find(x=>typeof kitKnownName==='function'&&!kitKnownName(x))||rivals.find(x=>x&&x.alive);
  try{if(v&&typeof kitKnownName==='function'&&kitKnownName(v)&&S.k61)delete S.k61[v.id]}catch(e){}
  o.stranger=v&&v.name;o.kitName=typeof kitName==='function'&&v?txt(kitName(v)):'';o.nameTag=typeof kitNameTag==='function'&&v?txt(kitNameTag(v)):'';
  o.j59tag=typeof j59tagHTML==='function'&&v?txt(j59tagHTML(v,v.name)):'';o.mask=typeof k61Mask==='function'&&v?k61Mask(v,''):'';
  o.ksz=typeof kszRankName==='function'&&v?kszRankName(v).join(' | '):'';o.empTag=typeof kitNameTag==='function'?txt(kitNameTag(S.emp)):'';o.thTag=typeof kitNameTag==='function'&&S.thO?txt(kitNameTag(S.thO)):'';
  return o});
 const tabs=await p.evaluate(()=>[...new Set([...document.querySelectorAll('button[data-tab]')].map(b=>b.dataset.tab))]);const seen={};
 for(const t of tabs){await p.evaluate(t=>{try{Q.length=0;closeModal();tab=t;render()}catch(e){}},t);await sleep(500);
  seen[t]=await p.evaluate(()=>{const s=document.body.innerText;const m=s.match(/[^\n]{0,30}\?\?\?[^\n]{0,20}/g)||[];return m.slice(0,4)})}
 const rows=[['kitName(stranger)',R.kitName],['kitNameTag(stranger)',R.nameTag],['j59tagHTML(stranger)',R.j59tag],['k61Mask(stranger)',R.mask],['kszRankName(stranger)',R.ksz],['kitNameTag(S.emp)',R.empTag],['kitNameTag(S.thO)',R.thTag]];
 let fail=S0.length;console.log(`| producer (stranger ${R.stranger}) | text | ok |`);console.log('|---|---|---|');
 for(const [k,x] of rows){const ok=!/\?\?\?/.test(x||'')&&(k.indexOf('S.')<0||!!(x||'').trim());if(!ok)fail++;console.log(`| ${k} | ${x||'(empty)'} | ${ok?'ok':'FAIL'} |`)}
 for(const t of tabs){const ok=!seen[t].length;if(!ok)fail++;console.log(`| tab ${t} visible text | ${seen[t].join(' / ')||'no «???»'} | ${ok?'ok':'FAIL'} |`)}
 console.log('page errors',errs.length?errs:'0');await b.close();console.log(fail||errs.length?'FAIL':'PASS');process.exit(fail||errs.length?1:0)})();
