/* SRV-COUNT2 (MAIN 206 rec, law 1): when the Nội vụ phủ pool and the face list are empty, a servant is moved ONLY from a LOWER-ranked house, same rule for her and NPCs:
   A an NPC above her takes one of hers (she is told by a kit notice) · B she gets none from houses at/above her rank · C she takes from an NPC below her.
   usage: node dev/test/srv-count2.js <game url>; exit 1 on a failed case. */
const {chromium}=require('playwright');const URL=process.argv[2]||'file://'+require('path').resolve(__dirname,'../index.html');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:1180,height:820},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,150)));
await p.goto(URL,{waitUntil:'domcontentloaded',timeout:0});await p.waitForFunction(()=>typeof start==='function',null,{timeout:120000});await p.waitForTimeout(1500);
const out=(await p.evaluate(async()=>{for(const id of ['kload','kroul']){const x=document.getElementById(id);if(x)x.remove()}SLOT=3;window.__nlInner=1;document.getElementById('title').hidden=true;
 for(let i=0;i<80;i++){start();if(!isSrv()&&S.rank===0)break}render();const o=[];const W=ms=>new Promise(r=>setTimeout(r,ms));
 const clr=()=>{try{document.querySelectorAll('.kmov').forEach(e=>e.remove());KMQ.length=0;kmBusy=false}catch(e){}Q.length=0};
 S.rank=2;render();await W(200);clr();const dry=()=>{const P=npool();P.maid=[];P.eunuch=[];window.roomFor=()=>false};
 /* A: NPC above her, pool dry, no faces, only lower houses = hers + lower NPCs */
 const v=rivals.find(x=>x.alive!==false&&!x.out&&!x.coop&&!x.queen&&rkOf(x)<5);for(const x of rivals)if(x!==v&&!x.coop)x.rank=Math.max(x.rank,6);
 v.rank=4;v.prSeen=4;v.staff=[];dry();const me0=hhHas(S).join('+');window.__k=0;const kp=kitPanel;window.kitPanel=o=>{window.__k++;window.__kt=o.facts.join(' ')};
 const got=prStaff(v);o.push('A NPC Phi, pool dry: got '+got.length+' from '+got.map(s=>s.from).join(',')+' | her '+me0+'→'+hhHas(S).join('+')+' | told '+window.__k+' «'+window.__kt+'»');
 /* B: her rising, the only houses below are none (all NPCs at rank>=6 except v at 4 > hers?) */
 S.rank=3;const g2=prStaff(S);o.push('B her Tần, only NPC houses at/above her: got '+g2.length+' (from any house was allowed before)');
 v.rank=1;v.staff=[Object.assign({},got[0]||{},{sid:99901,name:"Thử Nữ",role:"maid"})];const g3=prStaff(S);o.push('C her Tần, NPC Thường tại below her: got '+g3.length+' from '+g3.map(s=>s.from).join(','));
 window.kitPanel=kp;return o.join('\n')}));console.log(out);const L=out.split('\n');const ok=/got 1 from me .*told 1/.test(L[0])&&/got 0/.test(L[1])&&/got 1 from [0-9]/.test(L[2])&&!errs.length;console.log('srv-count2:',ok?'PASS':'FAIL','page errors:',errs.length?errs:'none');await b.close();process.exit(ok?0:1)})();
