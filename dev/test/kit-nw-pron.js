/* kit-nw-pron.js — K-MK-NOWRAP pronoun join (KIT REQUEST 30/11 ~20:45Z from E2-N1-RIVAL-5; keeper B-KIT-ROWS-7). kNwMk (j19) keeps the last word + its sign
   on one line (<span class="knw">); the wording pass (j84 VP, per text node) must read the SAME words split as whole: for every case the screen text after VP
   == VP.fix(the unsplit text). Old kNwMk: «Danh nàng ta −−» → «Danh nàng ta ta −−», «nàng ghen +» → «nàng ta ghen +», «Ta → nàng +» → «Ta → nàng ta +».
   Cases = every pronoun form VP knows (nàng ta / nàng ấy / nàng + oán|ghen|quý|thương|→ / → nàng / với nàng / bare nàng) × chip heads × signs, plus every
   .ef / .knw text the kit draws in a real life. usage: node dev/test/kit-nw-pron.js <index.html>. Exit 1 on FAIL. */
const {chromium}=require('playwright');const fs=require('fs');const [,,SRC]=process.argv;
(async()=>{const px=process.env.HTTPS_PROXY;const b=await chromium.launch(px?{proxy:{server:px,bypass:'127.0.0.1,localhost'}}:{});const html=fs.readFileSync(SRC);
 const ctx=await b.newContext({viewport:{width:755,height:1000},serviceWorkers:'block'});await ctx.route('http://ctm.test/**',r=>r.fulfill({status:404,body:''}));
 await ctx.route(/^http:\/\/ctm\.test\/index\.html([?#].*)?$/,r=>r.fulfill({status:200,body:html,contentType:'text/html; charset=utf-8'}));
 const p=await ctx.newPage();await p.goto('http://ctm.test/index.html',{waitUntil:'domcontentloaded',timeout:120000});
 await p.waitForFunction(()=>typeof kNwMk==='function'&&window.VP&&typeof VP.fix==='function',null,{timeout:120000});
 const heads=['Danh','Sủng','Thiện cảm','Uy','Tình'],mids=['nàng ta','nàng ấy','nàng','nàng oán ta','nàng ghen','nàng quý ta','Nàng oán ta','Nàng → ta','Ta → nàng','với nàng','oán ta','ghen','hắn','y'],signs=['+','++','+++','−','−−','−−−','-'];
 const cases=[];for(const h of heads)for(const m of mids)for(const s of signs)cases.push(`${h} ${m} ${s}`);for(const m of mids)for(const s of signs)cases.push(`${m} ${s}`);
 cases.push('Danh nàng ta −− · Sủng +','Được: Danh +, nàng ta oán ta +','Mất: Thiện cảm nàng ta −');
 const r=await p.evaluate(async cs=>{const host=document.createElement('div');host.id='kitnwpron';document.body.appendChild(host);const out=[];
  for(const c of cs){const e=document.createElement('div');e.className='ef';e.innerHTML=kNwMk(c.replace(/&/g,'&amp;').replace(/</g,'&lt;'));host.appendChild(e);out.push([c,e])}
  await new Promise(r=>setTimeout(r,400));VP.refresh();await new Promise(r=>setTimeout(r,200));
  return out.map(([c,e])=>({c,got:e.textContent,want:VP.fix(c),nw:e.querySelectorAll('.knw').length}))},cases);
 let fails=0,nw=0;for(const x of r){if(x.nw)nw++;if(x.got!==x.want){fails++;if(fails<=25)console.log(`FAIL «${x.c}» → «${x.got}» (want «${x.want}»)`)}}
 console.log(`cases ${r.length} · with nowrap join ${nw} · FAIL ${fails}`);console.log(fails?'KIT-NW-PRON FAIL '+fails:'KIT-NW-PRON PASS');await b.close();process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(2)});
