/* kk77-promoband (KK77; Foreman B 28/11 15:40Z BLOCKING law 11): since cc86c635 the §77c kitPromoChip «Kỳ thăng» took the only free band under
   the top bar on Fold → chipPlace found no spot → every §42.2a HELD notice on the Fold home was hidden. KIT §42.2c: a QUIET top-edge chip
   ([data-kyield]) is never an obstacle for a notice chip; it slides along the top edge / one row down, or hides until the notice goes.
   Family check: every bottom tab (Hành sự, Dư đồ, Hậu cung, …) on Fold 755x1000 + iPad 1180x820 (+ phone 412x915), promo chip off vs on,
   HELD notice (the longest live line, CTM_WAIT.saveBlocked) + a normal notice: SEEN (viewport, on top at its centre), never over the promo chip,
   and with the promo chip on never worse than with it off; the promo chip comes back once the notice goes.
   usage: node dev/test/kk77-promoband.js [root]   MUTATE=1: the promo chip is no quiet chip (no data-kyield, LIVE form) → Fold rows FAIL. */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const SV=path.join(__dirname,'fixtures/world30-met.json');const ROOT=process.argv[2]||null;const MUT=process.env.MUTATE||'';
const {serve,BASE}=require('./coop-serve.js');let bad=0;const ok=(c,m,x)=>{if(!c)bad++;console.log((c?'ok  ':'FAIL')+' '+m+(x!==undefined?' '+JSON.stringify(x):''))};
const T=[];
(async()=>{const b=await chromium.launch();
 for(const [W,H,dev] of [[755,1000,'Fold'],[1180,820,'iPad'],[412,915,'phone']]){
  const ctx=await b.newContext({viewport:{width:W,height:H},reducedMotion:'reduce'});await serve(ctx,ROOT);
  await ctx.addInitScript(()=>{window.COOP_URL='http://127.0.0.1:9/'});const p=await ctx.newPage();const pe=[];p.on('pageerror',e=>pe.push(String(e)));
  await p.goto(BASE,{waitUntil:'domcontentloaded',timeout:180000});await p.waitForFunction(()=>typeof start==='function'&&typeof kitNotice==='function',null,{timeout:180000});await p.waitForTimeout(800);
  await p.evaluate(d=>{document.querySelectorAll('#kload,#kroul,#kroulw,#klife').forEach(e=>e.remove());document.getElementById('title').hidden=true;/* KK81: the «Điều mới trong cung» notes card (jnotes tick, 1.5 s timer) opened mid-run on a calm screen → #modal up → the notice chip waits (dlgOpen, right) → «hidden» rows; harness setup marks the notes seen */try{const N=window.CTM_NOTES_UI;if(N&&N.list&&N.list.length)localStorage.setItem('ctm-notes-seen',N.list[0].id)}catch(e){}SLOT=3;Q=[];quiet=true;deser(JSON.parse(d));quiet=false;try{Q.length=0;closeModal()}catch(e){}render()},fs.readFileSync(SV,'utf8'));
  await p.waitForTimeout(1500);
  if(MUT)await p.evaluate(()=>{const f=window.kitPromoChip;window.kitPromoChip=r=>f(r).replace(' data-kyield="1"','');window.kitYieldFix=()=>{}});
  const tabs=await p.evaluate(()=>[...document.querySelectorAll('#tabs [data-tab]')].filter(e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden').map(e=>e.dataset.tab));
  const base={};
  for(const tb of tabs){
   for(const promo of [0,1]){
    await p.evaluate(([on,tb])=>{window.kitPromoHook=on?()=>({months:2,rank:"Tần"}):()=>null;/* KK83 (RV-200 FAIL-1): on LIVE the §77c stage chip stands only when the HUD slot «Sắc phong» (kitHudSlotHook) has no data — promo-on rows null the HUD slot so the chip really mounts; off rows put LIVE's hook back */if(!('__kk83Hud' in window))window.__kk83Hud=window.kitHudSlotHook;window.kitHudSlotHook=on?()=>null:window.__kk83Hud;try{Q.length=0;closeModal()}catch(e){}const b=document.querySelector(`#tabs [data-tab="${tb}"]`);if(b)b.click();try{render()}catch(e){}try{kitPromoMount()}catch(e){}},[promo,tb]);await p.waitForTimeout(900);
    for(const hold of [1,0]){
     await p.evaluate(h=>{try{kitNoticeDrop('kk77*')}catch(e){}kitNotice({id:'kk77'+h,line:h?((typeof CTM_WAIT!=='undefined'&&CTM_WAIT.saveBlocked)||'Nơi này sắp đóng cửa, mời tiểu chủ rời đi'):'Trong cung có tin mới',sticky:!!h,hold:!!h,pulse:!!h,again:true})},hold);
     /* KK79 (MAIN 191: row «tab act: promo off · normal notice hidden» flaked ~1/3): the notice chip is placed on the next frame / after the tab's
        render; one fixed 900 ms read raced it. Read until it settles: SEEN and clear of the promo chip, or 3.5 s (then the last read is the verdict) */
     let s=null;for(let w=0;w<14;w++){await p.waitForTimeout(250);s=await p.evaluate(()=>{const c=document.getElementById('kntchip');const dg=()=>{const m=document.getElementById('modal');return{modal:!!(m&&!m.hidden),mt:m&&!m.hidden?(m.querySelector('h2,h3,.ktitle,.kfh')||m).textContent.trim().slice(0,60):'',kdlg:document.body.classList.contains('kdlg-on'),kbk:document.body.classList.contains('kbk-open'),q:(typeof Q!=='undefined'?Q.length:-1)}};if(!c)return{seen:false,why:'none',dg:dg()};const st=getComputedStyle(c),r=c.getBoundingClientRect();
      const inV=r.width>0&&r.left>=0&&r.top>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1;const t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
      const k=document.querySelector('#stage>.kpromo');let ov=0,pv=null;if(k&&k.getClientRects().length){pv=getComputedStyle(k).visibility!=='hidden';if(pv){const q=k.getBoundingClientRect();ov=Math.max(0,Math.min(r.right,q.right)-Math.max(r.left,q.left))*Math.max(0,Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top))}}
      const sn=st.visibility!=='hidden'&&inV&&!!t&&(t===c||c.contains(t));return{seen:sn,dg:sn?undefined:Object.assign(dg(),{top:t?(t.id||t.className||t.tagName).toString().slice(0,40):''}),slot:c.dataset.slot,ov:Math.round(ov),promoVis:pv,r:[r.left,r.top,r.width,r.height].map(Math.round)}});if(s.seen&&!s.ov&&w>=1)break}
     const k=dev+tb+hold;if(!promo)base[k]=s.seen;if(promo&&dev!=='phone'&&s.promoVis!==null)global.__kk83Mounted=(global.__kk83Mounted||0)+1;
     const good=s.seen&&!s.ov||(promo&&!base[k]&&!s.ov);T.push([dev,tb,promo?'on':'off',hold?'held':'normal',s.seen?'SEEN':'hidden',s.slot||'-',promo?(s.promoVis===null?'not on this screen':s.promoVis?'shown':'stepped aside'):'-']);
     /* gated: Fold + iPad, every row where the promo chip is on this screen (stage tabs) or off; a tab without the stage (no promo chip) with the
        chip on, and the phone, are INFO rows: their hidden notices are the same on LIVE 06f1c98a (Dư đồ top-bar flip / chip wider than 412 px) */
     const gate=dev!=='phone'&&(!promo||s.promoVis!==null);
     if(!gate&&!good){console.log(`INFO ${dev} tab ${tb}: promo ${promo?'ON':'off'} · ${hold?'HELD':'normal'} notice hidden (no promo chip on this screen / phone — same on LIVE)`)}else
     ok(good,`${dev} tab ${tb}: promo ${promo?'ON':'off'} · ${hold?'HELD':'normal'} notice ${s.seen?'SEEN':(promo&&!base[k]?'hidden = same as promo off (pre-existing)':'hidden')}${s.ov?' OVER the promo chip':''}`,s);
     if(process.env.SHOT&&(tb===tabs[0]||tb==='map'))await p.screenshot({path:`${process.env.SHOT}/${dev}-${tb}-p${promo}-h${hold}.png`});
     await p.evaluate(()=>{try{kitNoticeDrop('kk77*')}catch(e){}});await p.waitForTimeout(800);
     if(promo){const back=await p.evaluate(()=>{const k=document.querySelector('#stage>.kpromo');return !k||!k.getClientRects().length||getComputedStyle(k).visibility!=='hidden'});ok(back,`${dev} tab ${tb}: notice gone → promo chip back`)}}}}
  ok(!pe.length,`${dev}: no page error`,pe.slice(0,3));if(dev!=='phone'){ok((global.__kk83Mounted||0)>0,`${dev}: the §77c promo chip stood on the stage in ≥1 promo-on row (gate bites; RV-200 FAIL-1)`);global.__kk83Mounted=0}await ctx.close()}
 await b.close();
 console.log('\n| device | tab | promo | notice | chip | slot | promo chip |\n|---|---|---|---|---|---|---|\n'+T.map(r=>'| '+r.join(' | ')+' |').join('\n'));
 console.log(bad?`FAIL ${bad}`:'ALL OK');process.exit(bad?1:0)})();
