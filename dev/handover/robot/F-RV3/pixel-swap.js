/* F-RV3 law-9 pixel proof, ONE page (no cross-page timing noise): same DOM, same moment; the seats' OLD code (3c0aca07) and NEW code (HEAD) each run
   from a reset state and the screen is shot after each: N1 (new) · O (old) · N2 (new). PASS = O == N2 pixel-equal on every scene, with the control N1 == N2.
   usage: node pixel-swap.js <built root> --save <save.json> [--net <cdn dir>] [--dev fold,ipadAir] [--shots dir] [--mut]   (--mut: break NEW kszListCols3 + kitOdFitN on purpose) */
const {chromium}=require('playwright');const D=require('/home/user/wt/rv3/dev/test/lib/device');const fs=require('fs'),path=require('path'),{execSync}=require('child_process');
const A=process.argv.slice(2);const ROOT=path.resolve(A[0]);const arg=(k,d)=>A.includes(k)?A[A.indexOf(k)+1]:d;
const SAVE=fs.readFileSync(arg('--save'),'utf8'),DEVS=arg('--dev','fold,ipadAir').split(','),NETC=arg('--net',null),SH=arg('--shots','/home/user/wt/rv3-out/pswap'),MUT=A.includes('--mut');
const gs=(rev,f)=>execSync(`git -C ${ROOT} show ${rev}:${f}`,{encoding:'utf8',maxBuffer:1<<26});
const cut=(src,a,b)=>{const i=src.indexOf(a);if(i<0)throw new Error('no '+a);const j=src.indexOf(b,i+a.length);if(j<0)throw new Error('no end '+b);return src.slice(i,j)};
const seat=(rev,P)=>[cut(gs(rev,'dev/build/j59.js'),'function j59lay(){','\nfunction kitTagCollide').replace('function j59lay(',`window.${P}_j59lay=function(`),
 cut(gs(rev,'dev/build/j79.js'),'function kitOdFit1(b){','let kitOdRO=null').replace('function kitOdFit1(',`window.${P}_kitOdFit1=function(`).replace('function kitOdFitN(',`window.${P}_kitOdFitN=function(`),
 cut(gs(rev,'dev/build/jksize.js'),'function kszListCols3(root){','/* #82:').replace('function kszListCols3(',`window.${P}_kszListCols3=function(`)].join(';\n');
let OLDS=seat('3c0aca07','OLD'),NEWS=seat('HEAD','NEW');
if(MUT){NEWS=NEWS.replace('const ok=F.map((f,i)=>want[i]&&f.clientWidth>=2*L.colMin+L.gap);','const ok=F.map((f,i)=>false);').replace('j.row=room<Math.min(natW+KIT_ODFIT.pad,KIT_ODFIT.min*fs);','j.row=!(room<Math.min(natW+KIT_ODFIT.pad,KIT_ODFIT.min*fs));')}
const LOAD=sv=>{let s=987654321;window.__T=1796000000000;Date.now=()=>window.__T;Math.random=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 try{localStorage.setItem('ctm-notes-seen',CTM_NOTES[0].id)}catch(e){}localStorage.setItem(SK(3),sv);const d=loadSlot(3);SLOT=3;document.getElementById('title').hidden=true;deser(d);try{deal()}catch(e){}['kroul','dawn','kload'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});render()};
const RUN=(which)=>{try{(0,eval)('kitOdRO')&&(0,eval)('kitOdRO').disconnect()}catch(e){}
 const cards=[...document.querySelectorAll('.kat>.kodds')].map(o=>o.closest('button.ka')).filter(Boolean);
 cards.forEach(b=>{b.classList.remove('kodrow');b.__kodN=9});document.querySelectorAll('.kfacts[data-kcols]').forEach(f=>f.removeAttribute('data-kcols'));
 if(which==='OLD'){try{OLD_j59lay()}catch(e){}cards.forEach(b=>OLD_kitOdFit1(b));OLD_kszListCols3(document)}else{try{NEW_j59lay()}catch(e){}NEW_kitOdFitN(cards);NEW_kszListCols3(document)}
 return {cards:cards.length,rows:cards.filter(b=>b.classList.contains('kodrow')).length,lists:document.querySelectorAll('.kfacts').length,two:document.querySelectorAll('.kfacts[data-kcols]').length,slots:(document.getElementById('stage')||{dataset:{}}).dataset.j59slots}};
const TURN=()=>{for(let j=0;j<40&&Q.length&&!S.dead;j++){const m=Q[0];try{if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}catch(e){Q.shift()}}window.__T+=60000;try{nextBuoi()}catch(e){}return Q.length&&Q[0].opts&&Q[0].opts.length?1:0};
(async()=>{const srv=await D.serveRoot(ROOT);const b=await chromium.launch();fs.mkdirSync(SH,{recursive:true});const out=[];let bad=0,ctl=0,n=0,errs=0;
 const diff=async(x,y)=>{if(x.equals(y))return 0;const pg=await b.newPage();const d=await pg.evaluate(async([a,c])=>{const im=async s=>{const i=new Image();i.src='data:image/png;base64,'+s;await i.decode();const k=document.createElement('canvas');k.width=i.width;k.height=i.height;const q=k.getContext('2d');q.drawImage(i,0,0);return q.getImageData(0,0,i.width,i.height).data};const P=await im(a),Q2=await im(c);if(P.length!==Q2.length)return -1;let n=0;for(let i=0;i<P.length;i+=4)if(P[i]!==Q2[i]||P[i+1]!==Q2[i+1]||P[i+2]!==Q2[i+2])n++;return n},[x.toString('base64'),y.toString('base64')]);await pg.close();return d};
 for(const dev of DEVS){const ctx=await D.newDeviceContext(b,dev,{reducedMotion:'reduce'});
  if(NETC)await require('/home/user/wt/rv3/dev/measure/lib/cdn-cache').route(ctx,NETC);else await ctx.route(u=>!/^http:\/\/127\.0\.0\.1[:/]/.test(u.href)&&/^https?:/.test(u.href),r=>r.abort());
  const p=await ctx.newPage();p.on('pageerror',e=>{errs++;console.log('pageerror',e.message)});const g=await D.openHost(p,srv.url,{timeout:120000});await g.waitForFunction(()=>window.__ctmBuilt===1&&typeof start==='function',null,{timeout:120000});
  await g.evaluate(s=>{(0,eval)(s)},OLDS+';\n'+NEWS);await g.evaluate(LOAD,SAVE);await p.waitForTimeout(4000);
  const scenes=[['board',async()=>{}],['tab-hau-cung',async()=>{await g.evaluate(()=>{const t=[...document.querySelectorAll('button,[role=tab]')].find(x=>/Hậu cung/.test(x.textContent)&&x.offsetParent);t&&t.click()})}],
   ['card',async()=>{await g.evaluate(()=>{const t=[...document.querySelectorAll('button,[role=tab]')].find(x=>/Hành sự/.test(x.textContent)&&x.offsetParent);t&&t.click()});for(let i=0;i<8;i++){if(await g.evaluate(TURN))break;await p.waitForTimeout(600)}}],
   ['stress-card',async()=>{await g.evaluate(()=>{const st=document.createElement('style');st.id='rv3stress';st.textContent='html{font-size:21px} .kfacts:nth-child(odd){width:545px!important;min-width:545px} .kfacts:nth-child(even){width:520px!important;min-width:520px}';document.head.appendChild(st)})}],
   ['stress-board',async()=>{await g.evaluate(()=>{for(let j=0;j<40&&Q.length;j++){const m=Q[0];try{if(m.opts&&m.opts.length)chooseM(Math.max(0,m.opts.findIndex(c=>!c.off)));else closeModal()}catch(e){Q.shift()}}render()})}],
   ['stress-hau-cung',async()=>{await g.evaluate(()=>{const t=[...document.querySelectorAll('button,[role=tab]')].find(x=>/Hậu cung/.test(x.textContent)&&x.offsetParent);t&&t.click()})}]];
  for(const [nm,setup] of scenes){await setup();await p.waitForTimeout(3000);const sh={};const info={};
   for(const k of ['N1','O','N2']){info[k]=await g.evaluate(RUN,k[0]==='N'?'NEW':'OLD');await p.waitForTimeout(900);const f=path.join(SH,`${dev}-${nm}-${k}.png`);await p.screenshot({path:f});sh[k]=fs.readFileSync(f)}
   const dO=await diff(sh.O,sh.N2),dC=await diff(sh.N1,sh.N2);n++;if(dO)bad++;if(dC)ctl++;
   out.push(`${dev} ${nm}: old-vs-new ${dO?dO+' px differ':'pixel-equal'} · control new-vs-new ${dC?dC+' px':'equal'} · odds cards ${info.N2.cards} (row ${info.O.rows}/${info.N2.rows}) · kfacts ${info.N2.lists} (2-col ${info.O.two}/${info.N2.two}) · slots ${info.O.slots===info.N2.slots?'same':'DIFF '+info.O.slots+' | '+info.N2.slots}`)}
  await ctx.close()}
 await b.close();srv.close();out.forEach(l=>console.log(l));console.log(`PIXEL-SWAP ${bad||errs?'FAIL':'PASS'}${MUT?' (MUTATED new)':''} · ${n} scenes · ${bad} old-vs-new differ · ${ctl} control differ · page errors ${errs}`)})().catch(e=>{console.error(e);console.log('PIXEL-SWAP crashed '+e.message);process.exit(1)});
