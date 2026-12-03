/* chest-virtue-shot (B-KIT-PK-3, OD rule 6 before/after for the j85 `open` fix): a seeded filled life (ui-tour-states lib + seed.rich, built site of THIS tree) with the
   Ngôn virtue forced (+6 odds); she visits a rival's palace while the rival is away → the «Rương của …» popup with «Cài đồ vào rương nàng» (shot 1),
   a real tap on her chest on the stage (shot 2: the focus view, the card with its odds word), a tap on that card → its own pick screen (plantpick, shot 3: its odds word = the roll). Before (LIVE): card can read one band over the pick; after: equal.
   usage: node dev/test/chest-virtue-shot.js <outdir> [fold|ipad]   (SEED=n) */
const {chromium,openPage,gameFrame}=require('./ui-tour-states/lib');const seed=require('./ui-tour-states/seed');const {h:Hh}=require('./ui-tour-states/sections');const path=require('path'),fs=require('fs');
const OUT=process.argv[2];const dev=process.argv[3]||'fold';fs.mkdirSync(OUT,{recursive:true});const [W,H]=dev==='ipad'?[1180,820]:[755,1000];
(async()=>{const b=await chromium.launch();const {p}=await openPage(b,W,H,{seed:+(process.env.SEED||20261121)});const f=await gameFrame(p);await p.waitForTimeout(2500);
 await f.evaluate(seed.rich,{});await p.waitForTimeout(1500);const R=await f.evaluate(()=>{for(let i=0;i<8&&Q.length;i++){Q.length=0;try{closeModal()}catch(e){}}Q.length=0;try{document.getElementById('modal').hidden=true}catch(e){}
  const vb0=virtueBonus;virtueBonus=(q,k)=>Object.assign({},vb0(q,k),k==='ngon'&&q===S?{odds:6}:{});
  if(!S.inv.some(e=>!e.h))invAdd(S,{k:Object.keys(IT)[0]});const v=liveRivals(true).find(w=>!sameHouse(S,w)&&w.alive&&!w.out);S.buoi=0;used=0;
  const ch={kind:'chest',ref:v,name:`Rương của ${v.name}`,ini:'Rương',col:'#8a6a4a',info:'Chủ nhân đi vắng'};S.visit={k:'p',people:[ch],talked:false,tk:{}};popIdx=0;popMsg='';render();
  const c=talkOpts(ch).find(x=>/rương/.test(x.n));const fz=PEND.plantpick({v:v.id,here:1}).o[0].p;return {v:v.name,card:c.o,word:word(c.o),pick:fz,pickWord:word(fz)}});
 const clean=async()=>{for(let k=0;k<6;k++){const n=await f.evaluate(Hh.DISMISS);if(!n)break;await p.waitForTimeout(500)}await f.evaluate(()=>{popIdx=0;popMsg='';try{renderStage()}catch(e){}})};
 await p.waitForTimeout(1200);await clean();await p.waitForTimeout(800);await p.screenshot({path:path.join(OUT,`${dev}-1-card.png`)});
 const card={click:async()=>{const r=await f.evaluate(()=>{const N=x=>x.textContent.normalize('NFC');const R='rương'.normalize('NFC');const foc=[...document.querySelectorAll('.kfoc-b')].find(b=>b.getClientRects().length&&N(b).includes(R));const tok=[...document.querySelectorAll('#tokens .tok,.tokens .tok')].find(b=>b.getClientRects().length&&N(b).includes('Rương'.normalize('NFC')));const b=foc||tok||[...document.querySelectorAll('button.opt')].find(b=>b.getClientRects().length&&N(b).includes(R));if(!b)return null;const q=b.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2}});if(!r)throw new Error('no card button');
  let ox=0,oy=0;const fe=await f.frameElement().catch(()=>null);if(fe){const bb=await fe.boundingBox();if(bb){ox=bb.x;oy=bb.y}}await p.mouse.click(ox+r.x,oy+r.y)}};let tapped=0;await clean();await p.waitForTimeout(600);try{await card.click({timeout:5000});tapped=1}catch(e){tapped=String(e.message).split('\n').slice(0,3).join(' | ').slice(0,300)}
 await p.waitForTimeout(1200);await p.screenshot({path:path.join(OUT,`${dev}-2-card-turned.png`)});
 await f.evaluate(Hh.DISMISS);await p.waitForTimeout(500);try{await card.click({timeout:4000})}catch(e){}await p.waitForTimeout(1200);if(!(await f.evaluate(()=>!!document.querySelector('#modal:not([hidden])')))){await f.evaluate(()=>{const ch=curPeople()[0];const a=talkOpts(ch).find(x=>/rương/.test(x.n));a.open();try{showModal()}catch(e){}});await p.waitForTimeout(1200)}
 await p.screenshot({path:path.join(OUT,`${dev}-3-pick.png`)});
 console.log(JSON.stringify({dev,tapped,...R,errs:p.errs.slice(0,2)}));await b.close()})();
