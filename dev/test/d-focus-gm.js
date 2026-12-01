/* D-FOCUS-GM (RV-D-17 note 1, law 3 / 11; OD L2677–2678): REAL taps on the person FOCUS view (Fold 755x1000 + iPad 1180x820).
   A ONE door («Hãm hại», «Hạ uy thế», «Dò la» … — jone d.one "one": the tap runs ONE picked member) — its LIFTED plaque face must show the picked
   member's real Được / Mất (never «Được: không · Mất: không», 5c501874 / LIVE), as MARKS (no exact signed number), and the ✓ tap must run that member.
   Expected = computed apart from the host: the door's members (ONE.members) → the member ONE.pick takes with the door's own seed rule (turn:buổi:who:door)
   → that member's OWN kit line (m.x) read by the ONE kit reader kitFaceOf. Figures are stubbed (dfHasFig, images off = CDN off).
   usage: node dev/test/d-focus-gm.js http://127.0.0.1:<port>/index.html [rivals=4] [shots dir] · exit 0 = ALL PASS */
const {chromium}=require('playwright');const URL=process.argv[2];const NV=+(process.argv[3]||4);const SHOT=process.argv[4]||'';
const R=[];const ok=(n,c,d)=>{R.push(!!c);console.log((c?'PASS ':'FAIL ')+n+(d?'  '+d:''))};
const clear=p=>p.evaluate(()=>{for(const id of ['kroul','kload']){const x=document.getElementById(id);if(x)x.remove()}for(const x of document.querySelectorAll('#kpodov,[id^="kroul"],.kroul-ov,.kmov'))x.remove();try{kmReset()}catch(e){}try{KMQ.length=0}catch(e){}try{kmBusy=false}catch(e){}{const o=document.getElementById('ov');if(o)o.hidden=true}const d=document.getElementById('dawn');if(d){d.hidden=true;d.classList.remove('on','kbkdawn')}Q.length=0;const M=document.getElementById('modal');if(M&&!M.hidden){try{closeModal()}catch(e){M.hidden=true}}});
/* the kit face speaks in her voice («ngươi» → «ta», «nàng» → «nàng ta»): pronouns are not compared */
const norm=s=>String(s||'').replace(/[\u2060\u00a0]/g,'').replace(/\s+/g,' ').trim().split(' ').filter(w=>!/^(ngươi|ta|nàng)$/.test(w)).join(' ');
(async()=>{const b=await chromium.launch();
 for(const [dev,vp] of [['Fold',{width:755,height:1000}],['iPad',{width:1180,height:820}]]){
  const p=await b.newPage({viewport:vp});const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));
  await p.route(/\.(webp|png|jpg|jpeg|mp3|ogg|m4a|mp4|webm)(\?|$)/,r=>r.abort());await p.route(/workers\.dev/,r=>r.abort());
  await p.goto(URL+'?khost=0');await p.waitForFunction(()=>typeof start==='function',null,{timeout:120000});await p.waitForTimeout(1500);
  await p.evaluate(()=>{document.getElementById('title').hidden=true;if(typeof kc2SelOn==='function')kc2SelOn=()=>false;start();if(S.srv){delete S.srv;try{deal()}catch(e){}}try{NLP=null}catch(e){}
   for(let i=0;i<3&&!S.dead;i++){Q.length=0;endTurn()}Q.length=0;S.bac=500;S.suc=80;S.rank=Math.max(S.rank,2);S.buoi=1;render()});
  await p.waitForTimeout(1500);await clear(p);await p.waitForTimeout(600);await clear(p);
  const nv=await p.evaluate(()=>liveRivals(true).filter(x=>x.alive&&!x.out&&!sameHouse(S,x)).length);let read=0,ran=0,shot=0;
  for(let vi=0;vi<Math.min(NV,nv);vi++){
   /* open her focus view + the ONE-door plaques of this person with the expected face (apart from the host) */
   const L=await p.evaluate(vi=>{Q.length=0;try{const C=kitFocus.current();if(C&&C.open)C.close()}catch(e){}S.met=S.met||{};for(const x of rivals)S.met[x.id]=1;S.buoi=0;used=0;S.bac=500;S.suc=80;S.duc=Math.max(S.duc,40);
    const v=liveRivals(true).filter(x=>x.alive&&!x.out&&!sameHouse(S,x))[vi];try{k61Know(v,'gm',false,3)}catch(e){}S.visit={k:S.place,people:[{kind:'rival',ref:v,name:v.name}]};popIdx=null;
    window.dfHasFig=()=>true;const ix=Math.max(0,curPeople().findIndex(q=>q.ref===v));const pp=curPeople()[ix];const T=talkOpts(pp)||[];const G=dfActs(ix)||[];const out=[];
    const fx=h=>{const d=document.createElement('div');h=String(h||'');d.innerHTML=/class="(kb|kr )/.test(h)?h:kitParse(h);const F=kitFaceOf(d);return {duoc:F.duoc.map(x=>x.t),mat:F.mat.map(x=>x.t)}};
    for(const g of G)for(const a of g.acts){const oi=(a.id.slice(1).match(/(?:^|&)o=(\d+)/)||[])[1];const o=oi!=null?T[+oi]:null;if(!o||!o.door||o.one!=='one'||ONE.mode(o.door)!=='tier')continue;/* the doors that wear the ways face (WORD-CLEAR-2) and run ONE member */
     const r=DOOR.byK(o.door);const {L:M}=ONE.members(doorPP(pp,ix,r.k),r);const seed=[S.turn||0,S.buoi||0,v.id,r.k,''].join(':');
     const m=ONE.pick(r,M,seed)||ONE.pick(r,M.map(x=>Object.assign({},x,{off:false})),seed);if(!m)continue;
     out.push({g:g.k,n:a.n,door:r.k,mid:m.id,mn:String(m.n).replace(/<[^>]+>/g,''),exp:fx(m.x),off:!!a.off})}
    window.__gmIx=ix;const okOpen=dfOpen(ix)&&!!(kitFocus.current()&&kitFocus.current().open);return {v:v.name,okOpen,L:out,why:dfViewOn()+' fig '+dfHasFig(0)+' cur '+!!kitFocus.current()}},vi);
   if(!L.okOpen){ok(`${dev} ${L.v}: focus view opens`,false,L.why);continue}
   await p.waitForTimeout(900);
   for(const x of L.L){
        if(!(await p.evaluate(()=>!!(kitFocus.current()&&kitFocus.current().open)))){await p.evaluate(()=>{Q.length=0;dfOpen(window.__gmIx||0)});await p.waitForTimeout(900)}/* the scene may close it between plaques (a door card / a re-render): open it again, as her tap would */
    const tab=p.locator(`.kfoc-tabs [data-k="${x.g}"]`).first();if(await tab.count()){await tab.click({timeout:8000}).catch(()=>{});await p.waitForTimeout(700)}
    const bb=await p.evaluate(n=>{const C=kitFocus.current();if(!C||!C.el)return null;const P=[...C.el.querySelectorAll('.kfoc-b[data-id]')].find(b=>{const t=b.querySelector('.kfoc-t>b');return t&&t.textContent.replace(/\s+/g,' ').trim()===n});if(!P)return null;P.scrollIntoView({block:'center'});const r=P.getBoundingClientRect();return {id:P.dataset.id,x:r.x+r.width/2,y:r.y+Math.min(r.height/2,24)}},x.n);
    if(!bb){const why=await p.evaluate(()=>{const C=kitFocus.current();return C?(C.open+' '+(C.el?C.el.querySelectorAll('.kfoc-b').length:'noel')+' '+[...(C.el?C.el.querySelectorAll('.kfoc-t'):[])].map(t=>t.textContent).join('|')):'no cur'});ok(`${dev} ${L.v} «${x.n}»: plaque drawn`,false,why);continue}
    await p.mouse.click(bb.x,bb.y);await p.waitForTimeout(1100);
    const f=await p.evaluate(id=>{const U=document.querySelector(`.kpk-n.kpk-up[data-id="${id}"]`);if(!U)return null;const pc=s=>[...U.querySelectorAll(s+' .krv .ef')].map(e=>e.textContent);return {duoc:pc('.kr-duoc'),mat:pc('.kr-mat'),ton:pc('.kr-ton'),txt:U.textContent.replace(/\s+/g,' ').slice(0,300)}},bb.id);
    if(!f){ok(`${dev} ${L.v} «${x.n}»: plaque lifts on a real tap`,false);continue}read++;if(process.env.GMDBG)console.log('DBG',JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('.kpk-up')].map(u=>u.className+'#'+u.dataset.id+' '+u.innerHTML.replace(/<img[^>]*>/g,'').slice(0,900)))));
    const D=f.duoc.map(norm).filter(t=>t!=='không'),Mt=f.mat.map(norm).filter(t=>t!=='không'),ED=x.exp.duoc.map(norm),EM=x.exp.mat.map(norm);
    const same=(A,B)=>A.length===B.length&&A.every((t,i)=>t===B[i]);
    /* the drawn face passes names through the focus voice / name pass («Chủ tin với X» → «tin cậy <ngôi> X»): pieces are compared by count + marks; the TEXT match is plot-scan SCAN_VIA=focus (data) */
    ok(`${dev} ${L.v} «${x.n}» (door ${x.door}, picks «${x.mn}»): lifted Được / Mất = the picked member's own pieces (count + marks), not «không»`,(ED.length+EM.length)>0&&D.length===ED.length&&Mt.length===EM.length&&D.every((t,i)=>(t.match(/[+−-]+$/)||[''])[0]===(ED[i].match(/[+−-]+$/)||[''])[0]),JSON.stringify({D,ED,Mt,EM}).slice(0,700));
    ok(`${dev} ${L.v} «${x.n}»: Được / Mất are marks (no exact signed number)`,![...D,...Mt].some(t=>/(^|[\s(:])[+−-]\s?\d/.test(t)),JSON.stringify([...D,...Mt]).slice(0,300));
    if(SHOT&&!shot&&/Hãm hại/.test(x.n)){await p.screenshot({path:`${SHOT}/gm-${dev}-lift.png`});shot=1}
    /* ✓ = a real tap on the plaque's «Chọn» button: the door runs the member the face named */
    if(!x.off&&ran<3){const gb=await p.evaluate(id=>{const g=document.querySelector(`.kpk-n.kpk-up[data-id="${id}"] .kpk-gob`)||document.querySelector('.kpk-gob');if(!g)return null;const r=g.getBoundingClientRect();return r.width?{x:r.x+r.width/2,y:r.y+r.height/2}:null},bb.id);
     if(gb){await p.evaluate(()=>{ONE.last=null;if(typeof dfPlay==='function'){window.__gmPlay=dfPlay;dfPlay=()=>null}});await p.mouse.click(gb.x,gb.y);await p.waitForTimeout(1200);for(let k=0;k<3;k++){const sk=await p.evaluate(()=>{const s=document.querySelector('.kfoc-skipw:not([hidden]) button, .kfoc-skipw:not([hidden]) .kfoc-skip');if(!s)return null;const r=s.getBoundingClientRect();return r.width?{x:r.x+r.width/2,y:r.y+r.height/2}:null});if(!sk)break;await p.mouse.click(sk.x,sk.y);await p.waitForTimeout(1200)}const last=await p.evaluate(()=>ONE.last&&{id:ONE.last.id,n:ONE.last.n});
      ok(`${dev} ${L.v} «${x.n}»: ✓ runs the member the face showed («${x.mn}»)`,!!last&&last.id===x.mid,JSON.stringify(last));ran++;
      await clear(p);break/* the act ran: next person */}}}}
  ok(`${dev}: ONE-door plaques read (${read}) and ✓ taps run (${ran})`,read>=4&&ran>=1);
  ok(`${dev}: page errors 0`,errs.length===0,errs.slice(0,3).join(' | '));await p.close()}
 await b.close();const bad=R.filter(x=>!x).length;console.log(bad?`FAIL ${bad} / ${R.length}`:`ALL PASS ${R.length}/${R.length}`);process.exit(bad?1:0)})();
