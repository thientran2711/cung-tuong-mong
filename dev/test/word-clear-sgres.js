/* WORD-CLEAR-2 (RV-215 item 2): usage node dev/test/word-clear-sgres.js dev/index.html [WxH] [shotdir] — the jsgame result button names the deed, the act line stands above it, a real tap runs it once */
/* jsgame result page: the deed button is named and the act line stands above it; real tap runs the deed once. usage: node sgres.js index WxH shotdir */
const {chromium}=require('./lib/dlgs-off').pw('off');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const [W,H]=(process.argv[3]||'755x1000').split('x').map(Number);const SH=process.argv[4];
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:W,height:H}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/\.(webp|png|jpg|mp3|ogg|mp4|webm)$/,r=>r.abort());await p.goto('file://'+require('path').resolve(process.argv[2]));
 for(let i=0;i<300;i++){if(await p.evaluate(()=>typeof start==='function'&&!!window.__ctmBuilt).catch(()=>false))break;await sleep(300)}
 await p.evaluate(()=>{window.__bot=1;localStorage.clear();SLOT=4;document.getElementById('title').hidden=true;start();quiet=false});
 for(let q=0,k=0;k<40&&q<4;k++){const n=await p.evaluate(()=>{const M=document.getElementById('modal');if(M.hidden||!Q.length)return 0;const B=[...M.querySelectorAll('button')].filter(b=>/Nhận thân phận|Vào cung ngay|Tiếp|Đóng|Thôi|Được/.test(b.textContent));if(B[0]){B[0].click();return 1}return 2});q=n?0:q+1;await sleep(500)}
 const out=[];const ok=(c,m)=>{out.push([!!c,m])};
 for(const k of ["poison","rumor","spy"]){
  const st=await p.evaluate(k=>{document.querySelectorAll('#kroul,#kroulw').forEach(e=>e.remove());Q.length=0;document.getElementById('modal').hidden=true;S.bac=500;S.suc=100;S.dead=false;S.confined=0;
   const v=rivals.find(v=>v.alive&&!v.out&&!v.queen&&SG.K[k]&&ACT[k]&&ACT[k].ok(S,v));if(!v)return null;const J=sgJob({j:"act",v:v.id,k});if(!J)return null;
   window.__ran=0;J.run=m=>{window.__ran++};sgPlay(J);return {n:ACT[k].n,who:NM(v)}},k);
  if(!st){ok(0,`${k}: no target`);continue}await sleep(1500);
  await p.evaluate(()=>{KG82.giveUp=1;const g=document.getElementById('sggo');if(g)g.click();KG82.giveUp=0});await sleep(1500);
  const R=await p.evaluate(()=>{const b=document.getElementById('sgdo');const box=document.getElementById('kg82');return {btn:b?b.innerText.trim():null,txt:box?box.innerText.replace(/\s+/g," "):"",ow:document.documentElement.scrollWidth>innerWidth+1}});
  ok(R.btn&&R.btn!=="Ra tay"&&R.btn.startsWith(st.n),`${k}: result button names the deed «${R.btn}»`);
  ok(/Việc sẽ làm/i.test(R.txt)&&/Tốn/i.test(R.txt)&&/(Thành|Được)/i.test(R.txt),`${k}: act line (Tốn / Thành) above the button`);
  ok(!/Chạm «Ra tay»/.test(R.txt),`${k}: no «Ra tay» in the note`);ok(!R.ow,`${k}: no h-overflow`);
  if(SH&&k==="poison")await p.screenshot({path:`${SH}/sgres-${k}-${W}.png`});
  await p.locator('#sgdo').click({timeout:8000}).catch(e=>ok(0,"tap "+e.message.slice(0,80)));await sleep(800);
  ok(await p.evaluate(()=>window.__ran)===1,`${k}: real tap runs the deed once`);
  await p.evaluate(()=>{try{kg82Close()}catch(e){}});await sleep(600)}
 let f=0;for(const [c,m] of out){console.log((c?'PASS ':'FAIL ')+m);if(!c)f++}if(errs.length){console.log('PAGE ERRORS',errs.slice(0,3));f++}
 console.log(`SGRES ${W}x${H}: ${out.length-f}/${out.length}`);await b.close()})();
