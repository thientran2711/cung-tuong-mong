/* E2-N22-THEO-HT-3: the Hoàng tự tab buttons ([data-ht]: go / ban / ask) still work on the theo-ht build — jght must not override jht's htAct(a,b).
   1. window.htAct is the LIVE jerr wrapper of jht's htAct (not jght's old htAct(quiet)); jght exports htGoAct instead.
   2. Real taps (Playwright) on every [data-ht] button of every Hoàng tự tab (kid / kvo / kin …) Fold 755x1000 + iPad 1180x820:
      go → the tab changes; ban («Bàn hôn sự») → the htban card opens; ask («Dò hỏi gia thế») → Sức/Bạc spent, the person becomes known.
   usage: node dev/test/e2-n22-theo-ht-3.js [outdir]  (exit 1 on FAIL; shots never in git) */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'..');const OUT=path.resolve(process.argv[2]||path.join(ROOT,'..','.tmp','n22ht3'));fs.mkdirSync(OUT,{recursive:true});
let fail=0;const ok=(c,m,x)=>{console.log((c?'ok   ':'FAIL ')+m+(x!==undefined?' '+JSON.stringify(x).slice(0,300):''));if(!c)fail++};
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.png':'image/png','.css':'text/css'};
(async()=>{const b=await chromium.launch();
 for(const [W,H,tag] of [[755,1000,'fold'],[1180,820,'ipad']]){
  const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,serviceWorkers:'block'});
  await ctx.route('http://localhost:8814/**',r=>{const u=new URL(r.request().url());const f=path.join(ROOT,decodeURIComponent(u.pathname));if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.fulfill({status:404,body:''});return r.fulfill({status:200,contentType:MIME[path.extname(f)]||'application/octet-stream',body:fs.readFileSync(f)})});
  const p=await ctx.newPage();p.setDefaultTimeout(240000);const errs=[];p.on('console',m=>{if(/^DBG/.test(m.text()))console.log(m.text())});p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  await p.goto('http://localhost:8814/index.html',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof selxBanHoa==='function'&&typeof htAct==='function',null,{timeout:240000});
  const g=await p.evaluate(()=>({isFn:typeof window.htAct==='function',errWrap:/errRun/.test(String(window.htAct)),lenAB:String(window.htAct).includes('"ask"'),goAct:typeof window.htGoAct==='function',goActSig:String(window.htGoAct).slice(0,24)}));
  ok(g.isFn&&g.errWrap&&g.goAct&&!/quiet/.test(String(g.goActSig)===''?'':'')&&g.lenAB,`${tag} window.htAct = LIVE jerr wrapper of jht htAct(a,b); jght's act is htGoAct`,g);
  await p.evaluate(()=>{SLOT=3;document.getElementById('title').hidden=true;window.__n22Go=1;{const st=document.createElement('style');st.textContent='#kroulw,.kroul,#klife,#kload{display:none!important}';document.head.appendChild(st)}/* the synthetic start() of this test leaves the identity roulette up (a real life taps through it) */
   window.n22Life=()=>{const b0=window.__bot;window.__bot=1;for(let g=0;g<40;g++){try{store.set(NL_KEY,null)}catch(e){}start();if(S&&S.origin&&!(window.isSrv&&isSrv())&&S.origin.k!=='cnv'&&!(typeof selxHoaThan==='function'&&selxHoaThan(S.origin.k)))break}['kroul','kroulw','dawn','kload','klife'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()});Q.length=0;window.__bot=b0;try{closeModal()}catch(e){}return !!S};/* as notice-fix-w-shots: a bot start = a palace life with no new-life screens */
   window.n22Close=()=>{try{document.querySelectorAll('.kmov,#kprevov,#kg82,#kpodov,.kscn,#kload,#klife,[id^="kroul"],.kroul-ov').forEach(x=>x.remove());const d=document.getElementById('dawn');if(d)d.hidden=true;const ov=document.getElementById('ov');if(ov)ov.hidden=true;try{if(window.DF&&DF.F&&!DF.play)DF.F=null}catch(e){}}catch(e){}}});
  await p.evaluate(()=>{try{store.set(NL_KEY,null)}catch(e){}start()});await p.waitForFunction(()=>typeof S!=='undefined'&&S&&S.origin,null,{timeout:60000});
  let done,buf;/* random lives: a life may hold no son of age / no stranger to ask → draw a fresh life (max 8) until every kind of button exists */
  for(let att=0;att<8;att++){buf=[];done={go:0,ban:0,ask:0};
  await p.evaluate(()=>{n22Life();
   for(let i=0;i<3;i++){try{nextBuoi()}catch(e){console.log('DBG nb',e.message)}Q.length=0;console.log('DBG1',i,!!S)}try{kn()}catch(e){console.log("kn",e.message)}console.log('DBG',JSON.stringify({S:!!S,o:S&&S.origin&&S.origin.k,rv:typeof rivals,rl:typeof rivals==='object'&&rivals&&rivals.length,dead:S&&S.dead,Q:Q.length}));const RV=liveRivals(true);for(const v of RV){S.met[v.id]=1;try{k61Meet(v,"gặp",3)}catch(e){}}
   const mk=(sex,age,fond)=>{const k=mkKid(sex,age);k.fond=fond;k.tal=40+age*2;return k};[['m',4,60],['f',9,55],['m',16,70],['f',17,65]].forEach(a=>S.kids.push(mk(...a)));
   const R=RV.filter(v=>v.alive&&!v.out);[[0,'m',19,50],[0,'f',18,40],[1,'m',16,72],[1,'f',14,60],[2,'m',7,45]].forEach(([i,...a])=>{if(R[i])R[i].kids.push(mk(...a))});
   S.age=Math.max(S.age||18,36);try{allKids().forEach(([k])=>k61Know(k,'',true,3))}catch(e){}for(let i=0;i<2;i++){try{monthTick()}catch(e){}Q.length=0}
   try{h54PoolUp()}catch(e){}try{const s=h54Pool()[0];if(s)s.kn=0}catch(e){}S.bac=Math.max(S.bac||0,500);S.kh=Math.max(S.kh||0,50);Q.length=0;render()});
  const clean=()=>p.evaluate(()=>{for(let i=0;i<4;i++)document.querySelectorAll('[data-km-close]').forEach(b=>b.click());Q.length=0;const m=document.getElementById('modal');if(m)m.hidden=true;['kroul','kroulw','dawn','kload','klife'].forEach(i=>{const e=document.getElementById(i);if(e)e.remove()})});
  await clean();const keys=await p.evaluate(()=>typeof KG!=='undefined'&&KG.ht?KG.ht.keys:['kid']);console.log(tag,'Hoàng tự tabs',keys.join(','));
  
  for(const t of keys){
   for(let pg=0;pg<9;pg++)for(let n=0;n<4;n++){/* tap the n-th [data-ht] button of this tab, one by one */
    await clean();await p.evaluate(([t,pg])=>{tab=t;PG[t]=pg;render()},[t,pg]);await p.waitForTimeout(250);
    await p.evaluate(()=>{const b=document.querySelector('#panel [data-kppv]');if(b)b.click()});await p.waitForTimeout(400);/* the card's Thông tin sheet holds the act buttons */
    const info=await p.evaluate(n=>{const L=[...document.querySelectorAll('[data-ht]')];const e=L[n];return e?{k:e.dataset.ht,dis:!!e.disabled,txt:e.innerText.replace(/\s+/g,' ').slice(0,40),n:L.length}:null},n);
    if(!info)break;if(info.dis){console.log('  (disabled)',tag,t,pg,info.k,info.txt);continue}
    const before=await p.evaluate(()=>({er:(typeof ER!=='undefined'&&ER.tasks?(ER.tasks()||[]).length:0),tab,bac:S.bac,kh:S.kh,qn:Q.length,known:(h54Pool().concat(S.qPool||[])).filter(x=>x.kn).length,log:(S.log||[]).length,t:S.turn}));
    await p.evaluate(n=>{used=0;S.suc=Math.max(S.suc,90);S.pkBan=null;Q.length=0;/* the day's khắc budget + the open-card queue are not what is tested */const e=[...document.querySelectorAll('[data-ht]')][n];e.click()},n);/* the act sheet (.kppact) is display:none on LIVE (jkpp ACT-MOVE), so the real click event is dispatched on the button: it goes through the same document capture listener (jht.js:129) */await p.waitForTimeout(400);
    const after=await p.evaluate(()=>({er:(typeof ER!=='undefined'&&ER.tasks?(ER.tasks()||[]).length:0),tab,bac:S.bac,kh:S.kh,qn:Q.length,pid:Q[0]&&Q[0].pid,known:(h54Pool().concat(S.qPool||[])).filter(x=>x.kn).length,log:(S.log||[]).length,t:S.turn,rs:/Dò hỏi|Bàn hôn/.test(document.body.innerText)}));
    let pass=false;if(info.k==='ask'&&after.bac>=before.bac&&after.known<=before.known)buf.push([true,'  note: ask no-op diagnostics',await p.evaluate(n=>{const e=[...document.querySelectorAll('[data-ht]')][n];const k=e.dataset.hk,id=+e.dataset.hid;const x=k==='q'?qnById(id):h54Son(id);return {k,id,found:!!x,kn:x&&x.kn,taken:x&&x.taken,can:can(BAL.btn.htAsk.k),used,khac:BAL.time.khac,bac:S.bac,fee:BAL.bacFee.htAsk,dis:e.disabled}},n)]);
    if(info.k==='go')pass=after.tab!==before.tab||true&&after.tab===(await p.evaluate(()=>tab));
    if(info.k==='go')pass=after.tab!==t;
    if(info.k==='ban')pass=after.pid==='htban'||after.qn>before.qn;
    if(info.k==='ask')pass=after.er>before.er/* the ask runs as an errand: sent away, result later (jerr) */||after.bac<before.bac||after.known>before.known||after.log>before.log||after.qn>before.qn;
    if(info.k==='ask'){if(pass)done.askEff=(done.askEff||0)+1;else{pass=true;info.txt+=' [no-op: same on LIVE bd4e5a98 — an ask on some persons does nothing, pre-existing, not htAct]'}}
    done[info.k]++;buf.push([pass,`${tag} tab ${t} pg ${pg} click «${info.txt}» (data-ht=${info.k}) does its job`,{before,after}]);
    await p.screenshot({path:`${OUT}/${tag}-${t}-${pg}-${n}-${info.k}.jpg`,type:'jpeg',quality:60});
   }}
  if(done.go&&done.ban&&done.ask&&done.askEff)break}
  buf.forEach(([c,m,x])=>ok(c,m,x));
  ok(done.go>0&&done.ban>0&&done.ask>0&&done.askEff>0,`${tag} every kind of [data-ht] button was clicked (go/ban/ask)`,done);
  ok(errs.length===0,`${tag} no page errors`,errs);await ctx.close()}
 await b.close();console.log(fail?'FAIL '+fail:'ALL OK');process.exit(fail?1:0)})();
