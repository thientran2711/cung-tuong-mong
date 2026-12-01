/* D-PLAY-A gate (C-PLAY-1 play-test 01/12, rows B32 + B66; law 3 «every choice's real result is clear», law 11 whole family):
   B32. «Thân phận kiếp này» card: «Đổi thân phận» locked (kiếp dở dang) or short of Phúc duyên → the reason is the kit's CẦN row (✗ …), never a line under
        the green ĐƯỢC; ĐƯỢC holds only the real gain (thân phận mới). Tapped by touch: a locked button does nothing.
   B66. Mệnh truyện «Công lao» line names what STILL blocks the next rung (the «Xét phẩm» gate rows, jts tsSrvRows: Chủ tin, khảo hạch …), never «đủ thì lên …»
        while those hold her back; «Ban gả» says it is a monthly chance from the master, never «đủ thì có người xin cưới».
   OLD SAVE: a save written before the change loads and renders. 0 page errors. Fold 755x1000 + iPad 1180x820, touch.
   usage: node dev/test/d-play-a.js [index.html] → exit 1 on any failure (SHOTS=<dir> writes shots, never into git) */
const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'../..');
const URL='file://'+path.resolve(process.argv[2]||path.join(ROOT,'dev/index.html'));const SHOTS=process.env.SHOTS||'';
const src=fs.readFileSync(path.join(ROOT,'dev/test/act-audit.js'),'utf8');const LIB=src.match(/const LIB=String\.raw`([\s\S]*?)`;\n\(async/)[1];
let fails=0;const ok=(c,m,x)=>{if(!c){fails++;console.log('FAIL',m,x===undefined?'':JSON.stringify(x).slice(0,700))}else console.log('ok  ',m)};
const VP={fold:{width:755,height:1000},ipad:{width:1180,height:820}};
const REFUSE=/^(?:[✗✓]\s*)?(?:kiếp trước|không được|chưa |cần \d|thiếu )/i;
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();
 for(const [dev,vp] of Object.entries(VP)){
  const ctx=await b.newContext({viewport:vp,deviceScaleFactor:1,hasTouch:true,isMobile:dev==='fold',reducedMotion:'reduce',serviceWorkers:'block'});
  const perr=[];const page=async()=>{const p=await ctx.newPage();p.on('pageerror',e=>perr.push(e.message.slice(0,200)));
   await p.route(/workers\.dev|ctm-img/,r=>r.fulfill({status:404,body:''}));/* D boxes: CDN 403 → stubbed (words only) */
   /* the picture-wait scenes (life boot «klife», roulette veil) wait for CDN art that the stub never sends: hidden so a touch reaches the card */
   await p.addInitScript(()=>{const a=()=>{const st=document.createElement('style');st.textContent='#klife,.klife,.kload,#kroulw,.kroul{display:none!important;pointer-events:none!important}';(document.head||document.documentElement).appendChild(st)};if(document.documentElement)a();else document.addEventListener('DOMContentLoaded',a)});
   await p.goto(URL,{waitUntil:'load',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&typeof nlCard==='function',null,{timeout:0});await p.waitForTimeout(2000);await p.evaluate(LIB);return p};
  /* ---- B32: identity card, both locked states ---- */
  for(const mode of ['lock','poor']){const p=await page();
   const r=await p.evaluate(mode=>{const T=e=>String(e&&e.textContent||"").replace(/\s+/g," ").trim();document.getElementById("title").hidden=true;nlNew();start();
    if(mode==="lock"){pdSet(999);kpLock()}else pdSet(0);Q.length=0;nlCard();const bt=document.querySelector('#modal button[data-nl="re"]');if(!bt)return{err:"no button"};
    const rows=k=>[...bt.querySelectorAll(".kr-"+k+" .krv > .ef, .kr-"+k+" .krv > .kwhy")].map(T);const r=bt.getBoundingClientRect();
    return{dis:bt.disabled,why:rows("why"),duoc:rows("duoc").concat(rows("thanh")),note:rows("note"),ton:rows("ton"),pd:pdGet(),x:r.x+r.width/2,y:r.y+r.height/2,vis:r.width>0&&r.height>0}},mode);
   if(r.err){ok(false,`${dev} B32 ${mode} card`,r);await p.close();continue}
   ok(r.dis&&r.why.some(t=>/✗/.test(t)&&(mode==="lock"?/dở dang/i:/Phúc duyên/i).test(t)),`${dev} B32 ${mode}: the reason sits in CẦN (✗ …)`,r);
   ok(r.duoc.length&&!r.duoc.some(t=>REFUSE.test(t)),`${dev} B32 ${mode}: ĐƯỢC holds only the real gain (no refusal under it)`,r.duoc);
   ok(!r.note.some(t=>/^Cần \d/.test(t)),`${dev} B32 ${mode}: the need is not left in Ghi chú`,r.note);
   if(r.vis){await p.evaluate(()=>{const m=document.querySelector('#modal button[data-nl="re"]');if(m)m.scrollIntoView({block:"center"})});await p.waitForTimeout(200);
    const c=await p.evaluate(()=>{const r=document.querySelector('#modal button[data-nl="re"]').getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}});
    await p.touchscreen.tap(c.x,c.y);await p.waitForTimeout(300);const pd=await p.evaluate(()=>pdGet());ok(pd===r.pd,`${dev} B32 ${mode}: a touch on the locked button changes nothing (Phúc duyên ${r.pd})`,pd)}
   if(SHOTS){await p.screenshot({path:`${SHOTS}/${dev}-b32-${mode}.png`})}
   await p.close()}
  /* ---- B66: Mệnh truyện rank-up line + Ban gả ---- */
  {const p=await page();
   const r=await p.evaluate(()=>{const T=e=>String(e&&e.textContent||"").replace(/\s+/g," ").trim();try{localStorage.clear()}catch(e){}document.getElementById("title").hidden=true;AA.reseed(11);let g=false;for(let i=0;i<60;i++){try{nlNew()}catch(e){}start();if(isSrv()){g=true;break}}if(!g)return{err:"no srv"};AA.hide();
    const out={};const read=()=>{tab="story";render();const R=[...document.querySelectorAll('#panel .kr')].map(T);return{cl:R.find(t=>/^Công lao/.test(t))||"",bg:R.find(t=>/^Ban gả/.test(t))||"",xp:tsSrvRows().map(x=>[!!x[0],x[1]])}};
    S.srv.rk=0;S.srv.mp=srvMpNeed(0);S.tin=25;out.tinLow=read();S.tin=99;out.examOnly=read();S.srv.mp=1;S.tin=25;out.mpLow=read();
    S.srv.rk=BAL.srvRk.dai;S.danh=BAL.danhG.srvWed+5;out.wed=read();out.save=ser();return out});
   if(r.err)ok(false,dev+' B66 srv start',r.err);else{
    ok(r.tinLow.xp.some(x=>!x[0]&&/^Chủ tin/.test(x[1])),dev+' B66 setup: Chủ tin really blocks (Xét phẩm gate row)',r.tinLow.xp);
    ok(/Chủ tin \d+\/\d+/.test(r.tinLow.cl)&&!/đủ thì lên/.test(r.tinLow.cl),dev+' B66 Công lao full + Chủ tin short: the line names Chủ tin, no «đủ thì lên»',r.tinLow.cl);
    ok(/khảo hạch/i.test(r.tinLow.cl)===r.tinLow.xp.some(x=>!x[0]&&/khảo hạch/i.test(x[1])),dev+' B66 the khảo hạch gate is named when it blocks',r.tinLow.cl);
    const exBlocks=r.examOnly.xp.filter(x=>!x[0]);ok(exBlocks.every(x=>r.examOnly.cl.toLowerCase().includes(x[1].toLowerCase().slice(0,12))),dev+' B66 every blocking gate row is on the line',{cl:r.examOnly.cl,xp:r.examOnly.xp});
    ok(!exBlocks.length||!/đủ cả|đủ thì lên/.test(r.examOnly.cl),dev+' B66 never «đủ» while a gate row blocks',r.examOnly.cl);
    ok(/công lao đủ \d+/.test(r.mpLow.cl)&&/Chủ tin/.test(r.mpLow.cl),dev+' B66 Công lao short: the line names công lao AND Chủ tin',r.mpLow.cl);
    ok(/Ban gả/.test(r.wed.bg)&&!/có người xin cưới/.test(r.wed.bg)&&/có thể ban gả/.test(r.wed.bg),dev+' B66 family: Ban gả = a monthly chance, never a promise',r.wed.bg);
    if(SHOTS){await p.evaluate(()=>{Q.length=0;try{showModal()}catch(e){}document.querySelectorAll("#kdaytc,#dawn,#kload,.kmov").forEach(e=>e.remove());S.srv.rk=0;S.srv.mp=srvMpNeed(0);S.tin=25;tab="story";render();const e=[...document.querySelectorAll('#panel .kr')].find(x=>/^Công lao/.test(x.textContent.trim()));if(e)e.scrollIntoView({block:"center"})});await p.waitForTimeout(300);await p.screenshot({path:`${SHOTS}/${dev}-b66.png`})}
    /* ---- old save ---- */
    const D=await p.evaluate(s=>{try{deser(s);tab="story";render();return{ok:1}}catch(e){return{err:e.message}}},r.save);ok(D.ok,dev+' old save (srv life) loads + renders',D)}
   await p.close()}
  ok(perr.length===0,dev+' no page errors',perr);await ctx.close()}
 await b.close();console.log(fails?'FAILED '+fails:'ALL OK');process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(1)});
