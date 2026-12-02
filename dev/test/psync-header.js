/* F-PSYNC (C-PLAY-1 B12 / B34 / B63, law 11): every header / top-bar field that mirrors state reads the ONE live source, on every phase and after load.
   STATIC (dev/build/j*.js): no top-bar builder reads the raw palace clock (S.buoi / used) itself — the hud2 «buổi» chip (j19 / j42 / jkc / jkc2), the
     stage time chip (jk3 k3time) and the HUD date line (j6 me-d) read j76 hudClock(); srvTitle / srvRows / srvRoadHTML / the self card read srvMShown().
   RUNTIME: (B12) a tú nữ life (3 selection days): on every beat the top bar's buổi (jk3 .k3time + hud2 buoi chip) = the scene card's buổi, khắc follow;
     (B34) a cung nữ (cnv) life before the selection: no header / title names a mistress; after it, the title names the real one;
     (B63) the «Kiếp thứ …» number is written into the save: another device (longer life log) and a reloaded copy read the same number.
   usage: node dev/test/psync-header.js [devDir]   (devDir default = this repo's dev/; run python3 dev/build/assemble.py first) */
require('./lib/bigpage');const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const ROOT=path.resolve(process.argv[2]||path.join(__dirname,'..'));
let bad=0;const ok=(c,m,x)=>{if(!c){bad++;console.log('FAIL',m,x!==undefined?JSON.stringify(x).slice(0,700):'')}else console.log('ok',m)};
/* ---- static ---- */
const B=path.join(ROOT,'build');const src=f=>{try{return fs.readFileSync(path.join(B,f),'utf8')}catch(e){return''}};
const H2='c("buoi",`${BUOI[S.buoi||0]';const st={hud2Raw:['j19.js','j42.js','jkc.js','jkc2.js'].filter(f=>src(f).includes(H2)),
 k3Raw:/const w=String\(BUOI\[S\.buoi\|\|0\]\)/.test(src('jk3.js')),meDRaw:/\$\{BUOI\[S\.buoi\|\|0\]\} · \$\{S\.wx/.test(src('j6.js')),
 srvRaw:['function srvTitle(){if(!S||!S.srv)return"";if(S.srv.lau>0)return"Cung nữ Tân Giả khố";const m=srvM()','function srvRows(){const m=srvM()','function srvRoadHTML(){const m=srvM()','function srvHud2(){const el=$("hud2");if(!el)return;const col=el.classList.contains("col");const m=srvM()','function srvCourtRow(){const m=srvM()','function srvMapFix(){const m=srvM()','if(k==="home"&&isSrv()){const m=srvM()'].filter(x=>src('j42.js').includes(x)).length,
 lifeRaw:!/S\.lifeNo>0\)return S\.lifeNo/.test(src('jge.js'))};
console.log('STATIC',JSON.stringify(st));
ok(!st.hud2Raw.length,'hud2 «buổi» chip reads hudClock() in every builder (j19 / j42 / jkc / jkc2)',st.hud2Raw);
ok(!st.k3Raw&&!st.meDRaw,'stage time chip (jk3) and HUD date line (j6) read hudClock()',st);
ok(!st.srvRaw,'cung nữ title / rows / road / hud2 «Chủ:» chip / Trong cung row / map tag / room name read srvMShown() (no mistress before the selection)',st.srvRaw);
ok(!st.lifeRaw,'«Kiếp thứ …» reads the number stored in the save (S.lifeNo)');
/* F-PSYNC-2: probe of EVERY «Về phòng» control (top-bar #k3room, Dư đồ top row via plMap, closing-notice chip via homeWay, homeGo) */
const HPDEF=`window.__hp=function(){try{k3Shell()}catch(e){}const rb=document.getElementById('k3room');const vis=!!(rb&&!rb.hidden&&rb.offsetParent!==null&&getComputedStyle(rb).display!=='none');
 let row=false;try{row=plMap('<div class="maptools"><span><button class="btn mz" data-mapz="1">+</button></span></div>').includes('data-plhome')}catch(e){}
 const w=typeof homeWay==='function'?homeWay():null;let go=null;try{const p0=S.place,u0=used;go=homeGo();if(S.place!==p0||used!==u0)go='MOVED'}catch(e){go='err'}
 let tap=null;try{if(rb&&!rb.hidden){const q0=Q.length,p0=S.place;rb.click();tap={moved:S.place!==p0}}}catch(e){}
 return{pend:srvPend(),vis,row,way:w?(w.at?'at':'away'):null,go,tap,unplaced:typeof homeUnplaced==='function'?homeUnplaced():'nogate'}};`;
/* F-PSYNC-2 r2 (F-RV9): every life WITHOUT a walk home hides the plaque where its tap would do nothing; a consort away from her room keeps «Về phòng · N khắc» and the tap walks her home */
const CONS=`(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));const o={};const rbv=()=>{try{k3Shell()}catch(e){}const rb=document.getElementById('k3room');return !!(rb&&!rb.hidden&&rb.offsetParent!==null&&getComputedStyle(rb).display!=='none')};
 for(let i=0;i<60;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(!(S&&S.origin&&S.origin.k!=='cnv'&&!isSrv()&&!isKc()&&!S.out))continue;S.kcPick='cung';try{nlAccept()}catch(e){}
  for(let n=0;n<80&&Q.length&&!S.dead&&!(S.selx2&&S.selx2.done&&!Q.length);n++){const m=Q[0];try{showModal()}catch(e){}await sl(25);if(m.pid==='kc2Sel'){Q.shift();S.selx.done=1;S.selx.art='';try{selxSelDo(10)}catch(e){}continue}if(m.opts){try{chooseM(0)}catch(e){Q.shift()}}else{try{closeModal()}catch(e){Q.shift()}}try{document.querySelectorAll('.kmov,#kprevov,#kg82,#kpod,.kpod').forEach(x=>x.remove())}catch(e){}}
  try{render()}catch(e){}await sl(80);if(!S.dead&&!Q.length&&!isSrv()&&!S.out&&!document.documentElement.classList.contains('selxdays'))break}
 o.k=S.origin.k;
 o.homeAt=!!(homeWay()&&homeWay().at);const pk=places()[0].k;S.place=pk;try{render()}catch(e){}await sl(80);const w=homeWay();
 const rb0=document.getElementById('k3room');o.dbg=rb0?{h:rb0.hidden,c:rb0.className,d:getComputedStyle(rb0).display,sx:document.documentElement.className.slice(0,80),h2:document.querySelector('header.hud')&&getComputedStyle(document.querySelector('header.hud')).display}:null;o.away={vis:rbv(),at:w&&w.at,label:w&&w.label,ok:w&&w.ok};const rb=document.getElementById('k3room');let t0=S.place;try{k3Shell();if(rb&&!rb.hidden)rb.click()}catch(e){}await sl(120);o.away.tap=S.place!==t0&&S.place==='home';
 S.place='home';try{render()}catch(e){}await sl(60);o.kc={};S.place=pk;S.kc={inPal:0};try{render()}catch(e){}await sl(80);o.kc={kcOn:isKc(),way:homeWay(),vis:rbv()};delete S.kc;
 return o})()`;
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'});
 await ctx.route('http://localhost:8813/**',r=>{const u=new URL(r.request().url());const f=path.join(ROOT,decodeURIComponent(u.pathname));if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404,body:''});
  return r.fulfill({status:200,contentType:f.endsWith('.html')?'text/html; charset=utf-8':f.endsWith('.js')?'application/javascript':'application/octet-stream',body:fs.readFileSync(f)})});
 const p=await ctx.newPage();p.setDefaultTimeout(240000);const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p.goto('http://localhost:8813/index.html',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof selxDay==='function');
 await p.evaluate(()=>{SLOT=3;document.getElementById('title').hidden=true;try{store.set(NL_KEY,null)}catch(e){}start()});await p.waitForFunction(()=>typeof S!=='undefined'&&S&&S.origin);
 await p.evaluate(HPDEF);
 const r=await p.evaluate(async()=>{const out={b12:[],b34:{},b63:{}};const sl=ms=>new Promise(r=>setTimeout(r,ms));const BW=w=>String(w||'').replace(/^Buổi /,'').toLowerCase();
  const bar=()=>{const t=document.querySelector('.k3time');const h2=document.querySelector('#hud2 [data-hx=buoi]');return {k3:t?t.getAttribute('aria-label'):'',h2:h2?h2.textContent:''}};
  for(let i=0;i<600;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(S&&S.origin&&typeof selxDaysFit==='function'&&selxDaysFit())break}S.kcPick="cung";nlAccept();
  for(let n=0;n<60&&Q.length&&!S.dead&&!(S.selx2&&S.selx2.done);n++){const m=Q[0];try{showModal()}catch(e){}await sl(30);
   const hd=(String(m.h||'').match(/<small>([^<]*)<\/small>/)||[])[1]||'';const sb=(hd.match(/Buổi (sáng|trưa|chiều|tối)/)||[])[1]||'';
   if(sb){const x=bar();out.b12.push({day:S.selx2&&S.selx2.days,scene:sb,k3:BW((x.k3.match(/^Buổi ([^,\s]+)/)||[])[1]),h2:BW((x.h2.match(/^(\S+)/)||[])[1]),k3t:x.k3})}
   if(m.pid==="kc2Sel"){Q.shift();S.selx.done=1;S.selx.art="";selxSelDo(10);break}
   if(m.opts){chooseM(0)}else closeModal();try{document.querySelectorAll('.kmov,#kprevov,#kg82,#kpod,.kpod').forEach(x=>x.remove())}catch(e){}}
  for(let i=0;i<600;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(S&&S.origin&&S.origin.k==="cnv")break}S.kcPick="cung";nlAccept();try{renderHUD()}catch(e){}await sl(30);
  const mn=()=>(liveRivals(true)||[]).filter(v=>v.name&&(document.getElementById('me-r').textContent+'|'+srvTitle()).includes(v.name)).map(v=>v.name);
  const prov=S.srv&&RV(S.srv.mid)&&RV(S.srv.mid).name;const H2=(document.getElementById('hud2')||{}).innerHTML||'';let CR='';try{CR=JSON.stringify(kitCourtRows().map(x=>x&&x.who))}catch(e){CR='err '+e.message}
  let PL='';try{PL=JSON.stringify(placeInfo?placeInfo('home'):'')}catch(e){}const HD=(document.querySelector('#game > header.hud')||{}).innerText||'';const STG=(document.getElementById('stage')||{}).innerText||'';
  out.home={pre:window.__hp()};{const S0=S;S=JSON.parse(JSON.stringify(S0));out.home.oldSave=window.__hp();S=S0}out.b34.pre={sel:!!(S.selx&&!S.selx.done),mr:document.getElementById('me-r').textContent,title:srvTitle(),named:mn(),prov,hud2:H2.includes(prov),court:CR.includes(prov),place:PL.includes(prov)||/Phòng cung nữ ·/.test(PL),hdr:HD.includes(prov),stage:STG.includes(prov),srvCourt:!!srvCourtRow(),place0:S.place,deck:JSON.stringify((deck||[]).map(x=>x.n+' '+(x.t||''))).includes(prov)||(deck||[]).some(x=>x.n==='Theo hầu chủ'),visit:JSON.stringify((S.visit&&S.visit.people||[]).map(x=>x.name+'|'+(x.info||''))).includes(prov)};
  for(let n=0;n<30&&Q.length&&!(S.selx&&S.selx.done);n++){const m=Q[0];if(m.pid==="kc2Sel"){Q.shift();S.selx.done=1;S.selx.art="";kc2SelDo(10);break}if(m.opts)chooseM(0);else closeModal()}
  try{renderHUD();render()}catch(e){}await sl(30);out.home.post=window.__hp();{const S0=S;S=JSON.parse(JSON.stringify(S0));out.home.placedSave=window.__hp();S=S0}const pp=S.place,pv=S.visit;S.place='nvp';S.visit=srvVisitOf('nvp');try{render()}catch(e){}await sl(60);out.home.srvAway=window.__hp();try{const tb=[...document.querySelectorAll('#tabs [data-tab]')].find(x=>x.dataset.tab!==tab&&x.dataset.tab!=='go'&&!x.disabled);out.home.tabBtn=!!tb;if(tb)tb.click()}catch(e){}await sl(150);out.home.srvTab=window.__hp();{const rb=document.getElementById('k3room');try{if(rb&&!rb.hidden)rb.click()}catch(e){}await sl(60);out.home.srvTabAfter=window.__hp()}{const gb=document.querySelector('#tabs [data-tab="go"]');out.home.goBtn=!!gb;if(gb){gb.click();await sl(200);out.home.srvMap=window.__hp();out.home.srvMap.tab=tab}try{const hb=[...document.querySelectorAll('#tabs [data-tab]')].find(x=>x.dataset.tab!=='go'&&x.dataset.tab!==tab);if(hb)hb.click();await sl(100);k3Home()}catch(e){}}S.place=pp;S.visit=pv;try{K3SH.home=true;render()}catch(e){}out.b34.post={title:srvTitle(),real:S.srv&&RV(S.srv.mid)&&RV(S.srv.mid).name,place:S.place,lau:S.srv&&S.srv.lau,deck:(deck||[]).length};
  const k1=geK.lifeNo();const raw=JSON.stringify(S);const L0=lifeLog();store.set('cung-luanhoi',L0.concat([{n:'a'},{n:'b'}]));const k2=geK.lifeNo();S=JSON.parse(raw);const k3=geK.lifeNo();store.set('cung-luanhoi',L0);
  out.b63={thisDevice:k1,otherDevice:k2,reloadedCopy:k3};return out});
 const mis=r.b12.filter(x=>x.scene!==x.k3||x.scene!==x.h2);const bu=[...new Set(r.b12.map(x=>x.day+':'+x.scene))];
 console.log('B12 beats',r.b12.length,'buổi seen',bu.join(' '),'mismatch',mis.length);
 ok(r.b12.length>=10&&bu.length>=6,'B12: the selection days pass through several buổi',bu);
 ok(!mis.length,'B12: on every beat the top bar buổi (k3time + hud2 chip) = the scene card buổi',mis.slice(0,6));
 console.log('B34',JSON.stringify(r.b34));
 ok(r.b34.pre.sel&&!r.b34.pre.named.length&&!r.b34.pre.hud2&&!r.b34.pre.court&&!r.b34.pre.place&&!r.b34.pre.hdr&&!r.b34.pre.srvCourt,'B34 (755x1000): before the selection no header / hud2 chip (status sheet) / Trong cung row / room name names the provisional mistress',r.b34.pre);
 ok(r.b34.post.real&&r.b34.post.title.includes(r.b34.post.real),'B34: after the selection the title names the real mistress',r.b34.post);
 ok(r.b34.pre.place0==='nvp'&&!r.b34.pre.stage&&!r.b34.pre.visit&&!r.b34.pre.deck,'B34: before the selection she waits at Nội vụ phủ — not in the provisional mistress\'s palace, the mistress not on her stage / visit list / act deck',r.b34.pre);
 ok((r.b34.post.place==='home'||r.b34.post.place==='tgk')&&r.b34.post.deck>0,'B34: the selection then puts her in her real place (home / Tân Giả khố) and deals her real deck',r.b34.post);
 console.log('HOME fold',JSON.stringify(r.home));
 ok(r.home.pre.pend&&r.home.pre.unplaced&&!r.home.pre.vis&&!r.home.pre.row&&r.home.pre.way===null&&r.home.pre.go===false,'F-PSYNC-2 (755x1000): while unplaced no «Về phòng» control is visible (top bar, Dư đồ row), homeWay() = null, homeGo() walks nowhere',r.home.pre);
 ok(r.home.oldSave.unplaced&&!r.home.oldSave.vis&&r.home.oldSave.way===null&&!r.home.placedSave.unplaced,'F-PSYNC-2: a save reloaded mid-selection stays gated (no control); a placed save is open',{old:r.home.oldSave,placed:r.home.placedSave});
 ok(!r.home.post.pend&&!r.home.post.unplaced,'F-PSYNC-2: after the selection she is placed (gate open)',r.home.post);
 ok(!r.home.srvAway.vis&&r.home.srvAway.way===null&&r.home.srvAway.go===false,'F-PSYNC-2 r2 (755x1000): a PLACED cung nữ away from her room (no way home) — her room page open: no «Về phòng» plaque',r.home.srvAway);
 ok(r.home.srvTab.vis&&!r.home.srvTabAfter.vis,'F-PSYNC-2 r2 (755x1000): with a tab covering her room the plaque stays as the way BACK to the room page (it does something), and is gone once there',{tab:r.home.srvTab,after:r.home.srvTabAfter});
 ok(r.home.goBtn&&r.home.srvMap&&!r.home.srvMap.vis,'F-PSYNC-2 r3 (755x1000): placed cung nữ away + Dư đồ tab open: no «Về phòng» plaque (k3Home would leave the map up = dead tap)',r.home.srvMap);
 console.log('B63',JSON.stringify(r.b63));
 ok(r.b63.thisDevice===r.b63.otherDevice&&r.b63.thisDevice===r.b63.reloadedCopy,'B63: the same save reads the same «Kiếp thứ …» on another device and after reload',r.b63);
 const p2=await (await b.newContext({viewport:{width:1180,height:820},serviceWorkers:'block'})).newPage();p2.setDefaultTimeout(240000);p2.on('pageerror',e=>errs.push(e.message.slice(0,200)));
 await p2.context().route('http://localhost:8813/**',r2=>{const u=new URL(r2.request().url());const f=path.join(ROOT,decodeURIComponent(u.pathname));if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory())return r2.fulfill({status:404,body:''});
  return r2.fulfill({status:200,contentType:f.endsWith('.html')?'text/html; charset=utf-8':f.endsWith('.js')?'application/javascript':'application/octet-stream',body:fs.readFileSync(f)})});
 await p2.goto('http://localhost:8813/index.html',{waitUntil:'domcontentloaded'});await p2.waitForFunction(()=>typeof start==='function'&&typeof selxDay==='function');
 await p2.evaluate(()=>{SLOT=3;document.getElementById('title').hidden=true;try{store.set(NL_KEY,null)}catch(e){}start()});await p2.waitForFunction(()=>typeof S!=='undefined'&&S&&S.origin);
 await p2.evaluate(HPDEF);
 const ip=await p2.evaluate(async()=>{for(let i=0;i<600;i++){try{store.set(NL_KEY,null)}catch(e){}start();if(S&&S.origin&&S.origin.k==="cnv")break}S.kcPick="cung";nlAccept();try{renderHUD();render()}catch(e){}await new Promise(r=>setTimeout(r,60));
  const prov=S.srv&&RV(S.srv.mid)&&RV(S.srv.mid).name;let CR='';try{CR=JSON.stringify(kitCourtRows().map(x=>x&&x.who))}catch(e){}
  const hpre=window.__hp();const base={sel:!!(S.selx&&!S.selx.done),prov,title:srvTitle(),hud2:((document.getElementById('hud2')||{}).innerHTML||'').includes(prov),court:CR.includes(prov),hdr:((document.querySelector('#game > header.hud')||{}).innerText||'').includes(prov),place:S.place,stage:((document.getElementById('stage')||{}).innerText||'').includes(prov)};for(let n=0;n<30&&Q.length&&!(S.selx&&S.selx.done);n++){const m=Q[0];if(m.pid==='kc2Sel'){Q.shift();S.selx.done=1;S.selx.art='';kc2SelDo(10);break}if(m.opts)chooseM(0);else closeModal()}
  try{renderHUD();render()}catch(e){}await new Promise(r=>setTimeout(r,60));const hpost=window.__hp();S.place='nvp';S.visit=srvVisitOf('nvp');try{render()}catch(e){}await new Promise(r=>setTimeout(r,60));const haway=window.__hp();
  return{...base,hpre,hpost,haway}});
 console.log('B34 iPad',JSON.stringify(ip));
 ok(ip.sel&&!ip.hud2&&!ip.court&&!ip.hdr&&!ip.stage&&ip.place==='nvp'&&!ip.title.includes(ip.prov),'B34 (1180x820): before the selection no header / hud2 chip / Trong cung row / stage names the provisional mistress; she waits at Nội vụ phủ',ip);
 ok(!ip.hpre.vis&&!ip.hpre.row&&ip.hpre.way===null&&ip.hpre.go===false&&ip.hpre.unplaced,'F-PSYNC-2 (1180x820): while unplaced the «Về phòng» plaque is gone (top bar, Dư đồ row), homeGo() walks nowhere',ip.hpre);
 ok(!ip.hpost.unplaced&&!ip.hpost.vis&&!ip.haway.vis&&ip.haway.way===null,'F-PSYNC-2 r2 (1180x820): placed cung nữ (home and away) has no way home = no «Về phòng» plaque (it would do nothing); the unplaced gate is open',{hpost:ip.hpost,haway:ip.haway});
 const cI=await p2.evaluate(CONS),cF=await p.evaluate(CONS);console.log('CONS iPad',JSON.stringify(cI),JSON.stringify(cI.dbg),'Fold',JSON.stringify(cF));
 ok(cI.homeAt&&cI.away.vis&&cI.away.at===0&&/Về phòng · /.test(cI.away.label)&&cI.away.tap,'F-PSYNC-2 r2 (1180x820): a consort away from her room still has «Về phòng · N khắc» and the tap walks her home',cI.away);
 ok(cI.kc.kcOn&&cI.kc.way===null&&!cI.kc.vis,'F-PSYNC-2 r2 (1180x820): Kính sự mode (no way home) has no plaque',cI.kc);
 ok(cF.away.vis&&cF.away.at===0&&cF.away.tap,'F-PSYNC-2 r2 (755x1000): a consort away from her room still has «Về phòng» and the tap walks her home',cF.away);
 ok(cF.kc.kcOn&&cF.kc.way===null,'F-PSYNC-2 r2 (755x1000): Kính sự mode: no way home',cF.kc);
 ok(!errs.length,'no page errors',errs);
 await b.close();console.log(bad?`${bad} FAIL`:'ALL PASS');process.exit(bad?1:0)})();
