/* E2-TUNU-ENTRY-2 (RV-E2-62 FAIL 1–4): REAL TAPS on the identity card of every origin × both roads, Fold 755x1000 + iPad 1180x820, then the «Dò hỏi ma ma»
   tier card and its results. Taps = Playwright clicks on the shown buttons (road plaque [data-kcp], «Nhận thân phận» [data-nl=ok], the #modal options);
   only the dice of a new life (start() reroll to the wanted origin) and the walk to the day-1 free card run in page code.
   node dev/test/e2-tunu-taps.js <dev dir> <shot dir OUTSIDE git> [fold,ipad]
   prints one row per origin · road · device: card title | header before | row «Vào cung» | header after (day 1), then the B11 rows; exit 1 when a header
   before ≠ after, a home row ≠ «Chưa vào cung», a nặng tier equal to a cheaper one is not dimmed, or a tier's result card does not name what she learnt. */
const {chromium}=(require('./lib/bigpage'),require('playwright'));const KO=require('./lib/kopts');const fs=require('fs'),path=require('path');
const ROOT=path.resolve(process.argv[2]||path.join(__dirname,'..'));const OUT=process.argv[3]||'/tmp/e2-tunu-taps';fs.mkdirSync(OUT,{recursive:true});
const DEV0={fold:{width:755,height:1000},ipad:{width:1180,height:820}};const DEV=Object.entries(DEV0).filter(([k])=>!process.argv[4]||process.argv[4].split(',').includes(k));
const OG=process.env.OG?process.env.OG.split(","):["tt","dtq","muoi","td","ch","thd","cn","nc","bd","pf","cnv"]/* RV-E2-69 law 11: + the Bắc Địch / Phù Tang princesses */;let bad=0;const fail=m=>{bad++;console.log('FAIL',m)};
(async()=>{const b=await chromium.launch();
 for(const [dn,vp] of DEV){const ctx=await b.newContext({viewport:vp,serviceWorkers:'block'});
  await ctx.route('http://localhost:8813/**',r=>{const u=new URL(r.request().url());const f=path.join(ROOT,decodeURIComponent(u.pathname));if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404,body:''});return r.fulfill({status:200,contentType:f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream',body:fs.readFileSync(f)})});
  await ctx.route(/fonts\.(googleapis|gstatic)\.com/,r=>r.abort());
  await KO.install(ctx);const p=await ctx.newPage();p.setDefaultTimeout(240000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  await p.goto('http://localhost:8813/index.html',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof selxDay==='function',null,{timeout:300000});
  await p.evaluate(()=>{SLOT=3;document.getElementById('title').hidden=true;try{store.set(NL_KEY,null)}catch(e){}start()});await p.waitForFunction(()=>typeof S!=='undefined'&&S&&S.origin,null,{timeout:120000});
  const clean=()=>p.evaluate(()=>{document.querySelectorAll('[id^="kroul"],.kroul,.kroul-ov,.kbd,#klife,.kmov,#kprevov,#kg82').forEach(x=>x.remove())});
  const hdr=()=>p.evaluate(()=>((document.getElementById('me-r')||{}).textContent||'').trim());
  /* a REAL tap like a player: a thẻ gỗ plaque = lift + «Chọn» (KO.tap); a card of a hand (KIT §101 kitHand) = tap lifts it, then the green ✓ (.khconf .khok) chooses it */
  const clearCover=()=>p.evaluate(()=>{const v=x=>x&&x.offsetParent!==null;const g=[...document.querySelectorAll('[data-klife="go"],.krskip')].find(v);if(g)g.click()});
  const realTap=async h=>{await KO.tap(p,h,{timeout:8000});await p.waitForTimeout(700);const ok=await p.$('.khconf:not([hidden]) .khok');if(ok&&await ok.isVisible()){await ok.click({timeout:8000});await p.waitForTimeout(500)}};
  /* a late cover («Sửa soạn nhập cung») over the card steals the tap: clear it like a player and tap again (the handle is read fresh each try) */
  const retry=async f=>{for(let k=0;k<4;k++){try{return await f()}catch(e){await clearCover();await p.waitForTimeout(1500)}}return false};
  const tapSel=sel=>retry(async()=>{const h=await p.evaluateHandle(sel=>__kopts('any').find(b=>b.matches(sel)&&__koptSeen(b))||null,sel);const el=h.asElement();if(!el)return false;const f=await p.evaluateHandle(b=>__koptFace(b),el);await realTap(f.asElement());return true});
  const seeSel=sel=>p.evaluate(sel=>!!__kopts('any').find(b=>b.matches(sel)&&__koptSeen(b)),sel);
  const tapOpt=i=>retry(async()=>{const h=await p.evaluateHandle(i=>__kopts().find(b=>b.dataset.m==String(i))||null,i);const el=h.asElement();if(!el)return false;const f=await p.evaluateHandle(b=>__koptFace(b),el);await realTap(f.asElement());return true});
  const shot=async n=>{await p.screenshot({path:path.join(OUT,`${dn}-${n}.png`)})};
  for(const og of (process.env.B11ONLY?[]:OG))for(const road of ["cung","nha"]){/* B11ONLY=1: only the Dò hỏi part */
   const ok=await p.evaluate(([og,road])=>{for(let i=0;i<900;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(S&&S.origin&&S.origin.k===og)break}if(!S||S.origin.k!==og)return 0;if(road==="nha"&&!kcOk(og))return -1;return 1},[og,road]);
   if(ok<1){if(ok===0)console.log('skip',og,'(no life)');continue}
   /* a new life opens like a player sees it: the cover «Sửa soạn nhập cung» (its «Vào cung ngay» once the pictures are slow), the «Luân hồi» roulette («Bỏ qua»),
      then the identity card — tap through each, then the road plaque */
   const RS=`[data-kcp="${road}"]`;let up=false,calm=0,c2=0;
   for(let k=0;k<120&&!up;k++){const cov=await p.evaluate(()=>{const v=x=>x&&x.offsetParent!==null;const g=[...document.querySelectorAll('[data-klife="go"],.krskip')].find(v);if(g){g.click();return 1}return [...document.querySelectorAll('#klife,[id^="kroul"],.kroul-ov')].some(v)?1:0});
    if(!cov&&await seeSel(RS)){if(++calm>=4){up=true;break}}else calm=0;
    if(!cov&&!(await seeSel(RS))&&await seeSel('[data-nl="ok"]')&&++c2>=6)break;await p.waitForTimeout(400)}
   /* an origin with no home road (cn) has no «Con đường» section: the card holds only «Nhận thân phận» — she enters at once */
   const noRoad=!up&&!(await p.evaluate(og=>kcOk(og),og))&&await seeSel('[data-nl="ok"]');
   if(!up&&!noRoad){await shot(`noplaque-${og}-${road}`);fail(`${dn} ${og}: no road plaque ${road} on the identity card`);continue}
   /* RV-E2-69 (law 11): SWITCH=1 taps the OTHER road first, then this one (a player who looks at «Ở nhà…» and comes back) — the header must follow */
   if(!noRoad&&process.env.SWITCH){await tapSel(`[data-kcp="${road==="cung"?"nha":"cung"}"]`);await p.waitForTimeout(500)}
   if(!noRoad)await tapSel(RS);for(let k=0;k<60&&!(await seeSel('[data-nl="ok"]'));k++)await p.waitForTimeout(250);await p.waitForTimeout(500);
   if(!(await p.evaluate(r=>(S.kcPick||"cung")===r,road)))fail(`${dn} ${og}: the tap on road ${road} did not pick it`);
   const pre=await hdr();const card=await p.evaluate(()=>{const plain=h=>String(h||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();const c=plain(nlCardHTML());return{row:(c.match(/Vào cung (.{0,40}?) Tuổi/)||[])[1]||'?',ti:((document.querySelector('#modal .kpidn .kti')||{}).textContent||'').trim(),home:rankStage(S)}});
   await shot(`id-${og}-${road}`);
   if(!(await tapSel('[data-nl="ok"]')))fail(`${dn} ${og} ${road}: «Nhận thân phận» not on show`);await p.waitForTimeout(2500);await clean();await p.waitForTimeout(400);
   const post=await hdr();await shot(`d1-${og}-${road}`);
   console.log(dn,og,road,'|',card.ti,'|',pre,'|',card.row,'|',post);
   if(pre!==post)fail(`${dn} ${og} ${road}: header before «${pre}» ≠ after «${post}»`);
   if(road==="cung"&&og==="nc"){const t=await p.evaluate(()=>kc2L().title);if(pre!==t||post!==t)fail(`${dn} nc cung: hòa thân header «${pre}» → «${post}», ruled «${t}» until the emperor decides (MAIN 220 20:35Z)`)}
   if(og!=="cnv"&&card.ti&&card.ti!==pre)fail(`${dn} ${og} ${road}: the card's own title «${card.ti}» ≠ header «${pre}»`);
   if(road==="nha"&&card.row!=="Chưa vào cung")fail(`${dn} ${og} ${road}: row «Vào cung ${card.row}» (she does not enter now)`)}
  /* B11: muoi «Vào cung ngay», day 1, the door «Dò hỏi ma ma» → the tier card; three regards of the ma ma: low (nặng tells most), mid, high (nhẹ tells all → nặng dimmed) */
  for(const [lab,ma] of [["lo",-9],["mid",0],["hi",9]])for(const t of [0,1,2]){
   const r=await p.evaluate(ma=>{for(let i=0;i<900;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(S.origin.k==="muoi")break}S.kcPick="cung";window.__bot=1;nlAccept();
    for(let n=0;n<60&&Q.length;n++){const m=Q[0];if(m.pid==="selxD"&&m.opts&&m.opts.some(o=>/^Dò hỏi/.test(o.n)))break;if(m.opts)chooseM(0);else closeModal()}
    window.__bot=0;document.querySelectorAll('[id^="kroul"],.kroul,.kroul-ov,.kbd,#klife,.kmov,#kprevov,#kg82').forEach(x=>x.remove());
    const m=Q[0];if(!m||!m.opts)return null;S.bac=200;S.selx2.ma=ma;try{render()}catch(e){}showModal();return {di:m.opts.findIndex(o=>/^Dò hỏi/.test(o.n)),t:m.t}},ma);
   if(!r||r.di<0){fail(`${dn} B11 ${lab}: no day-1 free card`);continue}
   /* a kit motion scene (the gate «Vào Tuyển chọn» → «Vào điện») or a scene line may play before the card: watch it, tap it on like a player (selx-flow does the same) */
   await p.waitForTimeout(900);for(let k=0;k<40;k++){if(await p.evaluate(di=>!!__kopts().find(b=>b.dataset.m==String(di)&&__koptSeen(b))&&!document.querySelector('.kmov:not(.km-out),.kscn'),r.di))break;
    await clearCover();const mv=await p.$('.kmov:not(.km-out)');if(mv){await p.waitForTimeout(1200);const bt=await p.$('.kmov:not(.km-out) button');if(bt&&await bt.isVisible())await bt.click().catch(()=>{});else await mv.click().catch(()=>{})}
    else{const sc=await p.$('.kscn');if(sc)await sc.click().catch(()=>{})}await p.waitForTimeout(600)}
   if(!(await tapOpt(r.di))){await shot(`b11-${lab}-nodoor`);fail(`${dn} B11 ${lab}: door «Dò hỏi ma ma» not on show`);continue}await p.waitForTimeout(900);
   const faces=await p.evaluate(()=>{const m=Q[0];return {t:m&&m.t,o:(m&&m.opts||[]).map((o,i)=>{const bt=__kopts().find(b=>b.dataset.m==String(i));const fc=bt&&__koptFace(bt);const rc=fc&&fc.getBoundingClientRect();return{n:o.n,off:!!o.off||!!(bt&&__koptOff(bt)),face:bt?__koptText(bt):'',seen:bt?__koptSeen(bt):false,x:rc?Math.round(rc.left):-1}})}});
   if(t===0){await shot(`b11-${lab}-tiers`);console.log(dn,'B11',lab,'tiers:',JSON.stringify(faces));
    const order=faces.o.slice().sort((a,b)=>a.x-b.x).map(x=>x.n.replace(/ · .*/,'').slice(0,12)+(x.off?'(mờ)':''));console.log(dn,'B11',lab,'on-screen order L→R:',order.join(' | '))}
   const f=faces.o[t];if(!f)continue;
   if(t===2&&!f.off&&faces.o.slice(0,2).some(x=>!x.off&&/kể đủ/.test(x.face)))fail(`${dn} B11 ${lab}: nặng not dimmed though a cheaper tier tells all`);
   if(f.off){/* a dimmed card is [disabled]: the player's finger still lands on it — a mouse tap at its centre (the kit shows why it is shut) */
    const bb=await p.evaluate(t=>{const b=__kopts().find(x=>x.dataset.m==String(t));const r=b&&__koptFace(b).getBoundingClientRect();return r?{x:r.left+r.width/2,y:r.top+r.height/2}:null},t);if(bb)await p.mouse.click(bb.x,bb.y);await p.waitForTimeout(900);await shot(`b11-${lab}-t${t}-dim`);
    const why=await p.evaluate(t=>{const o=Q[0]&&Q[0].opts[t];return o&&o.off?o.off.why+(o.off.when?' · '+o.off.when:''):''},t);const shown=await p.evaluate(w=>!!w&&document.body.innerText.includes(w.split(' · ')[0]),why);
    console.log(dn,'B11',lab,'tier',t,'DIMMED',why,'| reason on screen after the tap:',shown);if(!why)fail(`${dn} B11 ${lab} tier ${t}: dimmed with no reason`);continue}
   const know0=await p.evaluate(()=>{const Z=S.selx2;return JSON.stringify([Z.know||{},Z.knowT||{}])});
   await tapOpt(t);await p.waitForTimeout(1800);
   const res=await p.evaluate(()=>{const v=x=>x&&x.offsetParent!==null;const bt=document.body.innerText;const mm=bt.match(/(KẾT QUẢ|THÀNH|HỎNG)\s*Dò hỏi ma ma[\s\S]{0,500}?Tiếp/);const c=mm?mm[0]:'';const Z=S.selx2;return{c:c.replace(/\s+/g,' ').slice(0,500),k:JSON.stringify([Z.know||{},Z.knowT||{}])}});
   await shot(`b11-${lab}-t${t}-res`);console.log(dn,'B11',lab,'tier',t,'RESULT',res.c);
   if(res.k!==know0&&!/Ma ma (kể|chỉ nói|dặn)/.test(res.c))fail(`${dn} B11 ${lab} tier ${t}: she learnt something but the result card does not name it («${res.c.slice(0,160)}»)`)}
  console.log(dn,'errors',errs.length,errs.slice(0,3));if(errs.length)bad++;await ctx.close()}
 await b.close();console.log(bad?`FAIL ${bad}`:'PASS');process.exit(bad?1:0)})();
