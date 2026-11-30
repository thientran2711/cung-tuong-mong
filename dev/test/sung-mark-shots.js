/* sung-mark-shots: REAL taps on the two owner devices (Fold 755x1000, iPad 1180x820; law 12). Sủng 40 at the lowest rank (the next bar is near):
   a card offers «Dâng trà» (fx Sủng +8) and «Hầu đàn» (thành: Sủng +8, go applies +8). The card must draw the rise that REALLY lands
   (fmt / sgTxt + the hint marks), the tap must land exactly that, and the result line in Sổ ghi must name the same number. 0 page errors.
   usage: node dev/test/sung-mark-shots.js <site url (root index.html)> [shotdir] */
const {chromium}=require('./lib/dlgs-off').pw('tap');const D=require('./lib/device');const fs=require('fs');const [,,URL,OUT]=process.argv;if(OUT)fs.mkdirSync(OUT,{recursive:true});
let pass=0,fail=0;const ok=(c,m)=>{if(c){pass++;console.log('PASS '+m)}else{fail++;console.log('FAIL '+m)}};
(async()=>{const b=await chromium.launch();
 for(const dev of ['fold','ipadAir']){const ctx=await D.newDeviceContext(b,dev,{deviceScaleFactor:1,reducedMotion:'reduce'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  const g=await D.openDirect(p,URL,{timeout:120000});await g.waitForFunction(()=>window.__ctmBuilt===1&&typeof start==='function',null,{timeout:120000});await p.waitForTimeout(1500);
  await g.evaluate(()=>{try{localStorage.clear()}catch(e){}window.__nlInner=1;window.__bot=1;const t=document.getElementById('title');if(t)t.hidden=true;for(const id of ['kload','kdaytc','klife','curtain'])try{const e=document.getElementById(id);if(e)e.remove()}catch(e){}for(let i=0;i<40;i++){start();if(!(typeof isSrv==='function'&&isSrv()))break}for(const id of ['kload','kdaytc','klife','curtain'])try{const e=document.getElementById(id);if(e)e.remove()}catch(e){}Q.length=0;used=0;S.buoi=0;render()});
  const ready=async B=>{let prev='';for(let i=0;i<40;i++){const bb=await B.boundingBox();if(bb){const k=[bb.x,bb.y,bb.width].map(Math.round).join();const hit=await B.evaluate((e,b)=>{const t=document.elementFromPoint(b.x+b.width/2,b.y+b.height/2);return !!t&&(e===t||e.contains(t))},bb);if(hit&&k===prev)return bb;prev=k}await p.waitForTimeout(150)}return null};
  const tap=async(re)=>{for(let i=0;i<3;i++){const pl=g.locator('.khplate.khgo').first();const B=await pl.count()&&await pl.isVisible()?pl:g.locator('#modal:not([hidden]) .opts button').filter({hasText:re}).first();if(!(await B.count()))break;const bb=await ready(B);if(!bb)break;await p.mouse.click(bb.x+bb.width/2,bb.y+bb.height/2);await p.waitForTimeout(700);if(!(await g.evaluate(()=>Q[0]&&Q[0].t==="Thử dấu Sủng")))return true}return false};
  for(const [nm,re] of [["Dâng trà",/Dâng trà/],["Hầu đàn",/Hầu đàn/]]){
   const pre=await g.evaluate(()=>{Q.length=0;S.rank=0;S.sung=40;S.spc={};const real=sgReal(8);
    Q.push({t:"Thử dấu Sủng",h:"<p>Hoàng thượng ghé qua.</p>",opts:[{n:"Dâng trà",fx:{sung:8}},{n:"Hầu đàn",fx:{},x:"thành: Sủng +8",go:()=>{apply({sung:8});log(`Ngài nghe đàn. ${sgStat(8)}.`)}}]});showModal();return{real,b:S.sung}});
   await p.waitForTimeout(900);
   /* the hand card shows Tốn; its first tap lifts the kit act card with Được / Mất (the hold plate goes) */
   {const B=g.locator('#modal:not([hidden]) .opts button').filter({hasText:re}).first();const bb=await ready(B);if(bb){await p.mouse.click(bb.x+bb.width/2,bb.y+bb.height/2);await p.waitForTimeout(900)}}
   const row=await g.evaluate(()=>{const pl=document.querySelector('.khplate.khgo');let e=pl;for(let i=0;e&&i<8&&!/Được/.test(e.innerText||"");i++)e=e.parentElement;return e?e.innerText.replace(/\s+/g," "):""});
   if(OUT&&nm==="Hầu đàn")await p.screenshot({path:`${OUT}/sung-mark-${dev}-card.png`});
   ok(row&&!/Sủng\s*\+\s*8/.test(row)&&!/Sủng\s*\+\+\+/.test(row)&&/Sủng/.test(row),`${dev} «${nm}»: the button draws the real rise (+${pre.real}), no raw +8 / +++ — «${row.slice(0,90)}»`);
   const t=await tap(re);const post=await g.evaluate(b0=>({d:S.sung-b0,log:(S.logs||[]).slice(0,3).map(x=>String(x).replace(/<[^>]+>/g,"")).join(" / ")}),pre.b);
   const m=post.log.match(/Sủng(?:\s| )*(?:\d+\s*→\s*\d+|\+(\d+))/);const said=m?(m[1]!=null?+m[1]:(()=>{const q=m[0].match(/(\d+)\s*→\s*(\d+)/);return +q[2]-+q[1]})()):null;
   ok(t&&post.d===pre.real&&said===post.d,`${dev} «${nm}»: tap landed +${post.d} (shown +${pre.real}), result line says ${said} — «${(post.log.match(/.{0,40}Sủng.{0,16}/)||[""])[0]}»`);
   if(OUT&&nm==="Hầu đàn")await p.screenshot({path:`${OUT}/sung-mark-${dev}-after.png`})}
  ok(!errs.length,`${dev}: 0 page errors${errs.length?" — "+errs.join(" | "):""}`);await ctx.close()}
 console.log(fail?`FAIL ${fail} / PASS ${pass}`:`ALL PASS ${pass}`);await b.close();process.exit(fail?1:0)})();
