/* K-TON-ZERO family test (TALK-MERGE Tốn «0 khắc», FOREMAN_B_STATUS 18:55Z; B-KIT-ROWS-8; law 3 / 11).
   A ZERO price is no price: the kit Tốn row (kaRows, the ONE row writer for option cards, act cards, plaques, the flipped back) never shows
   «0 khắc» / «0 khắc đi đường» / «<Stat> 0»; a real price stays; a tier range «0 đến 1 khắc» (kitLineRange) stays.
   A. every stat (khắc, Bạc, Sức, Đức, Danh, Sủng, Tâm cơ, Hồi môn, Chứng cứ) × zero / real / zero+real / range → kaRows Tốn;
   B. real cards: dev/test/kit-ton-row.js «K-TON-ZERO» (open + hidden-outcome, 7 stats);
   C. sweep: every .kr-ton row in the document after the home board + panel draw, Fold + iPad.
   usage: node dev/test/kit-ton-zero.js <url> [WxH,WxH]   exit 1 on a fail */
const [,,BASE,SZ='755x1000,1180x820']=process.argv;const path=require('path');
const {chromium}=require(path.join(__dirname,'lib/dlgs-off')).pw('off');
const ZERO=/(^|[^\d.,])0\s*khắc|[\p{L}]\s[-−]?0(?![\d.,])/u;
(async()=>{const b=await chromium.launch();let fail=0;
 for(const sz of SZ.split(',')){const [W,H]=sz.split('x').map(Number);
  const c=await b.newContext({viewport:{width:W,height:H},serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{window.__nlInner=1;window.__e68off=1});
  await p.goto(BASE,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function'&&window.kaRows&&window.kitLineRange,null,{timeout:0});await p.waitForTimeout(1500);
  await p.addStyleTag({content:'#kroul,#kroulw{display:none!important}'});
  const R=await p.evaluate(async(ZS)=>{const ZERO=new RegExp(ZS,'u');const sleep=t=>new Promise(r=>setTimeout(r,t));const kl=document.getElementById('kload');if(kl)kl.remove();document.getElementById('title').hidden=true;
   for(let i=0;i<200;i++){try{nlNew()}catch(e){}start();if(!isSrv())break}
   document.querySelectorAll('#klife,.klife,#kroul,#kroulw,.kmrew,[id^=kmrew]').forEach(e=>e.remove());Q.length=0;document.getElementById('modal').hidden=true;S.bac=500;render();
   const out={A:[],C:{rows:0,bad:[]}};
   /* A */
   const ST=["Bạc","Sức","Đức","Danh","Sủng","Tâm cơ","Hồi môn","Chứng cứ"];const cases=[["tốn: 0 khắc · thành: Danh +2",[]],["tốn: 0 khắc đi đường · thành: gặp con",[]],["tốn: 2 khắc · thành: Danh +2",["2 khắc"]],["Vững · tốn: 0 đến 1 khắc · thành: Danh +2",["0 đến 1 khắc"]],["tốn: 10 khắc · thành: Danh +2",["10 khắc"]]];
   for(const s of ST){cases.push([`tốn: ${s} 0 · thành: Danh +2`,[]],[`tốn: ${s} 5 · thành: Danh +2`,[`${s} 5`]],[`tốn: 0 khắc, ${s} 5 · thành: Danh +2`,[`${s} 5`]],[`tốn: ${s} 10 · thành: Danh +2`,[`${s} 10`]])}
   for(const [x,want] of cases){const t=kaRows(kaModelStr(x)).ton.map(r=>kaPlain(r.h));out.A.push({x,t,ok:JSON.stringify(t)===JSON.stringify(want)})}
   /* B = dev/test/kit-ton-row.js «K-TON-ZERO» (the real card in that test's own harness: 7 stats × open + hidden) */
   /* C */
   try{render()}catch(e){}await sleep(600);for(const e of document.querySelectorAll('.kr-ton')){const t=e.textContent.replace(/\s+/g,' ').trim();out.C.rows++;if(ZERO.test(t))out.C.bad.push(t)}
   return out},ZERO.source);
  const aF=R.A.filter(x=>!x.ok),bF=[];const f=aF.length+bF.length+R.C.bad.length+errs.length;fail+=f;
  console.log(`${sz} A ${R.A.length} cases FAIL ${aF.length}`);aF.slice(0,8).forEach(x=>console.log('  FAIL A',JSON.stringify(x)));
  console.log(`${sz} C ${R.C.rows} Tốn rows on screen, zero ${R.C.bad.length}`);R.C.bad.slice(0,5).forEach(x=>console.log('  FAIL C',x));
  console.log(`${sz} page errors ${errs.length}`);await c.close()}
 console.log(`SUMMARY kit-ton-zero: ${fail?'FAIL':'PASS'} (${fail})`);await b.close();process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(1)});
