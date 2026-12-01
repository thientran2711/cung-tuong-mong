/* D-FOCUS-GM-5 (FOREMAN D ruling on D-FOCUS-GM-4 HANDOVER (b) + (e); OD 26/11 ~22:43Z «Thôi» = the ✕; OD L2677 marks; law 3 / 11 / 12):
   REAL taps on the 2nd card «Tự ra tay: <game> / Giao cho người làm» (jsgame PEND.sgpick, owner feature DELEGATE-NOMG — it stays) for EVERY job kind
   (j:"act" every SG_ACTS deed she can do on a rival, j:"place" the same deeds from the place popup, j:"over" Nghe lén, j:"serv" Mua chuộc), Fold 755x1000 + iPad 1180x820:
   (b1) no close-only card is DRAWN («Thôi» / «Bỏ qua» / «Để sau»): leaving = the kit ✕ (it must be there);
   (b3) every card, LIFTED by a real tap: Được / Thành / Mất / Bại rows show stat changes as MARKS only (no exact signed number; Tốn keeps its exact price);
   (e)  Mất / Bại holds no HINT (plot road «Bày mưu … chuẩn bị N tuần …», «ra tay ngay chỉ …», the game note «tự chơi … khéo thì lên …») — that is the card's Kèm / Ghi chú row;
   REPORT: evidence pieces as drawn (Foreman D: counts stay exact — the kit marks «chứng cứ +1» → KIT REQUEST K-EVID-EXACT).
   usage: node dev/test/d-focus-gm-b.js http://127.0.0.1:<port>/index.html [shots dir] · exit 0 = ALL PASS */
const {chromium}=require('./lib/dlgs-off').pw('off');/* a card test: side-line dialogue scenes off (lib/dlgs-off.js) */const URL=process.argv[2];const SHOT=process.argv[3]||'';
const R=[];const REP=[];const ok=(n,c,d)=>{R.push(!!c);console.log((c?'PASS ':'FAIL ')+n+(d?'  '+d:''))};
const HINT=/(^|\s|\()(Bày mưu\s|chuẩn bị \d+ tuần|ra tay ngay|thì đành bỏ|sinh nghi thì|tự chơi|khéo thì lên)/i;
const SIGNED=/(^|[\s(:,])[+−-]\s?\d/;
(async()=>{const b=await chromium.launch();
 for(const [dev,vp] of [['Fold',{width:755,height:1000}],['iPad',{width:1180,height:820}]]){
  const p=await b.newPage({viewport:vp});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|m4a|mp4|webm)(\?|$)/,r=>r.abort());await p.route(/workers\.dev/,r=>r.abort());
  await p.goto(URL+'?khost=0');await p.waitForFunction(()=>typeof start==='function',null,{timeout:120000});await p.waitForTimeout(1500);
  await p.evaluate(()=>{document.getElementById('title').hidden=true;if(typeof kc2SelOn==='function')kc2SelOn=()=>false;start();if(S.srv){delete S.srv;try{deal()}catch(e){}}
   for(let i=0;i<3&&!S.dead;i++){Q.length=0;endTurn()}Q.length=0;S.rank=Math.max(S.rank,2);S.met=S.met||{};for(const x of rivals)S.met[x.id]=1;
   for(const id of ['kroul','kroulw','kload']){const e=document.getElementById(id);if(e)e.remove()}const M=document.getElementById('modal');M.hidden=true;render()});
  await p.waitForTimeout(1200);
  /* the jobs of this world: every SG_ACTS deed on the first rival that has it open (act + place), Nghe lén, Mua chuộc of another palace's servant */
  const jobs=await p.evaluate(()=>{const J=[];const V=liveRivals(true).filter(x=>x.alive&&!x.out&&!sameHouse(S,x));
   const fresh=()=>{Q.length=0;S.buoi=0;used=0;S.bac=500;S.suc=80;S.duc=Math.max(S.duc,40);S.confined=0};
   for(const x of V)try{k61Know(x,'gmb',false,3)}catch(e){}
   for(const [n,k] of SG_ACTS){fresh();const v=V.find(x=>{try{return ACT[k]&&ACT[k].ok(S,x)&&(typeof k61Named!=='function'||k61Named(x))}catch(e){return false}});if(!v)continue;
    J.push({t:n,p:{j:'act',v:v.id,k}});J.push({t:n+' (nơi chốn)',p:{j:'place',v:v.id,k,pi:0}})}
   J.push({t:'Nghe lén',p:{j:'over',pi:0}});
   for(const v of V){const s=(v.staff||[]).find(x=>x&&x.sid!=null);if(s){J.push({t:'Mua chuộc',p:{j:'serv',sid:s.sid}});break}}
   return J});
  ok(`${dev}: jobs found (${jobs.length}: ${jobs.map(j=>j.t).join(', ')})`,jobs.length>=4);
  let shot=0;
  for(const J of jobs){
   let st=null,o=null;for(let att=0;att<2;att++){/* harness: a card that did not come up in time (a morning / day card took the stage) is asked again once */
   o=await p.evaluate(P=>{for(const id of ['kroul','kroulw','kload']){const x=document.getElementById(id);if(x)x.remove()}try{kmReset()}catch(e){}try{KMQ.length=0}catch(e){}{const x=document.getElementById('ov');if(x)x.hidden=true}
    const d=document.getElementById('dawn');if(d){d.hidden=true;d.classList.remove('on','kbkdawn')}Q.length=0;const M=document.getElementById('modal');if(!M.hidden){try{closeModal()}catch(e){M.hidden=true}}
    S.buoi=0;used=0;S.bac=500;S.suc=80;S.duc=Math.max(S.duc,40);S.confined=0;
    if(!PEND.sgpick(P))return {none:1};try{sgAsk(P,P.j==='over'?'Nghe ngóng':P.j==='serv'?'Mua chuộc':sgTitle(P.k))}catch(e){return {err:String(e)}}return {q:Q.length,t:Q[0]&&Q[0].t}},J.p);
   if(o.none||o.err||!o.q)break;
   for(let w=0;w<6;w++){await p.waitForTimeout(600);if(await p.evaluate(()=>[...document.querySelectorAll('#modal button.kopt')].some(x=>x.offsetParent!==null&&/(Tự ra tay|Giao cho người làm)/.test(x.innerText||''))))break;await p.evaluate(()=>{const M=document.getElementById('modal');M.hidden=true;showModal()})}await p.waitForTimeout(400);if(process.env.GMBDBG)console.log('DBG',JSON.stringify(await p.evaluate(()=>({q:Q.map(m=>m.t),h:document.getElementById('modal').hidden,b:[...document.querySelectorAll('#modal button')].map(x=>x.className+':'+x.offsetParent).slice(0,8)}))));
   st=await p.evaluate(()=>{const vis=e=>e.offsetParent!==null&&e.getBoundingClientRect().width>2;const B=[...document.querySelectorAll('#modal button, .kpk button')].filter(vis);
    return {cards:[...document.querySelectorAll('#modal button.kopt')].filter(vis).filter(x=>/(Tự ra tay|Giao cho người làm)/.test(x.innerText||'')).map(x=>(x.querySelector('.kan')||x).innerText.split('\n').filter(Boolean).slice(-2).join(' ')),
     close:B.map(x=>(x.innerText||'').trim()).filter(t=>/^(Thôi|Bỏ qua|Để sau)/.test(t)),x:B.some(x=>x.classList.contains('kit-x'))}});
   if(st.cards.length)break}
   if(o.none){console.log(`  («${J.t}»: no scheme-game card for this deed in this world — skipped)`);continue}
   if(o.err||!o.q){ok(`${dev} «${J.t}»: the card opens`,false,JSON.stringify(o));continue}
   ok(`${dev} «${J.t}»: no close-only card drawn; leaving = the kit ✕`,st.close.length===0&&st.x,JSON.stringify(st));
   const n=st.cards.length;
   for(let i=0;i<n;i++){
    const at=await p.evaluate(i=>{const vis=e=>e.offsetParent!==null&&e.getBoundingClientRect().width>2;const c=[...document.querySelectorAll('#modal button.kopt')].filter(vis).filter(x=>/(Tự ra tay|Giao cho người làm)/.test(x.innerText||''))[i];if(!c)return null;const r=c.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height*0.35,n:(c.innerText||'').split('\n').filter(Boolean).slice(-2,-1)[0]||''}},i);
    if(!at){ok(`${dev} «${J.t}» card ${i}: drawn`,false);continue}
    for(let tap=0;tap<2;tap++){await p.mouse.click(at.x,at.y);let up=false;for(let w=0;w<8&&!up;w++){await p.waitForTimeout(400);if(await p.evaluate(()=>[...document.querySelectorAll('.khbi .kr')].some(e=>{const l=e.querySelector('.krl');return !!l&&l.offsetParent!==null&&/^(Thành|Được|Mất|Bại)$/.test((l.textContent||'').trim())})))up=true}if(up)break}
    const F=await p.evaluate(()=>{const vis=e=>e.offsetParent!==null&&e.getBoundingClientRect().width>2;const rows={};
     for(const r of [...document.querySelectorAll('#modal .kr, .khbi .kr')].filter(r=>{const l=r.querySelector('.krl');return l&&vis(l)})){/* the lifted rows are display:contents: read the label's box */const l=((r.querySelector('.krl')||{}).textContent||'').trim();if(!/^(Được|Thành|Mất|Bại|Ghi chú)$/.test(l))continue;
      const v=[...r.querySelectorAll('.krv .ef, .krv .kwhy')].map(e=>e.textContent.replace(/\s+/g,' ').trim()).filter(Boolean);const vv=v.length?v:[((r.querySelector('.krv')||{}).textContent||'').replace(/\s+/g,' ').trim()];(rows[l]=rows[l]||[]).push(...vv)}
     return rows});
    if(process.env.GMBDBG)console.log('DBGF',JSON.stringify(await p.evaluate(()=>({khbi:document.querySelectorAll('.khbi').length,kr:[...document.querySelectorAll('.kr')].filter(e=>e.offsetParent).map(e=>e.parentElement.parentElement.parentElement.className+'>'+e.textContent.slice(0,30)).slice(0,6)}))));
    const G=[...(F['Được']||[]),...(F['Thành']||[])],L=[...(F['Mất']||[]),...(F['Bại']||[])];
    ok(`${dev} «${J.t}» → «${at.n}» lifted: Được / Mất rows drawn`,G.length+L.length>0,JSON.stringify(F).slice(0,300));
    const ex=[...G,...L].filter(t=>!/chứng cứ/i.test(t)&&SIGNED.test(t));
    ok(`${dev} «${J.t}» → «${at.n}»: stat changes are marks (no exact signed number)`,ex.length===0,JSON.stringify(ex));
    ok(`${dev} «${J.t}» → «${at.n}»: Mất holds no hint (it is the Kèm / Ghi chú row)`,!L.some(t=>HINT.test(t)),JSON.stringify(L).slice(0,300));
    for(const t of [...G,...L])if(/chứng cứ/i.test(t))REP.push(`${dev} «${J.t}» → «${at.n}»: «${t}»`);
    if(SHOT&&shot<2&&i===0){await p.screenshot({path:`${SHOT}/gmb-${dev}-${shot}.png`});shot++}
    /* put the card down again (tap the stage ground) */
    await p.evaluate(()=>{const M=document.getElementById('modal');M.hidden=true;showModal()});await p.waitForTimeout(500)}
   await p.evaluate(()=>{Q.length=0;const M=document.getElementById('modal');M.hidden=true})}
  ok(`${dev}: page errors 0`,errs.length===0,errs.slice(0,3).join(' | '));await p.close()}
 await b.close();
 console.log('REPORT evidence pieces as drawn (Foreman D: counts stay exact):');for(const x of [...new Set(REP)].slice(0,12))console.log('  '+x);
 const bad=R.filter(x=>!x).length;console.log(bad?`FAIL ${bad} / ${R.length}`:`ALL PASS ${R.length}/${R.length}`);process.exit(bad?1:0)})();
