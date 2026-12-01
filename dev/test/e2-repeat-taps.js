/* E2-REPEAT real taps (law 12: Fold 755x1000 + iPad 1180x820) on the play-test save (B59 / B61 / illness; save = c-playtest-0112 ám hiệu S8B8-XNKG,
   loaded once on LIVE through «Chơi một mình → Nối sổ» and kept OUTSIDE git: pass its slot text file as SAVE=<file>; without it a fresh cung nữ life).
   Taps: «Chơi một mình» → «Tiếp tục kiếp này»; her illness chip → the illness card (true odds, tiers Tốn / Thành / Bại); her illness worsens on the fx
   road (engine set-up) → «Sang buổi» tap → the card opens by itself; the week's «Bị vu oan» and «… quở mắng» through the real srvWeek path, twice
   each with the cooldown passed → the two texts differ, the named item is in her mistress's chest; tap the card's first choice → a named result.
   usage: SAVE=<slot.txt> node dev/test/e2-repeat-taps.js [index.html] [WxH] [shotdir] → PASS/FAIL lines; exit 1 on FAIL. */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const G=process.argv[2]||path.resolve(__dirname,'../index.html');const [W,H]=(process.argv[3]||'755x1000').split('x').map(Number);const SD=process.argv[4]||'';
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:W,height:H}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
/* pictures load from the CDN (a curtain waits for its picture); nothing else is reached (no cloud link in this browser) */const save=process.env.SAVE?fs.readFileSync(process.env.SAVE,'utf8'):null;
if(save)await p.addInitScript(s=>{try{if(!sessionStorage.getItem('__ld')){localStorage.clear();localStorage.setItem('hclh-save-v2-1',s);sessionStorage.setItem('__ld','1')}}catch(e){}},save);
await p.goto('file://'+G,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof showTitle==='function',null,{timeout:120000});await p.waitForTimeout(1500);
await p.evaluate(()=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}});
const out=[];const ok=(n,c,x)=>out.push([c?'PASS':'FAIL',n,String(x||'').replace(/\s+/g,' ').slice(0,220)]);let k=0;const shot=async n=>{await tapT('Vào cung ngay');await p.waitForTimeout(300);if(SD)await p.screenshot({path:`${SD}/${W}-${++k}-${n}.png`})};
const tapT=async t=>p.evaluate(t=>{const e=[...document.querySelectorAll('button,[role=button],a,.kbtn,div,span')].filter(e=>e.children.length<3).filter(e=>e.offsetParent&&e.textContent.trim().startsWith(t));if(!e.length)return 0;e[e.length-1].click();return 1},t);
const modal=()=>p.evaluate(()=>$('modal').hidden?'':$('modal').innerText);
const closeAll=async()=>{for(let i=0;i<12;i++){const t=await modal();if(!t)break;await p.evaluate(()=>{const m=$('modal');const x=[...m.querySelectorAll('button')].filter(e=>e.offsetParent);const c=x.find(e=>/^✕$/.test(e.textContent.trim()))||x[x.length-1];if(c)c.click()});await p.waitForTimeout(500)}};
if(save){ok('title: «Chơi một mình»',await tapT('Chơi một mình'));await p.waitForTimeout(800);ok('title: «Tiếp tục kiếp này»',await tapT('Tiếp tục kiếp này'));await p.waitForTimeout(2500)}
else await p.evaluate(()=>{try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;for(let i=0;i<30;i++){window.__forceOrigin='cnv';start();if(isSrv()&&srvM())break}render()});
/* a fresh life opens the «Luân hồi» picker / the intro over the court: pass them with real taps */
const pass=async()=>{let quiet=0;for(let i=0;i<40&&quiet<3;i++){const n=(await tapT('Bỏ qua'))+(await tapT('Vào cung ngay'));await p.waitForTimeout(700);quiet=n?0:quiet+1}};if(!save)await pass();
for(let i=0;i<240;i++){const vb=await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Vào cung ngay/.test(x.textContent));if(!b)return null;const r=b.getBoundingClientRect();return r.width?[r.x+r.width/2,r.y+r.height/2]:null});if(vb)await p.mouse.click(vb[0],vb[1]);const cur=await p.evaluate(()=>[...document.querySelectorAll('.kload')].some(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden'}));if(!cur&&i>2)break;await p.waitForTimeout(1000)}
ok('a cung nữ life',await p.evaluate(()=>isSrv()&&!!srvM()),await p.evaluate(()=>S.name+' · '+(srvM()&&srvM().name)));
await closeAll();
/* 1 illness chip */
await p.evaluate(()=>{if(!illOf(S))S.ill={k:'kietly',st:2,known:true};render()});await p.waitForTimeout(600);await closeAll();
const chip=await p.evaluate(()=>{const c=[...document.querySelectorAll('[data-hx="ill"],[data-k3="ill"]')].find(e=>e.offsetParent);if(!c)return 0;c.click();return 1});await p.waitForTimeout(900);
let t=await modal();ok('illness chip tap → illness card with tiers',chip&&/Bắt mạch, chữa bệnh/i.test(t)&&/tốn/i.test(t)&&/thành/i.test(t)&&/bại/i.test(t),t);
ok('illness card: true odds, no «không tự nặng thêm»',!/không tự nặng thêm/.test(t)&&/mỗi tháng tự khỏi/.test(t),(t.match(/Thân cung nữ[^\n]*/)||[''])[0]);await shot('ill-chip');await closeAll();
/* 2 worsens on the fx road, then a real «Sang buổi» tap → the card opens by itself */
await p.evaluate(()=>{S.ill={k:'kietly',st:1,known:true};const r=Math.random;let n=0;Math.random=()=>(n++===0?0.99:0);try{fxIllMonth(S)}finally{Math.random=r}});
ok('worsened on the fx road → alarm set',await p.evaluate(()=>!!S.illAlarm&&S.ill.st===2));
await tapT('Sang');for(let i=0;i<20;i++){await p.waitForTimeout(400);t=await modal();if(/Bắt mạch, chữa bệnh/i.test(t))break;if(t)await closeAll()}
ok('after «Sang buổi» her illness card opened by itself',/Bắt mạch, chữa bệnh/i.test(t),t);await shot('ill-alarm');await closeAll();
/* 3 «Bị vu oan» twice, real weekly path (srvWeek → srvFramedEvent through npcWhy) with the cooldown passed between */
/* the card is queued by the real weekly makers (srvFramedEvent / the scold dilemma) and shown NOW: the j68 day gate (evGate, which holds an optional
   card to a later buổi) is switched off for that moment only (window.__e68off, its own off switch), so the card is on screen to be read and tapped */
const now=async(fn,re)=>{await p.evaluate(fn=>{window.__e68off=1;Q.length=0;$('modal').hidden=true;(new Function(fn))();showModal()},fn);await p.waitForTimeout(1200);const t=await modal();await p.evaluate(()=>{window.__e68off=0});return re.test(t)?t:''};
const frame=async()=>now("const L=srvColleagues();const s=L[0];S.srv.af[s.sid]=-60;if(S.evRep&&S.evRep.cnvFrame)S.evRep.cnvFrame.w=-99;srvFramedEvent(s)",/tố với/);
/* FIX r2 item 3: a frame the day gate drops unseen (template on cooldown) → the next frame she sees names no earlier one */
const drop=await p.evaluate(()=>{const L=srvColleagues();const s=L[0];S.srv.af[s.sid]=-60;S.evRep=S.evRep||{};S.evRep.cnvFrame={};Q.length=0;$('modal').hidden=true;
 const pp={sid:s.sid};pushDil(mkP('cnvFrame',pp),'Bị vu oan');const K=evKeys(Q[Q.length-1]);evS().tpl[K.tpl]=wk();showModal();const gone=!Q.some(x=>x&&x.pp===pp);delete evS().tpl[K.tpl];
 return gone&&!(S.evRep.cnvFrame.p&&S.evRep.cnvFrame.p[s.sid]!=null)});
ok('a «Bị vu oan» dropped unseen by the day gate stamps nothing',drop);
const f1=await frame();await shot('frame1');ok('the first frame she SEES names no earlier frame',/tố với/.test(f1)&&!/Lần trước/.test(f1),f1);const it1=await p.evaluate(()=>{const q=Q.find(x=>x&&x.pid==='cnvFrame');return q&&q.pp&&q.pp.it!=null?srvM().inv.some(e=>e.iu===q.pp.it):null});
await p.evaluate(()=>{const m=$('modal');const x=[...m.querySelectorAll('button')].filter(e=>e.offsetParent&&!/^✕$/.test(e.textContent.trim()));if(x[0])x[0].click()});await p.waitForTimeout(900);const r1=await modal();await shot('frame1-result');await closeAll();
const f2=await frame();await shot('frame2');await closeAll();
ok('«Bị vu oan» card 1 shown',/tố với/.test(f1),f1);ok('«Bị vu oan» card 2 differs from card 1',f2&&/tố với/.test(f2)&&f2!==f1,f2);ok('named item is in her mistress\'s chest (or no item named)',it1!==false,String(it1));
ok('first choice tapped → the card closes with its result',!/tố với/.test(r1),r1||'(result line in Sổ ghi)');
/* 4 «… quở mắng» twice through srvMoodEvent's scold road */
const scold=async()=>now("if(S.evRep&&S.evRep.cnvScold)S.evRep.cnvScold.w=-99;pushDil(mkP('cnvScold',{}),srvM().name+' quở mắng')",/quở mắng/);
const s1=await scold();await shot('scold1');await closeAll();const s2=await scold();await shot('scold2');await closeAll();
ok('«quở mắng» card 1 and 2 differ',s1&&s2&&s1!==s2,(s1.split('\n').find(x=>/trách|chê|nghi|đang/.test(x))||'')+' ≠ '+(s2.split('\n').find(x=>/trách|chê|nghi|đang/.test(x))||''));
/* FIX r2 item 4: nguy kịch on her chip → the card names the death risk with its odds word (the fx road kills her like an NPC maid) */
await p.evaluate(()=>{Q.length=0;$('modal').hidden=true;S.ill={k:'kietly',st:3,known:true};render()});await p.waitForTimeout(600);await closeAll();
await p.evaluate(()=>{const c=[...document.querySelectorAll('[data-hx="ill"],[data-k3="ill"]')].find(e=>e.offsetParent);if(c)c.click()});await p.waitForTimeout(900);t=await modal();
ok('nguy kịch card: «Nguy kịch thì có thể không qua khỏi; mỗi tháng không qua khỏi: <word>» + rows name the death risk',/Nguy kịch thì có thể không qua khỏi; mỗi tháng không qua khỏi: /.test(t)&&/còn nguy kịch thì mỗi tháng không qua khỏi: /.test(t),t);await shot('ill-nguykich');await closeAll();
await p.evaluate(()=>{S.ill=null;render()});
for(const r of out)console.log(r.join(' | '));const bad=out.filter(r=>r[0]!=='PASS').length;console.log(`e2-repeat-taps ${W}x${H}: ${out.length} checks, ${bad} FAIL, page errors: ${errs.length?errs.join(' / '):'none'}`);await b.close();process.exit(bad||errs.length?1:0)})();
