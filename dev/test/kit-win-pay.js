/* review/kit-win-pay (K-WIN-PAY, KIT_REQUESTS 21/11 econ-tamco F1) — canon overwrite BAC-TON (owner 29/11 ~19:48Z «Mấy cái tốn bạc là phải hiện rõ tốn bao nhiêu bạc»,
   OD 26/11 ~22:02Z «tốn gì vẫn ghi rõ»): a ROLLED option whose bạc is paid only when it works («thành: Danh +2, Bạc -30») shows it in the TỐN row with its exact number,
   «Bạc 30 (khi thành)», and the Thành row no longer carries it; a sure option keeps its plain Tốn price, untagged; Fold 755x1000 + iPad 1180x820.
   usage: node dev/test/kit-win-pay.js <url> <outdir> */
const {chromium}=(require('./lib/bigpage'),require('playwright'));const fs=require('fs');const [,,URL,OUT]=process.argv;fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch();let bad=0;
 for(const [W,H] of [[755,1000],[1180,820]]){const ctx=await b.newContext({viewport:{width:W,height:H},serviceWorkers:'block'});const p=await ctx.newPage();p.setDefaultTimeout(240000);
  await p.route('**/assets.json',r=>r.fulfill({status:404,body:''}));await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function',null,{timeout:240000});await p.waitForTimeout(1500);
  await p.evaluate(()=>{SLOT=3;document.getElementById('title').hidden=true;try{start()}catch(e){}Q.length=0;
   Q.push({t:"Việc nhỏ",h:"<p>Nên làm thế nào?</p>",opts:[{n:"Đút lót thái giám",fx:{},x:"Khá chắc · thành: Danh +2, Bạc -30 · hỏng: không mất bạc",go:()=>{}},{n:"Nhờ người quen",fx:{bac:-10},x:"thành: Danh +1",go:()=>{}}]});showModal()});
  await p.addStyleTag({content:'#kload,#klife,.modal.kload,.kroul,#kroulw,#curtain,#buoitr,.kmov{display:none!important}'});await p.waitForTimeout(2000);
  const r=await p.evaluate(()=>{const B=[...document.querySelectorAll('#modal .opts > button.ka')];const row=(b,re)=>[...b.querySelectorAll('.kr')].find(r=>!r.classList.contains('kofold')&&re.test((r.querySelector('.krl')||{}).textContent||''));
   return B.map(b=>{const t=row(b,/^Tốn$/),g=row(b,/^(Được|Thành)$/);const it=r=>r?[...r.querySelectorAll('.krv>.ef')].map(e=>e.textContent.trim()):[];return {n:(b.querySelector('.kan')||b).textContent.slice(0,24),ton:it(t),gain:it(g)}})});
  const a=r.find(x=>/Đút lót/.test(x.n)),c=r.find(x=>/Nhờ người/.test(x.n));const e=[];
  if(!a||!a.ton.map(t=>t.replace(/\u00a0/g,' ')).includes('Bạc 30 (khi thành)'))e.push('win-price not in Tốn '+JSON.stringify(a));
  if(a&&a.gain.some(t=>/Bạc/.test(t)))e.push('bạc still in Thành '+JSON.stringify(a));
  if(!c||!c.ton.includes('Bạc 10')||c.ton.some(t=>/khi thành/.test(t)))e.push('sure option Tốn wrong '+JSON.stringify(c));
  await p.screenshot({path:`${OUT}/${W}x${H}-winpay.jpg`,type:'jpeg',quality:70});if(e.length)bad++;console.log(`${W}x${H}`,e.length?'FAIL '+e.join('; '):'PASS',JSON.stringify(r));await ctx.close()}
 await b.close();process.exit(bad?1:0)})();
