/* review/preg-due (owner OD 29/11 ~23:56Z/~23:58Z, CANON OVERWRITE): every pregnancy line reads ONLY «Mang thai N/T tuần»
   (hidden, to her: «Giấu thai N/T tuần"); T = BAL.preT.termM × tuần a month (one core, j8 pregTermW); N = j8 pregWkN.
   Checks: the core (T from BAL, N steps 1 a tuần, T − N = tuần left to the birth month); HUD chip (j19 + j75), her card (j15 selfCardHTML),
   a rival's card (rvCard), the favour book row + Sổ ghi note (j21 favorBook), a hidden rival's secret (j78facts), the kc lines (jkc);
   not yet found (S.pregUnk) → no chip; old wording gone from the build («Có thai tháng», «Mang thai tháng», «th.N», «đang tháng thứ»);
   stills at Fold 755x1000 + iPad 1180x820 into dev/shots/preg-due (not in git).  usage: node dev/test/preg-due.js <index.html> [shotdir] */
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const IDX=path.resolve(process.argv[2]||'dev/index.html'),OUT=process.argv[3]||'dev/shots/preg-due';
const fails=[];
{const js=fs.readFileSync(path.join(path.dirname(IDX),'build/all.js'),'utf8');
 for(const re of [/Có thai tháng \$\{/,/Mang thai tháng \$\{/,/`th\.\$\{S\.preg\}`/,/đang tháng thứ \$\{m\}/,/Có thai: <b>tháng/,/đã được \$\{v\.preg\} tháng/])if(re.test(js))fails.push('old wording still in build: '+re)}
(async()=>{const b=await chromium.launch();fs.mkdirSync(OUT,{recursive:true});
 for(const [w,h,tag] of [[755,1000,'fold'],[1180,820,'ipad']]){
  const p=await (await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,reducedMotion:'reduce',serviceWorkers:'block'})).newPage();
  const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  await p.goto('file://'+IDX,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function');await p.waitForTimeout(2000);
  const r=await p.evaluate(()=>{const f=[];try{localStorage.clear()}catch(e){}SLOT=3;document.getElementById('title').hidden=true;
   /* a palace consort (some random starts open another road with no palace HUD): retry until her card and HUD show a pregnancy */
   for(let k=0;k<20;k++){for(let i=0;i<60;i++){start();if(!isSrv())break}Q.length=0;S.preg=2;S.pregUnk=0;S.hidden=false;render();renderHud2();if(document.querySelector('#hud2 .hc[data-hx="preg"]')&&selfCardHTML().includes(pregNT(S)))break}S.preg=0;const pl=x=>String(x||'').replace(/<[^>]*>/g,'').replace(/\s+/g,' ');
   const T=pregTermW();if(T!==BAL.preT.termM*TUAN.length||T!==27)f.push('T '+T);
   /* core: N steps one a tuần and reaches T in the last tuần before the birth month (preg 10) */
   S.preg=1;S.hidden=false;S.fake=0;S.pregUnk=0;let last=0;
   for(let m=1;m<=9;m++)for(let tu=0;tu<3;tu++){S.preg=m;S.tuan=tu;const n=pregWkN(S);if(n!==last+1)f.push(`N ${m}/${tu}: ${n} after ${last}`);last=n}
   if(last!==T)f.push('N at the last tuần '+last);
   S.preg=3;S.tuan=1;const want='Mang thai 8/27 tuần';if(pregTxt(S)!==want)f.push('pregTxt '+pregTxt(S));
   render();renderHud2();const hc=document.querySelector('#hud2 .hc[data-hx="preg"]');const ht=hc?pl(hc.textContent).trim():'';
   if(ht!==want)f.push('HUD chip «'+ht+'»');
   const me=pl(selfCardHTML());if(!me.includes(want))f.push('her card: no «'+want+'»');
   S.hidden=true;renderHud2();const h2=pl((document.querySelector('#hud2 .hc[data-hx="preg"]')||{}).textContent).trim();if(h2!=='Giấu thai 8/27 tuần')f.push('hidden HUD «'+h2+'»');
   if(!pl(selfCardHTML()).includes('Giấu thai 8/27 tuần'))f.push('hidden her card');
   S.pregUnk=1;renderHud2();if(document.querySelector('#hud2 .hc[data-hx="preg"]'))f.push('chip shows before found');if(/thai \d+\/\d+ tuần/.test(pl(selfCardHTML())))f.push('her card shows before found');
   S.pregUnk=0;S.hidden=false;
   const v=liveRivals(true).find(x=>!x.male&&!x.queen);if(v){kn();S.met[v.id]=S.met[v.id]??wk();v.preg=5;v.hidden=false;v.fake=0;const wv='Mang thai 14/27 tuần';
    /* the card hides a stranger's chips (knows / kitKnown): this test is about the pregnancy wording, so treat her as known */knows=()=>true;kitKnown=()=>true;k61St=()=>3;k61Named=()=>true;const c=pl(rvCard(v,0));if(!c.includes(wv))f.push('rival card: «'+c+'»');
    kn();const fb=pl(favorBook(true));if(!fb.includes(wv))f.push('favour row: no «'+wv+'»');
    const nt=((kn().notes||{})[v.id]||[]).map(x=>pl(x.t||x.txt||x)).join(' | ');if(!nt.includes(wv))f.push('Sổ ghi note: «'+nt.slice(-160)+'»');
    v.hidden=true;const fx=j78facts(v).find(x=>x.k==='preg');if(!fx||!fx.txt.includes('giấu thai 14/27 tuần'))f.push('j78 secret: '+(fx&&fx.txt));
    if(fx&&!/^Nàng ta giấu thai 14\/27 tuần/.test(j78Nang(v,fx.txt)))f.push('j78Nang: '+j78Nang(v,fx.txt));
    {const hc=rvCard(v,0);if(/<span class="chip[^"]*">(?:<img[^>]*>)?[^<]*thai 14\/27/.test(hc))f.push('hidden rival shows a pregnancy chip on her card')}
    v.hidden=false}else f.push('no rival');
   window.__shot=()=>{S.hidden=false;S.preg=3;S.tuan=1;render();renderHud2()};
   return f});
  fails.push(...r.map(x=>tag+': '+x));
  await p.evaluate(()=>{const st=document.createElement('style');st.textContent='#klife,.klife,.kload,.kmov,#kroulw,.kroul,#kload,#dawn,#kdaytc{display:none!important}';document.head.appendChild(st);document.body.classList.remove('kdlg-on');window.__shot();const h=document.getElementById('hud2');if(h&&h.classList.contains('col'))h.classList.remove('col')});await p.waitForTimeout(300);
  await p.screenshot({path:`${OUT}/hud-${tag}.png`});
  await p.evaluate(()=>{const v=liveRivals(true).find(x=>!x.male&&!x.queen);v.preg=5;knows=()=>true;kitKnown=()=>true;k61St=()=>3;k61Named=()=>true;v.hidden=false;const d=document.createElement('div');d.id='__pd';d.style.cssText='position:fixed;inset:0;z-index:99999;overflow:auto;background:var(--bg,#1b1410);padding:12px';
   d.innerHTML=`<div class="fbook">${favorBook(true)}</div><div class="cards" style="margin-top:12px">${rvCard(v,0)}</div><div style="margin-top:12px">${selfCardHTML()}</div>`;document.body.appendChild(d)});
  await p.waitForTimeout(300);await p.screenshot({path:`${OUT}/rows-${tag}.png`});
  if(errs.length)fails.push(tag+' page errors: '+errs.slice(0,3).join(' | '));await p.close()}
 await b.close();
 console.log(fails.length?'FAIL\n'+fails.join('\n'):'PASS preg-due: core T=27 from BAL, N 1..27, HUD/her card/rival card/favour row/Sổ ghi/secret read «Mang thai N/T tuần» / «Giấu thai N/T tuần», none before found, old wording gone');
 process.exit(fails.length?1:0)})();
