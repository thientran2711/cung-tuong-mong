/* D-FOCUS-GM-6 (RV-D-21 F1, laws 3 + 11): FORCED multi-way tier gate for the ONE tier-door face (jone doorFold d.kline → the focus plaque Tốn, jdf dfOneFace).
   A tier that holds >=2 open ways (P5 «Dò la» nhẹ = «Dò la» + «Nghe lén câu chuyện») must not feed its own kitLineRange line back into the door range:
   dee63278 read «0 đến 2 khắc · Bạc 0 đến 40 · 1 đến 2 khắc · Bạc 0 đến 15» (a false 0-khắc way + every stat twice). FORCED, not left to the random world:
   for each rival she walks to (the game's own goTo), a second rival is put at the same place for this khắc (her roster cell = the real rule j2 reads:
   «≥2 rivals at her place» opens «Nghe lén câu chuyện»), so the nhẹ tier is multi-way. Expected (apart from the host): per stat the lowest–highest over
   the MEMBER lines of every open way of every open tier (a stat a way does not take = 0); each stat once on the face.
   Checks every tier door seen (P5 / P6 / P14 … + the home maid's «Dò la tin tức»), both devices. FAIL if no multi-way tier was met (the gate must bite).
   usage: node dev/test/d-tier-range.js http://127.0.0.1:<port>/index.html [rivals=all] [shots dir] · exit 0 = ALL PASS */
const {chromium}=require('playwright');const URL=process.argv[2];const NV=+(process.argv[3]||99);const SHOT=process.argv[4]||'';
/* the overlay clear of d-focus-gm.js (a rank-up «Thánh chỉ» / day card that popped meanwhile covers the focus view) */
const clear=p=>p.evaluate(()=>{for(const id of ['kroul','kload']){const x=document.getElementById(id);if(x)x.remove()}for(const x of document.querySelectorAll('#kpodov,[id^="kroul"],.kroul-ov,.kmov'))x.remove();try{kmReset()}catch(e){}try{KMQ.length=0}catch(e){}try{kmBusy=false}catch(e){}{const o=document.getElementById('ov');if(o)o.hidden=true}const d=document.getElementById('dawn');if(d){d.hidden=true;d.classList.remove('on','kbkdawn')}Q.length=0;const M=document.getElementById('modal');if(M&&!M.hidden){try{closeModal()}catch(e){M.hidden=true}}});
const R=[];const ok=(n,c,d)=>{R.push(!!c);console.log((c?'PASS ':'FAIL ')+n+(c||!d?'':'  '+d))};
(async()=>{const b=await chromium.launch();
 for(const [dev,vp] of [['Fold',{width:755,height:1000}],['iPad',{width:1180,height:820}]]){
  const p=await b.newPage({viewport:vp});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));if(process.env.TRDBG){p.on('console',m=>{if(m.text().startsWith('DBG'))console.log(m.text().slice(0,2000))});await p.addInitScript(()=>{window.__dbg=1})}
  await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|m4a|mp4|webm)(\?|$)/,r=>r.abort());await p.route(/workers\.dev/,r=>r.abort());
  await p.goto(URL+'?khost=0');await p.waitForFunction(()=>typeof start==='function',null,{timeout:120000});await p.waitForTimeout(1500);
  /* a world where no rival she can reach holds a 2-tier «Dò la» (no cung nữ to bribe …) is dealt again (start()), at most 16 worlds: the forced case must be met */
  const out={doors:[],multi:0,seen:0,worlds:0};for(let w=0;w<16&&!out.multi;w++){if(w){await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});/* RV-D-22 F1: the world is read back from localStorage — without this every «re-deal» was the same world */await p.goto(URL+'?khost=0');await p.waitForFunction(()=>typeof start==='function',null,{timeout:120000});await p.waitForTimeout(1000)}/* a fresh page per world (a second start() on the same page kept the last world's staging; the stored save is cleared first so the deal is new) */
   const o1=await p.evaluate(NV=>{document.getElementById('title').hidden=true;if(typeof kc2SelOn==='function')kc2SelOn=()=>false;start();if(S.srv){delete S.srv;try{deal()}catch(e){}}
   for(let i=0;i<3&&!S.dead;i++){Q.length=0;endTurn()}Q.length=0;S.bac=500;S.suc=80;S.rank=Math.max(S.rank,2);render();window.__kringOff=1;
   const st=h=>String(h||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
   /* Tốn of one kit line: «tốn: 2 khắc, Bạc 0 đến 82» → {khắc:[2,2],Bạc:[0,82]} + how many times each stat is named */
   /* Tốn of one kit line, read by the ONE kit face reader (kitParse → kitFaceOf, what the plaque draws): {khắc:[2,2],Bạc:[0,82]} + times each stat is named;
      «chờ N khắc» (a wait, not a price) is its own key */
   const dv=document.createElement('div');const ton=x=>{x=String(x||'');dv.innerHTML=/class="(kb|kr )/.test(x)?x:kitParse(x);let P=[];try{const t=kitFaceOf(dv).ton;P=(Array.isArray(t)?t:[t]).map(st).filter(Boolean)}catch(e){}const R={},N={};
    for(const q of P)for(const pc of q.split(/\s*[,·]\s*/)){let m=pc.match(/^(chờ\s+)?(\d+)(?:\s*đến\s*(\d+))?\s*khắc$/);let k,a,c;if(m){k=m[1]?'chờ':'khắc';a=+m[2];c=+(m[3]||m[2])}else{m=pc.match(/^(.+?)\s+[-−+]?(\d+)(?:\s*đến\s*(\d+))?$/);if(!m)continue;k=m[1];a=+m[2];c=+(m[3]||m[2])}R[k]=[a,c];N[k]=(N[k]||0)+1}
    return {R,N,t:P.join(' · ')}};
   const doors=[];let multi=0;
   const check=(who,pp,ix,forced)=>{for(const o of (talkOpts(pp)||[])){if(!o||!o.door||o.one!=='tier'||typeof o.kline!=='string')continue;const r=DOOR.byK(o.door);
     const {L}=ONE.members(doorPP(pp,ix,r.k),r);const TR=ONE.tierRows(r,L,pp.ref&&pp.ref.id!=null?pp.ref.id:pp.kind);const open=TR.filter(x=>!x.off&&x.x);
     const ways=[].concat(...(open.length?open:TR.slice(0,1)).map(x=>{const F=(x.T||[]).filter(y=>!y.off&&String(y.x||'').trim());return F.length?F.map(y=>String(y.x)):[String(x.x)]}));
     const mw=open.filter(x=>(x.T||[]).filter(y=>!y.off&&String(y.x||'').trim()).length>1).map(x=>x.t);if(mw.length)multi++;
     const E={};const W=ways.map(ton);const keys=new Set([].concat(...W.map(w=>Object.keys(w.R))));for(const k of keys){const lo=Math.min(...W.map(w=>(w.R[k]||[0,0])[0])),hi=Math.max(...W.map(w=>(w.R[k]||[0,0])[1]));E[k]=[lo,hi]}
     const F=ton(o.kline);doors.push({who,door:o.door,forced,mw,face:F.t,exp:Object.entries(E).map(([k,[a,c]])=>k==='khắc'?(a===c?a:a+' đến '+c)+' khắc':k+' '+(a===c?a:a+' đến '+c)).join(', '),
      once:Object.values(F.N).every(n=>n===1),same:Object.keys(E).length>0&&Object.keys(E).length===Object.keys(F.R).length&&Object.entries(E).every(([k,[a,c]])=>F.R[k]&&F.R[k][0]===a&&F.R[k][1]===c)})}};
   /* her room: the maid's «Dò la tin tức» (dola) */
   S.buoi=0;used=0;S.place='home';S.visit={k:'home',people:homePeople(),talked:false,tk:{}};curPeople().forEach((q,i)=>check('home '+(q.name||q.kind),q,i,0));
   const V=liveRivals(true).filter(x=>x.alive&&!x.out&&!sameHouse(S,x));let seen=0;
   S.met=S.met||{};for(const x of rivals)S.met[x.id]=1;for(const x of V)try{k61Know(x,'gm',false,3)}catch(e){}/* she knows them (the d-focus-gm staging): a stranger's ways are all shut «Chưa biết người này là ai» */
   window.__trGo=v=>{Q.length=0;try{const C=kitFocus.current();if(C&&C.open)C.close()}catch(e){}S.buoi=0;used=0;S.bac=500;S.suc=80;S.duc=Math.max(S.duc,40);S.confined=0;S.place='home';S.visit={k:'home',people:homePeople(),talked:false,tk:{}};
    const loc=x=>{try{const R=S.roster,e=R&&R.P&&R.P['v'+x.id]&&R.P['v'+x.id][j95kh()];if(e)return e[0]}catch(e){}return (S.where||{})[x.id]};
    let k=null;{const u0=used;used=u0+travel('home',loc(v)||'home');k=loc(v);used=u0}if(!k||k==='home')return null;
    window.__j77etq=1;window.__accSilent=1;try{goTo(k)}catch(e){}finally{window.__j77etq=0;window.__accSilent=0}Q.length=0;
    /* FORCE: a second rival stands at her place this khắc (roster cell, else S.where) → «Nghe lén câu chuyện» opens, the nhẹ tier of «Dò la» is multi-way */
    const u=V.find(x=>x!==v&&whereOf(x)!==S.place);if(u){try{const e=S.roster&&S.roster.P&&S.roster.P['v'+u.id];if(e&&e[j95kh()])e[j95kh()]=[S.place].concat(e[j95kh()].slice(1));else{S.where=S.where||{};S.where[u.id]=S.place}}catch(e){S.where=S.where||{};S.where[u.id]=S.place}}
    const two=liveRivals(true).filter(x=>whereOf(x)===S.place).length>=2;
    const ix=curPeople().findIndex(q=>q.ref===v);return ix<0?null:{ix,two}};
   window.__trCheck=(who,pp,ix)=>{const n0=doors.length;check(who,pp,ix,1);return doors.splice(n0)};
   const taps=[];for(const v of V){if(seen>=NV)break;const G=__trGo(v);if(!G)continue;const ix=G.ix,two=G.two;const n0=doors.length;seen++;if(window.__dbg)console.log("DBG",v.name,two,S.place,JSON.stringify((talkOpts(curPeople()[ix])||[]).map(o=>st(o.n)+"/"+(o.door||"")+"/"+(o.one||""))),JSON.stringify((()=>{const r=DOOR.byK("P5");const {L}=ONE.members(doorPP(curPeople()[ix],ix,"P5"),r);return L.map(m=>st(m.n)+(m.off?"OFF "+st(m.why):""))})()));check(v.name,curPeople()[ix],ix,two?1:0);if(doors.slice(n0).some(d=>d.door==='P5'&&d.mw.length))taps.push({vid:v.id,v:v.name})}
   return {doors,multi,seen,taps}},NV);out.doors.push(...o1.doors);out.multi+=o1.multi;out.seen+=o1.seen;out.worlds++;out.taps=o1.taps}
  for(const d of out.doors)ok(`${dev} ${d.who} «${d.door}»${d.mw.length?' (multi-way '+d.mw.join(',')+(d.forced?', forced':'')+')':''}: face Tốn = per stat lowest–highest over the open ways, each stat once`,d.once&&d.same,`face «${d.face}» expected «${d.exp}»`);
  ok(`${dev}: the forced multi-way tier was met (${out.multi} door faces over ${out.seen} rivals, ${out.worlds} world(s))`,out.multi>=1);
  /* REAL TAP (law 12): her focus view on that rival, the «Dò la» plaque tapped → the LIFTED plaque's Tốn row = the expected range, each stat once */
  /* RV-D-22 F2: the rival is re-staged for the tap and her state has moved on (a way spent, the maid's shift): the expected range is taken AT TAP TIME from the
     re-staged face; a candidate whose «Dò la» is no longer a multi-way tier door is passed over for the next one — FAIL only when none is left */
  let tapped=0,skipped=[];for(const cand of (out.taps||[])){const g=await p.evaluate(vid=>{const v=rivals.find(x=>x.id===vid);const G=v&&__trGo(v);if(!G)return {skip:'not reachable'};
    const d=__trCheck(v.name,curPeople()[G.ix],G.ix).find(d=>d.door==='P5'&&d.mw.length);if(!d)return {skip:'«Dò la» not a multi-way tier door now'};if(!d.same||!d.once)return {bad:d};
    window.dfHasFig=()=>true;popIdx=null;dfOpen(G.ix);let gk=null;try{for(const g of dfActs(G.ix)||[])for(const a of g.acts)if(a.n==='Dò la')gk=g.k}catch(e){}return {gk,exp:d.exp}},cand.vid);
   if(g.skip){skipped.push(cand.v+': '+g.skip);continue}if(g.bad){ok(`${dev} ${cand.v} «Dò la» re-staged face Tốn`,false,`face «${g.bad.face}» expected «${g.bad.exp}»`);tapped++;break}const tap={v:cand.v,exp:g.exp};
   await p.waitForTimeout(1200);await clear(p);await p.waitForTimeout(500);await clear(p);
   const find=()=>p.evaluate(()=>{const C=kitFocus.current();if(!C||!C.el)return null;const P=[...C.el.querySelectorAll('.kfoc-b[data-id]')].find(b=>{const t=b.querySelector('.kfoc-t>b');return t&&t.textContent.replace(/\s+/g,' ').trim()==='Dò la'});if(!P)return null;P.scrollIntoView({block:'center'});const r=P.getBoundingClientRect();return {id:P.dataset.id,x:r.x+r.width/2,y:r.y+Math.min(r.height/2,24)}});
   /* her taps on the tabs (the group dfActs names first, then the others) until the «Dò la» plaque is drawn */
   let bb=null;const tabs=await p.evaluate(()=>{const C=kitFocus.current();return C&&C.el?[...C.el.querySelectorAll('.kfoc-tabs [data-k]')].map(t=>t.dataset.k):[]});
   for(const k of [g&&g.gk].concat(tabs).filter(Boolean)){const tab=p.locator(`.kfoc-tabs [data-k="${k}"]`).first();if(await tab.count()){await tab.click({timeout:8000}).catch(()=>{});await p.waitForTimeout(700)}bb=await find();if(process.env.TRDBG){console.log('TAB',k,JSON.stringify(await p.evaluate(()=>{const C=kitFocus.current();return C&&C.el?[...C.el.querySelectorAll('.kfoc-t>b')].filter(t=>t.offsetParent).map(t=>t.textContent):[]})))}if(bb)break}
   let row='';if(bb){await p.mouse.click(bb.x,bb.y);await p.waitForTimeout(1100);row=await p.evaluate(id=>{const U=document.querySelector(`.kpk-n.kpk-up[data-id="${id}"]`);const T=U&&U.querySelector('.kr-ton');return T?T.textContent.replace(/[⁠ ]/g,'').replace(/\s+/g,' ').replace(/^\s*Tốn\s*/,'').trim():''},bb.id);if(SHOT){await p.evaluate(id=>{const U=document.querySelector(`.kpk-n.kpk-up[data-id="${id}"]`);if(U)U.scrollIntoView({block:'start'})},bb.id);await p.waitForTimeout(400);await p.screenshot({path:`${SHOT}/tier-${dev}.png`})}}
   const pcs=row.split(/\s*[·,]\s*/).filter(Boolean),exp=tap.exp.split(/\s*,\s*/);const stat=x=>x.replace(/[\d\s]|đến/g,'')||'khắc';
   /* RV-E2-91 (FOREMAN E2 ruling 05/12, jone RV-215 / MAIN 212): LIVE's per-tier door face «Nhẹ <việc>: … · Vừa <việc>: … · Nặng <việc>: …» is canon — accepted when EVERY
      tier of the door's own tier card shows ITS exact Tốn (amount for amount) and no tier piece is empty (an empty Tốn is a law-3 fault, never accepted) */
   const tcard=bb?await p.evaluate(()=>{try{const i=dfIdx();const P=PEND.door({i,k:'P5'});return ((P&&P.o)||[]).filter(o=>o&&!/^Thôi/.test(String(o.n||''))).map(o=>{const d=document.createElement('div');d.innerHTML=/class="(kb|kr )/.test(String(o.x||''))?String(o.x):kitParse(String(o.x||''));return {n:String(o.n||'').replace(/<[^>]+>/g,''),ton:[...d.querySelectorAll('.kr-ton .krv .ef')].map(e=>e.textContent.replace(/\s+/g,' ').trim()).filter(t=>t&&!/^không$/i.test(t)).join(', ')}})}catch(e){return []}}):[];
   const rngT=t=>{const R={};for(const m of String(t).matchAll(/(Bạc|Sức|Đức)\s*[-−]?(\d+)(?:\s*đến\s*(\d+))?|(\d+)(?:\s*đến\s*(\d+))?\s*khắc/g)){const k=m[1]||'khắc',a=+(m[2]||m[4]),b=+(m[3]||m[5]||a);R[k]=[a,b]}return JSON.stringify(Object.entries(R).sort())};
   const SEG=[...row.matchAll(/(?:^|·\s*)(Nhẹ|Vừa|Nặng)\s[^:·]*:\s*([^·]*)/g)].map(m=>({t:m[1].toLowerCase(),v:m[2].trim()}));
   const segOk=SEG.length>=1&&tcard.length>=1&&SEG.every(sg=>sg.v&&rngT(sg.v)!=='[]')&&tcard.every(o=>{const tl=(o.n.match(/·\s*(nhẹ|vừa|nặng)\s*$/)||[])[1];const sg=SEG.find(z=>z.t===tl);return !!sg&&!!o.ton&&rngT(sg.v)===rngT(o.ton)});
   ok(`${dev} ${tap.v} «Dò la» (forced multi-way nhẹ), real tap: lifted plaque Tốn «${row}» = «${tap.exp.replace(/, /g,' · ')}»`,!!bb&&(segOk||pcs.length===exp.length&&exp.every(e=>pcs.includes(e))&&new Set(pcs.map(stat)).size===pcs.length),bb?(segOk?'':'tier card '+JSON.stringify(tcard).slice(0,300)):'plaque not drawn · '+JSON.stringify(await p.evaluate(()=>{const C=kitFocus.current();return {g:0,open:!!(C&&C.open),Q:Q.map(m=>m.t),place:S.place,names:C&&C.el?[...C.el.querySelectorAll('.kfoc-t>b')].map(t=>t.textContent):[],tabs:C&&C.el?[...C.el.querySelectorAll('.kfoc-tabs [data-k]')].map(t=>t.dataset.k):[]}}))+' gk '+JSON.stringify(g));tapped++;break}
  ok(`${dev}: a forced multi-way «Dò la» was tapped for real (${out.taps?out.taps.length:0} candidate(s)${skipped.length?'; passed over: '+skipped.join(' | '):''})`,tapped>0);
  ok(`${dev}: no page errors`,!errs.length,errs.join(' | '));await p.close()}
 await b.close();const bad=R.filter(x=>!x).length;console.log(bad?`FAIL ${bad} / ${R.length}`:`ALL PASS ${R.length}/${R.length}`);process.exit(bad?1:0)})();
