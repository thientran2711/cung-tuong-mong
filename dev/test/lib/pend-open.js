/* dev/test/lib/pend-open.js — ONE way for the card-measuring harnesses to REACH REAL CARDS on LIVE (review/test-stale-harness, B-NEWLIFE-5;
   laws 11 fix-the-whole-group, 12 two devices, 9 kit first: it only drives the game's own entry points, it never restyles).
   Why (stale harnesses on LIVE bc4a38e4): the old boot `for(…){nlNew();start();if(!isSrv())break}` now lands on the Luân hồi card (#klife «Thân phận kiếp này»
   + roulette) with NO world behind it, so every card the harness pushes stays under it («skip hidden Q1», 0 cards measured, exit 0 = a PASS that checked nothing).
   Also a card pushed WITHOUT m.must is taken back by the dialog-order logic (jdayq) and Q is empty a tick later (not a fault: a plain fixture card is not a real card).
   Standing rule: a harness NEVER heals a game fault. This lib only (1) boots a life the way the test drivers do (lib/boot-life bootLife, __nlInner sync path),
   (2) resets its OWN fixture between probes (Q + #modal, as kit-conform / end-fit-scan always did), (3) opens a card through the game (pushDil(mkP(id,pp),id) + showModal())
   and (4) REPORTS what happened per card: shown / dropped (the game itself declined: PEND returned nothing = not applicable to this life) / HELD (the card is in Q but
   #modal never shows it = a harness miss or a real LIVE fault → COVERAGE FAIL).
   API (node side; every function takes the Playwright page):
     await boot(p, o)            wait for the built game, remove the loader, bootLife (non-servant life unless o.srv), settle; returns {ok, why, rank, places, people}
     await reset(p)              fixture reset between probes: Q emptied, #modal hidden, item card closed, dawn closed
     await shown(p, ms)          wait until #modal is visible with a .dlg and its pictures are decided (default 9 s) → true / false (never a fixed sleep)
     await openFn(p, fn, arg, o) run fn(arg) in the page (pushes to Q), showModal(), wait → 'shown' | 'held' | 'dropped'   (o.must: mark Q cards must=1, o.ms: wait)
     await pendOpen(p, id, o)    PEND[id] through the variants [{v,ix},{ix},{v},{}] → {st:'shown'|'held'|'dropped', id, pp}   (o.ms, o.must, o.person = only builders that carry a person: who / stage / who2)
     await pendIds(p)            Object.keys(PEND)
     new Cov(label)              .add(st, name) per card; .line() = «COVERAGE <label>: shown N / held M / n/a K» ; .ok() = shown>0 && held==0
     cov.exit(extra)             prints the line (+ held names), returns the process exit code (1 on COVERAGE FAIL)
   Usage: const PO=require('./lib/pend-open'); await PO.boot(p); const cov=new PO.Cov('stage-fig-size'); … cov.add(await PO.pendOpen(p,id),id) … */
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const {bootLife}=require('./boot-life');

async function boot(p,o){o=o||{};
 await p.waitForFunction(()=>typeof start==='function'&&typeof showModal==='function'&&window.__ctmBuilt===1,null,{timeout:o.timeout||180000});/* real condition: the game script ran to its end */
 await p.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();try{document.getElementById('title').hidden=true}catch(e){}});
 const st=await bootLife(p,{srv:!!o.srv});
 if(!st||!st.ok)return st||{ok:false,why:'bootLife gave nothing'};
 /* the boot's own opening cards (Điều mới trong cung …) are the fixture's start: reset before the first probe */
 await reset(p);return st}

async function reset(p){await p.evaluate(()=>{try{Q.length=0}catch(e){}const M=document.getElementById('modal');if(M){M.hidden=true;M.className='modal'}
  try{kitItemCardClose&&kitItemCardClose()}catch(e){}const d=document.getElementById('dawn');if(d){d.hidden=true;d.innerHTML='';document.body.classList.remove('kbk-open')}
  const o=document.getElementById('ov');if(o){o.hidden=true;o.innerHTML=''}});
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))}

/* #modal visible with a .dlg, and every picture in it loaded or failed (no fixed timer: the condition) */
async function shown(p,ms){ms=ms||9000;const t0=Date.now();
 while(Date.now()-t0<ms){const r=await p.evaluate(()=>{const M=document.getElementById('modal');if(!M||M.hidden||!M.querySelector('.dlg'))return 0;
   const im=[...M.querySelectorAll('img')].filter(i=>i.getClientRects().length&&!i.complete);return im.length?1:2}).catch(()=>0);
  if(r===2)return true;await sleep(150)}
 return p.evaluate(()=>{const M=document.getElementById('modal');return !!(M&&!M.hidden&&M.querySelector('.dlg'))}).catch(()=>false)}

/* fn runs IN the page and may push to Q; the result is classified by what the page shows, never by a guess */
async function openFn(p,fn,arg,o){o=o||{};
 const q=await p.evaluate(`(async()=>{const must=${o.must?1:0};try{Q.length=0;document.getElementById('modal').hidden=true;await (${fn.toString()})(${JSON.stringify(arg===undefined?null:arg)});if(must)Q.forEach(m=>{if(m&&m.must==null)m.must=1});showModal()}catch(e){return 'ERR '+String(e.message).slice(0,120)}return Q.length})()`).catch(e=>'ERR '+String(e.message).slice(0,120));
 if(typeof q==='string')return {st:'error',why:q};
 if(!q)return {st:'dropped'};/* nothing queued: the game declined (or the card builder returned nothing) */
 return {st:(await shown(p,o.ms))?'shown':'held',q}}

async function pendIds(p){return p.evaluate(()=>Object.keys(PEND))}

/* PEND[id] through the parameter variants every census uses; 'dropped' only when the builder returns nothing / the card never reaches Q */
async function pendOpen(p,id,o){o=o||{};
 const pre=await p.evaluate(([id,person])=>{const R=typeof liveRivals==='function'?liveRivals(true):[];const v=R[0];const iix=(S.inv||[]).findIndex(e=>e&&e.k==='tramngoc');
  const out=[];for(const pp of [{v:v&&v.id,ix:iix},{ix:iix},{v:v&&v.id},{}]){let d=null;try{d=PEND[id](Object.assign({},pp))}catch(e){d=null}if(!d||!(d.o||d.t))continue;if(person&&!(d.who||d.stage||d.who2))continue;out.push(pp)}return out},[id,!!o.person]).catch(()=>[]);
 if(!pre.length)return {st:'dropped',id,why:o.person?'PEND builder returned nothing / no person':'PEND builder returned nothing'};
 for(const pp of pre){const r=await p.evaluate(`(async(id,pp)=>{try{Q.length=0;document.getElementById('modal').hidden=true;pushDil(mkP(id,pp),id);${o.must?'Q.forEach(m=>{if(m&&m.must==null)m.must=1});':''}showModal();return Q.length}catch(e){return 'ERR '+String(e.message).slice(0,100)}})(${JSON.stringify(id)},${JSON.stringify(pp)})`).catch(e=>'ERR '+e.message.slice(0,100));
  if(typeof r==='number'&&r>0){return {st:(await shown(p,o.ms))?'shown':'held',id,pp}}}
 return {st:'dropped',id,why:'card never reached Q'}}

function Cov(label){this.label=label;this.n={shown:0,held:0,dropped:0,error:0};this.held=[];this.err=[]}
Cov.prototype.add=function(r,name){const s=r&&r.st||'error';this.n[s]=(this.n[s]|0)+1;if(s==='held')this.held.push(name||r.id||'?');if(s==='error')this.err.push((name||'?')+' '+(r.why||''));return s};
Cov.prototype.line=function(){return `COVERAGE ${this.label}: shown ${this.n.shown} / held ${this.n.held} / n/a ${this.n.dropped}${this.n.error?' / error '+this.n.error:''}`};
Cov.prototype.ok=function(){return this.n.shown>0&&this.n.held===0&&this.n.error===0};
Cov.prototype.exit=function(){console.log(this.line()+(this.ok()?'':' · COVERAGE FAIL'+(this.n.shown?'':' (0 cards shown)')));
 if(this.held.length)console.log('  held (in Q, #modal never showed them): '+this.held.slice(0,40).join(', '));if(this.err.length)console.log('  errors: '+this.err.slice(0,10).join(' | '));
 return this.ok()?0:1};

module.exports={boot,reset,shown,openFn,pendOpen,pendIds,Cov,sleep};
