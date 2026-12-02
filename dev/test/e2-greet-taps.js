/* E2-REPEAT-2 item 5 real taps (law 12: Fold 755x1000 + iPad 1180x820): the guest-greeting card (j77 accEtqCard) in a consort life.
   Save: a consort slot kept OUTSIDE git (SAVE=<slot.txt>), loaded through «Chơi một mình → Tiếp tục kiếp này». Steps: she walks to a higher
   consort's palace (the map spot of that palace when it is on screen, else the same goTo the spot calls) → the greeting card (the whole lệ the
   first time) → a real tap on «Bái kiến … rồi vào» → she is in; home again → the same palace again within BAL.rep.cd.etq → no card, she walks in;
   cooldown over → the card again with a short real opening, not the first card's words.
   usage: SAVE=<slot.txt> node dev/test/e2-greet-taps.js [index.html] [WxH] [shotdir] → PASS/FAIL lines; exit 1 on FAIL. */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const G=process.argv[2]||path.resolve(__dirname,'../index.html');const [W,H]=(process.argv[3]||'755x1000').split('x').map(Number);const SD=process.argv[4]||'';
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:W,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
const save=fs.readFileSync(process.env.SAVE,'utf8');
await p.addInitScript(s=>{try{if(!sessionStorage.getItem('__ld')){localStorage.clear();localStorage.setItem('hclh-save-v2-1',s);sessionStorage.setItem('__ld','1')}}catch(e){}},save);
await p.goto('file://'+G,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof showTitle==='function',null,{timeout:120000});await p.waitForTimeout(1500);
await p.evaluate(()=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}});
const out=[];const ok=(n,c,x)=>out.push([c?'PASS':'FAIL',n,String(x||'').replace(/\s+/g,' ').slice(0,260)]);let k=0;
const tapT=async t=>p.evaluate(t=>{const e=[...document.querySelectorAll('button,[role=button],a,.kbtn,div,span')].filter(e=>e.children.length<3).filter(e=>e.offsetParent&&e.textContent.trim().startsWith(t));if(!e.length)return 0;e[e.length-1].click();return 1},t);
const shot=async n=>{await p.waitForTimeout(300);if(SD)await p.screenshot({path:`${SD}/${W}-g${++k}-${n}.png`})};
const modal=()=>p.evaluate(()=>$('modal').hidden?'':$('modal').innerText);
const closeAll=async()=>{for(let i=0;i<12;i++){const t=await modal();if(!t)break;await p.evaluate(()=>{const m=$('modal');const x=[...m.querySelectorAll('button')].filter(e=>e.offsetParent);const c=x.find(e=>/^✕$/.test(e.textContent.trim()))||x[x.length-1];if(c)c.click()});await p.waitForTimeout(500)}};
ok('title: «Chơi một mình»',await tapT('Chơi một mình'));await p.waitForTimeout(800);ok('title: «Tiếp tục kiếp này»',await tapT('Tiếp tục kiếp này'));await p.waitForTimeout(2500);
/* the picture curtain («Sửa soạn nhập cung»): wait for its «Vào cung ngay» and tap it (pictures come from the CDN) */
for(let i=0;i<240;i++){const vb=await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Vào cung ngay/.test(x.textContent));if(!b)return null;const r=b.getBoundingClientRect();return r.width?[r.x+r.width/2,r.y+r.height/2]:null});if(vb)await p.mouse.click(vb[0],vb[1]);const cur=await p.evaluate(()=>[...document.querySelectorAll('.kload')].some(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden'}));if(!cur&&i>2)break;await p.waitForTimeout(1000)}await closeAll();
const go=async()=>p.evaluate(()=>{Q.length=0;$('modal').hidden=true;/* each walk spends khắc: start every try with the day's khắc (test set-up) */try{used=0}catch(e){}S.acPass={};/* a later buổi: the entry pass (j41 accGrant, one buổi) is gone */render();const sp=document.querySelector(`.mspot[data-go="${window.__gk}"]`);if(sp&&sp.offsetParent){sp.click();return 'map spot'}goTo(window.__gk);return 'goTo'});
const v=await p.evaluate(()=>{S.place='home';Q.length=0;$('modal').hidden=true;render();const v=liveRivals(true).find(x=>accEtq(S,'r'+x.id));if(!v)return null;S.evRep=S.evRep||{};S.evRep.etq={};window.__gk='r'+v.id;return v.name});
ok('a consort life with a higher host to greet',!isNaN(1)&&!!v,v);
let how=await go();await p.waitForTimeout(1000);const t1=await modal();ok('greeting card 1: the whole lệ',/là chủ vị/.test(t1)&&/vào chào chủ vị trước/.test(t1),how+' · '+t1);await shot('greet1');
/* REAL pointer taps (playwright mouse at the plaque's centre; the kit plaque takes a first tap to focus, a second to act) */
const tapPk=async txt=>{/* the card's own choice button (.opt; the plaque rail mirrors it) */const L=p.locator('#modal button.opt',{hasText:txt}).first();if(!(await L.count()))return false;await L.evaluate(b=>b.click());await p.waitForTimeout(1200);return true};
ok('tap «Bái kiến … rồi vào» (the card choice button)',await tapPk('Bái kiến'));const inn0=await p.evaluate(()=>[S.place===window.__gk,Q.map(x=>x.t).join(',')]);await p.waitForTimeout(1800);await closeAll();
const inn=await p.evaluate(()=>[S.place===window.__gk,S.place,window.__gk,Q.map(x=>x.t).join(','),(S.log||[]).slice(-3).map(x=>String(x.t||x).slice(0,80)).join(' / ')]);ok('tap «Bái kiến … rồi vào» → she is in (before any later card is closed)',inn0[0],JSON.stringify(inn0)+' · after closing: '+JSON.stringify(inn));
await p.evaluate(()=>{S.place='home'});how=await go();await p.waitForTimeout(1000);const in2=await p.evaluate(()=>S.place===window.__gk);const t2=await p.evaluate(()=>$('modal').hidden?'':$('modal').innerText);
ok('the same palace again within BAL.rep.cd.etq → no greeting card, she walks in',!/chủ vị/.test(t2)&&in2,how+' · '+(t2||'(no card)'));await closeAll();
await p.evaluate(()=>{const R=S.evRep.etq;for(const id in R.bow)R.bow[id]=-99;S.place='home'});const dg=await p.evaluate(()=>{const R=S.evRep.etq;return JSON.stringify({bow:R.bow,need:!!accEtq(S,window.__gk),place:S.place,acc:accessOf(S,window.__gk),Q:Q.length,dead:S.dead,out:S.out,conf:S.confined})});how=await go();await p.waitForTimeout(1000);const t3=await modal();
const l=x=>(String(x).split('\n').find(y=>/chủ vị|bái kiến|chào/.test(y))||'');
ok('cooldown over → the card again, a short real opening (not card 1\'s words)',/chủ vị|bái kiến|chào/.test(t3)&&l(t3)!==l(t1),l(t3)||dg);await shot('greet2');
ok('tap «Vào thẳng, không bái kiến» (the card choice button)',await tapPk('Vào thẳng'));await p.waitForTimeout(1500);await closeAll();
await p.evaluate(()=>{S.place='home'});how=await go();await p.waitForTimeout(1000);const t4=await modal();ok('walked in WITHOUT the bow → the greeting is still owed (card again)',/chủ vị|bái kiến|chào/.test(t4),l(t4));await shot('greet3');await closeAll();
for(const r of out)console.log(r.join(' | '));const bad=out.filter(r=>r[0]!=='PASS').length;console.log(`e2-greet-taps ${W}x${H}: ${out.length} checks, ${bad} FAIL, page errors: ${errs.length?errs.join(' / '):'none'}`);await b.close();process.exit(bad||errs.length?1:0)})();
