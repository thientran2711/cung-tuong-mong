/* stage-board-leak-scan.js — STAGE BOARD LEAK (owner OD 01/12 ~22:00Z ruling 4, MAIN 220 order 22:05Z job 4; UI tour p.84 Mệnh truyện › Việc nhờ):
   the hanging plaque column (kitPick board .kpk, KIT §98) belongs to the PLACE STAGE only (#stage, the stage pop-up #popw, the stage layers kitStage .kstage /
   kitFocus .kfoc / the hall #nhv / kitRing) — never inside a tab frame (#panel) or a framed dialog.
   Walks a FILLED life (ui-tour-states seed), Fold 755x1000 + iPad 1180x820: every tab / sub-tab / kit sub-tab row, and in every pane that shows act buttons
   taps the first two acts (like tour section «detail») and looks again; then the stage pop-up (positive control: the board MUST hang there).
   FAIL L1 = a visible board whose host is inside #panel or a non-stage dialog.   FAIL L2 = the stage pop-up person card has acts but no board.   FAIL W = a caller hit the kitPick #panel refusal (console warning; a dead button risk).
   usage: node dev/test/stage-board-leak-scan.js <outdir> [fold|ipad]   writes <outdir>/board-leak-<dev>.md; exit 1 on any FAIL. */
const {chromium,openPage,gameFrame}=require('./ui-tour-states/lib');const seed=require('./ui-tour-states/seed');const walk=require('./ui-tour-states/walk');const SEC=require('./ui-tour-states/sections');
const fs=require('fs');const OUT=process.argv[2]||'.';const DEVS=process.argv[3]?[process.argv[3]]:['fold','ipad'];fs.mkdirSync(OUT,{recursive:true});
const BOARDS=function(scene){const vis=e=>!!(e&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');const out=[];
 document.querySelectorAll('.kpk').forEach(k=>{if(!vis(k)||!k.querySelector('.kpk-n'))return;const h=k.parentElement;
  const stage=!!h.closest('#stage,#popw,.kstage,.kfoc,#nhv,.kring,.kri,#kring,.kitpg');const frame=!!h.closest('#panel')||(!!h.closest('#modal')&&!h.closest('.kstage'));
  let a=[],e=h;while(e&&a.length<5){a.push(e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).slice(0,2).join('.'):''));e=e.parentElement}
  out.push({scene,plaques:k.querySelectorAll('.kpk-n').length,host:a.join(' < '),where:frame?'FRAME':stage?'stage':'other',pop:!!h.closest('#popw'),fail:frame||!stage?'L1':''})});return out};
(async()=>{const b=await chromium.launch(process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1,ctm.local'}}:{});let nf=0;
 for(const DEV of DEVS){const [W,H]=DEV==='fold'?[755,1000]:[1180,820];const {ctx,p}=await openPage(b,W,H,{seed:20261121});let warn=0;p.on('console',m=>{if(/kitPick: no board/.test(m.text()))warn++});const f=await gameFrame(p);await p.waitForTimeout(2500);
  await f.evaluate(`(${seed.rich})(${JSON.stringify({org:'tt',rank:5})})`);await f.waitForTimeout(1500);
  const quiet=async()=>{for(let i=0;i<10;i++){await f.waitForTimeout(350);const n=await f.evaluate(SEC.h.DISMISS);const m=await f.evaluate(()=>{const L=[...document.querySelectorAll('button')].filter(b=>b.getClientRects().length&&!b.closest('#panel')&&/^(Nhận|Đóng|Tiếp|Đã hiểu|Lui|Xong)/.test(b.textContent.trim()));L.forEach(b=>b.click());return L.length});if(!n&&!m&&i>2)break}};
  await SEC.h.clean(f);await quiet();const ROWS=[];let views=0;
  const look=async name=>{await f.waitForTimeout(600);views++;ROWS.push(...await f.evaluate(`(${BOARDS})(${JSON.stringify(name)})`))};
  const ACTS=()=>f.evaluate(()=>[...document.querySelectorAll('#panel button.ka, #panel .pcb>button')].filter(b=>b.getClientRects().length&&!b.disabled&&!b.closest('.ksub,.pctabs,[data-ktsub],.kpbar')).map(b=>(b.querySelector('.kan')||b).textContent.trim().replace(/\s+/g,' ').slice(0,30)));
  const paths=[];await walk(f,async path=>{await quiet();const t=path.join(' › ');await look(t);paths.push(path);
   const ks=await f.evaluate(()=>{const row=document.querySelector('#panel [data-ktsub]');return row?[...row.querySelectorAll('[data-ktsv]')].map(b=>[b.dataset.ktsv,b.textContent.trim().replace(/\s+/g,' ')]):[]});
   for(const [kk,kn] of ks.slice(1)){await f.evaluate(kk=>{const b=document.querySelector(`#panel [data-ktsub] [data-ktsv="${kk}"]`);if(b)b.click()},kk);await look(t+' › '+kn)}
   if(ks.length>1)await f.evaluate(kk=>{const b=document.querySelector(`#panel [data-ktsub] [data-ktsv="${kk}"]`);if(b)b.click()},ks[0][0])},null,()=>f.evaluate(SEC.h.DISMISS));
  /* tap the first two acts of the person-card / Việc nhờ panes (tour «detail»: the p.84 path) and look again */
  const V=[['court','men','Hậu cung › Nam nhân'],['kid','kid','Hoàng tự › Con của ta'],['inv','pet','Tư trang › Thú cưng'],['rel','fac','Giao tình › Phe phái'],['story','q72','Mệnh truyện › Việc nhờ']];
  for(const [t,sub,name] of V){for(let i=0;i<2;i++){await SEC.h.clean(f);await quiet();await f.evaluate(([t,sub])=>{tab=t;render();const b=[...document.querySelectorAll('#panel .ksubb')].find(e=>e.dataset.ksub===sub||e.dataset.kinvsub===sub);if(b)b.click()},[t,sub]);await f.waitForTimeout(500);
   const A=await ACTS();if(!A[i])break;await f.evaluate(i=>{const B=[...document.querySelectorAll('#panel button.ka, #panel .pcb>button')].filter(b=>b.getClientRects().length&&!b.disabled&&!b.closest('.ksub,.pctabs,[data-ktsub],.kpbar'));if(B[i])B[i].click()},i);
   await f.waitForTimeout(1200);await look(`${name} — sau khi bấm «${A[i]}»`);await quiet();await look(`${name} — «${A[i]}» xong`)}}
  /* positive control: the stage pop-up person card keeps its board */
  await SEC.h.clean(f);await quiet();let pop=0;for(const i of [0,1]){await f.evaluate(i=>{tab='act';render();try{popIdx=i;renderStage()}catch(e){}},i);await f.waitForTimeout(1500);const r=await f.evaluate(`(${BOARDS})("Sân khấu › thẻ người ${i+1}")`);ROWS.push(...r);
   const acts=await f.evaluate(()=>document.querySelectorAll('#popw .pc .pcb:not(.rows)>button').length);if(acts){pop++;if(!r.some(x=>x.where==='stage'&&x.pop))ROWS.push({scene:`Sân khấu › thẻ người ${i+1}`,plaques:0,host:'#popw (acts '+acts+')',where:'stage',fail:'L2'})}
   await f.evaluate(()=>{try{popIdx=-1;renderStage()}catch(e){}})}
  const md=['| scene | plaques | host | where | fail |','|---|---|---|---|---|'].concat(ROWS.map(r=>`| ${r.scene} | ${r.plaques} | ${r.host} | ${r.where} | ${r.fail||'ok'} |`));
  fs.writeFileSync(`${OUT}/board-leak-${DEV}.md`,`views ${views} · boards ${ROWS.length} · stage pop-ups with acts ${pop}\n\n`+md.join('\n')+'\n');if(warn)ROWS.push({scene:'console',plaques:0,host:`kitPick refused a #panel host ${warn}×`,where:'warn',fail:'W'});const F=ROWS.filter(r=>r.fail);nf+=F.length;
  console.log(`${DEV}: views ${views} · boards seen ${ROWS.filter(r=>r.fail!=='L2').length} · FAIL ${F.length} (L1 leak ${F.filter(r=>r.fail==='L1').length} · L2 no stage board ${F.filter(r=>r.fail==='L2').length} · W refused ${warn}) · errs ${JSON.stringify(p.errs.slice(0,2))}`);await ctx.close()}
 console.log(nf?`STAGE-BOARD-LEAK-SCAN FAIL ${nf}`:'STAGE-BOARD-LEAK-SCAN PASS');await b.close();process.exit(nf?1:0)})();
