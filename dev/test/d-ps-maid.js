/* d-ps-maid (flight play-stopper hunt, D area maid; test-only harness): drives the REAL UI (mouse clicks at the button centre, covered-button check)
   through her own maids / eunuchs: Kẻ hầu tab (face strip, Thưởng / Phạt / Tha / Đổi người / Che chở / Hỏi chuyện / Xem người / Phòng bị / Thêm cung nữ / Thêm thái giám),
   every dialog that follows (settle: click an enabled, uncovered button; report a dialog with no reachable button, a hidden queue, page errors),
   then a few buổi (Sang buổi) with the servant events (Kẻ hầu xin, Cung nữ bị ức hiếp, Phòng bị, Việc của kẻ hầu …).
   usage: python3 dev/build/assemble.py && node dev/test/d-ps-maid.js [seeds=3] [device=fold|ipad] [buoi=6]   → prints a table, exit 1 on a stopper */
const {chromium}=require('playwright');const path=require('path');
const SEEDS=+process.argv[2]||3,DEV=process.argv[3]||'fold',BUOI=+process.argv[4]||6;
const VP={fold:{width:755,height:1000},ipad:{width:1180,height:820}}[DEV];
const GAME=path.resolve(__dirname,'..','index.html');
const rows=[],stops=[];let SHOT=0;
const note=(k,x)=>{rows.push([k,x]);if(/^STOP/.test(k))stops.push(k+' '+x)};
(async()=>{const b=await chromium.launch();
for(let seed=1;seed<=SEEDS;seed++){
 const ctx=await b.newContext({viewport:VP,hasTouch:false});const p=await ctx.newPage();const errs=[];
 p.on('pageerror',e=>errs.push('pageerror: '+String(e.message).slice(0,140)));
 p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|Fetch API cannot load|net::/.test(m.text()))errs.push('console: '+m.text().slice(0,140))});
 await p.route(u=>!/^file:/.test(String(u)),r=>r.abort());await p.route(/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/,r=>r.abort());
 await p.addInitScript(s=>{let x=s*7919+13;Math.random=()=>{x=(x*1103515245+12345)%2147483648;return x/2147483648}},seed);
 await p.goto('file://'+GAME,{waitUntil:'domcontentloaded'});await p.waitForTimeout(600);await p.evaluate(()=>localStorage.clear());
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(600);
 await p.evaluate(()=>{SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;let g=0;do{start();g++}while(isSrv()&&g<30);window.__nlInner=0;Q.length=0;try{render()}catch(e){}});await p.waitForTimeout(1500);
 const tag=`${DEV} s${seed}`;
 /* click a locator-ish by index with a covered check */
 const clickAt=async(sel,idx)=>{let r;for(let t=0;t<8;t++){r=await clickAt1(sel,idx);if(!r||!r.covered)break;await p.waitForTimeout(300)}return r};
 const clickAt1=async(sel,idx)=>{const r=await p.evaluate(([sel,idx])=>{const els=[...document.querySelectorAll(sel)].filter(e=>e.offsetParent&&!e.disabled);const e=els[idx];if(!e)return null;e.scrollIntoView({block:'center'});const q=e.getBoundingClientRect();const x=q.x+q.width/2,y=q.y+q.height/2;const t=document.elementFromPoint(x,y);return{x,y,covered:!(t&&(t===e||e.contains(t))),by:t&&((t.id?'#'+t.id:'')+'.'+String(t.className).slice(0,30)),txt:e.innerText.replace(/\s+/g,' ').slice(0,40)}},[sel,idx]);if(!r)return null;if(!r.covered){await p.mouse.click(r.x,r.y);await p.waitForTimeout(120)}return r};
 /* settle: dismiss whatever dialogs are up, by clicking an enabled uncovered button of #modal (rotate the choice so each seed tries different options) */
 let pick=seed,TAPS=0;
 const byText=async(sel,txt)=>{const r=await p.evaluate(([sel,txt])=>{const e=[...document.querySelectorAll(sel)].find(x=>x.offsetParent&&!x.disabled&&x.innerText.replace(/\s+/g,' ').trim().replace(/^\d+ /,'')===txt);if(!e)return null;const q=e.getBoundingClientRect();const x=q.x+q.width/2,y=q.y+q.height/2;const t=document.elementFromPoint(x,y);return{x,y,covered:!(t&&(t===e||e.contains(t)))}},[sel,txt]);if(!r)return null;if(r.covered)return r;await p.mouse.click(r.x,r.y);await p.waitForTimeout(150);return r};
 const openStaff=async()=>{let r=await byText('button.ksubb','Cung nhân');if(!r){await byText('button','Hậu cung');r=await byText('button.ksubb','Cung nhân')}if(!r){await p.screenshot({path:'/tmp/claude-0/s/ns.png'});note('info',tag+' openStaff: not found');return false}if(r.covered){note('STOP covered-tab',`${tag}: «Cung nhân» sub-tab covered`);return false}return true};
 const settle=async(ctxName)=>{for(let i=0;i<260;i++){
   const st=await p.evaluate(()=>{const M=document.getElementById('modal');const vis=M&&!M.hidden;const bt=vis?[...M.querySelectorAll('button')].filter(e=>e.offsetParent&&!e.disabled).map(e=>e.innerText.replace(/\s+/g,' ').slice(0,28)):[];const x=document.querySelector('#modal .kit-x,#modal #mx');return{vis,q:Q.length,bt,title:vis?(document.getElementById('mt')||{}).innerText:'',dead:!!S.dead,mg:!!document.querySelector('.mgov:not([hidden]),#mg:not([hidden])')}});
   const tp=await p.evaluate(()=>{const nb=[...document.querySelectorAll('.kmrew button')].find(x=>x.offsetParent&&!x.disabled);if(nb){const q=nb.getBoundingClientRect();return{x:q.x+q.width/2,y:q.y+q.height/2}}const e=[...document.querySelectorAll('*')].find(x=>x.children.length===0&&/Chạm để (tiếp|mở)/.test(x.textContent)&&x.offsetParent);if(!e)return false;const c=e.closest('.kscn,.kcard,[class*=kev],[class*=scn]')||e;const q=e.getBoundingClientRect();return{x:q.x+q.width/2,y:q.y+q.height/2}});
   if(tp){await p.mouse.click(tp.x,tp.y);await p.waitForTimeout(350);if(++TAPS>1500){note('STOP tap-loop',`${tag} ${ctxName}: tap-to-continue > 400`);return 'stuck'}continue}
   const kr=await p.evaluate(()=>{const e=[...document.querySelectorAll('.krbox button')].filter(x=>x.offsetParent&&!x.disabled);const sk=e.find(x=>/Bỏ qua/.test(x.innerText))||e[0];if(sk){sk.click();return true}return false});
   if(kr){await p.waitForTimeout(250);continue}
   if(!st.vis){if(st.q>0){let s2;for(let w=0;w<14;w++){await p.waitForTimeout(250);s2=await p.evaluate(()=>({v:!document.getElementById('modal').hidden||!!document.querySelector('.krbox button'),q:Q.length}));if(s2.v||!s2.q)break}if(!s2.v&&s2.q>0){note('STOP hidden-queue',`${tag} ${ctxName}: Q=${s2.q} no dialog on screen`);await p.evaluate(()=>{Q.length=0});return 'stuck'}continue}return 'ok'}
   if(!st.bt.length){note('STOP dead-dialog',`${tag} ${ctxName}: «${st.title}» no enabled button`);await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true});return 'stuck'}
   const n=st.bt.length;const k=(pick++)%n;const r=await clickAt('#modal button',k);
   if(!r){continue}
   if(r.covered){/* try the others */let done=false;for(let j=0;j<n&&!done;j++){const r2=await clickAt('#modal button',j);if(r2&&!r2.covered)done=true}if(!done){await p.screenshot({path:'/tmp/claude-0/s/cov-'+DEV+'-'+seed+'-'+(++SHOT)+'.png'});note('STOP covered-dialog',`${tag} ${ctxName}: «${st.title}» buttons covered by ${r.by}`);await p.evaluate(()=>{Q.length=0;document.getElementById('modal').hidden=true});return 'stuck'}}
  }
  note('STOP dialog-loop',`${tag} ${ctxName}: dialog chain > 260`);return 'stuck'};
 await settle('intro');
 await p.evaluate(()=>{S.bac=9999;try{render()}catch(e){}});
 const clicked=new Set();
 for(let round=0;round<BUOI;round++){
  await settle('buổi'+round);
  /* the Kẻ hầu tab */
  const hasTab=await openStaff();
  if(!hasTab){note('info',`${tag} b${round}: no staff tab visible`)}
  else{await p.waitForTimeout(150);
   const nFaces=await p.evaluate(()=>[...document.querySelectorAll('.pface[data-pg="staff"]')].length);
   const lim=Math.min(nFaces,6);
   for(let f=0;f<lim;f++){
    await p.evaluate(f=>{const e=document.querySelectorAll('.pface[data-pg="staff"]')[f];e&&e.click()},f);await p.waitForTimeout(80);
    for(let g=0;g<12;g++){
     const nxt=await p.evaluate(done=>{const sel='button[data-sv],button[data-hire],button[data-j70o],button[data-svlook],button[data-elder]';const els=[...document.querySelectorAll(sel)].filter(e=>e.offsetParent&&!e.disabled);for(let i=0;i<els.length;i++){const e=els[i];const key=[...e.attributes].filter(a=>/^data-(sv|hire|j70o|svlook|elder|sid|eid)$/.test(a.name)).map(a=>a.name+'='+a.value).join('&');if(!done.includes(key))return{i,key,txt:e.innerText.replace(/\s+/g,' ').slice(0,40)}}return null},[...clicked]);
     if(!nxt)break;clicked.add(nxt.key);
     const r=await clickAt('button[data-sv],button[data-hire],button[data-j70o],button[data-svlook],button[data-elder]',nxt.i);
     if(!r){continue}
     if(r.covered){note('STOP covered-button',`${tag} b${round}: «${r.txt}» covered by ${r.by}`);continue}
     note('click',`${tag} b${round} f${f}: «${nxt.txt}» ${nxt.key.slice(0,40)}`);
     const res=await settle('after «'+nxt.txt+'»');
     /* re-open the tab if the dialog flow left it */
     await openStaff();
     if(res==='stuck')break;
     const nf=await p.evaluate(()=>[...document.querySelectorAll('.pface[data-pg="staff"]')].length);if(nf<=f)break}
   }}
  /* turn the buổi */
  const adv=await p.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>x.offsetParent&&!x.disabled&&x.id==='next');if(!e)return null;const t=e.innerText.replace(/\s+/g,' ');e.click();return t});
  if(adv===null){const d=await p.evaluate(()=>({dead:!!S.dead,q:Q.length,txt:[...document.querySelectorAll('button')].filter(x=>x.offsetParent).map(x=>x.innerText.slice(0,16)).slice(0,12)}));note(d.dead?'info':'STOP no-sang-buoi',`${tag} b${round}: no «Sang buổi» button; dead=${d.dead} Q=${d.q} ${d.txt.join('|')}`);if(d.dead)break}
  await p.waitForTimeout(300);
  const stq=await p.evaluate(()=>({q:Q.length,v:!document.getElementById('modal').hidden}));
  if(adv&&!stq.q&&!stq.v){/* buổi turned silently: ok */}
 }
 for(const e of errs.slice(0,6))note('STOP js-error',`${tag}: ${e}`);
 const fin=await p.evaluate(()=>({wk:typeof wk==='function'?wk():null,staff:S.staff.length,dead:!!S.dead,bac:S.bac}));note('end',`${tag} ${JSON.stringify(fin)} clicks=${clicked.size}`);
 await ctx.close()}
await b.close();
const cl=rows.filter(r=>r[0]==='click').length;console.log(rows.filter(r=>r[0]!=='click').map(r=>r.join(' ')).join('\n'));console.log(`clicks=${cl} stoppers=${stops.length}`);process.exit(stops.length?1:0)})();
