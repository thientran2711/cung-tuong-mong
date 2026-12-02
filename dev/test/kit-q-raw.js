/* K-Q-RAW-ZERO family test (B-RV-10 REVIEW 2 FYI, LIVE family; laws 3 / 11). A plain Q card OUTSIDE the hint path (no ev / pid / pp / hideOut / kit
   choice) draws its raw `x` line through the ONE row writer kaRows (j63). A piece that moves 0 — signed («Sắc +0») or WITHOUT a sign («Hoàng hậu thiện
   cảm 0», a liking at its floor) — is no result: it goes to Ghi chú «… không đổi» (KIT «a gain that rounds to 0»), never into Thành / Được / Bại / Kèm,
   never coloured by its word. A ROLLED card whose only failure piece moved 0 keeps its Bại row worded «không mất gì», neutral (= K-HINT-ZERO-ROW).
   A. unit: kaRows(kaModelStr(line)) over every row label × signed / unsigned zero × relation / stat piece;
   B. real modal (Fold 755x1000 + iPad 1180x820): synthetic raw cards, face + folded rows;
   C. controls: a real loss / real kèm keeps its row (Bại «Danh −», Kèm «Thái hậu thiện cảm −»).
   usage: node dev/test/kit-q-raw.js <url of built dev/index.html> [WxH,WxH]   exit 1 on a fail (LIVE 98fc3b0d must FAIL). */
const {chromium}=require('./lib/dlgs-off').pw('tap');const [,,URL,SZ='755x1000,1180x820']=process.argv;
const ZERO=/(^|\s)[+−-]?0$/;
(async()=>{let fails=0;
 for(const sz of SZ.split(',')){const [W,H]=sz.split('x').map(Number);const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,serviceWorkers:'block'})).newPage();
  const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,160)));
  await p.goto(URL,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&!!window.__ctmBuilt,null,{timeout:180000});
  await p.evaluate(()=>{window.__bot=1;window.__awoff=1;try{localStorage.clear()}catch(e){}SLOT=4;document.getElementById('title').hidden=true;window.__nlInner=1;start();for(let i=0;i<60&&isSrv();i++)start();window.__nlInner=0;quiet=false;Q.length=0;document.getElementById('modal').hidden=true});/* the kit-tier-rows boot */await p.waitForTimeout(1500);
  /* A. unit */
  const A=await p.evaluate(()=>{const F=[];const P=h=>kaPlain(h);const Z=/(^|\s)[+−-]?0$/;
   const L=[["Hiểm · thành: Danh +2 · hỏng: Hoàng hậu thiện cảm 0",1],["Có cơ · thành: Danh +2 · hỏng: Danh −1 · kèm: Thái hậu thiện cảm 0",0],["Tùy duyên · thành: Danh +2 · hỏng: Hoàng hậu → ta: thiện cảm 0",1],
    ["Vững · thành: Sủng 0 · hỏng: Danh −1",0],["Hiểm · thành: Danh +2 · hỏng: Sắc +0",1],["tốn: Bạc 5 · được: Danh +2 · kèm: Hoàng hậu thiện cảm 0",0],["được: Sủng 0 · kèm: Danh −1",0],["Có cơ · thành: Danh +2 · kèm ngay: Thái hậu thiện cảm 0 · hỏng: Danh −1",0]];
   for(const [x,lone] of L){const R=kaRows(kaModelStr(x));for(const k of ["duoc","mat","kem","ton"])R[k].forEach(i=>{if(Z.test(P(i.h)))F.push(`A1 ${k} holds a zero «${P(i.h)}» ← ${x}`)});
    if(!R.note.some(i=>/không đổi/.test(P(i.h))))F.push(`A2 no Ghi chú «… không đổi» ← ${x}`);
    if(lone){const bb=[...R.mat,...R.duoc,...R.kem].filter(i=>i.b==="b");if(bb.length!==1||P(bb[0].h)!=="không mất gì"||bb[0].c!=="n")F.push(`A3 lone zero failure: Bại ≠ neutral «không mất gì» (${JSON.stringify(bb)}) ← ${x}`)}}
   /* control: a real loss and a real kèm keep their rows */
   {const R=kaRows(kaModelStr("Có cơ · thành: Danh +2 · hỏng: Danh −1 · kèm: Thái hậu thiện cảm −2"));if(!R.mat.some(i=>i.b==="b"&&/Danh/.test(P(i.h))))F.push("C1 real Bại loss gone");if(!R.kem.some(i=>i.b==="b"&&/thiện cảm/.test(P(i.h))))F.push("C2 real Kèm gone");if(R.mat.some(i=>P(i.h)==="không mất gì"))F.push("C3 «không mất gì» beside a real loss")}
   {const R=kaRows(kaModelStr("Hiểm · thành: Danh +2 · hỏng: Danh −10"));if(R.note.some(i=>/không đổi/.test(P(i.h))))F.push("C4 «−10» read as a zero")}
   return F});
  /* B. real modal faces */
  await p.evaluate(()=>{try{while(Q.length){const k=Q.length;closeModal();if(Q.length>=k)break}}catch(e){}Q.length=0;try{EVCLD=1}catch(e){}window.__e68off=1;
   Q.push({t:"Thử 0",h:"<p>Một việc nhỏ.</p>",opts:[{n:"Tố giác",x:"Hiểm · thành: Danh +2 · hỏng: Hoàng hậu thiện cảm 0"},{n:"Dò la",x:"Có cơ · thành: Danh +2 · hỏng: Danh −1 · kèm: Thái hậu thiện cảm 0"},
    {n:"Hỏi han",x:"Có cơ · thành: Danh +2 · hỏng: Danh −1 · kèm: Thái hậu thiện cảm −2"},{n:"Chắc",x:"tốn: Bạc 5 · được: Danh +2 · kèm: Hoàng hậu thiện cảm 0"}].map(o=>Object.assign({go:()=>{}},o))});showModal()});
  for(let i=0;i<40;i++){if(await p.evaluate(()=>document.querySelectorAll('#modal button.ka[data-m]').length>=4&&!!document.querySelector('#modal .kb > .kr')))break;if(i%5===4)await p.evaluate(()=>{try{if(document.getElementById('modal').hidden&&Q.length&&Q[0].t==="Thử 0")showModal()}catch(e){}});await p.waitForTimeout(300)}await p.waitForTimeout(800);
  if(process.env.KQDBG)console.log(await p.evaluate(()=>[document.getElementById('modal').hidden,Q.length,Q[0]&&Q[0].t,document.querySelectorAll('#modal button').length]));
  const B=await p.evaluate(()=>{const F=[];const T=e=>(e?e.textContent:"").replace(/\s+/g," ").trim();const Z=/(^|\s)[+−-]?0$/;
   const cards=[...document.querySelectorAll('#modal button.ka[data-m]')];if(cards.length<4)F.push(`B0 ${cards.length} cards drawn`);
   cards.forEach((c,i)=>{const nm=T(c.querySelector('.kan,b')).slice(0,16);const rows=[...c.querySelectorAll('.kb > .kr')];
    rows.forEach(r=>{const lab=T(r.querySelector('.krl'));if(lab==="Ghi chú")return;r.querySelectorAll('.krv .ef').forEach(e=>{const t=T(e);if(Z.test(t)||/thiện cảm 0/.test(t))F.push(`B1 ${nm}: «${t}» in ${lab}${r.classList.contains('kofold')?" (folded)":""}`)})});
    const face=rows.filter(r=>!r.classList.contains('kofold'));const bai=face.find(r=>T(r.querySelector('.krl'))==="Bại");
    if(i<3&&!bai)F.push(`B2 ${nm}: rolled card without a Bại row on the face`);
    if(i===0&&bai){const e=[...bai.querySelectorAll('.krv .ef')];if(e.length!==1||T(e[0])!=="không mất gì"||!/\bn\b/.test(e[0].className))F.push(`B3 ${nm}: Bại «${T(bai.querySelector('.krv'))}» ≠ neutral «không mất gì»`)}
    if(i===1&&bai&&/thiện cảm/.test(T(bai)))F.push(`B4 ${nm}: the kèm zero landed in Bại «${T(bai)}»`);
    if(i===2&&!face.some(r=>T(r.querySelector('.krl'))==="Kèm"&&/thiện cảm/.test(T(r))))F.push(`C5 ${nm}: real Kèm row gone`)});
   return F});
  const all=[...A,...B,...errs.map(e=>"pageerror "+e)];console.log(`${sz}: unit ${A.length?"FAIL "+A.length:"PASS"} · modal ${B.length?"FAIL "+B.length:"PASS"} · pageerror ${errs.length}`);all.forEach(x=>console.log("  "+x));fails+=all.length;await b.close()}
 console.log(fails?"FAIL":"ALL PASS");process.exit(fails?1:0)})();
